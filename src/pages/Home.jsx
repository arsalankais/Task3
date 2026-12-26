import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '../components/Button.jsx';
import { SectionHeading } from '../components/SectionHeading.jsx';
import { MediaFrame } from '../components/MediaFrame.jsx';
import { ServiceCard } from '../components/ServiceCard.jsx';
import { ProjectCard } from '../components/ProjectCard.jsx';
import { ProjectModal } from '../components/ProjectModal.jsx';
import { SeoHead } from '../components/SeoHead.jsx';
import { ADVANTAGES, PROCESS_STEPS, SERVICES } from '../data/services.js';
import { PROJECTS } from '../data/projects.js';

export function Home() {
  const [selectedProject, setSelectedProject] = useState(null);
  const featuredProjects = PROJECTS.filter((project) => project.featured);

  return (
    <>
      <SeoHead
        title="Naqsh Interiors | Interior Design Studio"
        description="We create thoughtful residential and commercial interiors that balance timeless aesthetics, practical functionality, and individual character."
      />

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-grid">
            <div className="hero-copy">
              <span className="section-kicker">Interior Design &amp; Architecture</span>
              <h1 className="hero-title">Spaces Designed Around the Way You Live.</h1>
              <p className="hero-description">
                We create thoughtful residential and commercial interiors that balance
                timeless aesthetics, practical functionality and individual character.
              </p>
              <div className="hero-actions">
                <Button to="/projects" variant="primary">
                  Explore Our Projects
                  <ArrowRight size={16} strokeWidth={1.7} aria-hidden="true" />
                </Button>
                <Button to="/contact" variant="secondary">
                  Discuss Your Space
                </Button>
              </div>
            </div>

            <div className="hero-visual">
              <MediaFrame
                src="/src/assets/images/hero_living_interior_1798282921125.jpg"
                alt="Sunlit contemporary living room with warm plaster walls, oatmeal linen sofa, pale oak coffee table, and steel-framed window"
                aspect="hero"
                loading="eager"
              />
              <div className="hero-caption">
                <span>Residential Living Concept</span>
                <span>Natural Oak &amp; Limewash Plaster</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="section section--surface">
        <div className="container">
          <div className="editorial-split">
            <div className="editorial-media">
              <MediaFrame
                src="/src/assets/images/intro_studio_material_1798282921859.jpg"
                alt="Interior design material board featuring travertine stone, smoked oak, brushed bronze hardware, sage linen swatches, and architectural floor plan"
                aspect="landscape"
              />
            </div>

            <div className="editorial-body">
              <SectionHeading
                kicker="Studio Approach"
                title="Good Design Is Felt in Every Detail."
              />
              <p>
                A room feels right long before anyone names why. Proportion, quiet
                circulation, daylight placement, and honest materials work together to
                support daily routines without asking for attention.
              </p>
              <p>
                At Naqsh Interiors, every residential and commercial brief starts
                with spatial planning. We evaluate how people move through a floor plan,
                where storage belongs, and how surfaces such as timber, limestone, and
                linen will age over years of real use.
              </p>
              <ul className="editorial-list">
                <li>Architectural space planning grounded in light and movement</li>
                <li>Material palettes chosen for tactile warmth and durability</li>
                <li>Cohesive furniture, lighting, and custom joinery coordination</li>
              </ul>
              <div>
                <Button to="/about" variant="text">
                  Read About Our Philosophy
                  <ArrowRight size={15} strokeWidth={1.7} aria-hidden="true" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="section">
        <div className="container">
          <div className="section-header-row">
            <SectionHeading
              kicker="Services"
              title="Comprehensive Interior Design Services"
              description="Practical, structured design support for homeowners, professionals, property developers, and commercial spaces."
            />
            <Button to="/services" variant="secondary">
              View All Services
            </Button>
          </div>

          <div className="services-grid">
            {SERVICES.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="section section--surface">
        <div className="container">
          <div className="section-header-row">
            <SectionHeading
              kicker="Selected Concepts"
              title="Featured Projects"
              description="Explore four residential and commercial design concepts illustrating our spatial thinking, proportion, and material restraint."
            />
            <Button to="/projects" variant="secondary">
              View Full Portfolio
            </Button>
          </div>

          <div className="featured-grid">
            {featuredProjects.map((project, index) => {
              const spanClass =
                index === 0
                  ? 'featured-item--wide'
                  : index === 1
                  ? 'featured-item--tall'
                  : index === 2
                  ? 'featured-item--wide'
                  : 'featured-item--tall';

              const aspectOverride =
                index === 0
                  ? 'landscape'
                  : index === 1
                  ? 'portrait'
                  : index === 2
                  ? 'wide'
                  : 'landscape';

              return (
                <div key={project.id} className={spanClass}>
                  <ProjectCard
                    project={project}
                    aspectOverride={aspectOverride}
                    onSelect={setSelectedProject}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Design Process */}
      <section className="section">
        <div className="container">
          <div className="section-header-row">
            <SectionHeading
              kicker="How We Work"
              title="A Clear Four-Step Process"
              description="From early conversations to final placement, each phase builds calmly toward a cohesive, practical result."
            />
          </div>

          <div className="process-grid">
            {PROCESS_STEPS.map((step) => (
              <div key={step.number} className="process-step">
                <span className="process-number">{step.number}</span>
                <h3 className="process-title">{step.title}</h3>
                <p className="process-description">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section section--surface">
        <div className="container">
          <div className="advantages-grid">
            <SectionHeading
              kicker="Why Naqsh Interiors"
              title="Built on Practical Judgment and Calm Aesthetics"
              description="We believe a dependable design studio earns trust through clarity, thoughtful planning, and respect for how spaces are genuinely used."
            />

            <div className="advantages-list">
              {ADVANTAGES.map((item) => (
                <div key={item.number} className="advantage-row">
                  <span className="advantage-num">{item.number}</span>
                  <div>
                    <h3 className="advantage-title">{item.title}</h3>
                    <p className="advantage-text">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section">
        <div className="container">
          <div className="cta-band">
            <SectionHeading
              align="center"
              kicker="Start a Conversation"
              title="Let's Create a Space That Feels Like Yours."
              description="Tell us about your space, your ideas and what you want to achieve. Let's start with a conversation."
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
