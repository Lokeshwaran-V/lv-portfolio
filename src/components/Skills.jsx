import { useState } from 'react';
import { skillCategories } from '../data/portfolioData';

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const visibleCategories =  selectedCategory === 'all' ? skillCategories : skillCategories.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="section section--alt">
      <div className="container">
        <div className="section__header reveal">
          <span className="section__eyebrow">Technical Arsenal</span>
          <h2 className="section__title">Skills &amp; Technologies</h2>
          <p className="section__subtitle">
            From responsive React interfaces and Redux state architectures to Spring Boot REST APIs
            and CI/CD pipelines.
          </p>
        </div>

        <div className="filter-bar reveal" role="tablist" aria-label="Filter skills by category">
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            className={`filter-pill ${selectedCategory === 'all' ? 'is-active' : ''}`}
            onClick={() => setSelectedCategory('all')}
          >
            All Skills
          </button>
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat.id}
              className={`filter-pill ${selectedCategory === cat.id ? 'is-active' : ''}`}
              onClick={() => setSelectedCategory(cat.id)}
            >
              {cat.label}
              {console.log(JSON.stringify(selectedCategory))}
            </button>
          ))}
        </div>

        <div
          className={`skills-grid ${selectedCategory !== 'all' ? 'skills-grid--single' : ''}`}
        >
          {visibleCategories.map((category) => (
            <article key={category.id} className="card skill-card reveal is-visible">
              <div className="skill-card__header">
                <h3 className="skill-card__title">{category.label}</h3>
                <span className="badge badge--subtle">{category.items.length}</span>
              </div>
              <ul className="chip-list">
                {category.items.map((skill) => (
                  <li key={skill} className="skill-chip">
                    {skill}
                  </li>
                ))}
              </ul>
              {console.log(JSON.stringify(visibleCategories))}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
