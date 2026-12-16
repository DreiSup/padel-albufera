"use client";

import { useState, type ReactNode } from "react";

import type { ProjectCategory } from "@/lib/projects";
import { cn } from "@/lib/utils";

// Rejilla de obras con filtro. Hoja cliente: el único estado es el filtro.
// Las tarjetas llegan ya renderizadas desde el servidor (props `card`), así
// que ni las fotos ni el mapa de blur entran en el JS del cliente. Todas
// salen en el HTML estático; el filtro solo las oculta.
// Solo fotos propias; lugar y año aparecen cuando la empresa los confirme.

export interface GalleryItem {
  id: string;
  category: ProjectCategory;
  card: ReactNode;
}

type Filter = "all" | ProjectCategory;
const FILTERS: Filter[] = ["all", "padel", "pickleball", "obra"];

export function ProjectsGallery({
  items,
  labels,
  groupLabel,
}: {
  items: GalleryItem[];
  labels: Record<Filter, string>;
  groupLabel: string;
}) {
  const [filter, setFilter] = useState<Filter>("all");

  return (
    <>
      <div role="group" aria-label={groupLabel} className="flex flex-wrap gap-2">
        {FILTERS.map((f) => {
          const on = filter === f;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={on}
              onClick={() => setFilter(f)}
              className={cn(
                "min-h-11 rounded-full border-[1.5px] px-3.5 text-[13.5px] font-semibold transition-colors",
                on ? "border-dark bg-dark text-white" : "border-field bg-white text-ink hover:border-ink"
              )}
            >
              {labels[f]}
            </button>
          );
        })}
      </div>

      <ul className="mt-[18px] grid gap-3.5 min-[600px]:grid-cols-2 min-[900px]:grid-cols-3 min-[900px]:gap-[18px]">
        {items.map((it) => (
          <li key={it.id} hidden={filter !== "all" && it.category !== filter}>
            {it.card}
          </li>
        ))}
      </ul>
    </>
  );
}
