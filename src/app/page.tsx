"use client";

import { useEffect, useRef, useState } from "react";

import Preloader from "@/components/Preloader";
import Hero from "@/components/Hero";
import Sections from "@/components/Sections";
import Footer from "@/components/Footer";

import { HERO_IMAGE_SRC } from "@/lib/config";

export default function Home() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const titleRef = useRef<HTMLParagraphElement>(null);

  // Retained for compatibility with the existing preloader.
  const ctaPrimaryRef = useRef<HTMLAnchorElement>(null);
  const ctaSecondaryRef = useRef<HTMLAnchorElement>(null);

  const arcRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLDivElement>(null);

  const [preloaderComplete, setPreloaderComplete] =
    useState(false);

  useEffect(() => {
    if (!preloaderComplete) return;
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const raf = requestAnimationFrame(() => {
      const el = document.getElementById(id);
      if (el) window.scrollTo(0, Math.max(0, Math.round(el.getBoundingClientRect().top + window.scrollY)));
    });
    return () => cancelAnimationFrame(raf);
  }, [preloaderComplete]);

  return (
    <>
      <Preloader
        onComplete={() => setPreloaderComplete(true)}
        criticalImages={[HERO_IMAGE_SRC]}
        heroRefs={{
          nav: navRef,
          heading: headingRef,
          tagline: taglineRef,
          title: titleRef,
          ctaPrimary: ctaPrimaryRef,
          ctaSecondary: ctaSecondaryRef,
          canvas: canvasRef,
          arc: arcRef,
        }}
      />

      <main
        id="main"
        data-preloader-complete={preloaderComplete}
      >
        <Hero
          headingRef={headingRef}
          taglineRef={taglineRef}
          titleRef={titleRef}
          canvasRef={canvasRef}
          arcRef={arcRef}
          preloaderComplete={preloaderComplete}
        />

        <Sections />

        <Footer />
      </main>
    </>
  );
}