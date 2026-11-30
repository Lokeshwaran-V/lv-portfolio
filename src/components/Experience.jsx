import { experiences } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section__header reveal">
          <span className="section__eyebrow">Career Journey</span>
          <h2 className="section__title">Work Experience</h2>
          <p className="section__subtitle">
            4 years delivering production frontend and full-stack solutions across enterprise
            applications.
          </p>
        </div>

        <div className="timeline">
          {experiences.map((exp, index) => (
            <article key={exp.id} className="timeline__item reveal">
              <div className="timeline__marker" aria-hidden="true">
                <span>{experiences.length - index}</span>
              </div>

              <div className="card timeline__card">
                <div className="timeline__header">
                  <div>
                    <div className="timeline__role-row">
                      <h3 className="timeline__role">{exp.role}</h3>
                      <span className="badge badge--accent">{exp.type}</span>
                    </div>
                    <p className="timeline__company">
                      {exp.company} <span className="dot-sep">·</span> {exp.location}
                    </p>
                  </div>
                  <span className="timeline__period">{exp.period}</span>
                </div>

                <ul className="timeline__bullets">
                  {exp.bullets.map((bullet, bulletIdx) => (
                    <li key={bulletIdx}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
