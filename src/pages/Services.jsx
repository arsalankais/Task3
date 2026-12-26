import { ArrowRight } from 'lucide-react';
import { Button } from '../components/Button.jsx';
import { MediaFrame } from '../components/MediaFrame.jsx';
import { SectionHeading } from '../components/SectionHeading.jsx';
import { SeoHead } from '../components/SeoHead.jsx';
import { SERVICES } from '../data/services.js';

export function Services() {
  return (
    <>
      <SeoHead
        title="Services | Naqsh Interiors Studio"
        description="Detailed overview of our six interior design services: residential, commercial, space planning, kitchen and living rooms, custom furniture, and consultations."
      />

      <section className="page-hero">
        <div className="container">
          <span className="section-kicker">Services</span>
          <h1 className="page-hero-title">
            Thoughtful Design Services for Homes and Workplaces.
          </h1>
          <p className="page-hero-description">
            We offer focused, well-documented interior design services tailored to
            residential renovations, commercial suites, bespoke furniture, and early
            spatial advice.
          </p>

          <nav className="services-jump-nav" aria-label="Jump to service">
            {SERVICES.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="services-jump-link"
              >
                {service.number}. {service.shortTitle}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <section className="section section--compact">
        <div className="container">
          {SERVICES.map((service, index) => {
            const isReverse = index % 2 === 1;
            return (
              <article
                key={service.id}
                id={service.id}
                className="service-detail"
              >
                <div
                  className={`service-detail-grid ${
                    isReverse ? 'service-detail-grid--reverse' : ''
                  }`}
                >
                  <div>
                    <div className="service-detail-meta">
                      <span>{service.number}</span>
                      <span aria-hidden="true">/</span>
                      <span>{service.shortTitle}</span>
                    </div>
                    <h2 className="service-detail-title">{service.title}</h2>
                    <p className="service-detail-copy">{service.fullDescription}</p>

                    <div className="service-detail-columns">
                      <div>
                        <h3 className="service-detail-subhead">What This Includes</h3>
                        <ul className="service-includes-list">
                          {service.includes.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h3 className="service-detail-subhead">Suitable For</h3>
                        <p className="service-card-description" style={{ marginBottom: 0 }}>
                          {service.suitableFor}
                        </p>
                      </div>
                    </div>

                    <Button
                      to={`/contact?service=${encodeURIComponent(service.title)}`}
                      variant="primary"
                    >
                      Inquire About {service.shortTitle}
                      <ArrowRight size={15} strokeWidth={1.7} aria-hidden="true" />
                    </Button>
                  </div>

                  <div className="service-detail-media">
                    <MediaFrame
                      mediaType={service.mediaType}
                      src={service.image}
                      alt={service.imageAlt || service.title}
                      aspect={service.aspect}
                      plateVariant={service.plateVariant}
                      plateTitle={service.plateTitle}
                      plateMeta={service.plateMeta}
                      loading={index === 0 ? 'eager' : 'lazy'}
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section section--surface">
        <div className="container">
          <div className="cta-band">
            <SectionHeading
              align="center"
              kicker="Not Sure Where to Start?"
              title="Begin with a Focused Interior Consultation."
              description="Share a short description of your space and goals. We will help identify the scope that fits your project best."
            />
            <div className="cta-band-actions">
              <Button to="/contact" variant="primary">
                Book a Consultation
                <ArrowRight size={16} strokeWidth={1.7} aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
