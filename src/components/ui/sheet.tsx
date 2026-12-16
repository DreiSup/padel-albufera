"use client";

import * as React from "react";

import { cx } from "@/lib/cx";

/**
 * Panel lateral sobre `<dialog>` nativo (sustituye a Radix Dialog: ~11 KB
 * menos en todas las rutas).
 *
 * `showModal()` da gratis lo que antes ponía Radix: el resto de la página
 * queda inerte (trampa de foco), Esc cierra, el foco vuelve al disparador y
 * el panel va en la capa superior (sin portal ni z-index). Controlado desde
 * fuera con `open` / `onOpenChange`.
 */
export function Sheet({
  open,
  onOpenChange,
  label,
  className,
  children,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Nombre accesible del panel. */
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = React.useRef<HTMLDialogElement>(null);

  React.useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      // Esc, close() o el formulario: el estado de fuera se entera siempre.
      onClose={() => onOpenChange(false)}
      // Clic en el fondo (fuera del panel) cierra, como hacía el overlay.
      // El ::backdrop y el relleno del panel comparten target (el <dialog>),
      // así que se distingue por coordenadas.
      onClick={(e) => {
        if (e.target !== e.currentTarget) return;
        const r = e.currentTarget.getBoundingClientRect();
        const dentro =
          e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
        if (!dentro) onOpenChange(false);
      }}
      className={cx(
        "sheet fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-[420px] overflow-auto bg-page px-5 pt-4 pb-5 text-ink outline-none",
        className
      )}
    >
      {children}
    </dialog>
  );
}
