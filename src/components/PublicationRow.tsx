import { ArrowUpRight } from "lucide-react";
import { type Publication, ME, linkLabel, singularOf } from "@/lib/publications";
import styles from "./Publications.module.css";

function Authors({ text }: { text: string }) {
  const parts = text.split(ME);
  return (
    <>
      {parts.map((part, i) => (
        <span key={i}>
          {part}
          {i < parts.length - 1 ? <strong>{ME}</strong> : null}
        </span>
      ))}
    </>
  );
}

export default function PublicationRow({ pub: p, index }: { pub: Publication; index: number }) {
  const metrics = [p.quartile, p.impactFactor ? `IF ${p.impactFactor}` : ""].filter(Boolean);
  const venue = [p.venue, p.location].filter(Boolean).join(" · ");

  return (
    <li data-pub-row className={styles.row}>
      <span className={styles.index} aria-hidden="true">
        {String(index + 1).padStart(2, "0")}
      </span>
      <div className={styles.when}>
        <p className={styles.year}>{p.when}</p>
        <p className={styles.kind}>{singularOf(p.kind)}</p>
      </div>
      <div className={styles.main}>
        <h3>{p.title}</h3>
        {p.authors ? (
          <p className={styles.authors}>
            <Authors text={p.authors} />
          </p>
        ) : null}
        {venue ? <p className={styles.venue}>{venue}</p> : null}
      </div>
      <div className={styles.side}>
        {metrics.length ? (
          <ul className={styles.metrics} aria-label="Journal metrics">
            {metrics.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        ) : null}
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