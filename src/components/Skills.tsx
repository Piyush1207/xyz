"use client";

import { useState } from 'react';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { skills } from '@/lib/skills';
import SkillIcon from './SkillIcon';
import { PROJECTS } from '@/lib/projects';
import styles from './Skills.module.css';

const layers = [
  { name: 'AI & machine learning', mark: 'LLM', project: 5, group: 'models' },
  { name: 'Parallel computing', mark: 'CUDA', project: 4, group: 'compute' },
  { name: 'Cloud & model serving', mark: 'OKE', project: 2, group: 'cloud' },
  { name: 'Languages & tools', mark: 'C++', project: null, group: 'tools' },
] as const;

export default function Skills() {
  const [active, setActive] = useState<number | null>(0);
  return <section id="skills" aria-labelledby="skills-heading" className={styles.section}>
    <header className={styles.meta}><span>06 / Skills</span><span>Tools & expertise</span></header>
    <h2 id="skills-heading" className={styles.title}>Technical stack.</h2>
    <div className={styles.layout}>
      <figure className={styles.figure} onPointerMove={e => {
        if (e.pointerType !== 'mouse') return;
        const box = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty('--turn', `${((e.clientX-box.left)/box.width-.5)*16}deg`);
      }} onPointerLeave={e => e.currentTarget.style.removeProperty('--turn')}>
        <div className={styles.stage} aria-hidden="true"><div className={styles.stack}>
          {layers.map((layer,i) => <div key={layer.mark} data-selected={i === active} className={styles.plate} style={{translate: `0 0 ${(1.5-i)*53}px`}}><span>{layer.mark}</span></div>)}
        </div></div>
        <figcaption>Fig. 06 <span>Exploded compute stack</span></figcaption>
      </figure>
      <div className={styles.list}>
        {layers.map((layer,i) => {
          const project = PROJECTS.find(p => p.id === layer.project);
          const selected = i === active;
          return <article key={layer.mark} className={styles.row}>
            <h3><button aria-expanded={selected} aria-controls={`skills-layer-${i}`} onClick={() => setActive(selected ? null : i)}><span>{layer.name}</span>{selected ? <Minus aria-hidden="true"/> : <Plus aria-hidden="true"/>}</button></h3>
            <div id={`skills-layer-${i}`} hidden={!selected} className={styles.detail}>
              <ul aria-label={`${layer.name} technologies`}>{skills.filter(skill => skill.group === layer.group).map(skill => <li key={skill.name}><SkillIcon name={skill.icon} />{skill.name}</li>)}</ul>
              {project && <a href={project.link} target="_blank" rel="noopener noreferrer">{project.title}<ArrowUpRight aria-hidden="true"/></a>}
            </div>
          </article>;
        })}
      </div>
    </div>
  </section>;
}
