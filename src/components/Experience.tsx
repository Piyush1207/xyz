"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowDownRight } from "lucide-react";
import { EXPERIENCE, isCurrent } from "@/lib/experience";
import styles from "./Experience.module.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Experience() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const scope = root.current!;
        gsap.utils.toArray<HTMLElement>("[data-exp-row]", scope).forEach((row) => {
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
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="experience" aria-labelledby="experience-heading" className={styles.experience}>
      <div className={styles.head}>
        <div className={styles.meta}>
          <h2 id="experience-heading">03 / Experience</h2>
          <span>Roles &amp; impact</span>
        </div>
        <p className={styles.title}>Experience.</p>
      </div>

      <ol className={styles.list}>
        {EXPERIENCE.map((e) => (
          <li key={e.company + e.position + e.duration} data-exp-row className={styles.row}>
            <div className={styles.when}>
              <p className={styles.duration}>{e.duration}</p>
              <p className={styles.where}>{e.location}</p>
              {isCurrent(e) ? <span className={styles.now}>Current</span> : null}
            </div>
            <div className={styles.role}>
              <h3>{e.position}</h3>
              <p className={styles.company}>{e.company}</p>
            </div>
            <div className={styles.detail}>
              <p className={styles.desc}>{e.description}</p>
              <ul className={styles.tech} aria-label="Technologies">
                {e.technologies.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}