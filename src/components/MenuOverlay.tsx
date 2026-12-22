"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { SOCIALS, CONTACT } from "@/lib/sections";
import { MENU_LINKS } from "@/lib/menu";
import { UNDERLINE } from "@/lib/ui";

interface MenuOverlayProps {
  open: boolean;
  onClose: () => void;
  /** The header MENU/CLOSE toggle. It stays above the curtain and its label rolls between states. */
  triggerRef: React.RefObject<HTMLButtonElement | null>;
}

type MenuState = "closed" | "open" | "closing";

/** Playback speed when the master timeline runs backwards, so closing feels snappier than opening. */
const CLOSE_SPEED = 1.7;

/* ---- iOS-safe scroll lock (fixed body, exact position restored on unlock) ---- */
let lockedY = 0;
let locked = false;
function lockScroll() {
  if (locked) return;
  locked = true;
  lockedY = window.scrollY;
  const b = document.body.style;
  b.position = "fixed";
  b.top = `-${lockedY}px`;
  b.left = "0";
  b.right = "0";
  b.width = "100%";
}
function unlockScroll() {
  if (!locked) return;
  locked = false;
  const b = document.body.style;
  b.position = b.top = b.left = b.right = b.width = "";
  const html = document.documentElement;
  const prev = html.style.scrollBehavior;
  html.style.scrollBehavior = "auto";
  window.scrollTo(0, lockedY);
  html.style.scrollBehavior = prev;
}

/** Background content is inert while the menu is open (screen readers + tab order). */
function setBackgroundInert(on: boolean) {
  document.querySelectorAll<HTMLElement>("main, .skip-link").forEach((el) => {
    el.inert = on;
  });
}

const prefersReduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function MenuOverlay({ open, onClose, triggerRef }: MenuOverlayProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const scrollTweenRef = useRef<gsap.core.Tween | null>(null);
  const pendingRef = useRef<string | null>(null);
  const openRef = useRef(open);
  const mountedOpenOnce = useRef(false);
  // Filled after mount: new Date() during prerender is rejected by Cache Components.
  const yearRef = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (yearRef.current) yearRef.current.textContent = String(new Date().getFullYear());
  }, []);

  const setState = (s: MenuState) => {
    if (rootRef.current) rootRef.current.dataset.state = s;
    document.documentElement.dataset.menu = s;
  };

  /* ---------- Master timeline: one paused, reversible timeline = rapid-click safe ---------- */
  useEffect(() => {
    const root = rootRef.current;
    const toggle = triggerRef.current;
    if (!root || !toggle) return;

    const mm = gsap.matchMedia();
    mm.add(
      { reduce: "(prefers-reduced-motion: reduce)", full: "(prefers-reduced-motion: no-preference)" },
      (ctx) => {
        const reduce = Boolean(ctx.conditions?.reduce);
        const lines = root.querySelectorAll<HTMLElement>("[data-menu-line]");
        const foot = root.querySelectorAll<HTMLElement>("[data-menu-foot]");
        const lblMenu = toggle.querySelector<HTMLElement>("[data-label-menu]");
        const lblClose = toggle.querySelector<HTMLElement>("[data-label-close]");
        const CLIP_CLOSED = "inset(0% 0% 100% 0%)";
        const CLIP_OPEN = "inset(0% 0% 0% 0%)";

        const tl = gsap.timeline({
          paused: true,
          onReverseComplete: () => {
            setState("closed");
            unlockScroll(); // no-op when a link navigation already unlocked it
          },
        });

        if (reduce) {
          // No movement: quick cross-fade only.
          tl.fromTo(root, { opacity: 0, clipPath: CLIP_OPEN }, { opacity: 1, clipPath: CLIP_OPEN, duration: 0.2, ease: "none" }, 0)
            .set(lines, { yPercent: 0 }, 0)
            .set(lblMenu, { yPercent: -115 }, 0)
            .set(lblClose, { yPercent: 0, autoAlpha: 1 }, 0)
            .fromTo(foot, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2, ease: "none" }, 0);
        } else {
          tl.fromTo(root, { clipPath: CLIP_CLOSED }, { clipPath: CLIP_OPEN, duration: 0.85, ease: "power4.inOut" }, 0)
            .fromTo(lblMenu, { yPercent: 0 }, { yPercent: -115, duration: 0.55, ease: "power3.inOut" }, 0.08)
            .fromTo(lblClose, { yPercent: 115, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.55, ease: "power3.inOut" }, 0.16)
            .fromTo(lines, { yPercent: 118 }, { yPercent: 0, duration: 0.8, ease: "power4.out", stagger: 0.055 }, 0.4)
            .fromTo(foot, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: "power3.out", stagger: 0.06 }, 0.75);
        }

        tlRef.current = tl;
        // Media query flipped while the menu was open: rebuild already finished.
        if (openRef.current) {
          setState("open");
          tl.progress(1);
        }
        return () => {
          tl.kill();
          if (tlRef.current === tl) tlRef.current = null;
        };
      },
    );

    return () => {
      mm.revert(); // kills timelines and clears every inline style GSAP wrote
      scrollTweenRef.current?.kill();
      if (locked) unlockScroll();
      setBackgroundInert(false);
      delete document.documentElement.dataset.menu;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- built once; refs are stable
  }, []);

  /* ---------- Scroll to a section under the retracting curtain ---------- */
  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    const html = document.documentElement;
    const startY = window.scrollY;
    const endY = id === "top" ? 0 : Math.max(0, Math.round(target.getBoundingClientRect().top + startY));

    history.pushState(null, "", `#${id}`);

    const focusTarget = () => {
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    };

    if (prefersReduced() || startY === endY) {
      const prev = html.style.scrollBehavior;
      html.style.scrollBehavior = "auto";
      window.scrollTo(0, endY);
      html.style.scrollBehavior = prev;
      focusTarget();
      return;
    }

    const prevBehavior = html.style.scrollBehavior;
    html.style.scrollBehavior = "auto"; // GSAP drives the scroll; CSS smooth would fight it
    html.dataset.menuNav = "";
    const proxy = { y: startY };
    const stop = () => {
      scrollTweenRef.current?.kill();
      scrollTweenRef.current = null;
      html.style.scrollBehavior = prevBehavior;
      delete html.dataset.menuNav;
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchstart", stop);
      window.removeEventListener("keydown", stop);
    };
    // Any user input takes over from the programmatic scroll.
    window.addEventListener("wheel", stop, { passive: true, once: true });
    window.addEventListener("touchstart", stop, { passive: true, once: true });
    window.addEventListener("keydown", stop, { once: true });

    scrollTweenRef.current = gsap.to(proxy, {
      y: endY,
      duration: Math.min(1.5, Math.max(0.9, Math.abs(endY - startY) / 4000)),
      ease: "power3.inOut",
      onUpdate: () => window.scrollTo(0, proxy.y),
      onComplete: () => {
        stop();
        focusTarget();
      },
    });
  };

  /* ---------- Open / close: drive the timeline from React state ---------- */
  useEffect(() => {
    openRef.current = open;
    const root = rootRef.current;
    const tl = tlRef.current;
    if (!root || !tl) return;

    if (open) {
      mountedOpenOnce.current = true;
      scrollTweenRef.current?.kill();
      pendingRef.current = null;
      lockScroll();
      setBackgroundInert(true);
      setState("open");
      tl.timeScale(1).play();
      return;
    }

    if (!mountedOpenOnce.current) return; // initial mount: nothing to close
    setBackgroundInert(false);
    setState("closing");

    const id = pendingRef.current;
    pendingRef.current = null;
    if (id) {
      unlockScroll(); // restores the exact position instantly; the curtain hides the handover
      scrollToSection(id);
    } else {
      triggerRef.current?.focus({ preventScroll: true });
    }
    tl.timeScale(prefersReduced() ? 1 : CLOSE_SPEED).reverse();
  }, [open, triggerRef]);

  /* ---------- Keyboard: Escape closes, Tab is trapped in toggle + overlay ---------- */
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab") return;
      const root = rootRef.current;
      const toggle = triggerRef.current;
      if (!root || !toggle) return;
      const items = [toggle, ...Array.from(root.querySelectorAll<HTMLElement>("a[href]"))];
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement as HTMLElement | null;
      if (!active || !items.includes(active)) {
        e.preventDefault();
        first.focus();
      } else if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };
    const onHash = () => onClose();
    document.addEventListener("keydown", onKey);
    window.addEventListener("hashchange", onHash);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("hashchange", onHash);
    };
  }, [open, onClose, triggerRef]);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (!document.getElementById(id)) return;
    e.preventDefault();
    pendingRef.current = id;
    onClose();
  };

  const hashBase = usePathname() === "/" ? "" : "/";
  const externals = SOCIALS.filter((s) => !s.href.startsWith("mailto:"));
  const email = CONTACT.href.replace(/^mailto:/, "");

  return (
    <div
      ref={rootRef}
      id="main-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Main menu"
      data-state="closed"
      className="menu-root fixed inset-0 z-[45] bg-[var(--bg-0)] p-[clamp(8px,1.4vw,20px)] text-[var(--ink)]"
    >
      <div className="grid h-full grid-rows-[1fr_auto] overflow-y-auto overscroll-contain rounded-[clamp(16px,2vw,28px)] bg-[linear-gradient(150deg,var(--bg-1)_0%,var(--bg-2)_100%)] px-[clamp(1.25rem,4vw,3rem)] pb-[calc(env(safe-area-inset-bottom,0px)+clamp(1.25rem,3vw,2.5rem))] pt-[calc(env(safe-area-inset-top,0px)+4.5rem)]">
        <nav aria-label="Main" className="self-center py-4">
          <ul className="menu-list m-0 flex list-none flex-col items-center p-0">
            {MENU_LINKS.map((l) => (
              <li key={l.id} className="m-0">
                <a
                  href={`${hashBase}#${l.id}`}
                  onClick={(e) => go(e, l.id)}
                  className="menu-link inline-block font-display text-[clamp(2.25rem,min(8.2vw,8.4dvh),6.75rem)] uppercase leading-[0.95] tracking-[-0.01em]"
                >
                  <span className="block overflow-hidden py-[0.03em]">
                    <span data-menu-line className="block">
                      <span className="menu-roll" data-text={l.label}>
                        <span>{l.label}</span>
                        <span aria-hidden="true">{l.label}</span>
                      </span>
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-end justify-between gap-x-6 gap-y-2 text-[clamp(0.9rem,1.3vw,1.25rem)] font-medium tracking-tight max-md:flex-col max-md:items-start">
          <span data-menu-foot className="text-[var(--ink-dim)]">
            © <span ref={yearRef} suppressHydrationWarning /> Dr. Nitin Satpute
          </span>
          <ul className="m-0 flex list-none flex-wrap justify-end gap-x-6 p-0 max-md:justify-start">
            {externals.map((s) => (
              <li key={s.label} data-menu-foot>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="group inline-flex min-h-11 items-center">
                  <span className={UNDERLINE}>{s.label}</span>
                </a>
              </li>
            ))}
            <li data-menu-foot>
              <a href={CONTACT.href} className="group inline-flex min-h-11 items-center">
                <span className={UNDERLINE}>{email}</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}