import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MarqueeTicker from './components/MarqueeTicker';
import Services from './components/Services';
import About from './components/About';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Blogs from './components/Blogs';
import ContactFooter from './components/ContactFooter';
import { BlogModal, CvModal, ProjectModal } from './components/Modals';
import { navLinks } from './data/portfolioData';
import './styles/portfolio.css';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [theme, setTheme] = useState('light');
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedBlog, setSelectedBlog] = useState(null);
  const [cvOpen, setCvOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const sectionIds = [...navLinks.map((l) => l.id), 'contact'];
    const handleScroll = () => {
      const scrollPos = window.scrollY + 140;
      for (let i = sectionIds.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (sectionId) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(sectionId);
    }
  };

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div className="portfolio-app">
      <Navbar
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onNavigate={handleNavigate}
      />

      <main>
        <Hero onNavigate={handleNavigate} />
        <MarqueeTicker />
        <Services onNavigate={handleNavigate} />
        <About onOpenCv={() => setCvOpen(true)} />
        <Projects onSelectProject={setSelectedProject} />
        <Experience />
        <Blogs onSelectBlog={setSelectedBlog} />
      </main>

      <ContactFooter onNavigate={handleNavigate} />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onInquire={() => handleNavigate('contact')}
      />
      <BlogModal post={selectedBlog} onClose={() => setSelectedBlog(null)} />
      <CvModal open={cvOpen} onClose={() => setCvOpen(false)} />
    </div>
  );
}
