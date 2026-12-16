import Image from "next/image";
import { CalendarDays, MapPin } from "lucide-react";

import { BLUR } from "@/lib/image-blur";
import { PHOTOS } from "@/lib/photos";
import type { Project } from "@/lib/projects";
import { cn } from "@/lib/utils";

/**
 * Tarjeta de obra. Lugar y año solo si están confirmados (lib/projects.ts):
 * nunca se inventa una ubicación ni un cliente.
 */
export function ProjectCard({
  project,
  tag,
  title,
  tone = "dark",
  sizes,
  className,
}: {
  project: Project;
  tag: string;
  title: string;
  tone?: "dark" | "light";
  sizes: string;
  className?: string;
}) {
  const foto = PHOTOS[project.photo];
  const dark = tone === "dark";
  return (
    <article
      className={cn(
        "overflow-hidden rounded-[10px] border",
        dark ? "border-dark-line bg-dark-card" : "border-line bg-white",
        className
      )}
    >
      <div className={cn("relative aspect-4/3", dark ? "bg-[#26292D]" : "bg-beige")}>
        <Image
          src={foto.src}
          alt={foto.alt}
          fill
          sizes={sizes}
          quality={70}
          placeholder="blur"
          blurDataURL={BLUR[foto.src]}
          className="object-cover"
        />
      </div>
      <div className="flex flex-col gap-1.5 p-4">
        <span className="self-start rounded-md bg-acc px-2 py-1 text-[10.5px] font-bold uppercase tracking-[0.04em] text-acc-fg">
          {tag}
        </span>
        <h3
          className={cn(
            "font-display text-[19px] font-semibold uppercase leading-[1.15]",
            dark ? "text-white" : "text-ink"
          )}
        >
          {title}
        </h3>
        {project.place ? (
          <p className={cn("flex items-center gap-1.5 text-[13px]", dark ? "text-on-dark-muted" : "text-muted")}>
            <MapPin aria-hidden="true" className="size-3.5" />
            {project.place}
          </p>
        ) : null}
        {project.year ? (
          <p className={cn("flex items-center gap-1.5 text-[13px]", dark ? "text-on-dark-muted" : "text-muted")}>
            <CalendarDays aria-hidden="true" className="size-3.5" />
            {project.year}
          </p>
        ) : null}
      </div>
    </article>
  );
}
