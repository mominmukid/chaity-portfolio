import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { BrandLogoMark, EyebrowDots, LinkedInIcon, SparkleBurst } from './Icons';
import { navLinks, profileData } from '../data/portfolioData';

const projectTypes = [
  'Brand Management',
  'Lifecycle Campaigns',
  'Marketing Analytics',
  'UI/UX & Social',
];
const CURRENT_YEAR = new Date().getFullYear();

export default function ContactFooter({ onNavigate }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'Brand Management',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      return;
    }
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      projectType: 'Brand Management',
      message: '',
    });
    setSubmitted(false);
  };

  return (
    <footer id="contact" className="contact-footer-section">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info-col">
            <div className="section-eyebrow on-dark">
              <EyebrowDots onDark />
              <span>Let&apos;s Talk</span>
            </div>

            <h2 className="section-heading on-dark">
              Let&apos;s Connect on <span className="text-amber">Brand Growth</span>
              <SparkleBurst size={22} color="#F5F3EE" className="inline-sparkle" />
            </h2>

            <p className="contact-lead">
              Looking for a Brand Management or Lifecycle Marketing Manager who blends consistent
              storytelling, WhatsApp &amp; email campaign execution, GA4 analytics, and UI/UX
              clarity? Let&apos;s connect.
            </p>

            <div className="contact-details-list">
              <a href={`mailto:${profileData.email}`} className="contact-detail-item">
                <span className="contact-icon-circle">
                  <Mail size={16} />
                </span>
                <div>
                  <span className="detail-label">Direct Email</span>
                  <strong className="detail-val">{profileData.email}</strong>
                </div>
              </a>

              <a href={`tel:${profileData.phone}`} className="contact-detail-item">
                <span className="contact-icon-circle">
                  <Phone size={16} />
                </span>
                <div>
                  <span className="detail-label">Phone</span>
                  <strong className="detail-val">{profileData.phone}</strong>
                </div>
              </a>

              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noreferrer"
                className="contact-detail-item"
              >
                <span className="contact-icon-circle">
                  <LinkedInIcon size={16} />
                </span>
                <div>
                  <span className="detail-label">LinkedIn</span>
                  <strong className="detail-val">{profileData.linkedinLabel}</strong>
                </div>
              </a>

              <div className="contact-detail-item">
                <span className="contact-icon-circle">
                  <MapPin size={16} />
                </span>
                <div>
                  <span className="detail-label">Location</span>
                  <strong className="detail-val">{profileData.location}</strong>
                </div>
              </div>
            </div>

            <div className="availability-pill">
              <span className="pulse-dot" />
              <span>{profileData.availability}</span>
            </div>
          </div>

          <div className="contact-form-col">
            <div className="contact-card">
              {submitted ? (
                <div className="form-success-state">
                  <CheckCircle2 size={44} color="#F9A818" />
                  <h3>Message Received!</h3>
                  <p>
                    Thanks, <strong>{formData.name}</strong>. Your note regarding{' '}
                    <span className="text-amber">{formData.projectType}</span> has been recorded.
                    You can also reach Chaity directly at{' '}
                    <strong>{profileData.email}</strong>.
                  </p>
                  <button type="button" className="cta-amber-pill" onClick={handleReset}>
                    Send Another Note <ArrowRight size={15} />
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="form-row-2">
                    <label className="form-field">
                      <span>Your Name</span>
                      <input
                        type="text"
                        required
                        placeholder="Priya Sharma"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      />
                    </label>
                    <label className="form-field">
                      <span>Email Address</span>
                      <input
                        type="email"
                        required
                        placeholder="priya@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </label>
                  </div>

                  <div className="form-field">
                    <span>Topic / Opportunity</span>
                    <div className="project-type-chips">
                      {projectTypes.map((type) => (
                        <button
                          key={type}
                          type="button"
                          className={`type-chip ${formData.projectType === type ? 'active' : ''}`}
                          onClick={() => setFormData({ ...formData, projectType: type })}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  <label className="form-field">
                    <span>Message</span>
                    <textarea
                      rows={4}
                      required
                      placeholder="Share details about the role, brand initiative, or campaign goals..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    />
                  </label>

                  <button type="submit" className="submit-amber-btn">
                    <span>Send Message</span>
                    <Send size={16} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        <div className="footer-bottom-bar">
          <a
            href="#home"
            className="nav-brand"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
          >
            <BrandLogoMark size={30} />
            <span>{profileData.brand}</span>
          </a>

          <div className="footer-links">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(link.id);
                }}
              >
                {link.label}
              </a>
            ))}
          </div>

          <p className="footer-copy">
            &copy; {CURRENT_YEAR} {profileData.name}. Brand Management Portfolio.
          </p>
        </div>
      </div>
    </footer>
  );
}
