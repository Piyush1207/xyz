"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import MenuOverlay from "@/components/MenuOverlay";
import { SOCIALS } from "@/lib/sections";
import { UNDERLINE } from "@/lib/ui";

const SOLID_AFTER = 80; // px: header gets a background
const HIDE_AFTER = 200; // px: hide-on-scroll-down starts, desktop only

/** Header: name left, MENU/CLOSE toggle centred. The toggle stays above the curtain and rolls MENU -> CLOSE. */
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const onHome = usePathname() === "/";
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const linkedin = SOCIALS.find((s) => s.label === "LinkedIn");

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    let last = window.scrollY;
    let raf = 0;
    const desktop = window.matchMedia("(min-width: 768px)");
    const update = () => {
      raf = 0;
      if (document.body.style.position === "fixed") return; // menu scroll lock active
      const y = Math.max(0, window.scrollY);
      setSolid(y > SOLID_AFTER);
      if (Math.abs(y - last) > 4) {
        // Keep the header (and its MENU button) in place while a menu link scrolls the page.
        const navigating = "menuNav" in document.documentElement.dataset;
        setHidden(!navigating && desktop.matches && y > HIDE_AFTER && y > last);
        last = y;
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Prevent body scroll when menu is open on mobile
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        data-nav
        data-preloader-inert
        onFocusCapture={() => setHidden(false)}
        className={[
          "site-header fixed inset-x-0 top-0 z-50 grid grid-cols-[1fr_auto] items-center md:grid-cols-[1fr_auto_1fr]",
          "px-[clamp(1rem,3vw,2rem)] pb-2 pt-[calc(env(safe-area-inset-top,0px)+0.5rem)]",
          // Dark text over the grey hero (white on #999e9f fails AA); light text once the bar is solid.
          solid
            ? "bg-[rgb(13_18_32/0.85)] text-[var(--ink)] shadow-[0_1px_0_rgb(255_255_255/0.06),0_8px_24px_rgb(0_0_0/0.25)] backdrop-blur-md"
            : onHome
            ? "text-[#1c1d20]"
            : "text-[var(--ink)]",
          hidden && !open ? "-translate-y-full" : "",
        ].join(" ")}
      >
        <a
          href={onHome ? "#top" : "/"}
          inert={open}
          data-header-fade
          aria-label="Dr. Nitin Satpute, home"
          className="group inline-flex min-h-11 items-center justify-self-start text-[clamp(13px,1.8vw,15px)] font-medium truncate"
        >
          <span className={UNDERLINE}>© Dr. Nitin Satpute</span>
        </a>

        <button
          ref={triggerRef}
          type="button"
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls="main-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
          className="group inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-self-end px-1 font-display text-[clamp(1.5rem,2.2vw,2.5rem)] uppercase leading-none md:justify-self-center touch-manipulation"
        >
          {/* Both labels share one grid cell; GSAP rolls them through the overflow mask. */}
          <span className={`${UNDERLINE} grid overflow-hidden text-center`}>
            <span data-label-menu aria-hidden="true" className="[grid-area:1/1]">
              Menu
            </span>
            <span data-label-close aria-hidden="true" className="menu-label-close [grid-area:1/1]">
              Close
            </span>
          </span>
        </button>

        {linkedin && (
          <a
            href={linkedin.href}
            inert={open}
            data-header-fade
            className="group hidden min-h-11 items-center justify-self-end text-[clamp(13px,1.8vw,15px)] font-medium md:inline-flex"
          >
            <span className={UNDERLINE}>{linkedin.label}</span>
          </a>
        )}
      </header>

      <MenuOverlay open={open} onClose={close} triggerRef={triggerRef} />
    </>
  );
}