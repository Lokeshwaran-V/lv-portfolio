import { useState } from 'react';
import { projects } from '../data/portfolioData';
import { ExternalLinkIcon, GitHubIcon } from './Icons';

const categories = ['All', 'Live App', 'Full Stack', 'Frontend'];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <section id="projects" className="section section--alt">
      <div className="container">
        <div className="section__header reveal">
          <span className="section__eyebrow">Selected Work</span>
          <h2 className="section__title">Projects &amp; Case Studies</h2>
          <p className="section__subtitle">
            A mix of live full-featured web apps and measurable enterprise engineering outcomes.
          </p>
        </div>

        <div className="filter-bar reveal" role="tablist" aria-label="Filter projects">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeFilter === category}
              className={`filter-pill ${activeFilter === category ? 'is-active' : ''}`}
              onClick={() => setActiveFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className={`card project-card reveal ${project.featured ? 'project-card--featured' : ''} is-visible`}
            >
              <div className="project-card__top">
                <span className="badge badge--accent">{project.category}</span>
                {project.featured && <span className="badge badge--live">Live Deployment</span>}
              </div>

              <h3 className="project-card__title">{project.title}</h3>
              <p className="project-card__subtitle">{project.subtitle}</p>
              <p className="project-card__desc">{project.description}</p>

              <div className="project-card__impact">
                <strong>Impact:</strong> {project.impact}
              </div>

              <ul className="chip-list chip-list--compact">
                {project.tech.map((tech) => (
                  <li key={tech} className="skill-chip skill-chip--sm">
                    {tech}
                  </li>
                ))}
              </ul>

              {(project.liveUrl || project.repoUrl) && (
                <div className="project-card__links">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn--primary btn--sm"
                    >
                      <span>Live Demo</span>
                      <ExternalLinkIcon size={15} />
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn--secondary btn--sm"
                    >
                      <GitHubIcon size={15} />
                      <span>GitHub</span>
                    </a>
                  )}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
