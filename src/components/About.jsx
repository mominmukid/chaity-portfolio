import React from 'react';
import { ArrowRight, GraduationCap, Languages, MapPin } from 'lucide-react';
import { EyebrowDots, SparkleBurst } from './Icons';
import { aboutMetrics, aboutSkillBadges, languagesData, profileData } from '../data/portfolioData';

export default function About({ onOpenCv }) {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="about-grid">
          {/* Left visual: Golden geometric backing + editorial profile summary card + rotated badges */}
          <div className="about-visual-col">
            <div className="about-portrait-wrapper">
              <div className="about-amber-frame about-editorial-card">
                <div className="about-card-inner">
                  <div className="about-card-top">
                    <span className="about-card-badge">Brand &amp; Marcom</span>
                    <span className="about-card-loc">
                      <MapPin size={12} /> {profileData.location}
                    </span>
                  </div>

                  <div className="about-card-degree-list">
                    <div className="about-degree-item">
                      <GraduationCap size={16} color="#F9A818" />
                      <div>
                        <strong>MBA, Marketing (2026)</strong>
                        <span>Sri Balaji University, Pune • 88.3%</span>
                      </div>
                    </div>
                    <div className="about-degree-item">
                      <GraduationCap size={16} color="#F9A818" />
                      <div>
                        <strong>B.Tech, Biotechnology (2022)</strong>
                        <span>Techno India University • 87.10%</span>
                      </div>
                    </div>
                    <div className="about-degree-item">
                      <Languages size={16} color="#F9A818" />
                      <div>
                        <strong>Languages</strong>
                        <span>{languagesData.join(' • ')}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Overlapping skill badges at lower portion */}
              <div className="about-badges-stage" aria-label="Key Brand Management Skills">
                {aboutSkillBadges.map((badge) => (
                  <span
                    key={badge.label}
                    className={`about-float-pill ${badge.variant}`}
                    style={{
                      transform: `rotate(${badge.rotate})`,
                      top: badge.top,
                      bottom: badge.bottom,
                      left: badge.left,
                      right: badge.right,
                    }}
                  >
                    {badge.label}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right content */}
          <div className="about-content-col">
            <div className="section-eyebrow on-dark">
              <EyebrowDots onDark />
              <span>About Me</span>
            </div>

            <h2 className="section-heading on-dark">
              Who is <span className="text-amber">{profileData.name}?</span>
              <SparkleBurst size={22} color="#F5F3EE" className="inline-sparkle" />
            </h2>

            <p className="about-bio-lead">{profileData.aboutBio}</p>
            <p className="about-bio-extended">{profileData.aboutExtended}</p>

            <div className="about-metrics-row">
              {aboutMetrics.map((metric) => (
                <div key={metric.label} className="about-metric">
                  <span className="metric-num">{metric.num}</span>
                  <span className="metric-label">{metric.label}</span>
                </div>
              ))}
            </div>

            <div className="about-cta-row">
              <button
                type="button"
                className="dual-pill-btn on-dark"
                onClick={onOpenCv}
              >
                <span className="cta-dark-pill">View &amp; Download CV</span>
                <span className="cta-white-circle">
                  <ArrowRight size={15} />
                </span>
              </button>

              <span className="about-signature signature-font">{profileData.name}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
