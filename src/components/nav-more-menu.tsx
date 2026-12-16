"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";

import { Link, usePathname } from "@/i18n/navigation";
import { MORE_NAV_ROUTES } from "@/lib/site";
import { cn } from "@/lib/utils";

export function NavMoreMenu({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const t = useTranslations();
  const pathname = usePathname();
  const activo = MORE_NAV_ROUTES.some((r) => r.href === pathname);
  const rootRef = useRef<HTMLDivElement>(null);
  const openRef = useRef(open);

  useEffect(() => {
    openRef.current = open;
  }, [open]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (!openRef.current) return;
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("click", onDocClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("click", onDocClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setOpen((v) => !v);
        }}
        aria-haspopup="menu"
        aria-expanded={open}
        className={cn(
          "flex shrink-0 cursor-pointer items-center gap-1 border-b-2 py-2.5 text-sm font-semibold whitespace-nowrap hover:text-acc-ink",
          activo ? "border-acc text-acc-ink" : "border-transparent text-ink"
        )}
      >
        {t("nav.more")}
        <ChevronDown className={cn("size-3.5 transition-transform", open && "rotate-180")} />
      </button>

      {open && (
        <ul
          role="menu"
          className="absolute left-0 top-[calc(100%+12px)] z-50 w-[230px] overflow-hidden rounded-[10px] border border-line-2 bg-white shadow-[0_8px_24px_rgba(0,0,0,0.10)]"
        >
          {MORE_NAV_ROUTES.map((link) => (
            <li key={link.key}>
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                role="menuitem"
                aria-current={link.href === pathname ? "page" : undefined}
                className={cn(
                  "flex min-h-11 cursor-pointer items-center border-t border-line-soft px-3.5 text-sm font-semibold hover:bg-page hover:text-acc-ink",
                  link.href === pathname ? "text-acc-ink" : "text-ink"
                )}
              >
                {t(`nav.${link.key}`)}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
