import { Link } from 'react-router-dom';
import { BrandLogo } from './BrandLogo.jsx';
import { SERVICES } from '../data/services.js';
import { STUDIO_CONTACT } from '../utils/studio.js';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" aria-label="Naqsh Interiors Home">
              <BrandLogo />
            </Link>
            <p className="footer-brand-desc">
              A contemporary interior design studio focused on thoughtful residential
              and commercial spaces, natural materials, and balanced daily function.
            </p>
          </div>

          <div>
            <h2 className="footer-heading">Navigation</h2>
            <ul className="footer-links">
              <li>
                <Link to="/" className="footer-link">Home</Link>
              </li>
              <li>
                <Link to="/about" className="footer-link">About</Link>
              </li>
              <li>
                <Link to="/services" className="footer-link">Services</Link>
              </li>
              <li>
                <Link to="/projects" className="footer-link">Projects</Link>
              </li>
              <li>
                <Link to="/contact" className="footer-link">Contact</Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="footer-heading">Services</h2>
            <ul className="footer-links">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link to={`/services#${service.id}`} className="footer-link">
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="footer-heading">Studio Inquiries</h2>
            <ul className="footer-links">
              <li>
                <a href={`mailto:${STUDIO_CONTACT.email}`} className="footer-link">
                  {STUDIO_CONTACT.email}
                </a>
              </li>
              <li className="footer-link">{STUDIO_CONTACT.location}</li>
              <li className="footer-link">{STUDIO_CONTACT.hours}</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            &copy; {year} Naqsh Interiors. All rights reserved.
          </span>
          <div className="footer-legal-links">
            <Link to="/privacy-policy" className="footer-link">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="footer-link">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
