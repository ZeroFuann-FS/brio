/**
 * Sincronización local-first con Supabase.
 *
 * - La app siempre lee y escribe en el store local (funciona sin internet).
 * - Cada cambio marca su "clave" como pendiente (perfil, dia:2026-11-14, peso:…, medida:…, despensa:id).
 * - Las pendientes se suben en lote (debounce) y se reintentan al volver la conexión.
 * - Al iniciar sesión o volver a la app se baja lo remoto y se mezcla:
 *   lo demás se toma de la nube, y los días y el perfil pendientes se juntan con lo remoto
 *   (mezclar.ts) para no borrar lo que otro dispositivo o el bot guardó mientras tanto.
 */
import { create } from "zustand";
import { supabase } from "./supabase";
import { useBrio, type Dia, type ItemDespensa, type MenuGuardado, type RegistroMedidas } from "./store";
import type { Perfil } from "./calc";
import type { Sesion } from "./entreno";
import { registrarConsentimiento } from "./consentimiento";
import { igual, mezclar } from "./mezclar";

type Estado = "sin-cuenta" | "sincronizando" | "ok" | "pendiente" | "error";
export const useSync = create<{ estado: Estado; ultima: number | null }>(() => ({ estado: "sin-cuenta", ultima: null }));

const K_PEND = "brio:pendientes";
const K_BASES = "brio:sync-bases";
const K_USUARIO = "brio:sync-usuario";

const leer = (k: string) => { try { return localStorage.getItem(k); } catch { return null; } };
const escribir = (k: string, v: string | null) => {
  try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch { /* sin storage */ }
};

let pendientes = new Set<string>(JSON.parse(leer(K_PEND) ?? "[]") as string[]);
const guardarPendientes = () => escribir(K_PEND, JSON.stringify([...pendientes]));

/** Última versión en común con la nube de cada clave pendiente que se mezcla (días y perfil). */
let bases: Record<string, unknown> = JSON.parse(leer(K_BASES) ?? "{}");
const guardarBases = () => escribir(K_BASES, JSON.stringify(bases));
const seMezcla = (k: string) => k === "perfil" || k.startsWith("dia:");

type Snap = Map<string, unknown>;

/** Une una clave pendiente con lo que hay en la nube y deja esa versión remota como nueva base. */
function juntar(k: string, local: unknown, remoto: unknown): unknown {
  const r = mezclar(bases[k] ?? undefined, local, remoto);
  if (k !== "perfil") {
    const l = local as Dia, n = remoto as Dia, b = bases[k] as Dia | null | undefined;
    if (l.aguaMl !== b?.aguaMl && n.aguaMl !== b?.aguaMl) (r as Dia).aguaMl = Math.max(l.aguaMl, n.aguaMl);
  }
  bases[k] = remoto;
  return r;
}

function snapshot(s = useBrio.getState()): Snap {
  const m: Snap = new Map();
  if (s.perfil) m.set("perfil", s.perfil);
  if (s.menu) m.set("menu", s.menu);
  for (const [f, d] of Object.entries(s.dias)) m.set(`dia:${f}`, d);
  for (const p of s.pesos) m.set(`peso:${p.fecha}`, p.kg);
  for (const r of s.medidas) m.set(`medida:${r.fecha}`, r);
  for (const i of s.despensa) m.set(`despensa:${i.id}`, i);
  for (const x of s.sesiones ?? []) m.set(`sesion:${x.id}`, x);
  return m;
}

function aplicar(m: Snap) {
  const dias: Record<string, Dia> = {};
  const pesos: { fecha: string; kg: number }[] = [];
  const medidas: RegistroMedidas[] = [];
  const despensa: ItemDespensa[] = [];
  const sesiones: Sesion[] = [];
  let perfil: Perfil | null = null;
  let menu: MenuGuardado | null = null;
  for (const [k, v] of m) {
    const [tipo, id] = [k.slice(0, k.indexOf(":") === -1 ? k.length : k.indexOf(":")), k.slice(k.indexOf(":") + 1)];
    if (k === "perfil") perfil = v as Perfil;
    else if (k === "menu") menu = v as MenuGuardado;
    else if (tipo === "dia") dias[id] = v as Dia;
    else if (tipo === "peso") pesos.push({ fecha: id, kg: v as number });
    else if (tipo === "medida") medidas.push(v as RegistroMedidas);
    else if (tipo === "despensa") despensa.push(v as ItemDespensa);
    else if (tipo === "sesion") sesiones.push(v as Sesion);
  }
  sesiones.sort((a, b) => a.inicio - b.inicio);
  pesos.sort((a, b) => a.fecha.localeCompare(b.fecha));
  medidas.sort((a, b) => a.fecha.localeCompare(b.fecha));
  aplicandoRemoto = true;
  useBrio.setState({ perfil, dias, pesos, medidas, despensa, menu, sesiones });
  aplicandoRemoto = false;
}

type FilaDia = { comidas: Dia["comidas"]; agua_ml: number; habitos: Dia["habitos"]; extra: Dia["extra"] | null };
const aDia = (d: FilaDia): Dia => ({ comidas: d.comidas, aguaMl: d.agua_ml, habitos: d.habitos, extra: d.extra ?? {} });

async function bajar(): Promise<Snap> {
  const [pf, ds, ps, ms, de, mn, en] = await Promise.all([
    supabase.from("perfiles").select("datos"),
    supabase.from("dias").select("fecha, comidas, agua_ml, habitos, extra"),
    supabase.from("pesos").select("fecha, kg"),
    supabase.from("medidas").select("fecha, valores"),
    supabase.from("despensa").select("id, nombre, cantidad, unidad, minimo"),
    supabase.from("menus").select("datos"),
    supabase.from("entrenos").select("id, datos"),
  ]);
  const err = pf.error ?? ds.error ?? ps.error ?? ms.error ?? de.error ?? mn.error ?? en.error;
  if (err) throw err;
  const m: Snap = new Map();
  if (pf.data?.[0]) m.set("perfil", pf.data[0].datos);
  if (mn.data?.[0]) m.set("menu", mn.data[0].datos);
  for (const d of ds.data ?? []) m.set(`dia:${d.fecha}`, aDia(d));
  for (const p of ps.data ?? []) m.set(`peso:${p.fecha}`, Number(p.kg));
  for (const r of ms.data ?? []) m.set(`medida:${r.fecha}`, { fecha: r.fecha, ...(r.valores as object) });
  for (const i of de.data ?? []) m.set(`despensa:${i.id}`, { id: i.id, nombre: i.nombre, cantidad: Number(i.cantidad), unidad: i.unidad, ...(i.minimo != null ? { minimo: Number(i.minimo) } : {}) });
  for (const e of en.data ?? []) m.set(`sesion:${e.id}`, e.datos);
  return m;
}

/** Antes de subir: trae lo que haya en la nube de los días y el perfil pendientes y lo junta con lo local. */
async function juntarConNube() {
  const claves = [...pendientes].filter(seMezcla);
  const fechas = claves.filter((k) => k !== "perfil").map((k) => k.slice(4));
  if (!claves.length) return;
  const [pf, ds] = await Promise.all([
    claves.includes("perfil") ? supabase.from("perfiles").select("datos") : null,
    fechas.length ? supabase.from("dias").select("fecha, comidas, agua_ml, habitos, extra").in("fecha", fechas) : null,
  ]);
  const err = pf?.error ?? ds?.error;
  if (err) throw err;
  const remoto: Snap = new Map();
  if (pf?.data?.[0]) remoto.set("perfil", pf.data[0].datos);
  for (const d of ds?.data ?? []) remoto.set(`dia:${d.fecha}`, aDia(d));
  const final = snapshot();
  let cambio = false;
  for (const [k, v] of remoto) {
    const local = final.get(k);
    if (local === undefined) continue; // borrado aquí
    const r = juntar(k, local, v);
    if (!igual(r, local)) { final.set(k, r); cambio = true; }
  }
  guardarBases();
  if (cambio) aplicar(final);
}

async function subir(uid: string) {
  if (!pendientes.size) return;
  await juntarConNube();
  const lote = [...pendientes];
  const local = snapshot();
  const ahora = new Date().toISOString();
  const up: Record<string, object[]> = { perfiles: [], dias: [], pesos: [], medidas: [], despensa: [], menus: [], entrenos: [] };
  const del: Record<string, string[]> = { perfiles: [], dias: [], pesos: [], medidas: [], despensa: [], menus: [], entrenos: [] };

  for (const k of lote) {
    const v = local.get(k);
    const tipo = k === "perfil" || k === "menu" ? k : k.slice(0, k.indexOf(":"));
    const id = k.slice(k.indexOf(":") + 1);
    if (tipo === "perfil") v ? up.perfiles.push({ user_id: uid, datos: v, actualizado: ahora }) : del.perfiles.push(uid);
    else if (tipo === "menu") v ? up.menus.push({ user_id: uid, datos: v, actualizado: ahora }) : del.menus.push(uid);
    else if (tipo === "dia") {
      const d = v as Dia | undefined;
      d ? up.dias.push({ user_id: uid, fecha: id, comidas: d.comidas, agua_ml: d.aguaMl, habitos: d.habitos, extra: d.extra ?? {}, actualizado: ahora }) : del.dias.push(id);
    } else if (tipo === "peso") v != null ? up.pesos.push({ user_id: uid, fecha: id, kg: v, actualizado: ahora }) : del.pesos.push(id);
    else if (tipo === "medida") {
      if (v) { const { fecha: _f, ...valores } = v as RegistroMedidas; up.medidas.push({ user_id: uid, fecha: id, valores, actualizado: ahora }); }
      else del.medidas.push(id);
    } else if (tipo === "despensa") {
      const i = v as ItemDespensa | undefined;
      i ? up.despensa.push({ user_id: uid, id, nombre: i.nombre, cantidad: i.cantidad, unidad: i.unidad, minimo: i.minimo ?? null, actualizado: ahora }) : del.despensa.push(id);
    } else if (tipo === "sesion") {
      const x = v as Sesion | undefined;
      x ? up.entrenos.push({ user_id: uid, id, fecha: x.fecha, datos: x, actualizado: ahora }) : del.entrenos.push(id);
    }
  }

  const ops: PromiseLike<{ error: unknown }>[] = [];
  const pk: Record<string, string> = { menus: "user_id", perfiles: "user_id", dias: "user_id,fecha", pesos: "user_id,fecha", medidas: "user_id,fecha", despensa: "user_id,id", entrenos: "user_id,id" };
  for (const t of Object.keys(up)) if (up[t].length) ops.push(supabase.from(t).upsert(up[t], { onConflict: pk[t] }));
  if (del.perfiles.length) ops.push(supabase.from("perfiles").delete().eq("user_id", uid));
  if (del.menus.length) ops.push(supabase.from("menus").delete().eq("user_id", uid));
  for (const t of ["dias", "pesos", "medidas"]) if (del[t].length) ops.push(supabase.from(t).delete().eq("user_id", uid).in("fecha", del[t]));
  if (del.despensa.length) ops.push(supabase.from("despensa").delete().eq("user_id", uid).in("id", del.despensa));
  if (del.entrenos.length) ops.push(supabase.from("entrenos").delete().eq("user_id", uid).in("id", del.entrenos));

  const res = await Promise.all(ops);
  const fallo = res.find((r) => r.error);
  if (fallo) throw fallo.error;
  // Si algo cambió mientras se subía, sigue pendiente: si no, la nube se queda con la versión vieja
  // y al volver a la app la vieja pisaría lo local (así se podían perder palomitas y agua).
  const ahoraLocal = snapshot();
  for (const k of lote) {
    if (JSON.stringify(ahoraLocal.get(k)) === JSON.stringify(local.get(k))) { pendientes.delete(k); delete bases[k]; }
    else if (seMezcla(k)) bases[k] = local.get(k) ?? null; // la nube ya tiene lo que se subió
  }
  guardarBases();
  guardarPendientes();
}

let aplicandoRemoto = false;
let usuario: string | null = null;
let timer: ReturnType<typeof setTimeout> | null = null;
let ocupado = false;

async function flush() {
  if (!usuario || ocupado) return;
  if (!pendientes.size) { useSync.setState({ estado: "ok" }); return; }
  if (!navigator.onLine) { useSync.setState({ estado: "pendiente" }); return; }
  ocupado = true;
  useSync.setState({ estado: "sincronizando" });
  registrarConsentimiento().catch(() => { /* se reintenta en la próxima sesión */ });
  try {
    await subir(usuario);
    useSync.setState({ estado: pendientes.size ? "pendiente" : "ok", ultima: Date.now() });
    if (pendientes.size) programar();
  } catch {
    useSync.setState({ estado: "error" });
  } finally {
    ocupado = false;
  }
}

const programar = (ms = 900) => { if (timer) clearTimeout(timer); timer = setTimeout(flush, ms); };

/** Baja de la nube y mezcla con lo local. */
async function bajarYMezclar(uid: string) {
  const remoto = await bajar();
  const local = snapshot();
  const primeraVez = leer(K_USUARIO) !== uid;
  const final: Snap = new Map();

  if (primeraVez) {
    // Primera vez en este dispositivo: se conserva lo local que la nube no tiene (y se sube).
    for (const [k, v] of remoto) final.set(k, v);
    for (const [k, v] of local) if (!remoto.has(k)) { final.set(k, v); pendientes.add(k); }
  } else {
    for (const [k, v] of remoto) {
      const l = local.get(k);
      final.set(k, !pendientes.has(k) ? v : l !== undefined && seMezcla(k) ? juntar(k, l, v) : l);
    }
    for (const [k, v] of local) if (!remoto.has(k) && pendientes.has(k)) final.set(k, v);
    for (const k of pendientes) if (!local.has(k)) final.delete(k); // borrado local pendiente
  }
  guardarBases();
  guardarPendientes();
  aplicar(final);
  escribir(K_USUARIO, uid);
}

let desuscribir: (() => void) | null = null;

export async function iniciarSync(uid: string) {
  detenerSync();
  usuario = uid;
  useSync.setState({ estado: "sincronizando" });
  // Se escuchan los cambios desde ya: la app se usa mientras baja lo remoto (o sin internet),
  // y lo que se cambie mientras tanto queda pendiente y gana al mezclar.
  const unsub = useBrio.subscribe((s, prev) => {
    if (aplicandoRemoto) return;
    const a = snapshot(prev), b = snapshot(s);
    let cambio = false;
    const marcar = (k: string) => {
      if (seMezcla(k) && !pendientes.has(k)) bases[k] = a.get(k) ?? null;
      pendientes.add(k);
      cambio = true;
    };
    for (const [k, v] of b) if (JSON.stringify(a.get(k)) !== JSON.stringify(v)) marcar(k);
    for (const k of a.keys()) if (!b.has(k)) marcar(k);
    if (cambio) { guardarBases(); guardarPendientes(); useSync.setState({ estado: "pendiente" }); programar(); }
  });

  desuscribir = unsub;

  // Mientras se baja no se sube nada: si no, la mezcla podría pisar con lo remoto viejo algo que se acaba de subir.
  ocupado = true;
  try {
    await bajarYMezclar(uid);
    useSync.setState({ estado: pendientes.size ? "pendiente" : "ok", ultima: Date.now() });
  } catch {
    useSync.setState({ estado: navigator.onLine ? "error" : "pendiente" });
  } finally {
    ocupado = false;
  }
  if (usuario !== uid) return; // se cerró sesión mientras bajaba

  const alVolver = async () => {
    if (document.visibilityState !== "visible" || !usuario || ocupado) return;
    await flush();
    if (ocupado) return;
    ocupado = true;
    try { await bajarYMezclar(usuario); useSync.setState({ estado: pendientes.size ? "pendiente" : "ok", ultima: Date.now() }); } catch { /* sin red */ }
    finally { ocupado = false; }
    if (pendientes.size) programar();
  };
  const enLinea = () => programar(100);
  document.addEventListener("visibilitychange", alVolver);
  window.addEventListener("online", enLinea);
  desuscribir = () => { unsub(); document.removeEventListener("visibilitychange", alVolver); window.removeEventListener("online", enLinea); };

  programar(100);
}

export function detenerSync() {
  desuscribir?.();
  desuscribir = null;
  usuario = null;
  if (timer) clearTimeout(timer);
}

function limpiarDispositivo() {
  pendientes = new Set();
  bases = {};
  guardarBases();
  guardarPendientes();
  escribir(K_USUARIO, null);
  aplicandoRemoto = true;
  useBrio.getState().reset();
  aplicandoRemoto = false;
  useSync.setState({ estado: "sin-cuenta", ultima: null });
}

/** Elimina la cuenta y todos sus datos de la nube, y limpia este dispositivo. */
export async function eliminarCuenta() {
  detenerSync();
  const { error } = await supabase.rpc("eliminar_mi_cuenta");
  if (error) throw error;
  await supabase.auth.signOut({ scope: "local" }).catch(() => {});
  limpiarDispositivo();
}

/** Sube lo pendiente, cierra sesión y limpia este dispositivo (los datos quedan en la nube). */
export async function cerrarSesion() {
  try { await flush(); } catch { /* lo intentamos */ }
  detenerSync();
  await supabase.auth.signOut({ scope: "local" }); // solo este dispositivo: los demás siguen con su sesión
  limpiarDispositivo();
}
