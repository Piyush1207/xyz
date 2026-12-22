
"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowDownRight, Globe } from "lucide-react";

import HeroMarquee, {
  useHeroMarquee,
} from "@/components/HeroMarquee";

import { HERO_IMAGE_SRC } from "@/lib/config";

type Ref<T extends HTMLElement> =
  React.RefObject<T | null>;

interface HeroProps {
  headingRef: Ref<HTMLHeadingElement>;
  taglineRef: Ref<HTMLParagraphElement>;
  titleRef: Ref<HTMLParagraphElement>;
  canvasRef: Ref<HTMLDivElement>;
  arcRef: Ref<HTMLDivElement>;
  preloaderComplete: boolean;
}

const NAME = "Dr. Nitin Satpute";

export default function Hero({
  headingRef,
  taglineRef,
  titleRef,
  canvasRef,
  arcRef,
  preloaderComplete,
}: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);

  useHeroMarquee(heroRef, preloaderComplete);

  return (
    <section
      ref={heroRef}
      id="top"
      aria-labelledby="hero-heading"
      className="portfolio-hero"
    >
      {/* Background */}
      <div
        aria-hidden="true"
        className="hero-background"
      />

      {/* Accessible heading and preloader animation target */}
      <h1
        id="hero-heading"
        className="sr-only"
      >
        {NAME}
      </h1>

      {/* Layer 1: Solid typography behind portrait */}
      <div className="hero-back-layer">
        <HeroMarquee name={NAME} layer="back" />
      </div>

      {/* Layer 2: Portrait */}
      <div
        ref={canvasRef}
        className="hero-portrait-layer"
        style={{
          opacity: 0,
          transform: "scale(0.95)",
        }}
      >
        <Image
          src={HERO_IMAGE_SRC}
          alt="Illustrative portfolio portrait"
          fill
          priority
          unoptimized
          sizes="(max-width: 768px) 100vw, 65vw"
          className="hero-portrait"
        />
      </div>

      {/* Layer 3: Foreground outlined typography */}
      <h2
        ref={headingRef}
        aria-hidden="true"
        className="hero-front-layer"
        style={{
          opacity: 0,
          transform: "translateY(60px)",
        }}
      >
        <HeroMarquee name={NAME} layer="front" />
      </h2>

      {/* Location badge */}
      <div
        ref={arcRef}
        className="hero-location"
        style={{
          opacity: 0,
          transform: "translateX(-30px)",
        }}
      >
        <p>
          Based in
          <br />
          Dubai, UAE
        </p>

        <div className="hero-globe">
          <Globe
            size={36}
            strokeWidth={1.25}
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Professional information */}
      <div className="hero-profession">
        <ArrowDownRight
          className="hero-direction-arrow"
          strokeWidth={1.4}
          aria-hidden="true"
        />

        <p
          ref={taglineRef}
          className="hero-profession-title"
          style={{
            opacity: 0,
            transform: "translateY(40px)",
          }}
        >
          Lead Principal
          <br />
          Software Developer
        </p>

        <p
          ref={titleRef}
          className="hero-profession-subtitle"
          style={{
            opacity: 0,
            transform: "translateY(40px)",
          }}
        >
          Oracle Corporation
          <br />
          Exploring, Evaluating and Establishing.
        </p>
      </div>
    </section>
  );
}
