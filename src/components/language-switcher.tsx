"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { Flag } from "@/components/flag";

import { Link, usePathname } from "@/i18n/navigation";
import { LANGS } from "@/lib/site";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const locale = useLocale();
  const t = useTranslations("common");
  const pathname = usePathname();
  const rootRef = useRef<HTMLDivElement>(null);
  const openRef = useRef(open);
  const current = LANGS.find((l) => l.code === locale) ?? LANGS[0];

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
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t("languageLabel", { name: current.name })}
        className="flex h-11 cursor-pointer items-center gap-1.5 rounded-lg border-[1.5px] border-field bg-white px-2.5 text-[13px] font-bold text-ink"
      >
        <Flag code={current.code} />
        {current.label}
        <ChevronDown className={cn("size-3.5 transition-transform", open && "rotate-180")} />
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute right-0 top-[calc(100%+8px)] z-50 w-[200px] overflow-hidden rounded-[10px] border border-line-2 bg-white shadow-[0_8px_24px_rgba(0,0,0,0.10)]"
        >
          {LANGS.map((l) => (
            <li key={l.code}>
              <Link
                href={pathname}
                locale={l.code}
                onClick={() => setOpen(false)}
                role="option"
                aria-selected={locale === l.code}
                lang={l.code}
                className={cn(
                  "flex min-h-11 cursor-pointer items-center gap-2.5 border-t border-line-soft px-3.5 text-sm font-semibold hover:bg-page",
                  locale === l.code ? "text-acc-ink" : "text-ink"
                )}
              >
                <Flag code={l.code} />
                <span className="flex-1">{l.name}</span>
                {locale === l.code ? <Check aria-hidden="true" className="size-4" /> : null}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
