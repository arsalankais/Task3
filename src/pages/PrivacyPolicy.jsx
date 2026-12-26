import { Link } from 'react-router-dom';
import { SeoHead } from '../components/SeoHead.jsx';
import { STUDIO_CONTACT } from '../utils/studio.js';

export function PrivacyPolicy() {
  return (
    <>
      <SeoHead
        title="Privacy Policy | Naqsh Interiors Studio"
        description="Privacy Policy outlining how Naqsh Interiors handles inquiries, website preferences, and personal information."
      />

      <section className="page-hero">
        <div className="container container--narrow">
          <span className="section-kicker">Legal</span>
          <h1 className="page-hero-title">Privacy Policy</h1>
          <p className="page-hero-description">
            At Naqsh Interiors, we respect your privacy and handle inquiries with
            discretion and care. This policy outlines how information shared with our
            studio is collected, used, and protected.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container container--narrow">
          <div className="legal-document">
            <section className="legal-section">
              <h2>1. Information Collection</h2>
              <p>
                We only collect personal details that you voluntarily choose to share
                when contacting our studio, such as your name, email address, phone
                number, project scope, optional budget range, and message.
              </p>
            </section>

            <section className="legal-section">
              <h2>2. Information Usage</h2>
              <p>
                Information submitted through studio inquiries is used solely to review
                your project requirements, respond to consultation requests, and
                coordinate potential interior design services. We do not sell, rent, or
                trade your contact details with third parties.
              </p>
            </section>

            <section className="legal-section">
              <h2>3. Contact Form Inquiries</h2>
              <p>
                When you submit the inquiry form on our Contact page, your details are
                formatted into an email addressed directly to our studio so you may
                review your message and send any accompanying floor plans or reference
                images.
              </p>
            </section>

            <section className="legal-section">
              <h2>4. Site Preferences</h2>
              <p>
                This website does not use advertising or cross-site tracking cookies.
                Only essential display settings, such as your selected light or dark
                reading theme, are remembered to keep your visit consistent.
              </p>
            </section>

            <section className="legal-section">
              <h2>5. Data Protection</h2>
              <p>
                We take reasonable administrative and technical measures to safeguard
                correspondence, project briefs, and drawings shared with our studio and
                limit access to authorized members of the design team.
              </p>
            </section>

            <section className="legal-section">
              <h2>6. Third-Party Services</h2>
              <p>
                Our website loads display and body typefaces (DM Serif Display and
                Inter) through Google Fonts. Standard technical request information
                associated with delivering web fonts is handled under the provider&apos;s
                own privacy terms.
              </p>
            </section>

            <section className="legal-section">
              <h2>7. Your Rights</h2>
              <p>
                You may request to review, update, or remove personal contact details
                previously shared with Naqsh Interiors at any time by writing to
                our studio directly.
              </p>
            </section>

            <section className="legal-section">
              <h2>8. Contact Information</h2>
              <p>
                If you have questions about this Privacy Policy or how your inquiry is
                handled, please reach out through our{' '}
                <Link to="/contact" style={{ color: 'var(--accent)', textDecoration: 'underline' }}>
                  Contact page
                </Link>{' '}
                or using the details below.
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
