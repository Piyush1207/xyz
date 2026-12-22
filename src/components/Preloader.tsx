"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { gsap } from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, CustomEase);

/* -------------------------------------------------------------------------- */
/*  Config                                                                    */
/* -------------------------------------------------------------------------- */

export const GREETINGS = [
  "Hello",
  "Bonjour",
  "नमस्ते",
  "स्वागत आहे",
  "Ciao",
  "Hola",
  "Olá",
  "こんにちは",
  "Hallå",
  "Guten Tag",
  "Hallo",
  "Welcome",
] as const;

/** Seconds. Greeting #1 holds, #2..#12 flip every `step`, "Welcome" lingers. */
const T = {
  firstHold: 0.5,
  step: 0.12,
  welcomeHold: 0.35,
  textFade: 0.25,
  exit: 1.0,
} as const;

/**
 * The curtain is ONE path in a 100x120 viewBox (stretched with
 * preserveAspectRatio="none"). y=100 is the bottom of the viewport, the extra
 * 20 units below hold the downward bulge, so the curve is never clipped.
 * Both strings share the same command structure so GSAP can tween `d`
 * number-by-number (no MorphSVG needed).
 */
const PATH_FLAT = "M-1 0 H101 V100 Q50 100 -1 100 Z";
const PATH_BULGE = "M-1 0 H101 V100 Q50 135 -1 100 Z";

/** Everything that must not be focusable / clickable until the curtain is gone. */
const INERT_SELECTOR = 'main, nav, [role="navigation"], [data-preloader-inert]';

/* -------------------------------------------------------------------------- */
/*  Types + hero helpers                                                      */
/* -------------------------------------------------------------------------- */

type HeroRef = RefObject<HTMLElement | null>;

export interface PreloaderHeroRefs {
  nav: HeroRef;
  heading: HeroRef;
  tagline: HeroRef;
  title: HeroRef;
  ctaPrimary: HeroRef;
  ctaSecondary: HeroRef;
  canvas: HeroRef;
  /** Optional: the hero arc list, slides in from the left. */
  arc?: HeroRef;
}

interface PreloaderProps {
  onComplete?: () => void;
  heroRefs: PreloaderHeroRefs;
  /** URLs of critical images to decode before the curtain lifts. */
  criticalImages?: string[];
  /** Hard cap on how long asset loading may hold the curtain (ms). */
  maxWaitMs?: number;
}

const nonNull = <E,>(v: E | null | undefined): v is E => v != null;

function resolveHero(refs: PreloaderHeroRefs) {
  const heading = refs.heading.current;
  return {
    // The navbar lives in the root layout, so page.tsx's navRef is never attached.
    nav:
      refs.nav.current ??
      document.querySelector<HTMLElement>("[data-nav]"),
    heading,
    chars: heading
      ? Array.from(heading.querySelectorAll<HTMLElement>(".char"))
      : [],
    fades: [refs.tagline.current, refs.title.current].filter(nonNull),
    ctas: [refs.ctaPrimary.current, refs.ctaSecondary.current].filter(nonNull),
    canvas: refs.canvas.current,
    arc: refs.arc?.current ?? null,
  };
}

type HeroTargets = ReturnType<typeof resolveHero>;
type EntranceMode = "full" | "quick" | "reduced";

/** Adds the hero entrance to the master timeline at time `at`. */
function addHeroEntrance(
  tl: gsap.core.Timeline,
  at: number,
  hero: HeroTargets,
  mode: EntranceMode,
) {
  const { nav, heading, chars, fades, ctas, canvas, arc } = hero;

  if (mode === "reduced") {
    if (heading) tl.set(heading, { opacity: 1, y: 0 }, at);
    const all = [canvas, arc, ...fades, ...ctas].filter(nonNull);
    tl.to(
      all,
      { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "power1.out" },
      at,
    );
    return;
  }

  const k = mode === "quick" ? 0.6 : 1; // quick = returning visitor, no curtain
  const ease = "expo.out";

  // Nav: subtle fade. The overlay still covers it, so hiding it now doesn't flash.
  if (nav && mode === "full") {
    gsap.set(nav, { opacity: 0 });
    tl.to(nav, { opacity: 1, duration: 0.8 * k, ease: "power2.out" }, at + 0.15 * k);
  }

  // 3D scene container: scale 0.95 -> 1 (applies to whatever mounts inside it).
  if (canvas) {
    tl.fromTo(
      canvas,
      { opacity: 0, scale: 0.95, transformOrigin: "50% 50%" },
      { opacity: 1, scale: 1, duration: 1.4 * k, ease },
      at + 0.1 * k,
    );
  }

  // Heading: staggered per-character reveal (same look the hero already had).
  if (heading) {
    if (chars.length) {
      gsap.set(chars, { opacity: 0 });
      tl.set(heading, { opacity: 1, y: 0 }, at + 0.2 * k);
      tl.fromTo(
        chars,
        {
          opacity: 0,
          y: 60,
          rotateX: -80,
          transformPerspective: 700,
          transformOrigin: "50% 100%",
        },
        { opacity: 1, y: 0, rotateX: 0, duration: 1 * k, stagger: 0.035 * k, ease },
        at + 0.2 * k,
      );
    } else {
      tl.fromTo(
        heading,
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 1 * k, ease },
        at + 0.2 * k,
      );
    }
  }

  // Arc list slides in from the left.
  if (arc) {
    tl.fromTo(
      arc,
      { opacity: 0, x: -30 },
      { opacity: 1, x: 0, duration: 1 * k, ease },
      at + 0.45 * k,
    );
  }

  // Tagline + professional title.
  if (fades.length) {
    tl.fromTo(
      fades,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.9 * k, stagger: 0.12 * k, ease },
      at + 0.5 * k,
    );
  }

  // CTAs. Their Tailwind `transition-all` would fight GSAP frame-by-frame,
  // so it's switched off while they animate and restored afterwards.
  if (ctas.length) {
    gsap.set(ctas, { transition: "none" });
    tl.fromTo(
      ctas,
      { opacity: 0, y: 30, scale: 0.95 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8 * k,
        stagger: 0.08 * k,
        ease,
        onComplete: () => {
          gsap.set(ctas, { clearProps: "transition" });
        },
      },
      at + 0.75 * k,
    );
  }
}

/* -------------------------------------------------------------------------- */
/*  Component                                                                 */
/* -------------------------------------------------------------------------- */

export default function Preloader({
  onComplete,
  heroRefs,
  criticalImages = [],
  maxWaitMs = 4000,
}: PreloaderProps) {
  // `done` starts false on server AND client, so SSR markup always matches.
  const [done, setDone] = useState(false);
  // useGSAP runs in a layout effect, which fires BEFORE the sibling <Hero>'s refs
  // are attached. Wait one frame so heroRefs resolve (the overlay is already painted).
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const rootRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const groupRef = useRef<HTMLParagraphElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useGSAP(
    () => {
      if (!mounted) return;
      const root = rootRef.current;
      const path = pathRef.current;
      const group = groupRef.current;
      const text = textRef.current;
      if (!root || !path || !group || !text) return;

      const html = document.documentElement;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      CustomEase.create("curtain", "0.76,0,0.24,1");
      const hero = resolveHero(heroRefs);

      /* ---- scroll lock + inert -------------------------------------------- */
      const stopTouch = (e: TouchEvent) => e.preventDefault();
      let locked = false;
      const lock = () => {
        if (locked) return;
        locked = true;
        html.dataset.pl = "active"; // CSS: html[data-pl="active"] { overflow: hidden }
        window.addEventListener("touchmove", stopTouch, { passive: false }); // iOS
      };
      const unlock = () => {
        if (!locked) return;
        locked = false;
        window.removeEventListener("touchmove", stopTouch);
      };

      const inertEls = new Set<Element>();
      const setInert = (on: boolean) => {
        if (on) {
          document.querySelectorAll(INERT_SELECTOR).forEach((el) => {
            if (root.contains(el)) return;
            el.setAttribute("inert", "");
            inertEls.add(el);
          });
        } else {
          inertEls.forEach((el) => el.removeAttribute("inert"));
          inertEls.clear();
        }
      };

      let finished = false;
      const finish = () => {
        if (finished) return;
        finished = true;
        setInert(false);
        unlock();
        html.dataset.pl = "done";
        setDone(true); // removes the overlay from the DOM
        onCompleteRef.current?.();
      };

      let cancelled = false;
      const cleanups: Array<() => void> = [];
      const teardown = () => {
        cancelled = true;
        cleanups.forEach((fn) => fn());
        setInert(false);
        unlock();
      };

      /* ---- first visit: ONE master timeline ------------------------------- */
      lock();
      setInert(true);

      let ready = false;
      let atGate = false;
      const tl = gsap.timeline({ paused: true });

      const resume = () => {
        if (ready && atGate) {
          atGate = false;
          tl.play();
        }
      };
      // Reached when the greetings are done. If assets aren't ready, wait here.
      const gate = () => {
        setInert(true); // catches late-mounted nav pieces (e.g. the social bar)
        if (!ready) {
          atGate = true;
          tl.pause();
        }
      };

      const last = GREETINGS.length - 1;
      const show = (i: number) => {
        text.textContent = GREETINGS[i];
      };

      // 1) Greeting sequence. The first greeting fades in via CSS (.pl-fade-in)
      //    so it appears before hydration; GSAP only owns the switching.
      let gateAt: number;
      if (reduce) {
        tl.call(show, [last], 0);
        gateAt = 0.4;
      } else {
        tl.call(show, [0], 0);
        for (let i = 1; i <= last; i++) {
          tl.call(show, [i], T.firstHold + (i - 1) * T.step);
        }
        gateAt = T.firstHold + (last - 1) * T.step + T.welcomeHold;
      }
      tl.call(gate, undefined, gateAt);

      if (reduce) {
        // Simplified: plain fade, hero fades in without movement.
        tl.to(root, { opacity: 0, duration: 0.4, ease: "power1.out" }, gateAt);
        addHeroEntrance(tl, gateAt, hero, "reduced");
        tl.call(finish, undefined, gateAt + 0.4);
      } else {
        const exitAt = gateAt + 0.1;

        // 2) "Welcome" fades out.
        tl.to(group, { opacity: 0, duration: T.textFade, ease: "power2.out" }, gateAt);

        // 3) Curtain: bottom edge bulges down, overlay travels up, curve flattens
        //    as it leaves. Only transforms + one path attribute are animated.
        tl.to(path, { attr: { d: PATH_BULGE }, duration: 0.4, ease: "power2.out" }, exitAt);
        tl.to(path, { attr: { d: PATH_FLAT }, duration: 0.6, ease: "power2.inOut" }, exitAt + 0.4);
        tl.to(root, { yPercent: -125, duration: T.exit, ease: "curtain" }, exitAt);

        // 4) Hero entrance rides the same timeline, starting as the curtain lifts.
        addHeroEntrance(tl, exitAt, hero, "full");

        // 5) Curtain gone: unlock scroll, enable content, drop the overlay.
        tl.call(finish, undefined, exitAt + T.exit);
      }

      /* ---- asset readiness (with a hard timeout) -------------------------- */
      const loadImage = (src: string) =>
        new Promise<void>((resolve) => {
          const img = new Image();
          img.onload = img.onerror = () => resolve();
          img.src = src;
        });

      const assets: Promise<unknown> = Promise.all([
        document.fonts ? document.fonts.ready : Promise.resolve(),
        ...criticalImages.map(loadImage),
      ]);
      const timeout = new Promise<void>((resolve) => {
        const id = window.setTimeout(resolve, maxWaitMs);
        cleanups.push(() => window.clearTimeout(id));
      });
      Promise.race([assets, timeout]).then(() => {
        if (cancelled) return;
        ready = true;
        resume();
      });

      tl.play(0);
      return teardown;
    },
    { dependencies: [mounted] },
  );

  if (done) return null;

  return (
    <div
      ref={rootRef}
      data-preloader-root
      data-nosnippet
      aria-hidden="true"
      className="fixed left-0 top-0 z-[9999] h-screen w-full will-change-transform"
      style={{ height: "100lvh" }}
    >
      {/* The dark curtain is the path itself: no rectangular background to clip. */}
      <svg
        className="absolute left-0 top-0 block h-[120%] w-full overflow-visible"
        viewBox="0 0 100 120"
        preserveAspectRatio="none"
        focusable="false"
      >
        <path ref={pathRef} d={PATH_FLAT} style={{ fill: "var(--curtain, #141414)" }} />
      </svg>

      <div className="absolute inset-0 flex items-center justify-center">
        <p
          ref={groupRef}
          className="pl-fade-in m-0 flex h-[1.4em] items-center gap-[0.4em] whitespace-nowrap font-medium leading-none"
          style={{
            fontFamily:
              "var(--font-geist-sans), ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif",
            fontSize: "clamp(28px, calc(18px + 2.1vw), 48px)",
            color: "var(--ink, #fff)",
          }}
        >
          <span className="block h-[0.22em] w-[0.22em] shrink-0 rounded-full bg-current" />
          <span ref={textRef}>{GREETINGS[0]}</span>
        </p>
      </div>
    </div>
  );
}
