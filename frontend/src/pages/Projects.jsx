import React from 'react';
import { projects } from '../projects';

export default function Projects({ standalone = true }) {
  const Heading = standalone ? 'h1' : 'h2';
  const visibleProjects = standalone ? projects : projects.slice(0, 3);
  return <section className="work" id="projects">
    <Heading>{standalone ? 'Project case studies' : 'Selected work'}</Heading>
    {standalone && <p className="work-intro">{projects.length} projects across applied ML, Python services, computer vision, accessibility, and full-stack systems. Each case links to the code behind the work.</p>}
    {visibleProjects.map(project => <article key={project.id} className="study" id={project.id}>
      <div><p className="field">{project.field}</p><h3>{project.title}</h3><p>{project.summary}</p></div>
      <div className="study-body"><p>{project.detail}</p><details><summary>Implementation & proof<span className="sr-only"> for {project.title}</span></summary>
        <p>{project.evidence}</p>
        <div className="proof"><a href={project.code}>View code on GitHub ↗</a>{project.recording && <a href={project.recording}>Recorded walkthrough ↗</a>}</div>
      </details></div>
    </article>)}
    {!standalone && <a className="action" href="/projects">View all {projects.length} projects →</a>}
  </section>;
}

