import { useState } from 'react';
import { personalInfo } from '../data/portfolioData';
import {
  CheckIcon,
  CopyIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  SendIcon,
} from './Icons';

export default function Contact() {
  const [copiedField, setCopiedField] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState('');

  const handleCopy = async (value, field) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(''), 2200);
    } catch {
      setCopiedField('');
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const subjectText = formData.subject.trim() || `Portfolio Inquiry from ${formData.name}`;
    const bodyText = `Hi Lokeshwaran,\n\n${formData.message}\n\nBest regards,\n${formData.name}\n${formData.email}`;
    const mailtoUrl = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
      subjectText
    )}&body=${encodeURIComponent(bodyText)}`;

    window.location.href = mailtoUrl;
    setStatus('Opening your email client with the pre-filled message.');
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section__header reveal">
          <span className="section__eyebrow">Get In Touch</span>
          <h2 className="section__title">Let&apos;s Work Together</h2>
          <p className="section__subtitle">
            Looking for a Full Stack or Frontend Engineer? Reach out directly via email, phone, or
            LinkedIn.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info reveal">
            <div className="card contact-card">
              <div className="contact-card__row">
                <div className="contact-card__icon">
                  <MailIcon size={20} />
                </div>
                <div className="contact-card__body">
                  <span className="contact-card__label">Email</span>
                  <a href={`mailto:${personalInfo.email}`} className="contact-card__value">
                    {personalInfo.email}
                  </a>
                </div>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => handleCopy(personalInfo.email, 'email')}
                  aria-label="Copy email address"
                  title="Copy email"
                >
                  {copiedField === 'email' ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
                </button>
              </div>

              <div className="contact-card__row">
                <div className="contact-card__icon">
                  <PhoneIcon size={20} />
                </div>
                <div className="contact-card__body">
                  <span className="contact-card__label">Phone</span>
                  <a
                    href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
                    className="contact-card__value"
                  >
                    {personalInfo.phone}
                  </a>
                </div>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => handleCopy(personalInfo.phone, 'phone')}
                  aria-label="Copy phone number"
                  title="Copy phone"
                >
                  {copiedField === 'phone' ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
                </button>
              </div>

              <div className="contact-card__row">
                <div className="contact-card__icon">
                  <MapPinIcon size={20} />
                </div>
                <div className="contact-card__body">
                  <span className="contact-card__label">Location</span>
                  <span className="contact-card__value">{personalInfo.location}</span>
                </div>
              </div>
            </div>

            <div className="contact-socials">
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="card social-link-card"
              >
                <LinkedInIcon size={22} />
                <div>
                  <strong>LinkedIn</strong>
                  <span>Connect professionally</span>
                </div>
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="card social-link-card"
              >
                <GitHubIcon size={22} />
                <div>
                  <strong>GitHub</strong>
                  <span>Explore repositories</span>
                </div>
              </a>
            </div>
          </div>

          <form className="card contact-form reveal" onSubmit={handleSubmit}>
            <h3 className="contact-form__title">Send a Message</h3>
            <div className="form-row">
              <label className="form-field">
                <span>Your Name</span>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Jane Doe"
                  value={formData.name}
                  onChange={handleChange}
                />
              </label>
              <label className="form-field">
                <span>Your Email</span>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="jane@company.com"
                  value={formData.email}
                  onChange={handleChange}
                />
              </label>
            </div>

            <label className="form-field">
              <span>Subject</span>
              <input
                type="text"
                name="subject"
                placeholder="Frontend / Full Stack Role Opportunity"
                value={formData.subject}
                onChange={handleChange}
              />
            </label>

            <label className="form-field">
              <span>Message</span>
              <textarea
                name="message"
                rows="4"
                required
                placeholder="Tell me about your team, project, or opportunity..."
                value={formData.message}
                onChange={handleChange}
              />
            </label>

            <button type="submit" className="btn btn--primary btn--full">
              <SendIcon size={17} />
              <span>Compose Email</span>
            </button>

            {status && (
              <p className="form-status" role="status">
                {status}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
