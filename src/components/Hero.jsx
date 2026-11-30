import { personalInfo } from '../data/portfolioData';
import {
  ExternalLinkIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
} from './Icons';

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero__grid">
        <div className="hero__content reveal">
          <div className="hero__badge">
            <span className="status-dot" aria-hidden="true" />
            <span>{personalInfo.availability}</span>
          </div>

          <h1 className="hero__title">
            Hi, I&apos;m <span className="text-gradient">{personalInfo.name}</span>
          </h1>

          <p className="hero__subtitle">{personalInfo.role}</p>

          <p className="hero__description">{personalInfo.summary}</p>

          <div className="hero__actions">
            <a href="#projects" className="btn btn--primary">
              <span>View Projects</span>
              <ExternalLinkIcon size={16} />
            </a>
            <a href="#contact" className="btn btn--secondary">
              <MailIcon size={17} />
              <span>Contact Me</span>
            </a>
          </div>

          <div className="hero__meta">
            <div className="hero__socials">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="social-pill"
                aria-label="GitHub Profile"
              >
                <GitHubIcon size={17} />
                <span>GitHub</span>
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="social-pill"
                aria-label="LinkedIn Profile"
              >
                <LinkedInIcon size={17} />
                <span>LinkedIn</span>
              </a>
            </div>
            <span className="hero__location">
              <MapPinIcon size={16} />
              <span>{personalInfo.location}</span>
            </span>
          </div>
        </div>

        <div className="hero__visual reveal">
          <div className="profile-card">
            <div className="profile-card__top">
              <div className="window-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span className="profile-card__filename">developer.profile.js</span>
            </div>

            <pre className="profile-card__code">
              <code>{`const developer = {
  name: "${personalInfo.name}",
  role: "${personalInfo.role}",
  location: "Chennai, India",
  frontend: ["React.js", "JS (ES6+)", "TypeScript", "Redux Toolkit"],
  backend: ["Java", "Spring Boot", "Spring Security", "MySQL"],
  focus: "Scalable UI, REST APIs & Performance"
};`}</code>
            </pre>

            <div className="metrics-grid">
              {personalInfo.heroHighlights.map((item) => (
                <div key={item.label} className="metric-box">
                  <strong className="metric-box__value">{item.value}</strong>
                  <span className="metric-box__label">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
