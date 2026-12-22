"use client";

import { useEffect, useRef, useState } from "react";
import { SECTIONS } from "@/lib/sections";

const GAP = 92; // px between rows
const TILT = 9; // deg per row of distance
const DROP = 11; // px each row slides left (the arc)
const VISIBLE = 2; // rows shown above/below the active one
const WHEEL_LOCK_MS = 380;

interface ArcListProps {
  arcRef?: React.RefObject<HTMLDivElement | null>;
}

/** Curved, tilted list: active row is centred and large, neighbours fade and fan out on an arc. */
export default function ArcList({ arcRef }: ArcListProps) {
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const box = useRef<HTMLDivElement>(null);
  const links = useRef<Array<HTMLAnchorElement | null>>([]);

  const go = (i: number, focus = false) => {
    const n = Math.min(Math.max(i, 0), SECTIONS.length - 1);
    activeRef.current = n;
    setActive(n);
    if (focus) links.current[n]?.focus({ preventScroll: true });
  };

  // Wheel over the list steps through it; at either end the page scrolls normally.
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let locked = false;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 8) return;
      const next = activeRef.current + Math.sign(e.deltaY);
      if (next < 0 || next >= SECTIONS.length) return;
      e.preventDefault();
      if (locked) return;
      locked = true;
      window.setTimeout(() => (locked = false), WHEEL_LOCK_MS);
      activeRef.current = next;
      setActive(next);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const k = e.key;
    if (k === "ArrowDown" || k === "ArrowRight") go(active + 1, true);
    else if (k === "ArrowUp" || k === "ArrowLeft") go(active - 1, true);
    else if (k === "Home") go(0, true);
    else if (k === "End") go(SECTIONS.length - 1, true);
    else return;
    e.preventDefault();
  };

  return (
    <div ref={arcRef} className="w-[min(100%,28rem)]" style={{ opacity: 0, transform: "translateX(-30px)" }}>
      <div ref={box} className="relative h-[clamp(240px,36dvh,500px)] md:h-[clamp(300px,52dvh,500px)]">
        <ul onKeyDown={onKeyDown} aria-label="Sections" className="m-0 list-none p-0">
          {SECTIONS.map((s, i) => {
            const d = i - active;
            const on = d === 0;
            const shown = Math.abs(d) <= VISIBLE;
            const opacity = on ? 1 : shown ? (Math.abs(d) === 1 ? 0.5 : 0.28) : 0;
            return (
              <li
                key={s.id}
                className="arc-item absolute left-8 top-1/2"
                style={{
                  opacity,
                  pointerEvents: shown ? "auto" : "none",
                  transform: `translate3d(${-DROP * d * d}px, ${d * GAP}px, 0) translateY(-50%) rotate(${d * TILT}deg) scale(${on ? 1 : 0.78})`,
                }}
                onPointerEnter={(e) => e.pointerType === "mouse" && go(i)}
              >
                {on && (
                  <span aria-hidden="true" className="absolute -left-7 top-[0.45em] text-2xl text-[var(--ink-dim)]">
                    ›
                  </span>
                )}
                <a
                  ref={(el) => {
                    links.current[i] = el;
                  }}
                  href={`#${s.id}`}
                  tabIndex={on ? 0 : -1}
                  aria-current={on ? "true" : undefined}
                  className="block whitespace-nowrap text-[clamp(1.75rem,3.4vw,2.75rem)] font-semibold leading-tight tracking-tight text-[var(--ink)] no-underline"
                  onFocus={() => go(i)}
                  onClick={(e) => {
                    if (!on && window.matchMedia("(pointer: coarse)").matches) {
                      e.preventDefault(); // first tap focuses the row, second tap navigates
                      go(i);
                    }
                  }}
                >
                  {s.label}
                </a>
                <span
                  className="block pt-1 text-sm text-[var(--ink-dim)] transition-opacity duration-500"
                  style={{ opacity: on ? 1 : 0 }}
                  aria-hidden={!on}
                >
                  {s.subtitle}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
