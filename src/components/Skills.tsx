"use client";

import { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { skills } from '@/lib/skills';
import { PROJECTS } from '@/lib/projects';
import SkillIcon from './SkillIcon';
import styles from './Skills.module.css';

const disciplines = [
  { label: 'Models', title: 'AI & machine learning', group: 'models', project: 5 },
  { label: 'Compute', title: 'Parallel computing', group: 'compute', project: 4 },
  { label: 'Cloud', title: 'Cloud & model serving', group: 'cloud', project: 2 },
  { label: 'Tooling', title: 'Languages & tools', group: 'tools', project: null },
] as const;

export default function Skills() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  return (
    <section id="skills" aria-labelledby="skills-heading" className={styles.section}>
      <header className={styles.meta}><span>06 / Skills</span><span>{skills.length} entries</span></header>
      <h2 className={styles.title} id="skills-heading">Field guide.</h2>
      <div className={styles.tabs} role="tablist" aria-label="Skill disciplines">
        {disciplines.map(({ label, group }, index) => (
          <button key={group} ref={el => { tabs.current[index] = el; }} type="button" role="tab" id={`tab-${group}`}
            aria-controls={`guide-${group}`} aria-selected={active === index} tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)} onKeyDown={event => {
              const total = disciplines.length;
              const next = { ArrowRight: (index + 1) % total, ArrowLeft: (index + total - 1) % total, Home: 0, End: total - 1 }[event.key];
              if (next === undefined) return;
              event.preventDefault(); setActive(next); tabs.current[next]?.focus();
            }}>{label}</button>
        ))}
      </div>
      {disciplines.map(({title, group, project}, index) => {
        const entries = skills.filter(skill => skill.group === group);
        const example = PROJECTS.find(p => p.id === project);
        return <div className={styles.sheet} key={group} role="tabpanel" hidden={active !== index} tabIndex={0} id={`guide-${group}`} aria-labelledby={`tab-${group}`}>
          <div className={styles.heading}><p className={styles.kicker}>Discipline / {String(index + 1).padStart(2, '0')}</p><h3>{title}</h3><p>{entries.length} skills</p></div>
          <ul className={styles.entries}>{entries.map(skill => <li key={skill.name}><span aria-hidden="true" className={styles.icon}>{skill.icon ? <SkillIcon name={skill.icon}/> : '·'}</span>{skill.name}</li>)}</ul>
          {example && <a className={styles.example} href={example.link} target="_blank" rel="noopener noreferrer"><span>Applied in practice</span>{example.title}<ArrowUpRight size={18} aria-hidden="true"/></a>}
        </div>;
      })}
    </section>
  );
}
