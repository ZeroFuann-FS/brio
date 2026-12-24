/**
 * Mezcla de tres vías para sincronizar: `base` es lo último que el dispositivo y la nube tuvieron igual.
 * Lo que cambió solo en un lado se respeta; si los dos cambiaron lo mismo, gana lo local.
 */
type Obj = Record<string, unknown>;
const esObj = (x: unknown): x is Obj => typeof x === "object" && x !== null && !Array.isArray(x);

/** Igualdad sin importar el orden de las claves (Postgres las reordena al guardar jsonb). */
export function igual(a: unknown, b: unknown): boolean {
  if (a === b) return true;
  if (Array.isArray(a) && Array.isArray(b)) return a.length === b.length && a.every((x, i) => igual(x, b[i]));
  if (esObj(a) && esObj(b)) return [...new Set([...Object.keys(a), ...Object.keys(b)])].every((k) => igual(a[k], b[k]));
  return false;
}

/** Lista con ids únicos → mapa por id; null si no lo es (esas listas se tratan como un solo valor). */
function porId(x: unknown): Map<string, unknown> | null {
  if (!Array.isArray(x)) return null;
  const m = new Map<string, unknown>();
  for (const e of x) {
    if (!esObj(e) || typeof e.id !== "string" || m.has(e.id)) return null;
    m.set(e.id, e);
  }
  return m;
}

export function mezclar(base: unknown, local: unknown, remoto: unknown): unknown {
  if (igual(local, remoto) || igual(base, remoto)) return local;
  if (igual(base, local)) return remoto;
  if (local === undefined || remoto === undefined) return local ?? remoto; // uno lo borró y el otro lo editó: se conserva
  if (esObj(local) && esObj(remoto)) {
    const b = esObj(base) ? base : {};
    const r: Obj = {};
    for (const k of new Set([...Object.keys(local), ...Object.keys(remoto)])) {
      const v = mezclar(b[k], local[k], remoto[k]);
      if (v !== undefined) r[k] = v;
    }
    return r;
  }
  const l = porId(local), n = porId(remoto);
  if (l && n) {
    const b = porId(base) ?? new Map<string, unknown>();
    return [...new Set([...l.keys(), ...n.keys()])].map((id) => mezclar(b.get(id), l.get(id), n.get(id))).filter((x) => x !== undefined);
  }
  return local;
}
