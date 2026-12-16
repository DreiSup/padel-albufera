import { clsx, type ClassValue } from "clsx";

/**
 * Une clases sin resolver conflictos (solo clsx, ~0,3 KB).
 *
 * Para componentes que acaban en el bundle de cliente: `cn` (tailwind-merge)
 * pesa ~8 KB y aquí no hace falta, porque esos componentes no reciben clases
 * que choquen con las suyas. Si un día hace falta sobrescribir una utilidad
 * desde fuera, resuélvelo con una variante, no volviendo a `cn`.
 */
export function cx(...inputs: ClassValue[]) {
  return clsx(inputs);
}
