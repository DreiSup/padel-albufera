// Catálogo de fotos reales de obra (todas en /public, optimizadas).
// `alt` en español, descriptivo y con intención SEO local (regla de
// CLAUDE.md). Una sola fuente para no repetir alts distintos de la misma foto.

export const PHOTOS = {
  hero: { src: "/hero.webp", alt: "Dos pistas de pádel azules con cerramiento de cristal vistas desde el aire" },
  obraLosa: { src: "/pista-padel-obra-vista-aerea-cristales.jpg", alt: "Solera de hormigón armado recién vertida con los cristales de la pista de pádel listos para montar" },
  obraNoche: { src: "/pista-padel-obra-nocturna-grua.jpg", alt: "Obra nocturna de una pista de pádel azul con grúa montando la estructura" },
  completaCristales: { src: "/pista-padel-completa-cristales-exterior.jpg", alt: "Pista de pádel con cerramiento de cristal terminada sobre explanada de hormigón" },
  tresPistas: { src: "/tres-pistas-padel-azules-vista-aerea.jpg", alt: "Tres pistas de pádel azules alineadas vistas desde el aire" },
  dosPistas: { src: "/dos-pistas-padel-azules-vista-aerea.jpg", alt: "Dos pistas de pádel azules acristaladas junto a un muro, vista aérea" },
  panoramicaUrbana: { src: "/pistas-padel-cristal-panoramica-urbana.jpg", alt: "Pistas de pádel panorámicas de cristal en entorno urbano" },
  panoramicaRural: { src: "/pista-padel-cristal-panoramica-rural.jpg", alt: "Pista de pádel panorámica de cristal en una parcela rural" },
  zonaIndustrial: { src: "/pista-padel-cristal-zona-industrial.jpg", alt: "Pista de pádel de cristal construida en una zona industrial" },
  cristalJardin: { src: "/pista-padel-azul-cristal-jardin.jpg", alt: "Pista de pádel azul acristalada con árboles al fondo" },
  arboleda: { src: "/pista-padel-cesped-verde-arboleda-nublado.jpg", alt: "Pista de pádel de césped verde rodeada de setos y árboles" },
  jardinArbolado: { src: "/pista-padel-azul-jardin-arbolado.jpg", alt: "Pista de pádel azul acristalada en pleno campo" },
  recienTerminada: { src: "/pista-padel-cesped-verde-campo-construccion.jpg", alt: "Pista de pádel de césped verde recién terminada" },
  pickleball: { src: "/pistas-pickleball-multiples-vista-aerea.jpg", alt: "Varias pistas de pickleball vistas desde el aire" },
  juntaCesped: { src: "/junta-cesped-artificial-pista-padel.jpg", alt: "Junta del césped artificial de una pista de pádel durante la instalación" },
  lineas: { src: "/pintado-lineas-pista-padel-azul.jpg", alt: "Líneas de juego trazadas sobre el césped azul de una pista de pádel" },
  cespedAtardecer: { src: "/instalacion-cesped-pista-padel-atardecer.jpg", alt: "Instalación del césped artificial de una pista de pádel al atardecer" },
  lineaCentralNoche: { src: "/instalacion-linea-central-pista-padel-noche.jpg", alt: "Instalación de la línea central de una pista de pádel de noche" },
  equipo: { src: "/equipo-pavimentos-albufera-furgoneta.jpg", alt: "Dos miembros del equipo de Pavimentos Albufera junto a su furgoneta" },
} as const;

export type PhotoKey = keyof typeof PHOTOS;

/** Fotos verticales (3:4): con `cover` en un hueco cuadrado o ancho manda el ancho. */
export const PORTRAIT_PHOTOS: ReadonlySet<PhotoKey> = new Set<PhotoKey>([
  "obraLosa",
  "obraNoche",
  "juntaCesped",
  "lineas",
  "cespedAtardecer",
  "lineaCentralNoche",
]);
