
"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

interface HeroMarqueeProps {
  name: string;
  layer: "back" | "front";
}

export default function HeroMarquee({
  name,
  layer,
}: HeroMarqueeProps) {
  return (
    <div
      aria-hidden="true"
      className={`hero-marquee hero-marquee--${layer}`}
    >
      <div className="hero-marquee-track" data-marquee-track>
        {Array.from({ length: 4 }, (_, index) => (
          <span
            key={index}
            className="hero-marquee-text"
          >
            {name} —&nbsp;
          </span>
        ))}
      </div>
    </div>
  );
}

/**
 * Both marquee layers share one animation position.
 * No React state updates occur during animation.
 */
export function useHeroMarquee(
  heroRef: React.RefObject<HTMLElement | null>,
  enabled: boolean
) {
  useEffect(() => {
    const hero = heroRef.current;

    if (!hero || !enabled) return;

    const tracks = Array.from(
      hero.querySelectorAll<HTMLElement>(
        "[data-marquee-track]"
      )
    );

    if (!tracks.length) return;

    const firstItem =
      tracks[0].firstElementChild as HTMLElement | null;

    if (!firstItem) return;

    const media = gsap.matchMedia();

    media.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const BASE_SPEED = 95;
        const SMOOTHNESS = 5;

        let position = 0;
        let velocity = -BASE_SPEED;
        let targetVelocity = -BASE_SPEED;
        let lastScroll = Math.max(0, window.scrollY);
        let itemWidth = firstItem.offsetWidth;
        let visible = false;
        let running = false;

        const setters = tracks.map((track) =>
          gsap.quickSetter(track, "x", "px")
        );

        const paint = () => {
          setters.forEach((setX) => setX(position));
        };

        const onScroll = () => {
          const current = Math.max(0, window.scrollY);
          const delta = current - lastScroll;

          if (Math.abs(delta) < 0.5) return;

          // Down: left to right.
          // Up: right to left.
          targetVelocity =
            delta > 0 ? BASE_SPEED : -BASE_SPEED;

          lastScroll = current;
        };

        const animate = (
          _time: number,
          deltaTime: number
        ) => {
          if (!itemWidth) return;

          const dt = Math.min(deltaTime, 50) / 1000;

          // Smooth, frame-rate-independent reversal.
          velocity +=
            (targetVelocity - velocity) *
            (1 - Math.exp(-SMOOTHNESS * dt));

          position += velocity * dt;

          position = gsap.utils.wrap(
            -itemWidth,
            0,
            position
          );

          paint();
        };

        const updateTicker = () => {
          const shouldRun =
            visible && !document.hidden;

          if (shouldRun && !running) {
            gsap.ticker.add(animate);
            running = true;
          } else if (!shouldRun && running) {
            gsap.ticker.remove(animate);
            running = false;
          }
        };

        const resizeObserver = new ResizeObserver(() => {
          const nextWidth = firstItem.offsetWidth;

          if (nextWidth > 0) {
            position = itemWidth
              ? (position / itemWidth) * nextWidth
              : 0;

            itemWidth = nextWidth;
            paint();
          }
        });

        resizeObserver.observe(firstItem);

        const intersectionObserver =
          new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            updateTicker();
          });

        intersectionObserver.observe(hero);

        window.addEventListener("scroll", onScroll, {
          passive: true,
        });

        document.addEventListener(
          "visibilitychange",
          updateTicker
        );

        return () => {
          gsap.ticker.remove(animate);

          resizeObserver.disconnect();
          intersectionObserver.disconnect();

          window.removeEventListener(
            "scroll",
            onScroll
          );

          document.removeEventListener(
            "visibilitychange",
            updateTicker
          );

          tracks.forEach((track) => {
            track.style.removeProperty("transform");
          });
        };
      }
    );

    return () => media.revert();
  }, [heroRef, enabled]);
}
