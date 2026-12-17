import React from 'react';
import { Award, ArrowRight, Mail, Phone, Sparkles, TrendingUp } from 'lucide-react';
import chaityPortrait from '../assets/chaity-portrait.jpg';
import { HireMeSeal, LinkedInIcon, SparkleBurst } from './Icons';
import { heroTagClusters, profileData } from '../data/portfolioData';

const stackBadges = [
  { label: 'WA', bg: '#F9A818', color: '#1D1815', title: 'WhatsApp (WATI & AiSensy)' },
  { label: 'EM', bg: '#2C2521', color: '#F5F3EE', title: 'Email (Brevo)' },
  { label: 'GA', bg: '#D98B10', color: '#1D1815', title: 'Google Analytics 4' },
  { label: 'UX', bg: '#4A403A', color: '#F5F3EE', title: 'Figma UI/UX' },
];

export default function Hero({ onNavigate }) {
  return (
    <section id="home" className="hero-section">
      <div className="container hero-container">
        {/* Top center intro + Top-right rotating Hire Me seal */}
        <div className="hero-header-row">
          <div className="hero-title-block">
            <div className="hero-badge-pill">
              <span className="hero-badge-icon">
                <Award size={14} strokeWidth={2.2} />
              </span>
              <span>{profileData.badge}</span>
            </div>

            <h1 className="hero-heading">
              I&apos;m <span className="text-amber">{profileData.name}</span>
              <SparkleBurst size={26} color="var(--text-dark)" className="hero-sparkle" />
            </h1>
            <p className="hero-subtitle">{profileData.role}</p>
          </div>

          <div className="hero-seal-wrap">
            <HireMeSeal onClick={() => onNavigate('contact')} />
          </div>
        </div>

        {/* 3-column showcase area */}
        <div className="hero-grid">
          {/* Left column: Direct Connect + Campaign Reach Snapshot */}
          <div className="hero-left-col">
            <div className="hero-socials-block">
              <span className="hero-micro-label">Connect Directly</span>
              <div className="social-circles">
                <a
                  href={profileData.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn Profile"
                  title="LinkedIn"
                  className="social-circle-btn"
                >
                  <LinkedInIcon size={15} />
                </a>
                <a
                  href={`mailto:${profileData.email}`}
                  aria-label="Send Email"
                  title={profileData.email}
                  className="social-circle-btn"
                >
                  <Mail size={15} />
                </a>
                <a
                  href={`tel:${profileData.phone}`}
                  aria-label="Call Chaity Patowary"
                  title={profileData.phone}
                  className="social-circle-btn"
                >
                  <Phone size={15} />
                </a>
              </div>
            </div>

            <div className="hero-reviews-card">
              <div className="avatar-stack">
                {stackBadges.map((item) => (
                  <span
                    key={item.label}
                    className="avatar-dot"
                    title={item.title}
                    style={{ backgroundColor: item.bg, color: item.color }}
                  >
                    {item.label}
                  </span>
                ))}
              </div>
              <div className="reviews-meta">
                <div className="reviews-score-line">
                  <span className="text-amber">{profileData.heroHighlightCount}</span>{' '}
                  <strong>Contacts</strong>
                </div>
                <div className="reviews-sub">
                  <TrendingUp size={13} color="#F9A818" />
                  <span>{profileData.heroHighlightSub}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Center column: Editorial Brand Strategist Arch + Floating Dual CTA */}
          <div className="hero-center-col">
            <div className="hero-portrait-stage">
              <svg
                className="hero-backdrop-rings"
                viewBox="0 0 360 360"
                fill="none"
                aria-hidden="true"
              >
                <defs>
                  <pattern
                    id="editorialStripes"
                    width="18"
                    height="18"
                    patternUnits="userSpaceOnUse"
                    patternTransform="rotate(-12)"
                  >
                    <rect width="18" height="9" fill="currentColor" opacity="0.06" />
                  </pattern>
                </defs>
                <circle cx="180" cy="180" r="165" fill="url(#editorialStripes)" />
                <circle
                  cx="180"
                  cy="180"
                  r="164"
                  stroke="currentColor"
                  strokeOpacity="0.07"
                  strokeWidth="1.5"
                />
              </svg>

              <div className="hero-portrait-frame">
                <img
                  src={chaityPortrait}
                  alt="Chaity Patowary — Brand Management & Marketing Manager"
                  className="hero-portrait-img chaity-hero-photo"
                />
              </div>

              {/* Bottom center overlapping dual pill CTA */}
              <div className="hero-cta-float">
                <div className="dual-pill-btn hero-dual-cta">
                  <button
                    type="button"
                    className="cta-amber-pill"
                    onClick={() => onNavigate('projects')}
                  >
                    <span>Case Studies</span>
                    <span className="cta-dark-circle">
                      <ArrowRight size={14} />
                    </span>
                  </button>
                  <button
                    type="button"
                    className="cta-light-pill"
                    onClick={() => onNavigate('contact')}
                  >
                    Hire Me
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right column: Summary quote + Skill Tag clusters */}
          <div className="hero-right-col">
            <div className="hero-quote-block">
              <span className="hero-quote-mark" aria-hidden="true">
                &ldquo;
              </span>
              <p className="hero-quote-text">{profileData.heroQuote}</p>
            </div>

            <div className="hero-tags-cluster">
              <div className="tag-row">
                <span className="skill-tag dark">{heroTagClusters[0].label}</span>
                <span className="skill-tag amber">{heroTagClusters[1].label}</span>
              </div>
              <div className="tag-row">
                <span className="tag-sparkle-badge" aria-hidden="true">
                  <Sparkles size={14} />
                </span>
                <span className="skill-tag dark">{heroTagClusters[2].label}</span>
              </div>
              <div className="tag-row">
                <span className="skill-tag dark">{heroTagClusters[3].label}</span>
                <span className="skill-tag amber">{heroTagClusters[4].label}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
