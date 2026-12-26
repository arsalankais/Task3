import { Link } from 'react-router-dom';
import { SeoHead } from '../components/SeoHead.jsx';
import { STUDIO_CONTACT } from '../utils/studio.js';

export function TermsConditions() {
  return (
    <>
      <SeoHead
        title="Terms & Conditions | Naqsh Interiors Studio"
        description="Terms and conditions governing website use, intellectual property, project imagery, and service information for Naqsh Interiors."
      />

      <section className="page-hero">
        <div className="container container--narrow">
          <span className="section-kicker">Legal</span>
          <h1 className="page-hero-title">Terms &amp; Conditions</h1>
          <p className="page-hero-description">
            These terms outline the general conditions for visiting the Naqsh
            Interiors website and reviewing our studio services and portfolio.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container container--narrow">
          <div className="legal-document">
            <section className="legal-section">
              <h2>1. Website Usage</h2>
              <p>
                By accessing this website, you agree to use its content strictly for
                informational purposes and personal project research. You agree not to
                misuse the site, interfere with its normal operation, or reproduce its
                materials without permission.
              </p>
            </section>

            <section className="legal-section">
              <h2>2. Intellectual Property</h2>
              <p>
                All brand graphics, written copy, layout compositions, architectural
                drawings, and design materials published on this website belong to
                Naqsh Interiors unless otherwise credited and may not be copied or
                redistributed for commercial purposes without written consent.
              </p>
            </section>

            <section className="legal-section">
              <h2>3. Service Information</h2>
              <p>
                Descriptions of residential interior design, commercial interior design,
                space planning, kitchen and living room design, custom furniture, and
                consultation services are provided as general overviews. Project scope,
                deliverables, timelines, and fees are finalized in a separate written
                service agreement for each engagement.
              </p>
            </section>

            <section className="legal-section">
              <h2>4. Project Imagery</h2>
              <p>
                Portfolio photography and architectural drawing plates reflect the
                studio&apos;s design philosophy, material sensibilities, and spatial
                approach. Natural tones, timber grain, and stone finishes vary depending
                on lighting conditions and material availability.
              </p>
            </section>

            <section className="legal-section">
              <h2>5. Limitation of Liability</h2>
              <p>
                While we aim to keep all published information accurate and up to date,
                website content is provided for general guidance only. Naqsh
                Interiors is not liable for decisions made solely on the basis of
                general website descriptions prior to formal consultation.
              </p>
            </section>

            <section className="legal-section">
              <h2>6. External Links</h2>
              <p>
                Where this website includes outbound links, such as direct email links
                or third-party font services, those destinations are governed by their own
                terms and privacy policies. Naqsh Interiors does not control
                external platforms or services.
              </p>
            </section>

            <section className="legal-section">
              <h2>7. Changes to Terms</h2>
              <p>
                Naqsh Interiors may update these Terms &amp; Conditions periodically
                to reflect changes in our services or studio policies. Any revisions
                take effect upon posting to this page.
              </p>
            </section>

            <section className="legal-section">
              <h2>8. Contact Information</h2>
              <p>
                For questions regarding these Terms &amp; Conditions or to request a
                consultation agreement, please visit our{' '}
                <Link to="/contact" style={{ color: 'var(--accent)', textDecoration: 'underline' }}>
                  Contact page
                </Link>{' '}
                or write to us directly.
              </p>
              <ul className="legal-list">
                <li>Email: {STUDIO_CONTACT.email}</li>
                <li>Address: {STUDIO_CONTACT.location}</li>
              </ul>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
