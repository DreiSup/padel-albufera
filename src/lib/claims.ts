// Datos sin confirmar del diseño v2 (los que el diseño pinta entre corchetes).
//
// Regla: NINGÚN dato sin confirmar llega a producción. Cada valor empieza
// vacío (null) y el componente que lo usa no pinta nada mientras lo esté.
// Para publicar un dato, se rellena aquí (y su texto en messages/*.json si lo
// lleva) en un commit propio. Nunca se inventa: lo confirma la empresa.
//
// Los textos traducibles sin confirmar (duraciones de cada fase, plazo de
// respuesta, nombres del equipo…) viven en messages/*.json como cadena vacía
// y se tratan igual: cadena vacía = no se pinta. Ver `hasText`.

export const CLAIMS = {
  /** Años de experiencia de la empresa (el diseño dice «17»). */
  yearsExperience: null as number | null,
  /** Proyectos entregados (el diseño dice «+120»). */
  projectsDelivered: null as number | null,
  /** Personas en plantilla (el diseño dice «12»). */
  teamSize: null as number | null,
  /** Países con obra (el diseño dice «4»). */
  countries: null as number | null,
  /** Años de garantía (el diseño dice «10»). */
  warrantyYears: null as number | null,
  /** Garantía decenal válida en Francia (assurance décennale). */
  frenchDecennale: false,
  /** Dirección completa del domicilio social. Hoy solo consta «Sollana (Valencia)». */
  fullAddress: null as string | null,
} as const;

/** Un texto traducido cuenta como confirmado solo si no está vacío. */
export function hasText(value: string | null | undefined): value is string {
  return typeof value === "string" && value.trim() !== "";
}
