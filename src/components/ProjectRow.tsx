import { ArrowUpRight } from "lucide-react";
import { type Project, linkLabel, orgShort } from "@/lib/projects";
import styles from "./Projects.module.css";

export default function ProjectRow({ project: p, index }: { project: Project; index: number }) {
  return (
    <li data-proj-row className={styles.row}>
      <span className={styles.index} aria-hidden="true">
        {String(index + 1).padStart(2, "0")}
      </span>
      <div className={styles.when}>
        <p className={styles.year}>{p.year}</p>
        <p className={styles.org}>{orgShort(p.organization)}</p>
      </div>
      <div className={styles.main}>
        <h3>{p.title}</h3>
        <p className={styles.desc}>{p.description}</p>
      </div>
      <div className={styles.side}>
        <ul className={styles.tech} aria-label="Technologies">
          {p.tech.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        {p.link ? (
          <a className={styles.cta} href={p.link} target="_blank" rel="noopener noreferrer">
            {linkLabel(p.link)}
            <span className="sr-only"> {p.title} (opens in a new tab)</span>
            <ArrowUpRight aria-hidden="true" />
          </a>
        ) : null}
      </div>
    </li>
  );
}