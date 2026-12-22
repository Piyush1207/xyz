"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowLeft } from "lucide-react";
import { ORGANIZATIONS, PROJECTS, orgShort } from "@/lib/projects";
import ProjectRow from "@/components/ProjectRow";
import styles from "./Projects.module.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ALL = "All";

/** Body of the dedicated /projects page: every project, filterable by organization. */
export default function ProjectsArchive() {
  const root = useRef<HTMLElement>(null);
  const [filter, setFilter] = useState<string>(ALL);

  const visible = useMemo(
    () => (filter === ALL ? PROJECTS : PROJECTS.filter((p) => p.organization === filter)),
    [filter],
  );

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-proj-row]", root.current!).forEach((row) => {
          gsap.fromTo(
            row,
            { y: 40, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              ease: "power3.out",
              scrollTrigger: { trigger: row, start: "top 92%", once: true },
            },
          );
        });
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [filter], revertOnUpdate: true },
  );

  return (
    <section ref={root} aria-labelledby="projects-page-heading" className={`${styles.projects} ${styles.archive}`}>
      <Link href="/#projects" className={styles.back}>
        <ArrowLeft aria-hidden="true" />
        Back to home
      </Link>

      <div className={styles.head}>
        <div className={styles.meta}>
          <h1 id="projects-page-heading">All projects</h1>
          <span>{PROJECTS.length} total</span>
        </div>
        <p className={styles.title} aria-hidden="true">
          Projects.
        </p>
      </div>

      <ul className={styles.filters} aria-label="Filter projects by organization">
        {[ALL, ...ORGANIZATIONS].map((org) => (
          <li key={org}>
            <button
              type="button"
              className={styles.filter}
              aria-pressed={filter === org}
              onClick={() => setFilter(org)}
            >
              {org === ALL ? ALL : orgShort(org)}
            </button>
          </li>
        ))}
      </ul>
      <p className={styles.count} aria-live="polite">
        Showing {visible.length} of {PROJECTS.length}
      </p>

      <ol className={styles.list}>
        {visible.map((p, i) => (
          <ProjectRow key={p.id} project={p} index={i} />
        ))}
      </ol>
    </section>
  );
}