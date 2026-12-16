// Banderas en SVG en línea. Los emoji de bandera no se pintan en Windows
// (salen las letras «FR»), así que el selector de idioma usa esto.
// 18 × 12 px, como en el diseño v2.

export function Flag({ code, className }: { code: string; className?: string }) {
  const common = {
    width: 18,
    height: 12,
    "aria-hidden": true as const,
    className: `shrink-0 rounded-[2px] ring-1 ring-black/10 ${className ?? ""}`,
  };
  if (code === "fr") {
    return (
      <svg viewBox="0 0 3 2" {...common}>
        <rect width="1" height="2" fill="#1F4FA0" />
        <rect x="1" width="1" height="2" fill="#FFFFFF" />
        <rect x="2" width="1" height="2" fill="#E1252F" />
      </svg>
    );
  }
  if (code === "es") {
    return (
      <svg viewBox="0 0 3 2" {...common}>
        <rect width="3" height="2" fill="#C60B1E" />
        <rect y="0.5" width="3" height="1" fill="#FFC400" />
      </svg>
    );
  }
  if (code === "en") {
    return (
      <svg viewBox="0 0 60 40" {...common}>
        <rect width="60" height="40" fill="#012169" />
        <path d="M0 0 60 40M60 0 0 40" stroke="#FFFFFF" strokeWidth="8" />
        <path d="M0 0 60 40M60 0 0 40" stroke="#C8102E" strokeWidth="3" />
        <path d="M30 0v40M0 20h60" stroke="#FFFFFF" strokeWidth="12" />
        <path d="M30 0v40M0 20h60" stroke="#C8102E" strokeWidth="7" />
      </svg>
    );
  }
  return null;
}
