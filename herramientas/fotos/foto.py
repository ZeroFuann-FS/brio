"""Pone una foto de Wikimedia Commons a un alimento (a) o receta (r) de Brío y actualiza su crédito.

Uso:  python3 herramientas/fotos/foto.py <id> <a|r> "<Archivo en Commons.jpg>" [gravedad]
      python3 herramientas/fotos/foto.py --ids   (solo regenera src/data/fotos-ids.ts)
      python3 herramientas/fotos/foto.py <id> a --off <código de barras> [gravedad]   (empaque de Open Food Facts)
      gravedad = center (por defecto), north, south, east, west… (de dónde recortar el cuadrado)
                 o «contener»: la foto completa sobre fondo blanco (empaques anchos como barras)

Guarda public/fotos/<tipo>/<id>.webp (320×320), crea o reemplaza su entrada en src/data/creditos.ts
y regenera src/data/fotos-ids.ts (la lista corta que usa la app al abrir).
Solo acepta licencias libres (CC0, CC BY, CC BY-SA, dominio público).
"""
import html, json, re, subprocess, sys, tempfile, time, urllib.parse, urllib.request
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[2]
CREDITOS = RAIZ / "src/data/creditos.ts"
IDS = RAIZ / "src/data/fotos-ids.ts"
UA = {"User-Agent": "BrioFotos/1.0 (github.com/ZeroFuann-FS)"}
LIBRES = re.compile(r"^(CC0|CC BY(-SA)? [\d.]+|Public domain|No restrictions)", re.I)


def get(url: str) -> bytes:
    for intento in range(6):
        try:
            return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30).read()
        except urllib.error.HTTPError as e:
            if e.code != 429:
                raise
            time.sleep(10 * (intento + 1))
    raise SystemExit("Wikimedia sigue respondiendo 429; intenta en un rato")


def info(titulo: str) -> dict:
    q = urllib.parse.urlencode({"action": "query", "format": "json", "titles": f"File:{titulo}",
                                "prop": "imageinfo", "iiprop": "url|extmetadata", "iiurlwidth": 800})
    pagina = next(iter(json.loads(get(f"https://commons.wikimedia.org/w/api.php?{q}"))["query"]["pages"].values()))
    if "imageinfo" not in pagina:
        raise SystemExit(f"No existe en Commons: {titulo}")
    return pagina["imageinfo"][0]


def limpiar(texto: str) -> str:
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", "", texto))).strip()


def escribir_ids(ts: str) -> None:
    """Escribe la lista de qué alimentos y recetas tienen foto propia (sin los créditos, que pesan 100 KB)."""
    pares = re.findall(r'"id": "([^"]+)",\n  "tipo": "(a|r)"', ts)
    lista = lambda t: json.dumps(sorted({i for i, x in pares if x == t}), ensure_ascii=False)
    IDS.write_text("/** Generado por herramientas/fotos/foto.py: qué alimentos y recetas tienen foto propia en public/fotos. */\n"
                   f"export const FOTOS_ALIMENTOS = new Set<string>({lista('a')});\n"
                   f"export const FOTOS_RECETAS = new Set<string>({lista('r')});\n")


def main() -> None:
    if sys.argv[1:] == ["--ids"]:
        escribir_ids(CREDITOS.read_text())
        return
    if len(sys.argv) < 4 or sys.argv[2] not in ("a", "r"):
        raise SystemExit(__doc__)
    ident, tipo, titulo = sys.argv[1:4]
    gravedad = sys.argv[4] if len(sys.argv) > 4 else "center"
    if titulo == "--off":
        # Fotos de producto de Open Food Facts: CC BY-SA 3.0, de sus colaboradores
        codigo = sys.argv[4]
        gravedad = sys.argv[5] if len(sys.argv) > 5 else "center"
        prod = json.loads(get(f"https://world.openfoodfacts.org/api/v2/product/{codigo}.json?fields=image_front_url,product_name"))["product"]
        if not prod.get("image_front_url"):
            raise SystemExit(f"Sin foto en Open Food Facts: {codigo}")
        ii = {"thumburl": prod["image_front_url"], "descriptionurl": f"https://world.openfoodfacts.org/product/{codigo}"}
        titulo, licencia, autor = f"{prod.get('product_name') or ident} (Open Food Facts)", "CC BY-SA 3.0", "Colaboradores de Open Food Facts"
    else:
        ii = info(titulo)
        meta = ii.get("extmetadata", {})
        licencia = limpiar(meta.get("LicenseShortName", {}).get("value", ""))
        if not LIBRES.match(licencia):
            raise SystemExit(f"Licencia no libre o desconocida: {licencia!r}")
        autor = limpiar(meta.get("Artist", {}).get("value", "")) or "Desconocido"

    destino = RAIZ / f"public/fotos/{tipo}/{ident}.webp"
    with tempfile.NamedTemporaryFile(suffix=".jpg") as tmp:
        tmp.write(get(ii["thumburl"]))
        tmp.flush()
        ajuste = (["-resize", "300x300", "-background", "white", "-gravity", "center"] if gravedad == "contener"
                  else ["-resize", "320x320^", "-gravity", gravedad])
        subprocess.run(["magick", tmp.name, "-auto-orient", *ajuste, "-extent", "320x320", "-strip", "-quality", "80",
                        str(destino)], check=True)

    credito = {"id": ident, "tipo": tipo, "titulo": titulo, "autor": autor, "licencia": licencia,
               "pagina": ii["descriptionurl"]}
    bloque = json.dumps(credito, ensure_ascii=False, indent=1).replace("\n", "\n ")
    ts = CREDITOS.read_text()
    patron = re.compile(r' \{\n  "id": ' + re.escape(json.dumps(ident)) + r',\n  "tipo": "' + tipo + r'",.*?\n \}', re.S)
    if patron.search(ts):
        ts = patron.sub(lambda _: " " + bloque, ts, count=1)
    else:
        fin = ts.rindex("\n];")
        ts = ts[:fin] + ",\n " + bloque + ts[fin:]
    CREDITOS.write_text(ts)
    escribir_ids(ts)
    print(f"{ident}: {titulo} · {licencia} · {autor}")


if __name__ == "__main__":
    main()
