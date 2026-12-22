"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowDownRight } from "lucide-react";
import { EDUCATION, COLLABORATORS } from "@/lib/education";
import styles from "./Education.module.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Education() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const scope = root.current!;

        gsap.utils.toArray<HTMLElement>("[data-edu-row]", scope).forEach((row) => {
          gsap.fromTo(
            row,
            { y: 48, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.9,
              ease: "power3.out",
              scrollTrigger: { trigger: row, start: "top 88%", once: true },
            },
          );
        });

        const chips = scope.querySelectorAll("[data-edu-chip]");
        const collab = scope.querySelector("[data-edu-collab]");
        if (chips.length && collab) {
          gsap.fromTo(
            chips,
            { y: 20, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.6,
              stagger: 0.08,
              ease: "power2.out",
              scrollTrigger: { trigger: collab, start: "top 85%", once: true },
            },
          );
        }
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="education" aria-labelledby="education-heading" className={styles.education}>
      <div className={styles.head}>
        <div className={styles.meta}>
          <h2 id="education-heading">02 / Education</h2>
          <span>Degrees &amp; research</span>
        </div>
        <p className={styles.title}>Education.</p>
      </div>

      <ol className={styles.list}>
        {EDUCATION.map((e, i) => (
          <li key={e.degree + e.institution} data-edu-row className={styles.row}>
            <span className={styles.index} aria-hidden="true">0{i + 1}</span>
            <div className={styles.degree}>
              <span className={styles.eyebrow}>{e.level}</span>
              <h3>
                {e.degree}
                {e.field ? <small>{e.field}</small> : null}
              </h3>
            </div>
            <div className={styles.detail}>
              <p className={styles.institution}>
                {e.institution}
                {e.location ? <span>{e.location}</span> : null}
              </p>
              {e.period ? <p className={styles.period}>{e.period}</p> : null}
              <p className={styles.note}>{e.note}</p>
              {e.honour ? <p className={styles.honour}><span>Honour</span>{e.honour}</p> : null}
              <p className={styles.tags}>{e.tags}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className={styles.collab} data-edu-collab>
        <p className={styles.eyebrow}>Research collaborations</p>
        <ul className={styles.chips}>
          {COLLABORATORS.map((c) => (
            <li key={c} data-edu-chip>{c}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}