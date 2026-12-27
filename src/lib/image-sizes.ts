// Valores de `sizes` compartidos. Describen el ancho en el LAYOUT y, en
// pantallas de DPR 3 (casi todos los móviles), piden ~2x y no 3x: a esa
// densidad no se distingue y el archivo pesa la mitad.

/** Pantalla de densidad 3 (o 2,6 de muchos Android). DPR 1 y 2 no cambian. */
const DPR3 = "(min-resolution: 2.5dppx)";

/** Foto a ancho de contenido en móvil (20 px de margen); `desktop` desde 900 px. */
export const cardSizes = (desktop: string) =>
  `(max-width: 900px) and ${DPR3} 60vw, (max-width: 900px) 90vw, ${desktop}`;

/** Logo de cabecera y pie: 88 px de ancho (34 px de alto). */
export const LOGO_SIZES = `${DPR3} 59px, 88px`;

/** Miniatura a media columna en móvil. Solo para fotos verticales (cover). */
export const HALF_PORTRAIT_SIZES = `(max-width: 900px) and ${DPR3} 32vw, (max-width: 900px) 45vw, 280px`;

/**
 * Hero de página (420 px de alto): una foto 4:3 con `cover` se pinta a ~560 px,
 * no a 390, así que 2x son ~1080 px. En vertical manda el ancho: ~780 px.
 */
export const heroSizes = (portrait: boolean) =>
  `(max-width: 900px) and ${DPR3} ${portrait ? 67 : 92}vw, 100vw`;
