import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AlertCircle, Check, Copy, Mail } from 'lucide-react';
import { Button } from '../components/Button.jsx';
import { SeoHead } from '../components/SeoHead.jsx';
import { SERVICES } from '../data/services.js';
import {
  STUDIO_CONTACT,
  buildGmailComposeHref,
  buildInquirySubject,
  buildMailtoHref,
  formatEmailDraftBody,
  validateContactForm,
} from '../utils/studio.js';

const BUDGET_OPTIONS = [
  'Not sure yet',
  'Under $15,000 (Advisory or styling scope)',
  '$15,000 to $40,000',
  '$40,000 to $85,000',
  '$85,000 and above',
];

const EMPTY_FORM = {
  fullName: '',
  email: '',
  phone: '',
  service: '',
  budget: '',
  message: '',
};

export function Contact() {
  const [searchParams] = useSearchParams();
  const [values, setValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | prepared | error
  const [errorMessage, setErrorMessage] = useState('');
  const [draftInfo, setDraftInfo] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const preselectedService = searchParams.get('service');
    if (preselectedService) {
      const matched = SERVICES.find(
        (service) =>
          service.title.toLowerCase() === preselectedService.toLowerCase() ||
          service.shortTitle.toLowerCase() === preselectedService.toLowerCase()
      );
      if (matched) {
        setValues((prev) => ({ ...prev, service: matched.title }));
      }
    }
  }, [searchParams]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    if (status === 'error') {
      setStatus('idle');
      setErrorMessage('');
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateContactForm(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('error');
      setErrorMessage('Please review the highlighted fields before continuing.');
      return;
    }

    setErrors({});
    setErrorMessage('');
    setCopied(false);

    try {
      const gmailHref = buildGmailComposeHref(values, STUDIO_CONTACT.email);
      const mailtoHref = buildMailtoHref(values, STUDIO_CONTACT.email);
      const draftBody = formatEmailDraftBody(values);
      const subject = buildInquirySubject(values);

      setDraftInfo({
        gmailHref,
        mailtoHref,
        draftBody,
        subject,
      });
      setStatus('prepared');

      const link = document.createElement('a');
      link.href = gmailHref;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch {
      setStatus('error');
      setErrorMessage('Unable to prepare your email draft. Please try again.');
    }
  };

  const handleCopyDraft = async () => {
    if (!draftInfo) {
      return;
    }
    try {
      await navigator.clipboard.writeText(
        `To: ${STUDIO_CONTACT.email}\nSubject: ${draftInfo.subject}\n\n${draftInfo.draftBody}`
      );
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setValues(EMPTY_FORM);
    setErrors({});
    setStatus('idle');
    setErrorMessage('');
    setDraftInfo(null);
    setCopied(false);
  };

  return (
    <>
      <SeoHead
        title="Contact | Naqsh Interiors Studio"
        description="Start a conversation about your residential or commercial interior design project with Naqsh Interiors."
      />

      <section className="page-hero">
        <div className="container">
          <span className="section-kicker">Contact</span>
          <h1 className="page-hero-title">
            Let's Start with a Conversation About Your Space.
          </h1>
          <p className="page-hero-description">
            Share the basics of your project, whether you are considering a home
            renovation, workspace planning, custom furniture, or an initial design
            consultation.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            {/* Studio Details */}
            <div>
              <h2 className="section-title">Studio Details</h2>
              <p className="section-description">
                Reach out directly using the details below or prepare an inquiry
                message with the form.
              </p>

              <div className="contact-info-list">
                <div className="contact-info-item">
                  <span className="contact-info-label">Business Email</span>
                  <a
                    href={`mailto:${STUDIO_CONTACT.email}`}
                    className="contact-info-value"
                  >
                    {STUDIO_CONTACT.email}
                  </a>
                </div>

                <div className="contact-info-item">
                  <span className="contact-info-label">Studio Location</span>
                  <span className="contact-info-value">{STUDIO_CONTACT.location}</span>
                </div>

                <div className="contact-info-item">
                  <span className="contact-info-label">Business Hours</span>
                  <span className="contact-info-value">{STUDIO_CONTACT.hours}</span>
                </div>
              </div>

              <div className="notice-box">
                <strong>Direct Studio Inquiry:</strong> Completing this form prepares a
                formatted inquiry email addressed directly to {STUDIO_CONTACT.email} so
                you can review your note or include floor plans and photos before
                sending.
              </div>
            </div>

            {/* Inquiry Form */}
            <div className="contact-form-panel">
              {status === 'error' && errorMessage && (
                <div className="form-alert form-alert--error" role="alert">
                  {errorMessage}
                </div>
              )}

              {status === 'prepared' && draftInfo ? (
                <div>
                  <div className="form-alert form-alert--success" role="status">
                    Gmail has been opened with your inquiry draft addressed to{' '}
                    {STUDIO_CONTACT.email}. If a new tab did not open, click Open in Gmail
                    below or copy the draft text.
                  </div>

                  <h2 className="section-title" style={{ fontSize: '1.75rem' }}>
                    Prepared Email Draft
                  </h2>

                  <div className="draft-preview">
                    {`To: ${STUDIO_CONTACT.email}\nSubject: ${draftInfo.subject}\n\n${draftInfo.draftBody}`}
                  </div>

                  <div className="draft-actions">
                    <Button
                      href={draftInfo.gmailHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="primary"
                    >
                      <Mail size={16} strokeWidth={1.7} aria-hidden="true" />
                      Open in Gmail
                    </Button>
                    <Button variant="secondary" onClick={handleCopyDraft}>
                      {copied ? (
                        <>
                          <Check size={16} strokeWidth={1.8} aria-hidden="true" />
                          Copied to Clipboard
                        </>
                      ) : (
                        <>
                          <Copy size={16} strokeWidth={1.7} aria-hidden="true" />
                          Copy Draft Text
                        </>
                      )}
                    </Button>
                    <Button href={draftInfo.mailtoHref} variant="text">
                      Use Default Email App
                    </Button>
                    <Button variant="text" onClick={handleReset}>
                      Edit or Start Another Inquiry
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="form-grid">
                    <div className="form-field">
                      <label htmlFor="fullName" className="form-label">
                        Full Name
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        value={values.fullName}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                        className={`form-input ${errors.fullName ? 'form-input--error' : ''}`}
                        placeholder="Jordan Ellis"
                        required
                      />
                      {errors.fullName && (
                        <span id="fullName-error" className="form-error">
                          <AlertCircle size={13} strokeWidth={1.8} aria-hidden="true" />
                          {errors.fullName}
                        </span>
                      )}
                    </div>

                    <div className="form-field">
                      <label htmlFor="email" className="form-label">
                        Email Address
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                        className={`form-input ${errors.email ? 'form-input--error' : ''}`}
                        placeholder="you@example.com"
                        required
                      />
                      {errors.email && (
                        <span id="email-error" className="form-error">
                          <AlertCircle size={13} strokeWidth={1.8} aria-hidden="true" />
                          {errors.email}
                        </span>
                      )}
                    </div>

                    <div className="form-field">
                      <label htmlFor="phone" className="form-label">
                        Phone Number
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={values.phone}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'phone-error' : undefined}
                        className={`form-input ${errors.phone ? 'form-input--error' : ''}`}
                        placeholder="+91 98765 43210"
                        required
                      />
                      {errors.phone && (
                        <span id="phone-error" className="form-error">
                          <AlertCircle size={13} strokeWidth={1.8} aria-hidden="true" />
                          {errors.phone}
                        </span>
                      )}
                    </div>

                    <div className="form-field">
                      <label htmlFor="service" className="form-label">
                        Service Required
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={values.service}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.service)}
                        aria-describedby={errors.service ? 'service-error' : undefined}
                        className={`form-select ${errors.service ? 'form-input--error' : ''}`}
                        required
                      >
                        <option value="">Select a service</option>
                        {SERVICES.map((service) => (
                          <option key={service.id} value={service.title}>
                            {service.title}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <span id="service-error" className="form-error">
                          <AlertCircle size={13} strokeWidth={1.8} aria-hidden="true" />
                          {errors.service}
                        </span>
                      )}
                    </div>

                    <div className="form-field form-field--full">
                      <label htmlFor="budget" className="form-label">
                        Project Budget{' '}
                        <span className="form-label-optional">(optional)</span>
                      </label>
                      <select
                        id="budget"
                        name="budget"
                        value={values.budget}
                        onChange={handleChange}
                        className="form-select"
                      >
                        <option value="">Prefer not to specify</option>
                        {BUDGET_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="form-field form-field--full">
                      <label htmlFor="message" className="form-label">
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={values.message}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? 'message-error' : undefined}
                        className={`form-textarea ${errors.message ? 'form-input--error' : ''}`}
                        placeholder="Describe your space, rooms involved, timeline, and any goals you would like to discuss."
                        required
                      />
                      {errors.message && (
                        <span id="message-error" className="form-error">
                          <AlertCircle size={13} strokeWidth={1.8} aria-hidden="true" />
                          {errors.message}
                        </span>
                      )}
                    </div>

                    <div className="form-field form-field--full" style={{ marginTop: '0.5rem' }}>
                      <Button
                        type="submit"
                        variant="primary"
                        disabled={status === 'loading'}
                      >
                        {status === 'loading' ? 'Preparing Draft...' : 'Prepare Inquiry Email'}
                      </Button>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
