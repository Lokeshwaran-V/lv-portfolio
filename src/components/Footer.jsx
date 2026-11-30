import { personalInfo } from '../data/portfolioData';
import { ArrowUpIcon, GitHubIcon, LinkedInIcon, MailIcon } from './Icons';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="navbar__logo">{personalInfo.initials}</span>
          <div>
            <p className="footer__name">{personalInfo.name}</p>
            <p className="footer__copy">
              &copy; {year} {personalInfo.name}. Built with React.js, HTML5, CSS3 &amp; JavaScript.
            </p>
          </div>
        </div>

        <div className="footer__actions">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer"
            className="icon-btn"
            aria-label="GitHub"
          >
            <GitHubIcon size={18} />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noreferrer"
            className="icon-btn"
            aria-label="LinkedIn"
          >
            <LinkedInIcon size={18} />
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="icon-btn"
            aria-label="Email"
          >
            <MailIcon size={18} />
          </a>
          <a href="#top" className="icon-btn" aria-label="Back to top" title="Back to top">
            <ArrowUpIcon size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
