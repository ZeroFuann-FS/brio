/**
 * Base de alimentos genéricos (valores por 100 g).
 * Fuente de referencia: USDA FoodData Central (dominio público), adaptado a porciones mexicanas.
 * Los platillos preparados son estimaciones promedio de recetas caseras.
 */
export interface Porcion { t: string; g: number }
export interface Alimento {
  id: string;
  n: string;          // nombre
  cat: string;        // categoría
  kcal: number; p: number; c: number; g: number; // por 100 g
  por: Porcion[];     // porciones comunes
  alias?: string;     // palabras extra para la búsqueda
  img?: string;       // foto del producto (marcas)
  codigo?: string;    // código de barras
  fuente?: "base" | "marca" | "comunidad";
  /** Platillo casero: ingredientes de UNA porción [id, gramos]; sus valores se calculan de aquí y se pueden editar al registrar. */
  ing?: [string, number][];
}

const A = (id: string, n: string, cat: string, kcal: number, p: number, c: number, g: number, por: Porcion[], alias?: string): Alimento =>
  ({ id, n, cat, kcal, p, c, g, por, alias });
/** Casero armado con ingredientes: kcal y macros se calculan al final del archivo. */
const C = (id: string, n: string, cat: string, porcion: string, ing: [string, number][], alias?: string): Alimento =>
  ({ id, n, cat, kcal: 0, p: 0, c: 0, g: 0, por: [{ t: porcion, g: 0 }], alias, ing });

export const ALIMENTOS: Alimento[] = [
  // Huevo y lácteos
  A("huevo", "Huevo entero", "Huevo y lácteos", 143, 12.6, 0.7, 9.5, [{ t: "pieza", g: 50 }], "blanquillo"),
  A("clara", "Clara de huevo", "Huevo y lácteos", 52, 10.9, 0.7, 0.2, [{ t: "clara", g: 33 }]),
  A("leche-entera", "Leche entera", "Huevo y lácteos", 61, 3.2, 4.8, 3.3, [{ t: "taza", g: 244 }, { t: "vaso", g: 250 }]),
  A("leche-light", "Leche descremada o light", "Huevo y lácteos", 34, 3.4, 5, 0.1, [{ t: "taza", g: 245 }], "light deslactosada"),
  A("leche-polvo", "Leche descremada en polvo", "Huevo y lácteos", 362, 36, 52, 0.8, [{ t: "cucharada", g: 7 }]),
  A("yogur", "Yogur natural", "Huevo y lácteos", 61, 3.5, 4.7, 3.3, [{ t: "taza", g: 245 }, { t: "vasito", g: 125 }]),
  A("yogur-griego", "Yogur griego natural", "Huevo y lácteos", 59, 10.2, 3.6, 0.4, [{ t: "taza", g: 200 }, { t: "vasito", g: 150 }]),
  A("queso-panela", "Queso panela", "Huevo y lácteos", 240, 18, 3, 18, [{ t: "rebanada", g: 30 }]),
  A("queso-fresco", "Queso fresco", "Huevo y lácteos", 299, 18, 3, 24, [{ t: "rebanada", g: 30 }]),
  A("queso-oaxaca", "Queso Oaxaca", "Huevo y lácteos", 300, 22, 2, 23, [{ t: "porción", g: 30 }], "quesillo hebra"),
  A("queso-amarillo", "Queso amarillo", "Huevo y lácteos", 330, 18, 6, 26, [{ t: "rebanada", g: 18 }], "americano rebanadas kraft chester"),
  A("queso-chihuahua", "Queso manchego / Chihuahua", "Huevo y lácteos", 374, 21.6, 5.6, 29.7, [{ t: "rebanada", g: 30 }]),
  A("crema", "Crema", "Huevo y lácteos", 250, 2.4, 3.5, 25, [{ t: "cucharada", g: 15 }]),
  // Leches de marca: valores aproximados de su etiqueta (para el dato exacto, escanea el código de barras)
  A("leche-lala", "Leche Lala entera", "Huevo y lácteos", 62, 3.1, 4.8, 3.3, [{ t: "vaso", g: 250 }, { t: "taza", g: 240 }], "lala"),
  A("leche-lala-light", "Leche Lala light", "Huevo y lácteos", 46, 3.1, 4.9, 1.5, [{ t: "vaso", g: 250 }, { t: "taza", g: 240 }], "lala semidescremada deslactosada"),
  A("leche-lala-proteina", "Leche Lala con más proteína", "Huevo y lácteos", 52, 5, 4.6, 1.5, [{ t: "vaso", g: 250 }, { t: "taza", g: 240 }], "lala 100 proteina pro"),
  A("leche-nutrileche", "Nutri Leche entera", "Huevo y lácteos", 61, 2.8, 4.8, 3.3, [{ t: "vaso", g: 250 }, { t: "taza", g: 240 }], "nutrileche nutri"),
  A("leche-nutrileche-light", "Nutri Leche light", "Huevo y lácteos", 43, 2.8, 4.9, 1.3, [{ t: "vaso", g: 250 }, { t: "taza", g: 240 }], "nutrileche nutri"),
  A("leche-vaca-blanca", "Leche Vaca Blanca entera", "Huevo y lácteos", 60, 2.9, 4.7, 3.2, [{ t: "vaso", g: 250 }, { t: "taza", g: 240 }], "vacablanca"),
  A("leche-vaca-blanca-light", "Leche Vaca Blanca light", "Huevo y lácteos", 43, 2.9, 4.8, 1.3, [{ t: "vaso", g: 250 }, { t: "taza", g: 240 }], "vacablanca"),
  A("leche-lactilac", "Leche Lacti Lac entera", "Huevo y lácteos", 61, 3, 4.8, 3.3, [{ t: "vaso", g: 250 }, { t: "taza", g: 240 }], "lactilac"),
  A("leche-lactilac-light", "Leche Lacti Lac light", "Huevo y lácteos", 44, 3, 4.9, 1.4, [{ t: "vaso", g: 250 }, { t: "taza", g: 240 }], "lactilac"),
  A("requeson", "Requesón", "Huevo y lácteos", 98, 11, 3.4, 4.3, [{ t: "2 cucharadas", g: 40 }]),

  // Carnes, pollo y pescado
  A("pechuga-cocida", "Pechuga de pollo", "Carnes y pescado", 165, 31, 0, 3.6, [{ t: "porción", g: 125 }, { t: "½ pechuga", g: 190 }, { t: "pechuga entera", g: 380 }], "pollo asado air fryer polleria"),
  A("pollo-rostizado", "Pollo rostizado o asado (con piel)", "Carnes y pescado", 239, 27.3, 0, 13.6, [{ t: "¼ de pollo", g: 200 }, { t: "½ pollo", g: 400 }, { t: "pierna con muslo", g: 150 }], "polleria rosticeria pollo asado al carbon"),
  A("pechuga-cruda", "Pechuga de pollo cruda", "Carnes y pescado", 120, 22.5, 0, 2.6, [{ t: "porción", g: 150 }], "pollo"),
  A("muslo", "Pierna y muslo de pollo", "Carnes y pescado", 179, 24.8, 0, 8.2, [{ t: "pieza", g: 90 }], "pierna pollo"),
  A("bistec", "Bistec de res", "Carnes y pescado", 190, 29, 0, 8, [{ t: "porción", g: 100 }], "carne asada res"),
  A("molida-80", "Carne molida de res (con más grasa)", "Carnes y pescado", 254, 26, 0, 17, [{ t: "porción", g: 100 }]),
  A("molida-90", "Carne molida de res", "Carnes y pescado", 230, 26, 0, 14, [{ t: "porción", g: 100 }]),
  A("lomo-cerdo", "Lomo de cerdo cocido", "Carnes y pescado", 200, 27, 0, 9, [{ t: "porción", g: 100 }]),
  A("chuleta", "Chuleta de cerdo", "Carnes y pescado", 231, 26, 0, 13, [{ t: "pieza", g: 120 }]),
  A("carne-asar", "Carne para asar (diezmillo o aguayón)", "Carnes y pescado", 220, 28, 0, 12, [{ t: "porción", g: 120 }], "arrachera asada"),
  A("milanesa-res", "Milanesa de res (sin empanizar)", "Carnes y pescado", 200, 30, 0, 8, [{ t: "pieza", g: 110 }]),
  A("milanesa-pollo", "Milanesa de pollo (sin empanizar)", "Carnes y pescado", 165, 31, 0, 3.6, [{ t: "pieza", g: 120 }], "pechuga aplanada"),
  A("jamon-pavo", "Jamón de pavo", "Carnes y pescado", 110, 17, 2, 3.5, [{ t: "rebanada", g: 20 }]),
  A("jamon-cerdo", "Jamón de cerdo", "Carnes y pescado", 145, 18, 2, 7, [{ t: "rebanada", g: 20 }], "jamon virginia"),
  A("salchicha-pavo", "Salchicha de pavo", "Carnes y pescado", 220, 12, 4, 17, [{ t: "pieza", g: 45 }]),
  A("chorizo", "Chorizo", "Carnes y pescado", 455, 24, 2, 38, [{ t: "porción", g: 40 }]),
  A("longaniza", "Longaniza", "Carnes y pescado", 400, 18, 2, 35, [{ t: "porción", g: 40 }, { t: "tramo", g: 80 }], "longanisa embutido cerdo"),
  A("tocino", "Tocino frito", "Carnes y pescado", 541, 37, 1.4, 42, [{ t: "rebanada", g: 8 }], "bacon tocineta"),
  A("atun-agua", "Atún en lata (en agua)", "Carnes y pescado", 116, 25.5, 0, 0.8, [{ t: "lata", g: 100 }], "lata mar alta dolores"),
  A("atun-aceite", "Atún en lata (en aceite)", "Carnes y pescado", 198, 29, 0, 8.2, [{ t: "lata", g: 100 }]),
  A("sardina", "Sardinas en lata (en tomate)", "Carnes y pescado", 186, 16.4, 0.7, 12.5, [{ t: "porción", g: 100 }]),
  A("tilapia", "Filete de pescado (tilapia o basa)", "Carnes y pescado", 128, 26, 0, 2.7, [{ t: "filete", g: 120 }], "mojarra"),
  A("camaron", "Camarón cocido", "Carnes y pescado", 99, 24, 0.2, 0.3, [{ t: "porción", g: 100 }]),
  A("carnitas", "Carnitas", "Carnes y pescado", 320, 27, 0, 23, [{ t: "porción", g: 100 }]),
  A("pastor", "Carne al pastor", "Carnes y pescado", 250, 22, 4, 16, [{ t: "porción", g: 100 }]),

  // Leguminosas
  A("frijol-negro", "Frijol negro de olla (lo cueces tú)", "Leguminosas", 132, 8.9, 23.7, 0.5, [{ t: "½ taza", g: 86 }, { t: "taza", g: 172 }], "frijoles de la olla"),
  A("frijol-bayo", "Frijol bayo o pinto de olla", "Leguminosas", 143, 9, 26, 0.7, [{ t: "½ taza", g: 86 }]),
  A("refritos", "Frijoles refritos de bolsa", "Leguminosas", 120, 5.5, 15, 4, [{ t: "½ taza", g: 120 }, { t: "cucharada", g: 30 }]),
  A("frijol-lata", "Frijoles enteros en lata", "Leguminosas", 91, 6, 16, 0.4, [{ t: "½ taza", g: 120 }, { t: "lata", g: 400 }], "negros bayos"),
  A("lentejas", "Lentejas", "Leguminosas", 116, 9, 20, 0.4, [{ t: "½ taza", g: 99 }]),
  A("garbanzos", "Garbanzos", "Leguminosas", 164, 8.9, 27.4, 2.6, [{ t: "½ taza", g: 82 }]),

  // Tortillas, panes y cereales
  A("tortilla-maiz", "Tortilla de maíz (tortillería)", "Tortillas y cereales", 218, 5.7, 44.6, 2.9, [{ t: "pieza", g: 30 }]),
  A("tortilla-harina", "Tortilla de harina", "Tortillas y cereales", 304, 8.2, 49.4, 8, [{ t: "pieza", g: 45 }]),
  A("tostada-horneada", "Tostadas horneadas (paquete)", "Tortillas y cereales", 400, 9, 74, 7, [{ t: "pieza", g: 12 }], "trita sanissimo"),
  A("tostada-frita", "Tostada frita", "Tortillas y cereales", 480, 7, 62, 23, [{ t: "pieza", g: 14 }]),
  A("pan-integral", "Pan integral de caja", "Tortillas y cereales", 247, 13, 41, 3.4, [{ t: "rebanada", g: 28 }], "bimbo"),
  A("pan-blanco", "Pan blanco de caja", "Tortillas y cereales", 266, 8.9, 49, 3.3, [{ t: "rebanada", g: 25 }]),
  // Bimbo: por 100 g, de etiquetas (bimbo.com.mx, Open Food Facts y FatSecret); lo marcado «aprox.» es estimado.
  A("bimbo-tostado", "Pan tostado clásico (Bimbo)", "Tortillas y cereales", 401, 11, 72.2, 7.6, [{ t: "rebanada", g: 15 }], "tostada pan de caja crujiente"),
  A("bimbo-tostado-integral", "Pan tostado integral (Bimbo)", "Tortillas y cereales", 387, 11.6, 72.6, 5.6, [{ t: "rebanada", g: 15.5 }], "crujiente"), // macros aprox.
  A("bimbo-tostado-doble-fibra", "Pan tostado doble fibra (Bimbo)", "Tortillas y cereales", 375, 13.4, 61.3, 8.4, [{ t: "rebanada", g: 18.7 }], "crujiente"),
  A("bimbo-tostado-cero", "Pan tostado Cero Cero (Bimbo)", "Tortillas y cereales", 343, 15.8, 65, 2.2, [{ t: "porción", g: 30 }], "0% crujiente sin azucar"),
  A("bimbo-blanco", "Pan blanco (Bimbo)", "Tortillas y cereales", 238, 8, 45.9, 2.5, [{ t: "rebanada", g: 31 }, { t: "rebanada chica", g: 25 }], "molde sandwich"),
  A("bimbo-integral", "Pan integral (Bimbo)", "Tortillas y cereales", 226, 10.3, 39.3, 3.1, [{ t: "rebanada", g: 31 }], "molde sandwich"),
  A("bimbo-natural", "Pan Natural de caja (Bimbo)", "Tortillas y cereales", 250, 10.2, 46.4, 2.6, [{ t: "rebanada", g: 28 }], "blanco molde sandwich"),
  A("bimbo-cero", "Pan Cero Cero (Bimbo)", "Tortillas y cereales", 203, 10.7, 36.9, 1.7, [{ t: "rebanada", g: 28 }], "0% integral sin azucar sandwich"),
  A("bimbo-cero-multigrano", "Pan Cero Cero multigrano (Bimbo)", "Tortillas y cereales", 274, 15, 49.7, 1.7, [{ t: "rebanada", g: 28 }], "0% sin azucar sandwich proteina"), // aprox.
  A("bimbo-doble-fibra", "Pan doble fibra (Bimbo)", "Tortillas y cereales", 244, 9.5, 38.1, 3.2, [{ t: "rebanada", g: 31.5 }], "integral sandwich"),
  A("bimbo-artesano", "Pan Artesano (Bimbo)", "Tortillas y cereales", 273, 9, 51, 3, [{ t: "rebanada", g: 31.5 }], "masa madre sandwich"),
  A("bimbo-protein-blanco", "Pan Protein blanco (Bimbo)", "Tortillas y cereales", 266, 21.3, 39.9, 2.4, [{ t: "rebanada", g: 25 }], "proteina proteico sandwich"), // macros aprox.
  A("bimbo-protein-integral", "Pan Protein integral (Bimbo)", "Tortillas y cereales", 254, 21.6, 35.6, 2.8, [{ t: "rebanada", g: 25 }], "proteina proteico sandwich"),
  A("bimbo-protein-plano", "Pan plano Protein (Bimbo)", "Tortillas y cereales", 268, 21.4, 39.6, 2.6, [{ t: "pieza", g: 50 }], "proteina proteico"),
  A("bimbo-medias-noches", "Medias noches (Bimbo)", "Tortillas y cereales", 261, 9, 48.5, 3.4, [{ t: "pieza", g: 42.5 }], "medianoche media noche pan para hot dog jochos"),
  A("bimbo-medias-noches-brioche", "Medias noches brioche (Bimbo)", "Tortillas y cereales", 263, 9.6, 46.3, 4.6, [{ t: "pieza", g: 48 }], "medianoche media noche pan para hot dog"),
  A("bimbo-medias-noches-parrilleras", "Medias noches parrilleras (Bimbo)", "Tortillas y cereales", 262, 8.7, 48.4, 3.7, [{ t: "pieza", g: 66 }], "medianoche media noche pan para hot dog grande"),
  A("bimbo-bimbollos", "Bimbollos (Bimbo)", "Tortillas y cereales", 270, 9.5, 47.3, 4.8, [{ t: "pieza", g: 56 }], "pan para hamburguesa bollo"), // peso aprox.
  A("bimbo-bimbollos-parrilleros", "Bimbollos parrilleros (Bimbo)", "Tortillas y cereales", 262, 8.2, 48.2, 3.6, [{ t: "pieza", g: 97.5 }], "pan para hamburguesa bollo grande"),
  A("bimbo-bollos-artesano", "Bollos Artesano (Bimbo)", "Tortillas y cereales", 266, 7.5, 51.3, 3.1, [{ t: "pieza", g: 80 }], "pan para hamburguesa bollo"),
  A("bimbo-bagel", "Bagel original (Bimbo)", "Tortillas y cereales", 267, 10.9, 53, 1.2, [{ t: "pieza", g: 91.5 }], "rosca pan"),
  A("bimbo-cuernito", "Cuernito rebanado (Bimbo)", "Tortillas y cereales", 331, 7.2, 37.7, 16.8, [{ t: "pieza", g: 50 }], "croissant cuernos"),
  A("bimbo-molido", "Pan molido clásico (Bimbo)", "Tortillas y cereales", 427, 13.7, 79.4, 6.1, [{ t: "porción", g: 30 }], "empanizar empanizador"),
  A("bimbo-molido-cero", "Pan molido Cero Cero (Bimbo)", "Tortillas y cereales", 291, 11.7, 57.3, 1.7, [{ t: "porción", g: 30 }], "empanizar empanizador 0%"),
  A("bolillo", "Bolillo / telera", "Tortillas y cereales", 270, 9, 53, 2.5, [{ t: "pieza", g: 70 }]),
  A("pan-dulce", "Pan dulce (concha)", "Tortillas y cereales", 380, 7, 55, 14, [{ t: "pieza", g: 80 }]),
  A("arroz-blanco", "Arroz blanco cocido", "Tortillas y cereales", 130, 2.7, 28, 0.3, [{ t: "taza", g: 158 }, { t: "½ taza", g: 79 }]),
  A("arroz-rojo", "Arroz rojo (a la mexicana)", "Tortillas y cereales", 150, 2.8, 27, 3.5, [{ t: "taza", g: 160 }, { t: "½ taza", g: 80 }]),
  A("avena", "Avena en hojuelas (cruda)", "Tortillas y cereales", 389, 16.9, 66, 6.9, [{ t: "½ taza", g: 40 }]),
  A("pasta", "Pasta cocida", "Tortillas y cereales", 158, 5.8, 31, 0.9, [{ t: "taza", g: 140 }], "espagueti"),
  A("sopa-fideo", "Sopa de fideo", "Tortillas y cereales", 60, 1.5, 9, 2, [{ t: "plato", g: 250 }]),
  A("papa", "Papa cocida", "Tortillas y cereales", 87, 1.9, 20, 0.1, [{ t: "pieza mediana", g: 150 }]),
  A("papa-airfryer", "Papa en air fryer", "Tortillas y cereales", 110, 2.5, 21, 2, [{ t: "pieza mediana", g: 150 }]),
  A("papas-fritas", "Papas fritas", "Tortillas y cereales", 312, 3.4, 41, 15, [{ t: "porción", g: 100 }]),
  A("camote", "Camote cocido", "Tortillas y cereales", 90, 2, 21, 0.2, [{ t: "pieza", g: 130 }]),
  A("granola", "Granola", "Tortillas y cereales", 471, 10, 64, 20, [{ t: "¼ taza", g: 30 }]),
  A("cereal", "Cereal de hojuelas de maíz", "Tortillas y cereales", 357, 7.5, 84, 0.4, [{ t: "taza", g: 30 }], "corn flakes"),
  A("marias", "Galletas Marías", "Tortillas y cereales", 435, 7, 74, 12, [{ t: "pieza", g: 6 }]),
  A("elote", "Elote cocido", "Tortillas y cereales", 96, 3.4, 21, 1.5, [{ t: "pieza", g: 100 }, { t: "vaso de esquite", g: 150 }], "maíz esquite"),
  A("palomitas", "Palomitas naturales", "Tortillas y cereales", 387, 13, 78, 4.5, [{ t: "taza", g: 8 }]),

  // Frutas
  A("platano", "Plátano", "Frutas", 89, 1.1, 22.8, 0.3, [{ t: "pieza", g: 118 }], "banana"),
  A("platano-macho", "Plátano macho (crudo)", "Frutas", 122, 1.3, 31.9, 0.4, [{ t: "pieza", g: 200 }, { t: "½ pieza", g: 100 }], "platano macho maduro asado plantain"),
  A("manzana", "Manzana", "Frutas", 52, 0.3, 13.8, 0.2, [{ t: "pieza", g: 180 }]),
  A("naranja", "Naranja", "Frutas", 47, 0.9, 11.8, 0.1, [{ t: "pieza", g: 130 }]),
  A("papaya", "Papaya", "Frutas", 43, 0.5, 10.8, 0.3, [{ t: "taza", g: 145 }]),
  A("mango", "Mango", "Frutas", 60, 0.8, 15, 0.4, [{ t: "pieza", g: 200 }]),
  A("sandia", "Sandía", "Frutas", 30, 0.6, 7.6, 0.2, [{ t: "taza", g: 152 }]),
  A("pina", "Piña", "Frutas", 50, 0.5, 13, 0.1, [{ t: "taza", g: 165 }]),
  A("fresas", "Fresas", "Frutas", 32, 0.7, 7.7, 0.3, [{ t: "taza", g: 150 }]),
  A("uvas", "Uvas", "Frutas", 69, 0.7, 18, 0.2, [{ t: "taza", g: 150 }]),
  A("guayaba", "Guayaba", "Frutas", 68, 2.6, 14.3, 1, [{ t: "pieza", g: 55 }]),
  A("melon", "Melón", "Frutas", 34, 0.8, 8.2, 0.2, [{ t: "taza", g: 160 }]),
  A("mandarina", "Mandarina", "Frutas", 53, 0.8, 13.3, 0.3, [{ t: "pieza", g: 88 }]),
  A("toronja", "Toronja", "Frutas", 42, 0.8, 10.7, 0.1, [{ t: "½ pieza", g: 120 }]),
  A("pera", "Pera", "Frutas", 57, 0.4, 15.2, 0.1, [{ t: "pieza", g: 180 }]),
  A("durazno", "Durazno", "Frutas", 39, 0.9, 9.5, 0.3, [{ t: "pieza", g: 150 }]),
  A("kiwi", "Kiwi", "Frutas", 61, 1.1, 14.7, 0.5, [{ t: "pieza", g: 75 }]),
  A("tuna", "Tuna", "Frutas", 41, 0.7, 9.6, 0.5, [{ t: "pieza", g: 100 }], "nopal fruta"),
  A("ciruela", "Ciruela", "Frutas", 46, 0.7, 11.4, 0.3, [{ t: "pieza", g: 66 }]),
  A("zarzamora", "Zarzamora", "Frutas", 43, 1.4, 9.6, 0.5, [{ t: "taza", g: 144 }], "moras"),
  A("arandanos", "Arándanos", "Frutas", 57, 0.7, 14.5, 0.3, [{ t: "taza", g: 148 }, { t: "puño", g: 40 }], "arandano blueberries blueberry mora azul moras"),
  A("arandanos-secos", "Arándanos deshidratados", "Frutas", 308, 0.2, 82.4, 1.4, [{ t: "cucharada", g: 10 }, { t: "¼ de taza", g: 40 }], "arandano rojo cranberries seco pasas"),
  A("mamey", "Mamey", "Frutas", 124, 1.5, 32, 0.5, [{ t: "½ pieza", g: 170 }]),
  A("aguacate", "Aguacate", "Frutas", 160, 2, 8.5, 14.7, [{ t: "¼ pieza", g: 50 }, { t: "pieza", g: 200 }]),
  A("limon", "Limón", "Frutas", 29, 1.1, 9.3, 0.3, [{ t: "pieza", g: 60 }]),

  // Verduras
  A("jitomate", "Jitomate", "Verduras", 18, 0.9, 3.9, 0.2, [{ t: "pieza", g: 120 }], "tomate rojo"),
  A("cebolla", "Cebolla", "Verduras", 40, 1.1, 9.3, 0.1, [{ t: "¼ pieza", g: 30 }]),
  A("serrano", "Chile serrano", "Verduras", 32, 1.7, 6.7, 0.4, [{ t: "pieza", g: 6 }]),
  A("jalapeno", "Chile jalapeño", "Verduras", 29, 0.9, 6.5, 0.4, [{ t: "pieza", g: 14 }]),
  A("chiles-vinagre", "Chiles en vinagre", "Verduras", 27, 0.9, 4.7, 0.9, [{ t: "pieza", g: 20 }, { t: "cucharada de rajas", g: 15 }], "chiles en escabeche jalapenos en vinagre rajas lata costena"),
  A("lechuga", "Lechuga", "Verduras", 15, 1.4, 2.9, 0.2, [{ t: "taza", g: 47 }]),
  A("pepino", "Pepino", "Verduras", 15, 0.7, 3.6, 0.1, [{ t: "taza", g: 104 }]),
  A("zanahoria", "Zanahoria", "Verduras", 41, 0.9, 9.6, 0.2, [{ t: "pieza", g: 60 }]),
  A("calabacita", "Calabacita", "Verduras", 15, 1.1, 2.7, 0.4, [{ t: "taza", g: 180 }]),
  A("brocoli", "Brócoli", "Verduras", 35, 2.4, 7.2, 0.4, [{ t: "taza", g: 156 }]),
  A("nopales", "Nopales", "Verduras", 15, 1.3, 3.3, 0.1, [{ t: "taza", g: 149 }]),
  A("espinaca", "Espinaca", "Verduras", 23, 2.9, 3.6, 0.4, [{ t: "taza", g: 30 }]),
  A("champinones", "Champiñones", "Verduras", 22, 3.1, 3.3, 0.3, [{ t: "taza", g: 70 }]),
  A("ejotes", "Ejotes", "Verduras", 35, 1.9, 7.9, 0.3, [{ t: "taza", g: 125 }]),
  A("chayote", "Chayote", "Verduras", 19, 0.8, 4.5, 0.1, [{ t: "taza", g: 130 }]),
  A("coliflor", "Coliflor", "Verduras", 25, 1.9, 5, 0.3, [{ t: "taza", g: 110 }]),
  A("pimiento", "Pimiento morrón", "Verduras", 26, 1, 6, 0.3, [{ t: "pieza", g: 120 }]),
  A("poblano", "Chile poblano", "Verduras", 20, 0.9, 4.6, 0.2, [{ t: "pieza", g: 100 }], "rajas"),
  A("tomate-verde", "Tomate verde", "Verduras", 32, 1, 5.8, 1, [{ t: "pieza", g: 35 }], "tomatillo"),
  A("jicama", "Jícama", "Verduras", 38, 0.7, 8.8, 0.1, [{ t: "taza", g: 130 }]),
  A("col", "Col / repollo", "Verduras", 25, 1.3, 5.8, 0.1, [{ t: "taza", g: 70 }]),
  A("betabel", "Betabel", "Verduras", 43, 1.6, 9.6, 0.2, [{ t: "pieza", g: 80 }]),
  A("pico-gallo", "Pico de gallo", "Verduras", 20, 0.8, 4.4, 0.2, [{ t: "½ taza", g: 80 }]),
  A("salsa-verde", "Salsa verde", "Verduras", 33, 1, 6, 0.6, [{ t: "2 cucharadas", g: 30 }]),
  A("salsa-roja", "Salsa roja", "Verduras", 30, 1.3, 6, 0.3, [{ t: "2 cucharadas", g: 30 }]),

  // Grasas, semillas y otros
  A("aceite", "Aceite vegetal", "Grasas y otros", 884, 0, 0, 100, [{ t: "cucharadita", g: 4.5 }, { t: "cucharada", g: 13.5 }]),
  A("mantequilla", "Mantequilla", "Grasas y otros", 717, 0.9, 0.1, 81, [{ t: "cucharadita", g: 5 }]),
  A("mayonesa", "Mayonesa", "Grasas y otros", 680, 1, 0.6, 75, [{ t: "cucharada", g: 14 }]),
  A("crema-cacahuate", "Crema de cacahuate", "Grasas y otros", 588, 25, 20, 50, [{ t: "cucharada", g: 16 }]),
  A("cacahuates", "Cacahuates", "Grasas y otros", 567, 25.8, 16, 49, [{ t: "puño", g: 30 }]),
  A("almendras", "Almendras", "Grasas y otros", 579, 21, 22, 50, [{ t: "puño", g: 28 }]),
  A("nueces", "Nueces", "Grasas y otros", 654, 15, 14, 65, [{ t: "puño", g: 28 }]),
  A("amaranto", "Amaranto natural", "Grasas y otros", 374, 14, 65, 7, [{ t: "¼ taza", g: 15 }], "alegría"),
  A("chia", "Chía", "Grasas y otros", 486, 17, 42, 31, [{ t: "cucharada", g: 12 }]),
  A("azucar", "Azúcar", "Grasas y otros", 387, 0, 100, 0, [{ t: "cucharadita", g: 4 }]),
  A("miel", "Miel", "Grasas y otros", 304, 0.3, 82, 0, [{ t: "cucharada", g: 21 }]),
  A("chocolate", "Chocolate con leche", "Grasas y otros", 535, 7.6, 59, 30, [{ t: "barra", g: 43 }], "hershey"),

  // Bebidas
  A("cafe", "Café negro", "Bebidas", 1, 0.1, 0, 0, [{ t: "taza", g: 240 }]),
  A("refresco", "Refresco de cola", "Bebidas", 42, 0, 10.6, 0, [{ t: "lata", g: 355 }, { t: "botella 600 ml", g: 600 }], "coca"),
  A("jugo-naranja", "Jugo de naranja", "Bebidas", 45, 0.7, 10.4, 0.2, [{ t: "vaso", g: 250 }]),
  A("jugo-mandarina", "Jugo de mandarina (natural)", "Bebidas", 53, 0.5, 12.7, 0.2, [{ t: "vaso", g: 250 }, { t: "100 ml", g: 100 }, { t: "jugo de 1 mandarina", g: 45 }], "jugo natural mandarina exprimido"),
  A("jugo-limon", "Jugo de limón (natural)", "Bebidas", 25, 0.4, 8.4, 0.1, [{ t: "jugo de 1 limón", g: 40 }, { t: "100 ml", g: 100 }, { t: "cucharada", g: 15 }], "jugo natural limon exprimido limonada sin azucar"),
  A("cerveza", "Cerveza", "Bebidas", 43, 0.5, 3.6, 0, [{ t: "lata o botella", g: 355 }, { t: "media (vidrio)", g: 325 }, { t: "caguama", g: 940 }], "corona modelo victoria tecate indio alcohol chela"),
  A("cerveza-light", "Cerveza light", "Bebidas", 29, 0.2, 1.6, 0, [{ t: "lata o botella", g: 355 }], "ultra light alcohol chela"),
  A("michelada", "Michelada (cerveza con clamato)", "Bebidas", 45, 0.6, 5, 0.1, [{ t: "vaso", g: 500 }, { t: "litro", g: 1000 }], "chelada alcohol"),
  A("tequila", "Tequila, mezcal, ron, whisky o vodka", "Bebidas", 231, 0, 0, 0, [{ t: "caballito o shot", g: 42 }, { t: "trago doble", g: 84 }], "alcohol destilado mezcal ron whisky vodka brandy"),
  A("cuba", "Bebida preparada (cuba, paloma, tequila con refresco)", "Bebidas", 75, 0, 9, 0, [{ t: "vaso", g: 300 }], "cuba libre paloma charro negro alcohol"),
  A("vino", "Vino tinto o blanco", "Bebidas", 85, 0.1, 2.6, 0, [{ t: "copa", g: 150 }], "alcohol"),
  A("agua-jamaica", "Agua de jamaica con azúcar", "Bebidas", 40, 0, 10, 0, [{ t: "vaso", g: 250 }], "agua fresca"),
  A("chocomilk", "Leche con chocolate en polvo", "Bebidas", 85, 3.2, 12, 3, [{ t: "vaso", g: 250 }], "chocomilk"),
  // Licuados caseros: al registrarlos eliges la leche (marca, entera o light) y ajustas la fruta
  // Energizantes (por 100 ml). Valores de etiqueta o ficha de tienda; los marcados «aprox.» son estimados.
  A("monster", "Monster Energy", "Bebidas", 47, 0, 12, 0, [{ t: "lata 473 ml", g: 473 }], "energizante energetica bebida original clasica negra verde lata"),
  A("monster-mango-loco", "Monster Mango Loco", "Bebidas", 44, 0, 11, 0, [{ t: "lata 473 ml", g: 473 }], "energizante energetica bebida energy juice azul lata"),
  A("monster-ultra", "Monster Zero Ultra (blanca)", "Bebidas", 4, 0, 1, 0, [{ t: "lata 473 ml", g: 473 }], "energizante energetica bebida energy white sin azucar lata"),
  A("monster-ultra-paradise", "Monster Ultra Paradise", "Bebidas", 3, 0, 0.7, 0, [{ t: "lata 473 ml", g: 473 }], "energizante energetica bebida energy zero sin azucar lata"),
  A("red-bull", "Red Bull", "Bebidas", 45, 0, 11, 0, [{ t: "lata chica 250 ml", g: 250 }, { t: "lata mediana 355 ml", g: 355 }, { t: "lata grande 473 ml", g: 473 }], "energizante energetica bebida energy original clasico redbull lata"), // kcal aprox.
  A("red-bull-sin-azucar", "Red Bull sin azúcar", "Bebidas", 3, 0, 0, 0, [{ t: "lata chica 250 ml", g: 250 }, { t: "lata mediana 355 ml", g: 355 }, { t: "lata grande 473 ml", g: 473 }], "energizante energetica bebida energy sugarfree zero light redbull lata"),
  A("amper", "Amper Energy", "Bebidas", 30, 0, 7, 0, [{ t: "lata 473 ml", g: 473 }], "energizante energetica bebida original lata"),
  C("licuado-platano", "Licuado de plátano", "Bebidas", "vaso", [["leche-entera", 250], ["platano", 118]], "licuados banana smoothie"),
  C("licuado-fresa", "Licuado de fresa", "Bebidas", "vaso", [["leche-entera", 250], ["fresas", 150], ["azucar", 8]], "licuados fresas smoothie"),
  C("licuado-fresa-platano", "Licuado de fresa con plátano", "Bebidas", "vaso", [["leche-entera", 250], ["fresas", 75], ["platano", 59]], "licuados smoothie"),
  C("licuado-platano-avena-leche", "Licuado de plátano con avena", "Bebidas", "vaso", [["leche-entera", 250], ["platano", 118], ["avena", 30]], "licuados smoothie"),
  C("licuado-papaya", "Licuado de papaya", "Bebidas", "vaso", [["leche-entera", 250], ["papaya", 145], ["azucar", 4]], "licuados smoothie"),
  C("licuado-mamey", "Licuado de mamey", "Bebidas", "vaso", [["leche-entera", 250], ["mamey", 170]], "licuados smoothie"),

  // Platillos mexicanos (estimados)
  A("taco-bistec", "Taco de bistec", "Platillos", 200, 13, 17, 9, [{ t: "taco", g: 90 }], "tacos"),
  A("taco-pastor", "Taco al pastor", "Platillos", 200, 11, 18, 9, [{ t: "taco", g: 85 }], "tacos"),
  A("taco-carnitas", "Taco de carnitas", "Platillos", 233, 12, 17, 13, [{ t: "taco", g: 90 }], "tacos"),
  C("quesadilla", "Quesadilla de queso", "Platillos", "pieza", [["tortilla-maiz", 30], ["queso-oaxaca", 35], ["aceite", 2]]),
  A("enchilada-verde", "Enchilada verde de pollo", "Platillos", 170, 10, 14, 8, [{ t: "pieza", g: 110 }], "enchiladas"),
  A("enfrijolada", "Enfrijolada", "Platillos", 165, 7, 20, 6, [{ t: "pieza", g: 110 }]),
  A("chilaquiles", "Chilaquiles verdes", "Platillos", 180, 5, 20, 9, [{ t: "plato", g: 250 }]),
  C("huevos-mexicana", "Huevos a la mexicana", "Platillos", "porción (2 huevos)", [["huevo", 100], ["jitomate", 60], ["cebolla", 20], ["aceite", 5]]),
  // Huevos caseros: al registrarlos cambias cuántos huevos, el jamón, el aceite…
  C("huevos-jamon", "Huevos con jamón", "Platillos", "porción (2 huevos)", [["huevo", 100], ["jamon-pavo", 40], ["aceite", 5]], "huevo revuelto jamon"),
  C("huevos-salchicha", "Huevos con salchicha", "Platillos", "porción (2 huevos)", [["huevo", 100], ["salchicha-pavo", 45], ["aceite", 5]], "huevo revuelto salchicha"),
  C("huevos-chorizo", "Huevos con chorizo", "Platillos", "porción (2 huevos)", [["huevo", 100], ["chorizo", 30]], "huevo revuelto chorizo"),
  C("huevos-longaniza", "Huevos con longaniza", "Platillos", "porción (2 huevos)", [["huevo", 100], ["longaniza", 40]], "huevo revuelto longaniza longanisa"),
  C("huevos-tocino", "Huevos con tocino", "Platillos", "porción (2 huevos)", [["huevo", 100], ["tocino", 16]], "huevo revuelto tocino bacon"),
  C("huevos-revueltos", "Huevos revueltos", "Platillos", "porción (2 huevos)", [["huevo", 100], ["aceite", 5]], "huevo revuelto"),
  C("huevos-estrellados", "Huevos estrellados", "Platillos", "porción (2 huevos)", [["huevo", 100], ["aceite", 7]], "huevo estrellado frito fritos"),
  C("huevos-rancheros-casa", "Huevos rancheros", "Platillos", "porción (2 huevos)", [["huevo", 100], ["tortilla-maiz", 60], ["salsa-roja", 60], ["aceite", 7]], "huevo ranchero"),
  C("huevos-papa", "Huevos con papa", "Platillos", "porción (2 huevos)", [["huevo", 100], ["papa", 75], ["aceite", 5]], "huevo revuelto papa"),
  C("huevos-nopales", "Huevos con nopales", "Platillos", "porción (2 huevos)", [["huevo", 100], ["nopales", 75], ["aceite", 5]], "huevo revuelto nopal"),
  A("albondigas-caldillo", "Albóndigas en caldillo", "Platillos", 120, 8, 6, 7, [{ t: "plato (4 albóndigas)", g: 320 }, { t: "albóndiga con caldillo", g: 80 }], "albondiga"),
  A("albondigas", "Albóndigas de res (sin caldillo)", "Platillos", 200, 14, 6, 13, [{ t: "albóndiga", g: 40 }], "albondiga"),
  A("picadillo", "Picadillo de res con verduras", "Platillos", 150, 12, 6, 9, [{ t: "taza", g: 200 }]),
  A("tinga", "Tinga de pollo", "Platillos", 140, 14, 5, 7, [{ t: "taza", g: 180 }, { t: "tostada de tinga", g: 90 }], "tostada"),
  A("milanesa-empanizada", "Milanesa empanizada (pollo o res)", "Platillos", 250, 20, 13, 13, [{ t: "pieza", g: 150 }]),
  A("bistec-mexicana", "Bistec a la mexicana", "Platillos", 150, 17, 4, 7, [{ t: "porción", g: 200 }]),
  A("pollo-mole", "Pollo en mole", "Platillos", 180, 14, 8, 10, [{ t: "pieza con mole", g: 250 }]),
  A("chile-relleno", "Chile relleno capeado", "Platillos", 190, 8, 9, 13, [{ t: "pieza", g: 200 }]),
  A("flauta", "Flauta o taco dorado", "Platillos", 250, 10, 22, 13, [{ t: "pieza", g: 70 }], "tacos dorados"),
  A("sope", "Sope con frijol y queso", "Platillos", 230, 7, 28, 10, [{ t: "pieza", g: 110 }]),
  A("huarache", "Huarache con frijol, salsa, queso y crema", "Platillos", 215, 8, 26, 9, [{ t: "pieza", g: 220 }, { t: "½ huarache", g: 110 }], "huaraches guarache sencillo antojito"),
  A("huarache-carne", "Huarache con carne (bistec, pollo o chorizo)", "Platillos", 220, 12, 21, 10, [{ t: "pieza", g: 300 }, { t: "½ huarache", g: 150 }], "huaraches guarache bistec cecina costilla pollo chorizo"),
  A("gordita", "Gordita rellena", "Platillos", 240, 9, 27, 11, [{ t: "pieza", g: 130 }]),
  A("frijoles-charros", "Frijoles charros", "Platillos", 110, 6, 11, 4.5, [{ t: "taza", g: 250 }]),
  // Antojitos, comida de la calle y postres (estimados)
  A("empanada-queso", "Empanada de queso (frita)", "Platillos", 330, 9, 30, 19, [{ t: "pieza", g: 90 }], "empanadas quesillo"),
  A("empanada-carne", "Empanada de carne, pollo o picadillo (frita)", "Platillos", 300, 10, 28, 16, [{ t: "pieza", g: 100 }], "empanadas tinga"),
  A("empanada-horneada", "Empanada horneada (queso, pollo o carne)", "Platillos", 280, 9, 33, 12, [{ t: "pieza", g: 100 }], "empanadas al horno"),
  A("picada", "Picada veracruzana", "Platillos", 200, 6, 27, 8, [{ t: "pieza", g: 90 }], "picadas veracruz"),
  A("garnacha", "Garnacha", "Platillos", 230, 8, 22, 12, [{ t: "pieza", g: 70 }], "garnachas veracruz orizaba"),
  A("memela", "Memela", "Platillos", 220, 7, 28, 9, [{ t: "pieza", g: 120 }], "memelas tlacoyo"),
  A("molote", "Molote", "Platillos", 300, 8, 30, 16, [{ t: "pieza", g: 80 }], "molotes"),
  A("tamal-elote", "Tamal de elote", "Platillos", 220, 4, 32, 9, [{ t: "pieza", g: 120 }], "uchepo"),
  A("pambazo", "Pambazo", "Platillos", 250, 9, 25, 13, [{ t: "pieza", g: 200 }]),
  A("tlayuda", "Tlayuda", "Platillos", 240, 11, 27, 10, [{ t: "pieza", g: 350 }]),
  A("taco-canasta", "Taco de canasta", "Platillos", 220, 7, 24, 11, [{ t: "taco", g: 60 }], "tacos sudados"),
  A("burrito", "Burrito", "Platillos", 210, 10, 24, 8, [{ t: "pieza", g: 250 }]),
  A("hot-dog", "Hot dog", "Platillos", 250, 9, 24, 13, [{ t: "pieza", g: 130 }], "jocho salchicha"),
  C("sincronizada", "Sincronizada", "Platillos", "pieza", [["tortilla-maiz", 60], ["jamon-pavo", 40], ["queso-oaxaca", 40], ["aceite", 2.5]], "sincronizadas"),
  A("torta-milanesa", "Torta de milanesa", "Platillos", 240, 12, 26, 10, [{ t: "pieza", g: 330 }], "tortas"),
  A("elote-preparado", "Elote preparado (mayonesa, queso y chile)", "Platillos", 180, 4, 22, 9, [{ t: "pieza", g: 200 }]),
  A("esquite", "Esquite", "Platillos", 140, 3.5, 18, 6.5, [{ t: "vaso", g: 250 }], "esquites elote en vaso"),
  A("hot-cakes", "Hot cakes", "Platillos", 230, 6, 32, 9, [{ t: "pieza", g: 70 }], "panqueques hotcakes"),
  A("alitas", "Alitas (BBQ o búfalo)", "Platillos", 260, 20, 6, 17, [{ t: "pieza", g: 40 }, { t: "orden (10)", g: 400 }], "alas"),
  A("boneless", "Boneless", "Platillos", 280, 15, 18, 16, [{ t: "orden", g: 200 }]),
  A("sushi", "Sushi (rollo empanizado o natural)", "Platillos", 180, 6, 28, 5, [{ t: "rollo (8 piezas)", g: 250 }], "rollo"),
  A("concha", "Concha", "Grasas y otros", 380, 7, 55, 15, [{ t: "pieza", g: 80 }], "pan dulce"),
  A("dona", "Dona glaseada", "Grasas y otros", 420, 5, 50, 22, [{ t: "pieza", g: 60 }], "donas"),
  A("pastel", "Pastel con betún", "Grasas y otros", 370, 4.5, 52, 16, [{ t: "rebanada", g: 100 }], "cumpleaños"),
  A("flan", "Flan", "Grasas y otros", 150, 4, 24, 4.5, [{ t: "rebanada", g: 100 }]),
  A("gelatina", "Gelatina de agua", "Grasas y otros", 60, 1.2, 14, 0, [{ t: "vaso", g: 150 }]),
  A("arroz-leche", "Arroz con leche", "Grasas y otros", 130, 3.5, 22, 3, [{ t: "taza", g: 200 }]),
  A("atole", "Atole", "Bebidas", 85, 2, 16, 1.5, [{ t: "vaso", g: 250 }], "champurrado"),
  A("tamal", "Tamal", "Platillos", 200, 6, 25, 9, [{ t: "pieza", g: 150 }]),
  C("torta-jamon", "Torta de jamón", "Platillos", "pieza", [["bolillo", 100], ["jamon-pavo", 40], ["queso-panela", 30], ["refritos", 30], ["aguacate", 30], ["jitomate", 30], ["mayonesa", 10]], "tortas"),
  A("pozole", "Pozole", "Platillos", 95, 6, 9, 4, [{ t: "plato", g: 400 }]),
  A("caldo-pollo", "Caldo de pollo", "Platillos", 60, 6, 4, 2, [{ t: "plato", g: 400 }]),
  A("sopa-lentejas", "Sopa de lentejas", "Platillos", 90, 5.5, 14, 1.5, [{ t: "plato", g: 250 }]),
  A("pizza", "Pizza de pepperoni", "Platillos", 280, 12, 30, 12, [{ t: "rebanada mediana", g: 80 }, { t: "rebanada grande", g: 110 }, { t: "pizza personal", g: 250 }], "pizzas dominos domino's pizza hut little caesars hot n ready peperoni peperonni"),
  /* ---------- Agregados 2026-11-21 (valores estimados por 100 g, de tablas de referencia y porciones típicas) ---------- */
  // Pizzas (sirven para Domino's, Pizza Hut, Little Caesars…)
  A("pizza-pepperoni-champinones", "Pizza de pepperoni con champiñones", "Platillos", 255, 11, 29, 10.5, [{ t: "rebanada mediana", g: 80 }, { t: "rebanada grande", g: 110 }, { t: "pizza personal", g: 250 }], "pizzas dominos domino's pizza hut little caesars hot n ready peperoni peperonni hongos"),
  A("pizza-hawaiana", "Pizza hawaiana (jamón y piña)", "Platillos", 240, 11, 30, 8.5, [{ t: "rebanada mediana", g: 80 }, { t: "rebanada grande", g: 110 }, { t: "pizza personal", g: 250 }], "pizzas dominos domino's pizza hut little caesars hot n ready"),
  A("pizza-queso", "Pizza de queso", "Platillos", 265, 12, 31, 10.5, [{ t: "rebanada mediana", g: 80 }, { t: "rebanada grande", g: 110 }, { t: "pizza personal", g: 250 }], "pizzas dominos domino's pizza hut little caesars hot n ready cheese margarita"),
  A("pizza-mexicana", "Pizza mexicana (chorizo, jalapeño y cebolla)", "Platillos", 270, 12, 28, 12.5, [{ t: "rebanada mediana", g: 80 }, { t: "rebanada grande", g: 110 }, { t: "pizza personal", g: 250 }], "pizzas dominos domino's pizza hut little caesars hot n ready"),
  A("pizza-carnes", "Pizza de carnes frías o suprema", "Platillos", 275, 12.5, 27, 13, [{ t: "rebanada mediana", g: 80 }, { t: "rebanada grande", g: 110 }, { t: "pizza personal", g: 250 }], "pizzas dominos domino's pizza hut little caesars hot n ready meat lovers supreme especialidad"),
  A("pizza-vegetariana", "Pizza vegetariana", "Platillos", 220, 9, 29, 7.5, [{ t: "rebanada mediana", g: 80 }, { t: "rebanada grande", g: 110 }, { t: "pizza personal", g: 250 }], "pizzas dominos domino's pizza hut little caesars hot n ready veggie verduras"),
  A("pizza-orilla-queso", "Pizza con orilla rellena de queso", "Platillos", 285, 12, 30, 13, [{ t: "rebanada mediana", g: 80 }, { t: "rebanada grande", g: 110 }, { t: "pizza personal", g: 250 }], "pizzas dominos domino's pizza hut little caesars hot n ready orilla queso"),
  A("crazy-bread", "Palitos de pan con ajo (Crazy Bread)", "Platillos", 330, 9, 50, 10, [{ t: "palito", g: 38 }], "little caesars pan ajo"),
  // Volovanes (Xalapa, Veracruz)
  A("volovan-jamon", "Volován de jamón con queso", "Platillos", 360, 10, 28, 23, [{ t: "pieza", g: 80 }], "volovanes vol au vent hojaldre"),
  A("volovan-pollo", "Volován de pollo", "Platillos", 330, 11, 27, 20, [{ t: "pieza", g: 85 }], "volovanes vol au vent hojaldre"),
  A("volovan-atun", "Volován de atún", "Platillos", 340, 12, 26, 21, [{ t: "pieza", g: 85 }], "volovanes vol au vent hojaldre"),
  A("volovan-picadillo", "Volován de picadillo", "Platillos", 340, 10, 28, 21, [{ t: "pieza", g: 85 }], "volovanes vol au vent hojaldre carne"),
  A("volovan-queso", "Volován de queso o rajas con queso", "Platillos", 370, 10, 27, 25, [{ t: "pieza", g: 80 }], "volovanes vol au vent hojaldre"),
  A("volovan-frijol", "Volován de frijol con queso", "Platillos", 330, 9, 32, 18, [{ t: "pieza", g: 85 }], "volovanes vol au vent hojaldre"),
  A("volovan-champinon", "Volován de champiñones", "Platillos", 310, 6, 28, 19, [{ t: "pieza", g: 80 }], "volovanes vol au vent hojaldre hongos"),
  A("volovan-tinga", "Volován de tinga", "Platillos", 330, 11, 27, 20, [{ t: "pieza", g: 85 }], "volovanes vol au vent hojaldre pollo"),
  A("volovan-dulce", "Volován dulce (piña, cajeta o crema)", "Grasas y otros", 380, 5, 42, 21, [{ t: "pieza", g: 75 }], "volovanes vol au vent hojaldre postre"),
  // Moles
  A("mole-salsa", "Mole poblano, rojo o negro (solo la salsa)", "Platillos", 190, 4, 14, 13, [{ t: "cucharón", g: 100 }, { t: "cucharada", g: 20 }], "mole poblano negro oaxaqueño"),
  A("mole-verde", "Mole verde o pipián con pollo", "Platillos", 150, 13, 6, 8, [{ t: "plato", g: 300 }], "pipian pepita"),
  A("enmoladas", "Enmoladas de pollo", "Platillos", 210, 11, 20, 10, [{ t: "orden (3)", g: 300 }, { t: "pieza", g: 100 }], "mole enchiladas"),
  A("mole-olla", "Mole de olla (caldo de res con verduras)", "Platillos", 70, 6, 5, 3, [{ t: "plato", g: 450 }], "caldo"),
  A("plato-mole", "Plato de mole con pollo y arroz", "Platillos", 170, 11, 15, 7.5, [{ t: "plato", g: 400 }], "mole poblano fiesta"),
  A("tamal-oaxaqueno", "Tamal oaxaqueño de mole (hoja de plátano)", "Platillos", 210, 7, 22, 11, [{ t: "pieza", g: 180 }], "tamales mole"),
  // Comida de cadena
  A("hamburguesa-cadena", "Hamburguesa doble con queso de cadena (Big Mac, Whopper)", "Platillos", 245, 12, 21, 12.5, [{ t: "pieza", g: 230 }], "mcdonalds burger king carls jr"),
  A("pollo-frito", "Pollo frito empanizado (tipo KFC)", "Platillos", 270, 20, 9, 17, [{ t: "pierna o muslo", g: 120 }, { t: "pechuga", g: 180 }], "kfc kentucky"),
  A("sandwich-subway", "Sándwich de pavo o pollo (tipo Subway)", "Platillos", 170, 11, 25, 3, [{ t: "15 cm", g: 230 }, { t: "30 cm", g: 460 }], "subway sub"),
  // Tacos y antojitos
  A("taco-suadero", "Taco de suadero", "Platillos", 230, 12, 17, 13, [{ t: "taco", g: 70 }], "tacos"),
  A("taco-birria", "Taco de birria o quesabirria", "Platillos", 240, 13, 15, 14, [{ t: "taco", g: 90 }], "tacos quesabirria"),
  A("taco-barbacoa", "Taco de barbacoa", "Platillos", 210, 14, 16, 10, [{ t: "taco", g: 80 }], "tacos borrego"),
  A("taco-pescado", "Taco de pescado capeado", "Platillos", 230, 10, 20, 12, [{ t: "taco", g: 110 }], "tacos baja ensenada"),
  A("taco-chorizo", "Taco de chorizo", "Platillos", 280, 11, 18, 18, [{ t: "taco", g: 70 }], "tacos"),
  A("taco-cochinita", "Taco de cochinita pibil", "Platillos", 200, 12, 18, 9, [{ t: "taco", g: 85 }], "tacos panucho yucatan"),
  A("gringa", "Gringa (pastor con queso en tortilla de harina)", "Platillos", 270, 14, 22, 14, [{ t: "pieza", g: 180 }], "pastor"),
  A("quesadilla-frita", "Quesadilla frita de masa (tinga, papa, chicharrón…)", "Platillos", 300, 9, 28, 17, [{ t: "pieza", g: 110 }], "quesadillas fritanga"),
  A("tlacoyo", "Tlacoyo", "Platillos", 200, 8, 30, 6, [{ t: "pieza", g: 120 }], "tlacoyos"),
  A("chalupas", "Chalupas poblanas", "Platillos", 240, 7, 22, 14, [{ t: "orden (5)", g: 250 }, { t: "pieza", g: 50 }], "chalupa"),
  A("guajolota", "Torta de tamal (guajolota)", "Platillos", 250, 6, 37, 8, [{ t: "pieza", g: 230 }], "tamal bolillo"),
  A("tamal-dulce", "Tamal dulce (rosa o de piña)", "Grasas y otros", 270, 3, 40, 11, [{ t: "pieza", g: 120 }], "tamales"),
  A("molletes", "Molletes", "Platillos", 230, 10, 28, 9, [{ t: "mitad de bolillo", g: 110 }], "mollete"),
  A("torta-ahogada", "Torta ahogada", "Platillos", 230, 11, 26, 9, [{ t: "pieza", g: 350 }], "tortas guadalajara"),
  A("torta-cubana", "Torta cubana", "Platillos", 260, 13, 22, 14, [{ t: "pieza", g: 450 }], "tortas"),
  A("enchiladas-suizas", "Enchiladas suizas", "Platillos", 200, 10, 15, 11, [{ t: "orden (3)", g: 330 }], "enchilada"),
  A("enchiladas-rojas", "Enchiladas rojas de queso", "Platillos", 210, 8, 20, 11, [{ t: "orden (3)", g: 300 }], "enchilada"),
  A("chilaquiles-rojos", "Chilaquiles rojos con pollo y crema", "Platillos", 190, 9, 19, 9, [{ t: "plato", g: 300 }], "chilaquiles"),
  // Veracruz
  A("arroz-tumbada", "Arroz a la tumbada", "Platillos", 120, 8, 14, 3.5, [{ t: "plato", g: 350 }], "mariscos veracruz"),
  A("pescado-veracruzana", "Pescado a la veracruzana", "Platillos", 120, 17, 4, 4, [{ t: "porción", g: 250 }], "huachinango"),
  A("chilpachole", "Chilpachole de jaiba", "Platillos", 70, 6, 5, 3, [{ t: "plato", g: 400 }], "caldo jaiba"),
  A("bocoles", "Bocoles con frijol", "Platillos", 260, 7, 33, 11, [{ t: "pieza", g: 90 }], "bocol huasteca"),
  A("zacahuil", "Zacahuil", "Platillos", 210, 9, 20, 10, [{ t: "porción", g: 200 }], "tamal huasteco"),
  A("huevos-tirados", "Huevos tirados (con frijol)", "Platillos", 190, 11, 8, 13, [{ t: "porción", g: 200 }], "huevo frijol veracruz"),
  // Caldos y platos fuertes
  A("caldo-res", "Caldo de res con verduras", "Platillos", 60, 6, 4, 2.2, [{ t: "plato", g: 450 }], "caldo de res"),
  A("menudo", "Menudo o pancita", "Platillos", 70, 8, 2, 3.5, [{ t: "plato", g: 450 }], "pancita mondongo"),
  A("birria", "Birria con consomé", "Platillos", 120, 12, 2, 7, [{ t: "plato", g: 350 }], "chivo res"),
  A("mixiote", "Mixiote de pollo o carnero", "Platillos", 160, 17, 3, 9, [{ t: "pieza", g: 300 }], "mixiotes"),
  A("ensalada-cesar", "Ensalada César con pollo", "Platillos", 150, 10, 6, 10, [{ t: "plato", g: 250 }], "cesar"),
  A("espagueti-bolonesa", "Espagueti a la boloñesa", "Platillos", 140, 7, 18, 4.5, [{ t: "plato", g: 300 }], "spaghetti pasta"),
  A("espagueti-blanco", "Espagueti blanco con crema", "Platillos", 170, 5, 21, 7, [{ t: "plato", g: 250 }], "spaghetti pasta"),
  A("arroz-frito", "Arroz frito (comida china)", "Platillos", 165, 5, 25, 5, [{ t: "plato", g: 300 }], "chino"),
  A("pollo-naranja", "Pollo a la naranja o agridulce (comida china)", "Platillos", 220, 12, 22, 9, [{ t: "porción", g: 200 }], "chino panda express"),
  A("ceviche", "Ceviche de pescado", "Platillos", 90, 12, 5, 2, [{ t: "taza", g: 200 }, { t: "tostada de ceviche", g: 120 }], "tostada mariscos"),
  A("coctel-camaron", "Cóctel de camarón", "Platillos", 70, 9, 6, 1, [{ t: "vaso", g: 350 }], "coctel mariscos"),
  // Panes, bebidas y postres
  A("cuerno", "Cuerno o croissant", "Tortillas y cereales", 410, 8, 46, 21, [{ t: "pieza", g: 60 }], "pan dulce croissant"),
  A("pan-muerto", "Pan de muerto", "Grasas y otros", 360, 7, 52, 14, [{ t: "pieza", g: 100 }], "pan dulce"),
  A("chocolate-caliente", "Chocolate caliente (de mesa, con leche)", "Bebidas", 90, 3, 13, 3, [{ t: "taza", g: 250 }], "chocolate abuelita ibarra"),
  A("pay-queso", "Pay de queso", "Grasas y otros", 320, 6, 30, 20, [{ t: "rebanada", g: 110 }], "cheesecake"),
  A("churros", "Churros", "Grasas y otros", 400, 5, 45, 22, [{ t: "pieza", g: 40 }], "churro"),
  A("helado", "Helado o nieve de crema", "Grasas y otros", 200, 3.5, 24, 10, [{ t: "bola", g: 70 }], "nieve paleta"),
  A("paleta-agua", "Paleta de hielo de agua", "Grasas y otros", 70, 0, 18, 0, [{ t: "pieza", g: 80 }], "paletas"),
  A("picafresas", "Picafresas (gomitas enchiladas)", "Grasas y otros", 340, 4, 80, 0.5, [{ t: "pieza", g: 6 }, { t: "bolsita", g: 30 }], "pica fresa picafresa ricolino gomita gomitas dulce enchilado"),
  A("gomitas", "Gomitas", "Grasas y otros", 340, 6, 78, 0.2, [{ t: "puño", g: 30 }, { t: "bolsita", g: 50 }], "gomita dulces panditas ositos"),
  // Antojos de marca (por 100 g). Valores de su etiqueta en Open Food Facts; los marcados «aprox.» son estimados.
  // Para el dato exacto de tu empaque, escanea el código de barras.
  A("principe", "Galletas Príncipe (Marinela)", "Grasas y otros", 479, 5, 70, 20, [{ t: "galleta", g: 10.5 }, { t: "paquete individual", g: 42 }], "principe marinela galleta galletas rellenas chocolate"),
  A("gansito", "Gansito (Marinela)", "Grasas y otros", 400, 4, 56, 18, [{ t: "pieza", g: 50 }], "gansito marinela pastelito"), // aprox.
  A("pinguinos", "Pingüinos (Marinela)", "Grasas y otros", 388, 3.8, 60, 15, [{ t: "pieza", g: 40 }, { t: "paquete (2)", g: 80 }], "pinguino pinguinos marinela pastelito"),
  A("submarinos", "Submarinos (Marinela)", "Grasas y otros", 380, 4, 62, 13, [{ t: "pieza", g: 35 }, { t: "paquete (3)", g: 105 }], "submarino marinela pastelito"), // aprox.
  A("barritas", "Barritas de fresa o piña (Marinela)", "Grasas y otros", 442, 4.6, 68, 17.6, [{ t: "barrita", g: 33.5 }, { t: "paquete (2)", g: 67 }], "barritas marinela galleta fresa piña"),
  A("polvorones", "Polvorones (Marinela)", "Grasas y otros", 494, 5.2, 66, 23, [{ t: "paquete", g: 66 }], "polvoron polvorones marinela galletas"),
  A("canelitas", "Canelitas (Marinela)", "Grasas y otros", 466, 5.9, 72.6, 16.9, [{ t: "galleta", g: 10 }, { t: "paquete", g: 60 }], "canelita canelitas marinela galletas canela"),
  A("triki-trakes", "Triki Trakes (Marinela)", "Grasas y otros", 504, 4.5, 70, 22.9, [{ t: "paquete", g: 34 }], "triki trakes marinela galletas chispas"),
  A("emperador", "Galletas Emperador (Gamesa)", "Grasas y otros", 490, 5, 68, 22, [{ t: "galleta", g: 15 }], "emperador gamesa galleta galletas rellenas chocolate vainilla"), // aprox.
  A("chokis", "Chokis (Gamesa)", "Grasas y otros", 469, 5.5, 63.5, 21, [{ t: "galleta", g: 12.5 }, { t: "paquete", g: 38 }], "chokis gamesa galletas chispas chocolate"),
  A("mamut", "Mamut (Gamesa)", "Grasas y otros", 447, 3.7, 70.5, 16.7, [{ t: "pieza", g: 22 }, { t: "paquete", g: 44 }], "mamut gamesa galleta malvavisco"),
  A("saladitas", "Galletas Saladitas (Gamesa)", "Tortillas y cereales", 410, 8.4, 71.6, 10.1, [{ t: "paquetito", g: 25 }], "saladitas gamesa galletas saladas soda"),
  A("oreo", "Galletas Oreo", "Grasas y otros", 473, 5, 69, 20, [{ t: "galleta", g: 11 }], "oreo galletas rellenas chocolate"),
  A("mantecadas", "Mantecadas (Bimbo)", "Grasas y otros", 412, 5.3, 52, 21, [{ t: "pieza", g: 52 }, { t: "paquete (2)", g: 104 }, { t: "mantecada chica", g: 31 }], "mantecada mantecadas bimbo panque pan dulce"),
  A("donitas", "Donitas espolvoreadas (Bimbo)", "Grasas y otros", 411, 5.4, 54, 19, [{ t: "donita", g: 18 }], "donitas bimbo donas azucar"),
  A("nito", "Nito (Bimbo)", "Grasas y otros", 388, 6, 50, 18, [{ t: "pieza", g: 62 }], "nito bimbo pan dulce chocolate"), // macros aprox.
  // Bimbo: por 100 g, de etiquetas (bimbo.com.mx, Open Food Facts y FatSecret); lo marcado «aprox.» es estimado.
  A("bimbo-mantecada-marmol", "Mantecadas mármol (Bimbo)", "Grasas y otros", 419, 5.4, 47.9, 22.4, [{ t: "pieza", g: 31 }], "mantecada panque pan dulce chocolate"),
  A("bimbo-mantechox", "Mantechox Hershey's (Bimbo)", "Grasas y otros", 407, 4.7, 50.6, 20.6, [{ t: "pieza", g: 40 }], "mantecada panque chocolate pan dulce"),
  A("bimbo-concha-vainilla", "Concha de vainilla de paquete (Bimbo)", "Grasas y otros", 360, 10.2, 49.8, 13.3, [{ t: "pieza", g: 60 }], "conchas pan dulce"),
  A("bimbo-concha-chocolate", "Concha de chocolate de paquete (Bimbo)", "Grasas y otros", 357, 10.7, 49, 13.5, [{ t: "pieza", g: 60 }], "conchas pan dulce"), // macros aprox.
  A("bimbo-donas", "Donas azucaradas (Bimbo)", "Grasas y otros", 418, 3.8, 49.4, 22.8, [{ t: "pieza", g: 26.3 }], "dona donut pan dulce"),
  A("bimbo-rebanada-vainilla", "Rebanadas de vainilla (Bimbo)", "Grasas y otros", 440, 7.3, 61.8, 18.2, [{ t: "pieza", g: 27.5 }, { t: "paquete (2)", g: 55 }], "rebanada mantequilla pan dulce"),
  A("bimbo-roles-canela", "Roles de canela (Bimbo)", "Grasas y otros", 312, 7.5, 52.9, 7.8, [{ t: "pieza", g: 60 }], "rol pan dulce"),
  A("bimbo-roles-glaseados", "Roles glaseados (Bimbo)", "Grasas y otros", 309, 5.9, 55.6, 7.3, [{ t: "pieza", g: 68 }], "rol canela pan dulce"),
  A("bimbo-bimbunuelos", "Bimbuñuelos (Bimbo)", "Grasas y otros", 455, 2.7, 53, 25.8, [{ t: "paquete (4)", g: 66 }, { t: "pieza", g: 16.5 }], "bunuelo bunuelos pan dulce"), // proteína aprox.
  A("bimbo-panque-nuez", "Panqué con nuez (Bimbo)", "Grasas y otros", 408, 6.3, 53.3, 18.8, [{ t: "rebanada", g: 32 }], "panque pan dulce"),
  A("bimbo-panque-pasas", "Panqué con pasas (Bimbo)", "Grasas y otros", 370, 5.5, 55.9, 13.8, [{ t: "rebanada", g: 32 }], "panque pan dulce"),
  A("bimbo-panque-marmol", "Panqué mármol (Bimbo)", "Grasas y otros", 379, 6.3, 56.5, 14.1, [{ t: "rebanada", g: 32 }], "panque pan dulce chocolate"),
  A("bimbo-panquecitos-chispas", "Panquecitos con chispas de chocolate (Bimbo)", "Grasas y otros", 401, 6, 51.4, 19, [{ t: "paquete", g: 140 }], "panquecito panque pan dulce"),
  A("bimbo-bran-frut-fresa", "Barra Bran Frut fresa (Bimbo)", "Grasas y otros", 400, 5, 57.5, 15, [{ t: "pieza", g: 40 }], "barrita branfrut cereal"),
  A("bimbo-bran-frut-pina", "Barra Bran Frut piña (Bimbo)", "Grasas y otros", 415, 5, 62.5, 15, [{ t: "pieza", g: 40 }], "barrita branfrut cereal"),
  A("bimbo-barra-linaza", "Barra Multigrano linaza (Bimbo)", "Grasas y otros", 444, 10.4, 48.4, 23, [{ t: "pieza", g: 32 }], "barrita cereal semillas"),
  A("sabritas", "Papas Sabritas sal", "Grasas y otros", 538, 5, 53.6, 34.5, [{ t: "bolsita", g: 42 }], "sabritas papas fritas bolsa botana"),
  A("ruffles", "Ruffles (Sabritas)", "Grasas y otros", 510, 5.6, 50.6, 33.8, [{ t: "bolsita", g: 45 }], "ruffles sabritas papas queso botana"),
  A("doritos", "Doritos nacho (Sabritas)", "Grasas y otros", 489, 6.6, 58.6, 24.7, [{ t: "bolsita", g: 52 }], "doritos sabritas nachos botana"),
  A("cheetos", "Cheetos torciditos (Sabritas)", "Grasas y otros", 540, 5.6, 53.6, 33, [{ t: "bolsita", g: 52 }], "cheetos torciditos sabritas botana"),
  A("takis", "Takis Fuego (Barcel)", "Grasas y otros", 483, 5.9, 52.8, 27.6, [{ t: "bolsita", g: 56 }], "takis fuego barcel botana enchilados"),
  A("runners", "Runners (Barcel)", "Grasas y otros", 514, 5.8, 51.5, 31.6, [{ t: "bolsita", g: 58 }], "runners barcel botana"),
  A("churrumais", "Churrumais (Sabritas)", "Grasas y otros", 493, 6.7, 55.3, 26.7, [{ t: "bolsita", g: 60 }], "churrumais sabritas botana limon"),
  A("rancheritos", "Rancheritos (Sabritas)", "Grasas y otros", 493, 7.7, 58.4, 25.3, [{ t: "bolsita", g: 52 }], "rancheritos sabritas botana"),
  A("tostitos", "Tostitos salsa verde (Sabritas)", "Grasas y otros", 490, 7.5, 59, 25, [{ t: "bolsita", g: 62 }], "tostitos sabritas totopos botana"),
  A("conchitas", "Conchitas (botana)", "Grasas y otros", 505, 6.6, 49.5, 31, [{ t: "bolsita", g: 64 }], "conchitas botana harina"),
  A("maruchan", "Sopa instantánea Maruchan", "Platillos", 453, 9, 60, 20, [{ t: "vaso", g: 64 }], "maruchan sopa vaso instantanea camaron ramen"), // aprox.
  A("paleta-payaso", "Paleta Payaso (Ricolino)", "Grasas y otros", 367, 4.9, 60.8, 11.6, [{ t: "pieza", g: 45 }], "paleta payaso ricolino malvavisco chocolate dulce"),
  A("bubulubu", "Bubulubu (Ricolino)", "Grasas y otros", 420, 3.5, 65, 16, [{ t: "pieza", g: 35 }], "bubulubu ricolino chocolate dulce"), // aprox.
  A("carlos-v", "Chocolate Carlos V", "Grasas y otros", 517, 6, 58, 29, [{ t: "barra", g: 18 }], "carlos v nestle chocolate dulce"),
  A("kit-kat", "Kit Kat", "Grasas y otros", 518, 6.5, 61, 27, [{ t: "barra (4 dedos)", g: 41.5 }], "kitkat kit kat nestle chocolate dulce"), // aprox.
  A("snickers", "Snickers", "Grasas y otros", 481, 8.7, 58, 22.7, [{ t: "barra", g: 52.7 }], "snickers chocolate cacahuate dulce"),
  A("mazapan", "Mazapán (De la Rosa)", "Grasas y otros", 500, 13, 50, 28, [{ t: "pieza", g: 28 }], "mazapan de la rosa cacahuate dulce"), // aprox.
  A("pulparindo", "Pulparindo (De la Rosa)", "Grasas y otros", 287, 2.4, 66, 0.1, [{ t: "pieza", g: 14 }], "pulparindo de la rosa tamarindo dulce enchilado"),
  A("duvalin", "Duvalín (Ricolino)", "Grasas y otros", 520, 5, 60, 28, [{ t: "pieza", g: 15 }], "duvalin ricolino dulce avellana vainilla"), // aprox.
  A("hamburguesa", "Hamburguesa sencilla", "Platillos", 260, 13, 25, 12, [{ t: "pieza", g: 200 }]),
];

/* Caseros: kcal y macros por 100 g salen de sus ingredientes. */
const POR_ID = new Map(ALIMENTOS.map((a) => [a.id, a]));
export const alimentoPorId = (id: string) => POR_ID.get(id);
function calcularCasero(a: Alimento) {
  if (!a.ing) return;
  let gr = 0, kcal = 0, p = 0, c = 0, g = 0;
  for (const [id, x] of a.ing) {
    const i = POR_ID.get(id);
    if (!i) throw new Error(`Ingrediente desconocido en ${a.id}: ${id}`);
    gr += x; kcal += i.kcal * x / 100; p += i.p * x / 100; c += i.c * x / 100; g += i.g * x / 100;
  }
  const r = (v: number) => Math.round(v / gr * 1000) / 10;
  Object.assign(a, { kcal: Math.round(kcal / gr * 100), p: r(p), c: r(c), g: r(g) });
  a.por[0].g = Math.round(gr);
}
ALIMENTOS.forEach(calcularCasero);

const normalizar = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

const VACIAS = new Set(["de", "del", "con", "sin", "la", "el", "los", "las", "y", "en", "a", "al", "un", "una"]);

/** Búsqueda local: primero lo que tenga todas las palabras; si no hay, lo más parecido. */
export function buscarLocal(q: string, max = 30): Alimento[] {
  // plurales: "tostadas" encuentra "tostada"
  // Sin palabras de relleno: "empanadas de queso" busca "empanada" y "queso"
  const palabras = normalizar(q).split(/\s+/).filter((w) => w && !VACIAS.has(w)).map((w) => (w.length > 4 && w.endsWith("s") ? w.slice(0, -1) : w));
  if (!palabras.length) return [];
  const puntuados = ALIMENTOS.map((a) => {
    const texto = normalizar(`${a.n} ${a.alias ?? ""}`);
    const n = palabras.filter((w) => texto.includes(w)).length;
    return { a, n, inicio: normalizar(a.n).startsWith(palabras[0]) ? 0 : 1 };
  });
  const orden = (x: { a: Alimento; n: number; inicio: number }, y: typeof x) => y.n - x.n || x.inicio - y.inicio || x.a.n.length - y.a.n.length;
  const todas = puntuados.filter((x) => x.n === palabras.length);
  // Si nada tiene todas las palabras, muestra lo que tenga alguna (lo más parecido primero)
  const lista = todas.length ? todas : puntuados.filter((x) => x.n > 0);
  return lista.sort(orden).slice(0, max).map((x) => x.a);
}

export { normalizar };

/**
 * "huevo con jamón y queso" no existe como platillo: se arma con el mejor ingrediente de cada palabra
 * (huevo + jamón + queso) para ajustarlo al registrar. null si ya hay un alimento con todas las palabras.
 */
export function armarDesdeTexto(q: string): Alimento | null {
  const palabras = normalizar(q).split(/\s+/).filter((w) => w.length > 1 && !VACIAS.has(w));
  if (palabras.length < 2) return null;
  const singular = (w: string) => (w.length > 4 && w.endsWith("s") ? w.slice(0, -1) : w);
  const yaExiste = ALIMENTOS.some((a) => { const t = normalizar(`${a.n} ${a.alias ?? ""}`); return palabras.every((w) => t.includes(singular(w))); });
  if (yaExiste) return null;
  const elegidos: Alimento[] = [];
  for (const w of palabras) {
    const a = buscarLocal(w, 8).find((x) => !x.ing && !elegidos.includes(x));
    if (a) elegidos.push(a);
  }
  if (elegidos.length < 2) return null;
  const nombre = q.trim().replace(/\s+/g, " ");
  const armado: Alimento = {
    id: `armado-${palabras.join("-")}`, n: nombre.charAt(0).toUpperCase() + nombre.slice(1), cat: "Platillos",
    kcal: 0, p: 0, c: 0, g: 0, por: [{ t: "porción", g: 0 }], ing: elegidos.map((a) => [a.id, a.por[0].g]),
  };
  calcularCasero(armado);
  return armado;
}
