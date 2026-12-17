import React, { useState } from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { EyebrowDots, SparkleBurst } from './Icons';
import { projectsData } from '../data/portfolioData';

const categories = ['All', 'Lifecycle & Retention', 'Brand Strategy', 'Social & Content', 'UI/UX Design'];

function ProjectVisualPreview({ project }) {
  if (project.mockupType === 'retention') {
    return (
      <div className="css-mockup retention-mockup">
        <div className="campaign-board">
          <div className="campaign-board-top">
            <span className="mini-tag amber">WATI • AiSensy • Brevo</span>
            <span className="campaign-live-badge">3,200 Delivered</span>
          </div>
          <div className="campaign-kpi-pair">
            <div className="campaign-kpi-box">
              <strong>40.6%</strong>
              <span>WhatsApp Read Rate</span>
            </div>
            <div className="campaign-kpi-box amber">
              <strong>11</strong>
              <span>Upgrade Replies</span>
            </div>
          </div>
          <div className="campaign-progress-row">
            <span>740-Msg Campaign • 23 CTA Clicks</span>
            <strong>3.1% CTR</strong>
          </div>
          <div className="mini-progress">
            <div className="mini-progress-fill" style={{ width: '68%' }} />
          </div>
        </div>
      </div>
    );
  }

  if (project.mockupType === 'personas') {
    const stages = ['Acquisition', 'Adoption', 'Retention', 'Reactivation', 'Renewal', 'Conversion'];
    return (
      <div className="css-mockup personas-mockup">
        <div className="persona-matrix">
          <div className="persona-matrix-head">
            <span>6 Customer Lifecycle Segments</span>
            <strong>3k–5k / Cycle</strong>
          </div>
          <div className="persona-grid-6">
            {stages.map((stage, i) => (
              <div key={stage} className={`persona-tile ${i % 2 === 1 ? 'accent' : ''}`}>
                <span className="persona-num">0{i + 1}</span>
                <strong>{stage}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (project.mockupType === 'social') {
    return (
      <div className="css-mockup website-mockup">
        <div className="browser-shell">
          <div className="browser-topbar">
            <span className="browser-dots">
              <i />
              <i />
              <i />
            </span>
            <span className="browser-url">MyGrowth.Academy • Content Pipeline</span>
          </div>
          <div className="browser-canvas">
            <div className="browser-hero-block">
              <span className="mini-tag amber">Instagram • Facebook • Pinterest</span>
              <div className="mini-headline" />
              <div className="mini-headline short" />
            </div>
            <div className="browser-cards-row">
              <div className="browser-mini-card dark">
                <span>Canva &amp; Figma</span>
              </div>
              <div className="browser-mini-card cream">
                <span>Buffer Queue</span>
              </div>
              <div className="browser-mini-card amber">
                <span>Notion &amp; Slack</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="css-mockup system-mockup">
      <div className="system-grid">
        <div className="system-token-card">
          <span className="mini-label">User Research</span>
          <div className="swatch-row">
            <span style={{ background: '#1D1815' }} />
            <span style={{ background: '#F9A818' }} />
            <span style={{ background: '#F5F3EE', border: '1px solid #d4ccc0' }} />
          </div>
        </div>
        <div className="system-token-card dark">
          <span className="mini-label light">Figma Prototypes</span>
          <div className="mini-btn-row">
            <span className="mini-chip amber">Wireframe</span>
            <span className="mini-chip outline">Flow</span>
          </div>
        </div>
        <div className="system-type-card">
          <span className="type-specimen">UX</span>
          <span className="uiux-note">User-Centered Requirements &amp; Design Thinking</span>
        </div>
      </div>
    </div>
  );
}

export default function Projects({ onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects =
    activeCategory === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <div className="section-header-row">
          <div>
            <div className="section-eyebrow">
              <EyebrowDots />
              <span>Campaigns &amp; Work</span>
            </div>
            <h2 className="section-heading">
              Featured <span className="text-amber">Case Studies</span>
              <SparkleBurst size={22} color="var(--text-dark)" className="inline-sparkle" />
            </h2>
          </div>

          <div className="filter-pills" role="tablist" aria-label="Filter projects by category">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                className={`filter-pill ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <article key={project.id} className="project-card">
              <div className="project-media-wrap" onClick={() => onSelectProject(project)}>
                <ProjectVisualPreview project={project} />
                <span className="project-year-badge">{project.year}</span>
              </div>

              <div className="project-body">
                <div className="project-meta-top">
                  <span className="project-category-pill">{project.category}</span>
                  <span className="project-metric-pill">
                    <Sparkles size={12} />
                    {project.metric}
                  </span>
                </div>

                <h3 className="project-title">{project.title}</h3>
                <p className="project-summary">{project.summary}</p>

                <div className="project-footer">
                  <div className="project-deliverables">
                    {project.deliverables.slice(0, 3).map((item) => (
                      <span key={item} className="deliverable-chip">
                        {item}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    className="project-open-btn"
                    onClick={() => onSelectProject(project)}
                    aria-label={`Read case study for ${project.title}`}
                  >
                    <ArrowUpRight size={17} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
