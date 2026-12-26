export const PROJECT_CATEGORIES = [
  'All',
  'Residential',
  'Commercial',
  'Furniture & Styling',
];

export const STUDIO_CONTACT = {
  email: 'kaisarsalan07@gmail.com',
  location: '430 Alder Street, India',
  hours: 'Monday to Friday, 9:00 AM to 5:30 PM',
};

export function getNextTheme(currentTheme) {
  return currentTheme === 'dark' ? 'light' : 'dark';
}

export function filterProjects(projects, category) {
  if (!Array.isArray(projects)) {
    return [];
  }
  if (!category || category === 'All') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function isValidEmail(email) {
  if (typeof email !== 'string') {
    return false;
  }
  const trimmed = email.trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}

export function validateContactForm(values) {
  const errors = {};
  const fullName = (values?.fullName || '').trim();
  const email = (values?.email || '').trim();
  const phone = (values?.phone || '').trim();
  const service = (values?.service || '').trim();
  const message = (values?.message || '').trim();

  if (fullName.length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!isValidEmail(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!phone) {
    errors.phone = 'Please enter a contact phone number.';
  } else if (!/^[+\d\s().-]{7,25}$/.test(phone)) {
    errors.phone = 'Please enter a valid phone number.';
  }

  if (!service) {
    errors.service = 'Please select the service you are inquiring about.';
  }

  if (message.length < 15) {
    errors.message = 'Please share a brief overview of your space (at least 15 characters).';
  }

  return errors;
}

export function formatEmailDraftBody(values) {
  const lines = [
    `Name: ${(values?.fullName || '').trim()}`,
    `Email: ${(values?.email || '').trim()}`,
    `Phone: ${(values?.phone || '').trim()}`,
    `Service Required: ${(values?.service || '').trim()}`,
  ];

  const budget = (values?.budget || '').trim();
  if (budget) {
    lines.push(`Project Budget: ${budget}`);
  }

  lines.push('');
  lines.push('Project Overview:');
  lines.push((values?.message || '').trim());

  return lines.join('\n');
}

export function buildInquirySubject(values) {
  const serviceLabel = (values?.service || 'Interior Design').trim();
  const nameLabel = (values?.fullName || 'New Inquiry').trim();
  return `Project Inquiry: ${serviceLabel} (${nameLabel})`;
}

export function buildMailtoHref(values, recipientEmail = STUDIO_CONTACT.email) {
  const subject = buildInquirySubject(values);
  const body = formatEmailDraftBody(values);
  return `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function buildGmailComposeHref(values, recipientEmail = STUDIO_CONTACT.email) {
  const subject = buildInquirySubject(values);
  const body = formatEmailDraftBody(values);
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(recipientEmail)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
