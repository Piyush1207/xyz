"use client";

import { useEffect } from "react";
import About from "@/components/About";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Publications from "@/components/Publications";
import { SECTIONS } from "@/lib/sections";

/** Placeholder sections. Replace `blurb` with real content in src/lib/sections.ts. */
export default function Sections() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            (e.target as HTMLElement).dataset.in = "";
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      {SECTIONS.map((s) => s.id === "skills" ? <Skills key={s.id} /> : s.id === "about" ? <About key={s.id} /> : s.id === "education" ? <Education key={s.id} /> : s.id === "experience" ? <Experience key={s.id} /> : s.id === "projects" ? <Projects key={s.id} /> : s.id === "publications" ? <Publications key={s.id} /> : (
        <section
          key={s.id}
          id={s.id}
          aria-labelledby={`${s.id}-heading`}
          className="flex min-h-[80dvh] flex-col justify-center px-[clamp(1.5rem,8vw,8rem)] py-[clamp(5rem,12vw,9rem)] max-sm:pl-16"
        >
          <p data-reveal className="mb-4 text-sm font-medium tracking-[0.2em] text-[var(--ink-dim)]">
            {s.index}
          </p>
          <h2
            data-reveal
            id={`${s.id}-heading`}
            className="text-[clamp(2.5rem,7vw,6rem)] font-bold leading-none tracking-tight"
          >
            {s.label}
          </h2>
          <p data-reveal className="mt-6 max-w-xl text-lg text-[var(--ink-dim)]">
            {s.blurb}
          </p>
        </section>
      ))}
    </>
  );
}
