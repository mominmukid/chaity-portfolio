import React, { useEffect } from 'react';
import { Award, Check, Download, X } from 'lucide-react';
import {
  certificationsData,
  educationData,
  experienceData,
  languagesData,
  leadershipData,
  profileData,
  servicesData,
} from '../data/portfolioData';

export function ProjectModal({ project, onClose, onInquire }) {
  useEffect(() => {
    const handleEsc = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  if (!project) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close">
          <X size={18} />
        </button>

        <div className="modal-eyebrow-row">
          <span className="project-category-pill">{project.category}</span>
          <span className="modal-year">{project.client} • {project.year}</span>
        </div>

        <h2 className="modal-title">{project.title}</h2>
        <div className="modal-metric-banner">
          <strong>Key Outcome:</strong> {project.metric}
        </div>

        <div className="modal-section">
          <h4>Overview</h4>
          <p>{project.summary}</p>
        </div>

        <div className="modal-two-col">
          <div className="modal-section">
            <h4>The Challenge</h4>
            <p>{project.challenge}</p>
          </div>
          <div className="modal-section">
            <h4>The Approach</h4>
            <p>{project.solution}</p>
          </div>
        </div>

        <div className="modal-section">
          <h4>Tools &amp; Deliverables</h4>
          <div className="modal-chips">
            {project.deliverables.map((item) => (
              <span key={item} className="deliverable-chip">
                <Check size={12} /> {item}
              </span>
            ))}
          </div>
        </div>

        <div className="modal-actions">
          <button
            type="button"
            className="cta-amber-pill"
            onClick={() => {
              onClose();
              onInquire();
            }}
          >
            Discuss This Work
          </button>
        </div>
      </div>
    </div>
  );
}

export function BlogModal({ post, onClose }) {
  useEffect(() => {
    const handleEsc = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  if (!post) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close">
          <X size={18} />
        </button>

        <div className="modal-eyebrow-row">
          <span className="blog-category">{post.category}</span>
          <span className="modal-year">{post.date} • {post.readTime}</span>
        </div>

        <h2 className="modal-title">{post.title}</h2>

        <div className="blog-article-body">
          {post.content.map((para, index) => (
            <p key={index}>{para}</p>
          ))}
        </div>
      </div>
    </div>
  );
}

export function CvModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const handleEsc = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [open, onClose]);

  if (!open) return null;

  const handleDownloadTxt = () => {
    const cvLines = [
      `${profileData.name} — CV (Brand Management)`,
      profileData.badge,
      `${profileData.location} | ${profileData.phone} | ${profileData.email} | ${profileData.linkedinLabel}`,
      '',
      'PROFESSIONAL SUMMARY',
      `${profileData.aboutBio} ${profileData.aboutExtended}`,
      '',
      'CORE SKILLS',
      ...servicesData.map((s) => `• ${s.title}: ${s.tags.join(', ')}`),
      '',
      'PROFESSIONAL EXPERIENCE',
      ...experienceData.flatMap((exp) => [
        `• ${exp.role} | ${exp.company} | ${exp.location} | ${exp.period}`,
        ...exp.bullets.map((b) => `  - ${b}`),
      ]),
      '',
      'EDUCATION',
      ...educationData.map((e) => `• ${e.degree} | ${e.institution} | ${e.year} | ${e.score}`),
      '',
      'CERTIFICATIONS',
      ...certificationsData.map((c) => `• ${c.name}, ${c.issuer} | ${c.period}`),
      '',
      'LEADERSHIP & ACTIVITIES',
      ...leadershipData.map((l) => `• ${l}`),
      '',
      `LANGUAGES: ${languagesData.join(', ')}`,
    ];

    const blob = new Blob([cvLines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Chaity-Patowary-CV-Brand-Management.txt';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close">
          <X size={18} />
        </button>

        <div className="modal-eyebrow-row">
          <span className="project-category-pill">
            <Award size={12} /> Curriculum Vitae
          </span>
          <span className="modal-year">{profileData.location} • {profileData.phone}</span>
        </div>

        <h2 className="modal-title">{profileData.name}</h2>
        <p style={{ marginTop: 0, color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          {profileData.badge} • {profileData.email} • {profileData.linkedinLabel}
        </p>

        <div className="cv-block">
          <h4>Experience</h4>
          {experienceData.map((exp) => (
            <div key={exp.id} className="cv-item">
              <strong>{exp.role} — {exp.company}</strong>
              <span>{exp.location} • {exp.period}</span>
              <p>{exp.bullets[0]}</p>
            </div>
          ))}
        </div>

        <div className="cv-block">
          <h4>Education</h4>
          {educationData.slice(0, 2).map((edu) => (
            <div key={edu.degree} className="cv-item">
              <strong>{edu.degree} — {edu.score}</strong>
              <span>{edu.institution} • {edu.year}</span>
            </div>
          ))}
        </div>

        <div className="modal-actions">
          <button type="button" className="cta-amber-pill" onClick={handleDownloadTxt}>
            <Download size={15} /> Download Full CV (.txt)
          </button>
        </div>
      </div>
    </div>
  );
}
