import type { PhotoKey } from "@/lib/photos";

// Obras de la galería. Solo fotos propias. El texto (etiqueta y título) vive en
// messages/*.json → projectsData.<id>. Lugar y año NO se publican hasta que la
// empresa los confirme (null = no se pinta). Ver lib/claims.ts.

export type ProjectCategory = "padel" | "pickleball" | "obra";

export interface Project {
  id: string;
  photo: PhotoKey;
  category: ProjectCategory;
  place: string | null;
  year: number | null;
}

export const PROJECTS: Project[] = [
  { id: "parvis", photo: "completaCristales", category: "padel", place: null, year: null },
  { id: "tres", photo: "tresPistas", category: "padel", place: null, year: null },
  { id: "dos", photo: "dosPistas", category: "padel", place: null, year: null },
  { id: "urbana", photo: "panoramicaUrbana", category: "padel", place: null, year: null },
  { id: "rural", photo: "panoramicaRural", category: "padel", place: null, year: null },
  { id: "industrial", photo: "zonaIndustrial", category: "padel", place: null, year: null },
  { id: "cristalJardin", photo: "cristalJardin", category: "padel", place: null, year: null },
  { id: "arboleda", photo: "arboleda", category: "padel", place: null, year: null },
  { id: "campo", photo: "jardinArbolado", category: "padel", place: null, year: null },
  { id: "pickleball", photo: "pickleball", category: "pickleball", place: null, year: null },
  { id: "losa", photo: "obraLosa", category: "obra", place: null, year: null },
  { id: "terminada", photo: "recienTerminada", category: "obra", place: null, year: null },
];

/** Selección de la home y las landings (orden del diseño). */
export const FEATURED_PROJECT_IDS = ["parvis", "tres", "losa", "rural", "arboleda", "terminada"];
