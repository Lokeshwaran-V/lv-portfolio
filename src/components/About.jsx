import { education, pillars } from '../data/portfolioData';
import {
  CodeIcon,
  GraduationCapIcon,
  ServerIcon,
  ShieldIcon,
} from './Icons';

function PillarIcon({ type }) {
  if (type === 'code') return <CodeIcon size={22} />;
  if (type === 'server') return <ServerIcon size={22} />;
  return <ShieldIcon size={22} />;
}

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section__header reveal">
          <span className="section__eyebrow">About &amp; Education</span>
          <h2 className="section__title">Engineering with Impact</h2>
          <p className="section__subtitle">
            Combining 4 years of React.js &amp; modern frontend mastery with Java &amp; Spring Boot
            backend engineering to ship reliable, high-performing products.
          </p>
        </div>

        <div className="pillars-grid">
          {pillars.map((pillar) => (
            <article key={pillar.id} className="card pillar-card reveal">
              <div className="pillar-card__icon">
                <PillarIcon type={pillar.icon} />
              </div>
              <h3 className="pillar-card__title">{pillar.title}</h3>
              <p className="pillar-card__desc">{pillar.description}</p>
            </article>
          ))}
        </div>

        <div className="education-block reveal">
          <div className="education-block__header">
            <GraduationCapIcon size={22} />
            <h3>Education</h3>
          </div>
          <div className="education-grid">
            {education.map((edu) => (
              <article key={edu.id} className="card education-card">
                <div className="education-card__top">
                  <span className="badge badge--subtle">{edu.period}</span>
                  <span className="education-card__location">{edu.location}</span>
                </div>
                <h4 className="education-card__degree">{edu.degree}</h4>
                <p className="education-card__school">{edu.institution}</p>
                {edu.note && <span className="education-card__note">{edu.note}</span>}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
