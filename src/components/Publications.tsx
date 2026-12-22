"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { FEATURED, KINDS, PUBLICATIONS, countOf } from "@/lib/publications";
import PublicationRow from "@/components/PublicationRow";
import styles from "./Publications.module.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Home-page section: totals + a few featured papers + a link to the full /publications page. */
export default function Publications() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const scope = root.current!;
        gsap.utils.toArray<HTMLElement>("[data-pub-row]", scope).forEach((row) => {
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
        const stats = scope.querySelectorAll("[data-pub-stat]");
        if (stats.length) {
          gsap.fromTo(
            stats,
            { y: 28, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              stagger: 0.1,
              ease: "power2.out",
              scrollTrigger: { trigger: stats[0], start: "top 88%", once: true },
            },
          );
        }
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="publications" aria-labelledby="publications-heading" className={styles.pubs}>
      <div className={styles.head}>
        <div className={styles.meta}>
          <h2 id="publications-heading">05 / Publications</h2>
          <span>Papers &amp; talks</span>
        </div>
        <p className={styles.title}>Publications.</p>
      </div>

      <ul className={styles.stats} aria-label="Publication totals">
        {KINDS.map((k) => (
          <li key={k.kind} data-pub-stat className={styles.stat}>
            <b>{countOf(k.kind)}</b>
            <span>{k.label}</span>
          </li>
        ))}
      </ul>

      <ol className={styles.list}>
        {FEATURED.map((p, i) => (
          <PublicationRow key={p.id} pub={p} index={i} />
        ))}
      </ol>

      <div className={styles.more}>
        <p>
          Showing {FEATURED.length} of {PUBLICATIONS.length} entries
        </p>
        <Link href="/publications" className={styles.all}>
          View all publications
          <ArrowRight aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}