"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { FEATURED, PROJECTS } from "@/lib/projects";
import ProjectRow from "@/components/ProjectRow";
import styles from "./Projects.module.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Home-page section: a few featured projects + a link to the full /projects page. */
export default function Projects() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-proj-row]", root.current!).forEach((row) => {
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
    <section ref={root} id="projects" aria-labelledby="projects-heading" className={styles.projects}>
      <div className={styles.head}>
        <div className={styles.meta}>
          <h2 id="projects-heading">04 / Projects</h2>
          <span>Selected work</span>
        </div>
        <p className={styles.title}>Projects.</p>
      </div>

      <ol className={styles.list}>
        {FEATURED.map((p, i) => (
          <ProjectRow key={p.id} project={p} index={i} />
        ))}
      </ol>

      <div className={styles.more}>
        <p>
          Showing {FEATURED.length} of {PROJECTS.length} projects
        </p>
        <Link href="/projects" className={styles.all}>
          View all projects
          <ArrowRight aria-hidden="true" />
        </Link>
      </div>

      <div className={styles.outro}>
        <a className={styles.next} href="#publications">
          <span>
            <small>05 / Up next</small>Publications.
          </span>
          <ArrowDownRight aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}