import React from 'react';
import { ArrowUpRight, Clock } from 'lucide-react';
import { EyebrowDots, SparkleBurst } from './Icons';
import { blogsData } from '../data/portfolioData';

export default function Blogs({ onSelectBlog }) {
  return (
    <section id="blogs" className="blogs-section">
      <div className="container">
        <div className="section-header-row">
          <div>
            <div className="section-eyebrow">
              <EyebrowDots />
              <span>Brand Strategy &amp; Analytics Notes</span>
            </div>
            <h2 className="section-heading">
              Marketing <span className="text-amber">Playbooks</span>
              <SparkleBurst size={22} color="var(--text-dark)" className="inline-sparkle" />
            </h2>
          </div>
        </div>

        <div className="blogs-grid">
          {blogsData.map((post) => (
            <article
              key={post.id}
              className="blog-card"
              onClick={() => onSelectBlog(post)}
            >
              <div className="blog-card-top">
                <span className="blog-category">{post.category}</span>
                <span className="blog-read-time">
                  <Clock size={13} />
                  {post.readTime}
                </span>
              </div>

              <h3 className="blog-title">{post.title}</h3>
              <p className="blog-excerpt">{post.excerpt}</p>

              <div className="blog-footer">
                <span className="blog-date">{post.date}</span>
                <button
                  type="button"
                  className="blog-read-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectBlog(post);
                  }}
                >
                  Read Playbook <ArrowUpRight size={15} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
