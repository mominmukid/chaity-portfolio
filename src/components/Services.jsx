import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { EyebrowDots, SparkleBurst } from './Icons';
import { servicesData } from '../data/portfolioData';

export default function Services({ onNavigate }) {
  const [expandedIds, setExpandedIds] = useState(['01']);

  const toggleService = (id) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const allExpanded = expandedIds.length === servicesData.length;

  const handleViewAllToggle = () => {
    if (allExpanded) {
      setExpandedIds(['01']);
    } else {
      setExpandedIds(servicesData.map((s) => s.id));
    }
  };

  return (
    <section id="services" className="services-section">
      <div className="container">
        <div className="section-header-row">
          <div>
            <div className="section-eyebrow">
              <EyebrowDots />
              <span>Core Skills &amp; Toolkit</span>
            </div>
            <h2 className="section-heading">
              How I Drive <span className="text-amber">Brand Growth</span>
              <SparkleBurst size={22} color="var(--text-dark)" className="inline-sparkle" />
            </h2>
          </div>

          <button
            type="button"
            className="dual-pill-btn"
            onClick={handleViewAllToggle}
          >
            <span className="cta-amber-pill compact">
              {allExpanded ? 'Collapse Skills' : 'View All Skills'}
            </span>
            <span className="cta-white-circle">
              <ArrowRight size={15} />
            </span>
          </button>
        </div>

        <div className="services-list">
          {servicesData.map((service) => {
            const isExpanded = expandedIds.includes(service.id);
            return (
              <div
                key={service.id}
                className={`service-card service-notch-card ${isExpanded ? 'expanded' : ''}`}
              >
                <button
                  type="button"
                  className="service-card-trigger"
                  onClick={() => toggleService(service.id)}
                  aria-expanded={isExpanded}
                >
                  <div className="service-title-group">
                    <span className="service-index">{service.id}.</span>
                    <div className="service-main-col">
                      <h3 className="service-title">{service.title}</h3>
                    </div>
                  </div>

                  <span className={`service-arrow-circle ${isExpanded ? 'rotated' : ''}`}>
                    <ArrowUpRight size={17} strokeWidth={2.3} />
                  </span>
                </button>

                {isExpanded && (
                  <div className="service-expanded-body">
                    <div className="service-expanded-inner">
                      <div className="service-tags">
                        {service.tags.map((tag) => (
                          <span key={tag} className="service-sub-pill">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <p className="service-desc">{service.description}</p>
                      <div className="service-footer-action">
                        <button
                          type="button"
                          className="service-inquire-link"
                          onClick={() => onNavigate('contact')}
                        >
                          Discuss {service.title} <ArrowRight size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
