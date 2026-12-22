"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowLeft } from "lucide-react";
import { KINDS, PUBLICATIONS, countOf, type PubKind } from "@/lib/publications";
import PublicationRow from "@/components/PublicationRow";
import styles from "./Publications.module.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Filter = "all" | PubKind;

/** Body of the dedicated /publications page: every entry, filterable by type. */
export default function PublicationsArchive() {
  const root = useRef<HTMLElement>(null);
  const [filter, setFilter] = useState<Filter>("all");

  const visible = useMemo(
    () => (filter === "all" ? PUBLICATIONS : PUBLICATIONS.filter((p) => p.kind === filter)),
    [filter],
  );

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-pub-row]", root.current!).forEach((row) => {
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

  const options: { value: Filter; label: string; n: number }[] = [
    { value: "all", label: "All", n: PUBLICATIONS.length },
    ...KINDS.map((k) => ({ value: k.kind as Filter, label: k.label, n: countOf(k.kind) })),
  ];

  return (
    <section ref={root} aria-labelledby="publications-page-heading" className={`${styles.pubs} ${styles.archive}`}>
      <Link href="/#publications" className={styles.back}>
        <ArrowLeft aria-hidden="true" />
        Back to home
      </Link>

      <div className={styles.head}>
        <div className={styles.meta}>
          <h1 id="publications-page-heading">All publications</h1>
          <span>{PUBLICATIONS.length} total</span>
        </div>
        <p className={styles.title} aria-hidden="true">
          Publications.
        </p>
      </div>

      <ul className={styles.filters} aria-label="Filter by type">
        {options.map((o) => (
          <li key={o.value}>
            <button
              type="button"
              className={styles.filter}
              aria-pressed={filter === o.value}
              onClick={() => setFilter(o.value)}
            >
              {o.label}
              <small>{o.n}</small>
            </button>
          </li>
        ))}
      </ul>
      <p className={styles.count} aria-live="polite">
        Showing {visible.length} of {PUBLICATIONS.length}
      </p>

      <ol className={styles.list}>
        {visible.map((p, i) => (
          <PublicationRow key={p.id} pub={p} index={i} />
        ))}
      </ol>
    </section>
  );
}