import React from 'react';
import { projects } from '../projects';

export default function Projects({ standalone = true }) {
  const Heading = standalone ? 'h1' : 'h2';
  return <section className="work" id="projects">
    <Heading>{standalone ? 'Project case studies' : 'Selected work'}</Heading>
    {projects.map(project => <article key={project.id} className="study">
      <div><p className="field">{project.field}</p><h3>{project.title}</h3><p>{project.summary}</p></div>
      <details><summary>Read case study<span className="sr-only"> for {project.title}</span></summary>
        <p>{project.detail}</p><p>{project.evidence}</p>
        <div className="proof"><a href={project.code}>View code on GitHub ↗</a>{project.recording && <a href={project.recording}>Recorded walkthrough ↗</a>}</div>
      </details>
    </article>)}
  </section>;
}
