import type { ReactNode } from "react";

/**
 * Fila de ficha técnica: etiqueta a la izquierda en gris, valor a la derecha
 * en tinta. Si el valor está vacío (dato sin confirmar, ver lib/claims.ts) la
 * fila no se pinta: en producción nunca sale un «[à confirmer]».
 */
export function SpecRow({ label, value }: { label: ReactNode; value?: ReactNode }) {
  if (value === undefined || value === null || value === "") return null;
  return (
    <div className="flex items-center justify-between gap-3.5 border-b border-line py-[11px] text-sm">
      <span className="shrink-0 text-muted">{label}</span>
      <span className="text-right font-semibold">{value}</span>
    </div>
  );
}
