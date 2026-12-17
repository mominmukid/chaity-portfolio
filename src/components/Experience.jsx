import React, { useState } from 'react';
import { Award, Briefcase, GraduationCap, Users } from 'lucide-react';
import { EyebrowDots, SparkleBurst } from './Icons';
import {
  certificationsData,
  educationData,
  experienceData,
  languagesData,
  leadershipData,
} from '../data/portfolioData';

const tabs = [
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'credentials', label: 'Certifications & Leadership', icon: Award },
];

export default function Experience() {
  const [activeTab, setActiveTab] = useState('experience');

  return (
    <section id="experience" className="testimonials-section">
      <div className="container">
        <div className="section-header-row">
          <div>
            <div className="section-eyebrow on-dark">
              <EyebrowDots onDark />
              <span>Career &amp; Academic Track</span>
            </div>
            <h2 className="section-heading on-dark">
              Experience &amp; <span className="text-amber">Credentials</span>
              <SparkleBurst size={22} color="#F5F3EE" className="inline-sparkle" />
            </h2>
          </div>

          <div className="exp-tabs" role="tablist" aria-label="Resume Sections">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  className={`exp-tab-pill ${activeTab === tab.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <Icon size={14} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {activeTab === 'experience' && (
          <div className="experience-list">
            {experienceData.map((item) => (
              <article key={item.id} className="experience-card">
                <div className="exp-card-header">
                  <div>
                    <span className="exp-period-pill">{item.period}</span>
                    <h3 className="exp-role-title">
                      {item.role} <span className="text-amber">— {item.company}</span>
                    </h3>
                    <p className="exp-location">{item.location}</p>
                  </div>
                  <span className="exp-highlight-badge">{item.highlight}</span>
                </div>

                <ul className="exp-bullets">
                  {item.bullets.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        )}

        {activeTab === 'education' && (
          <div className="testimonials-grid">
            {educationData.map((edu) => (
              <article key={edu.degree} className="testimonial-card highlighted">
                <div className="testimonial-top">
                  <span className="exp-period-pill">{edu.year}</span>
                  <span className="edu-score-pill">{edu.score}</span>
                </div>
                <h3 className="author-name" style={{ fontSize: '1.15rem', marginBottom: '6px' }}>
                  {edu.degree}
                </h3>
                <p className="author-role" style={{ fontSize: '0.92rem' }}>
                  {edu.institution}
                </p>
              </article>
            ))}
          </div>
        )}

        {activeTab === 'credentials' && (
          <div className="credentials-two-col">
            <div className="experience-card">
              <div className="cred-heading-row">
                <Award size={18} color="#F9A818" />
                <h3>Certifications</h3>
              </div>
              <div className="cred-items-list">
                {certificationsData.map((cert) => (
                  <div key={cert.name} className="cred-item-row">
                    <div>
                      <strong>{cert.name}</strong>
                      <span>{cert.issuer}</span>
                    </div>
                    <span className="exp-period-pill">{cert.period}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="experience-card">
              <div className="cred-heading-row">
                <Users size={18} color="#F9A818" />
                <h3>Leadership &amp; Languages</h3>
              </div>
              <ul className="exp-bullets" style={{ marginBottom: '22px' }}>
                {leadershipData.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="cred-languages-wrap">
                <span className="detail-label" style={{ marginBottom: '8px' }}>
                  Languages Spoken
                </span>
                <div className="service-tags" style={{ marginBottom: 0 }}>
                  {languagesData.map((lang) => (
                    <span key={lang} className="service-sub-pill">
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
