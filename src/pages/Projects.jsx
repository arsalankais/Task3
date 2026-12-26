import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '../components/Button.jsx';
import { ProjectCard } from '../components/ProjectCard.jsx';
import { ProjectModal } from '../components/ProjectModal.jsx';
import { SectionHeading } from '../components/SectionHeading.jsx';
import { SeoHead } from '../components/SeoHead.jsx';
import { PROJECTS } from '../data/projects.js';
import { PROJECT_CATEGORIES, filterProjects } from '../utils/studio.js';

export function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const visibleProjects = filterProjects(PROJECTS, activeCategory);

  return (
    <>
      <SeoHead
        title="Projects | Naqsh Interiors Studio"
        description="Explore residential, commercial, and custom furniture interior design works by Naqsh Interiors."
      />

      <section className="page-hero">
        <div className="container">
          <span className="section-kicker">Portfolio</span>
          <h1 className="page-hero-title">
            Selected Works &amp; Spatial Studies.
          </h1>
          <p className="page-hero-description">
            Browse residential interiors, calm workspaces, and custom furniture studies
            shaped around natural materials, daylight, and balanced proportion.
          </p>
        </div>
      </section>

      <section className="section section--compact">
        <div className="container">
          <div className="filter-bar">
            <div className="filter-tabs" role="group" aria-label="Filter projects by category">
              {PROJECT_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    className={`filter-btn ${isActive ? 'filter-btn--active' : ''}`}
                    aria-pressed={isActive}
                    onClick={() => setActiveCategory(category)}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="filter-summary" aria-live="polite">
              Showing {visibleProjects.length}{' '}
              {visibleProjects.length === 1 ? 'concept' : 'concepts'}
            </div>
          </div>

          {visibleProjects.length > 0 ? (
            <div className="projects-grid">
              {visibleProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  aspectOverride="landscape"
                  onSelect={setSelectedProject}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h3>No concepts match this category</h3>
              <p>Select another filter to continue browsing the studio archive.</p>
              <Button variant="secondary" onClick={() => setActiveCategory('All')}>
                View All Concepts
              </Button>
            </div>
          )}
        </div>
      </section>

      <section className="section section--surface">
        <div className="container">
          <div className="cta-band">
            <SectionHeading
              align="center"
              kicker="Have a Space in Mind?"
              title="Let's Talk Through Your Ideas."
              description="Whether you are planning a home renovation, a studio workspace, or custom furniture, we would welcome an introductory note."
            />
            <div className="cta-band-actions">
              <Button to="/contact" variant="primary">
                Start Your Project
                <ArrowRight size={16} strokeWidth={1.7} aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
