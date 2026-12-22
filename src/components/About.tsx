"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowDownRight } from "lucide-react";
import { INTRO, CHAPTERS } from "@/lib/about";
import styles from "./About.module.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function About() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 900px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)", () => {
      const scope = root.current!;
      const scroller = stage.current; // .stage is now the scroll container
      
      gsap.fromTo(scope.querySelectorAll("[data-about-word]"), { color: "#858585" }, {
        color: "#f1f0ec", stagger: 0.12, ease: "none",
        scrollTrigger: { trigger: scope.querySelector("[data-about-intro]"), start: "top 75%", end: "center 45%", scrub: true, scroller },
      });
      const cards = Array.from(scope.querySelectorAll<HTMLElement>("[data-about-chapter]"));
      cards.forEach((card, i) => {
        ScrollTrigger.create({ trigger: card, start: "top center", end: "bottom center", onEnter: () => setActive(i), onEnterBack: () => setActive(i), scroller });
        gsap.fromTo(card.querySelector("[data-about-copy]"), { y: 36, opacity: 0.45 }, { y: 0, opacity: 1, ease: "power2.out", scrollTrigger: { trigger: card, start: "top 85%", end: "top 35%", scrub: true, scroller } });
      });
      if (stage.current && progress.current) {
        gsap.fromTo(progress.current, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: stage.current, start: "top top", end: "bottom bottom", scrub: true, scroller } });
      }
      return () => setActive(0);
    });
    return () => mm.revert();
  }, { scope: root });

  return (
    <section ref={root} id="about" aria-labelledby="about-heading" className={styles.about}>
      <div className={styles.intro} data-about-intro>
        <div className={styles.meta}><h2 id="about-heading">01 / About me</h2><span>The story behind the work</span></div>
        <p className={styles.manifesto}>{INTRO.map(line => <span className={styles.line} key={line}>{line.split(" ").map((word, i) => <span data-about-word key={i}>{word}{" "}</span>)}</span>)}</p>
        <div className={styles.meta}><span>Researcher — Engineer — Leader</span><a href="#about-chapter-1" aria-label="Explore biography"><ArrowDownRight aria-hidden="true" /></a></div>
      </div>
      <div ref={stage} className={styles.stage}>
        <aside className={styles.sidebar} aria-label="Biography chapters">
          <div className={styles.sideInner}>
            <span className={styles.eyebrow}>The biography / 01—04</span>
            <p className={styles.sideTitle}>About.</p>
            <nav aria-label="About chapters">{CHAPTERS.map((c, i) => <a key={c.name} href={`#about-chapter-${i + 1}`} aria-current={active === i ? "location" : undefined} className={active === i ? styles.active : undefined}><span>0{i + 1}</span>{c.name}<ArrowDownRight aria-hidden="true" size={18} /></a>)}</nav>
            <div className={styles.track} aria-hidden="true"><div ref={progress} className={styles.progress}/></div>
          </div>
        </aside>
        <div className={styles.chapters}>{CHAPTERS.map((c, i) => <article key={c.name} id={`about-chapter-${i + 1}`} data-about-chapter className={styles.chapter} aria-labelledby={`about-title-${i}`}>
          <div data-about-copy>
            <span className={styles.number} aria-hidden="true">0{i + 1}</span>
            <p className={styles.eyebrow}>{c.name}</p>
            <h3 id={`about-title-${i}`}>{c.headline}</h3>
            <p className={styles.body}>{c.body}</p>
            <p className={styles.tags}>{c.tags}</p>
          </div>
        </article>)}</div>
      </div>
      <div className={styles.outro}>
        <p className={styles.eyebrow}>The philosophy</p>
        <p className={styles.closing}>Research is where it begins.<span>Impact is where it matters.</span></p>
      </div>
    </section>
  );
}
