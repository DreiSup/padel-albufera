import * as React from "react";

import { cx } from "@/lib/cx";

type AnyProps = Record<string, unknown>;

/**
 * `asChild` sin Radix: pasa las props del padre a su único hijo.
 *
 * Mezcla como `@radix-ui/react-slot`: clases concatenadas, `style` fusionado
 * y manejadores de eventos encadenados (primero el del hijo, después el del
 * padre). Con React 19 `ref` es una prop más, así que se encadena igual.
 */
export function Slot({ children, ...slotProps }: AnyProps & { children?: React.ReactNode }) {
  if (!React.isValidElement(children)) return null;
  const child = children as React.ReactElement<AnyProps>;
  const childProps = child.props;
  const merged: AnyProps = { ...slotProps, ...childProps };

  for (const key of Object.keys(slotProps)) {
    const a = slotProps[key];
    const b = childProps[key];
    if (/^on[A-Z]/.test(key) && typeof a === "function" && typeof b === "function") {
      merged[key] = (...args: unknown[]) => {
        b(...args);
        a(...args);
      };
    } else if (key === "style") {
      merged.style = { ...(a as object), ...(b as object) };
    } else if (key === "className") {
      merged.className = cx(a as string, b as string);
    } else if (key === "ref" && a && b) {
      merged.ref = (node: unknown) => {
        for (const r of [a, b]) {
          if (typeof r === "function") r(node);
          else (r as React.RefObject<unknown>).current = node;
        }
      };
    }
  }
  return React.cloneElement(child, merged);
}
