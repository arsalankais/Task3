import { ArrowRight } from 'lucide-react';
import { Button } from '../components/Button.jsx';
import { SectionHeading } from '../components/SectionHeading.jsx';
import { MediaFrame } from '../components/MediaFrame.jsx';
import { SeoHead } from '../components/SeoHead.jsx';
import { PROCESS_STEPS } from '../data/services.js';

const DESIGN_VALUES = [
  {
    title: 'Clarity Over Excess',
    description:
      'We remove visual noise so daylight, room proportions, and well-crafted architectural elements remain the quiet focus.',
  },
  {
    title: 'Function First',
    description:
      'Storage, sightlines, seating comfort, and durable surfaces are solved early so every aesthetic choice rests on practical ground.',
  },
  {
    title: 'Honest Materiality',
    description:
      'Natural oak, honed limestone, mineral plaster, and woven textiles bring tactile depth that improves with everyday use.',
  },
  {
    title: 'Balanced Proportion',
    description:
      'Room geometry, furniture scale, and custom joinery rhythms are calibrated carefully to create a sense of ease.',
  },
  {
    title: 'Collaborative Transparency',
    description:
      'We share drawings, material boards, and clear scope decisions openly so clients understand every step before fabrication begins.',
  },
  {
    title: 'Lasting Restraint',
    description:
      'Rather than following fleeting seasonal styling, we design interiors intended to remain calm and relevant over time.',
  },
];

export function About() {
  return (
    <>
      <SeoHead
        title="About | Naqsh Interiors Studio"
        description="Learn about the design philosophy, mission, values, and architectural working process behind Naqsh Interiors."
      />

      {/* About Hero */}
      <section className="page-hero">
        <div className="container">
          <span className="section-kicker">About the Studio</span>
          <h1 className="page-hero-title">
            Quiet Architecture Shaped for Everyday Living.
          </h1>
          <p className="page-hero-description">
            Naqsh Interiors is a contemporary interior design studio dedicated to
            residential and commercial environments that feel grounded, purposeful, and
            genuinely personal.
          </p>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="section">
        <div className="container">
          <div className="editorial-split">
            <div className="editorial-media">
              <MediaFrame
                src="/src/assets/images/intro_studio_material_1798282921859.jpg"
                alt="Interior architect studio material table with honed limestone, smoked oak, brushed bronze hardware, and floor plan drawing"
                aspect="landscape"
                loading="eager"
              />
            </div>

            <div className="editorial-body">
              <SectionHeading
                kicker="Who We Are"
                title="Balancing Architectural Rigor with Tactile Warmth"
              />
              <p>
                We bridge the gap between architectural thinking and interior comfort.
                Too often, spaces look sharp in photographs yet fail in daily use due to
                awkward layouts, harsh acoustics, or fragile finishes.
              </p>
              <p>
                Our studio works alongside homeowners, working professionals, property
                developers, and small business owners to plan interiors from the floor
                plan outward. Every surface, fixture, and furnishing is chosen for how
                it performs under natural light and real activity.
              </p>
              <p>
                Every engagement is built on direct communication, realistic timelines,
                and carefully considered material choices that hold their quiet character
                long after installation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="section section--surface">
        <div className="container">
          <div className="editorial-split editorial-split--reverse">
            <div className="editorial-media">
              <MediaFrame
                src="/src/assets/images/project_urban_apartment_1798282923712.jpg"
                alt="Serene apartment reading corner with recessed plaster shelving, walnut armchair, sage throw, and afternoon light"
                aspect="portrait"
              />
            </div>

            <div className="editorial-body">
              <SectionHeading
                kicker="Design Philosophy"
                title="Form Follows the Way You Move Through a Space"
              />
              <p>
                Good interior design does not compete for attention. It makes morning
                routines easier, frames afternoon light cleanly across a wall, and gives
                objects a logical place to rest.
              </p>
              <p>
                We favor warm neutral foundations anchored by deep charcoal tones and
                muted organic greens. Restraint in color allows subtle variations in wood
                grain, plaster texture, ceramic glaze, and woven fabric to define the
                character of a room.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Approach */}
      <section className="section">
        <div className="container">
          <div className="advantages-grid">
            <SectionHeading
              kicker="Mission & Approach"
              title="Practical Direction from Early Concept to Final Room"
            />

            <div className="editorial-body">
              <p>
                Our mission is to make thoughtful, architecturally sound interior design
                approachable and transparent. Whether advising on a single city
                apartment or planning a multi-room workspace, we focus on clear
                documentation, realistic budgets, and durable specification choices.
              </p>
              <ul className="editorial-list">
                <li>Listen carefully before proposing layouts or styles</li>
                <li>Prioritize daylight, storage, and circulation in every drawing</li>
                <li>Coordinate finishes and millwork as one unified system</li>
                <li>Guide clients through decisions calmly without jargon</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Design Values */}
      <section className="section section--surface">
        <div className="container">
          <div className="section-header-row">
            <SectionHeading
              kicker="Design Values"
              title="Principles That Guide Every Project"
            />
          </div>

          <div className="values-grid">
            {DESIGN_VALUES.map((value) => (
              <article key={value.title} className="value-card">
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Working Process */}
      <section className="section">
        <div className="container">
          <div className="section-header-row">
            <SectionHeading
              kicker="Working Process"
              title="Structured Collaboration in Four Phases"
              description="Each stage ends with a clear review so design direction remains aligned with your expectations and schedule."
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

      {/* Final CTA */}
      <section className="section section--surface">
        <div className="container">
          <div className="cta-band">
            <SectionHeading
              align="center"
              kicker="Work Together"
              title="Ready to Discuss Your Interior Project?"
              description="Share your space, goals, and timeline to start a straightforward conversation about scope and next steps."
            />
            <div className="cta-band-actions">
              <Button to="/contact" variant="primary">
                Book a Consultation
                <ArrowRight size={16} strokeWidth={1.7} aria-hidden="true" />
              </Button>
              <Button to="/projects" variant="secondary">
                Explore Concepts
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
