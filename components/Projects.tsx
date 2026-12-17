import { WORKS } from '../constants';
import type { WorkItem } from '../types';
import { Chips } from './Deco';
import { Link } from './SiteContext';
import './projects.css';

function Project({ work, preview }: { work: WorkItem; preview: boolean }) {
  const { title, category, image, year, badge, page, url, id } = work;
  const href = preview ? `/works/#${id}` : page;
  return (
    <li className="project">
      {image && <img src={image} loading="lazy" width="800" height="500" alt="" />}
      <div className="project-meta">{category}　{badge ?? year}</div>
      <h3 id={id} tabIndex={-1}>
        {href ? <Link href={href}>{title}</Link> : url ? <a href={url} target="_blank" rel="noopener noreferrer">{title} ↗</a> : title}
      </h3>
      <p>{preview ? work.highlight : work.desc}</p>
      {!preview && <Chips list={work.tech} label="使用技術" />}
    </li>
  );
}

export function Projects({ preview = false }: { preview?: boolean }) {
  const projects = preview ? WORKS.filter(work => work.highlight) : WORKS;
  return (
    <section className="projects">
      <div className="projects-head">
        <h2 id="projects" tabIndex={-1}>{preview ? '主な制作実績' : 'ゲーム・XR・その他の制作'}</h2>
        {preview && <Link href="/works/#projects">制作実績をすべて見る →</Link>}
      </div>
      <ul className="projects-grid">
        {projects.map(work => <Project key={work.id} work={work} preview={preview} />)}
      </ul>
    </section>
  );
}
