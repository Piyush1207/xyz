"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";

interface SocialItem {
  icon: React.ReactElement<{ className?: string }>;
  label: string;
  href: string;
}

interface VerticalSocialBarProps {
  items: SocialItem[];
}

/** Dark glass buttons that match the site tokens and read on both the grey hero and the dark sections. */
const BTN =
  "group relative flex items-center justify-center rounded-full border border-white/15 bg-[rgb(13_18_32/0.78)] text-[var(--ink-dim)] shadow-[0_6px_20px_rgb(0_0_0/0.28)] backdrop-blur-md transition-[transform,background-color,color,border-color] duration-300 hover:scale-110 hover:border-white/30 hover:bg-[rgb(43_45_110/0.9)] hover:text-[var(--ink)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-b)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-0)] motion-reduce:transition-none motion-reduce:hover:scale-100";
const TIP =
  "pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded bg-[var(--ink)] px-2 py-1 text-[10px] font-medium uppercase tracking-[0.15em] text-[var(--bg-0)] opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100";

const external = (href: string) =>
  href.startsWith("http") ? ({ target: "_blank", rel: "noopener noreferrer" } as const) : {};

export default function VerticalSocialBar({ items }: VerticalSocialBarProps) {
  const [width, setWidth] = useState<number | null>(null);
  const popover = useRef<HTMLDetailsElement>(null);

  const scrollToTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    if (popover.current) popover.current.open = false;
  };

  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Mobile popover: close on outside tap and on Escape.
  useEffect(() => {
    const d = popover.current;
    if (!d) return;
    const onDown = (e: Event) => {
      if (d.open && !d.contains(e.target as Node)) d.open = false;
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && d.open) {
        d.open = false;
        d.querySelector("summary")?.focus();
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  });

  if (width === null) return null;

  // Desktop: vertical column on the right edge.
  if (width >= 1024) {
    return (
      <nav aria-label="Social links" data-social-dock className="fixed right-6 top-1/2 z-40 flex -translate-y-1/2 flex-col items-center gap-3">
        {items.map((item) => (
          <a key={item.label} href={item.href} aria-label={item.label} {...external(item.href)} className={`${BTN} h-12 w-12`}>
            {React.cloneElement(item.icon, { className: "h-5 w-5" })}
            <span className={TIP} aria-hidden="true">{item.label}</span>
          </a>
        ))}
        <button type="button" onClick={scrollToTop} aria-label="Back to top" className={`${BTN} mt-2 h-12 w-12`}>
          <ArrowUp className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
          <span className={TIP} aria-hidden="true">Back to top</span>
        </button>
      </nav>
    );
  }

  // Tablet: horizontal pill, bottom right.
  if (width >= 640) {
    return (
      <nav aria-label="Social links" data-social-dock className="fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-full border border-white/15 bg-[rgb(13_18_32/0.78)] p-2 shadow-[0_6px_20px_rgb(0_0_0/0.28)] backdrop-blur-md">
        {items.map((item) => (
          <a key={item.label} href={item.href} aria-label={item.label} {...external(item.href)} className={`${BTN} h-10 w-10 !border-transparent !bg-transparent !shadow-none !backdrop-blur-none hover:!bg-white/10`}>
            {React.cloneElement(item.icon, { className: "h-4 w-4" })}
          </a>
        ))}
        <button type="button" onClick={scrollToTop} aria-label="Back to top" className={`${BTN} h-10 w-10 !border-transparent !bg-transparent !shadow-none !backdrop-blur-none hover:!bg-white/10`}>
          <ArrowUp className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
        </button>
      </nav>
    );
  }

  // Mobile: one round button that opens a native <details> popover.
  return (
    <nav aria-label="Social links" data-social-dock className="fixed bottom-4 right-4 z-40 pb-[env(safe-area-inset-bottom,0px)]">
      <details ref={popover} className="group/pop relative">
        <summary aria-label="Social links and back to top" className={`${BTN} h-12 w-12 cursor-pointer list-none [&::-webkit-details-marker]:hidden`}>
          {React.cloneElement(items[0].icon, { className: "h-5 w-5" })}
        </summary>
        <ul className="absolute bottom-full right-0 mb-3 m-0 flex min-w-[13rem] list-none flex-col gap-1 rounded-xl border border-white/15 bg-[rgb(13_18_32/0.92)] p-2 shadow-[0_10px_30px_rgb(0_0_0/0.4)] backdrop-blur-md">
          {items.map((item) => (
            <li key={item.label}>
              <a href={item.href} {...external(item.href)} className="flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium text-[var(--ink-dim)] transition-colors hover:bg-white/10 hover:text-[var(--ink)]">
                {React.cloneElement(item.icon, { className: "h-5 w-5 shrink-0" })}
                <span className="whitespace-nowrap uppercase tracking-widest">{item.label}</span>
              </a>
            </li>
          ))}
          <li className="mt-1 border-t border-white/10 pt-1">
            <button type="button" onClick={scrollToTop} className="flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-sm font-medium text-[var(--ink-dim)] transition-colors hover:bg-white/10 hover:text-[var(--ink)]">
              <ArrowUp className="h-5 w-5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <span className="whitespace-nowrap uppercase tracking-widest">Back to top</span>
            </button>
          </li>
        </ul>
      </details>
    </nav>
  );
}
