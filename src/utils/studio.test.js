import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildGmailComposeHref,
  buildMailtoHref,
  filterProjects,
  formatEmailDraftBody,
  getNextTheme,
  isValidEmail,
  validateContactForm,
} from './studio.js';

const SAMPLE_PROJECTS = [
  { id: '1', title: 'Oak', category: 'Residential' },
  { id: '2', title: 'Workspace', category: 'Commercial' },
  { id: '3', title: 'Suite', category: 'Furniture & Styling' },
  { id: '4', title: 'Apartment', category: 'Residential' },
];

test('getNextTheme alternates between light and dark', () => {
  assert.equal(getNextTheme('light'), 'dark');
  assert.equal(getNextTheme('dark'), 'light');
});

test('filterProjects returns all items for All and filters specific categories', () => {
  assert.equal(filterProjects(SAMPLE_PROJECTS, 'All').length, 4);
  assert.equal(filterProjects(SAMPLE_PROJECTS, 'Residential').length, 2);
  assert.equal(filterProjects(SAMPLE_PROJECTS, 'Commercial').length, 1);
  assert.equal(filterProjects(SAMPLE_PROJECTS, 'Furniture & Styling').length, 1);
  assert.equal(filterProjects(SAMPLE_PROJECTS, 'Unknown').length, 0);
});

test('isValidEmail accepts standard emails and rejects invalid ones', () => {
  assert.equal(isValidEmail('alex@example.com'), true);
  assert.equal(isValidEmail('alex.smith+design@studio.co'), true);
  assert.equal(isValidEmail('invalid-email'), false);
  assert.equal(isValidEmail('missing@domain'), false);
  assert.equal(isValidEmail(''), false);
});

test('validateContactForm flags missing and invalid fields', () => {
  const emptyErrors = validateContactForm({
    fullName: '',
    email: 'not-an-email',
    phone: '123',
    service: '',
    message: 'Too short',
  });

  assert.ok(emptyErrors.fullName);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.phone);
  assert.ok(emptyErrors.service);
  assert.ok(emptyErrors.message);

  const validErrors = validateContactForm({
    fullName: 'Jordan Ellis',
    email: 'jordan@example.com',
    phone: '+1 555 010 2400',
    service: 'Residential Interior Design',
    budget: '$40,000 to $85,000',
    message: 'We are renovating our ground floor kitchen and living room this autumn.',
  });

  assert.equal(Object.keys(validErrors).length, 0);
});

test('formatEmailDraftBody and buildMailtoHref include user details cleanly', () => {
  const values = {
    fullName: 'Jordan Ellis',
    email: 'jordan@example.com',
    phone: '+1 555 010 2400',
    service: 'Space Planning',
    budget: 'Not sure yet',
    message: 'Looking for help optimizing our apartment layout and built-in storage.',
  };

  const body = formatEmailDraftBody(values);
  assert.match(body, /Name: Jordan Ellis/);
  assert.match(body, /Service Required: Space Planning/);
  assert.match(body, /Project Budget: Not sure yet/);

  const href = buildMailtoHref(values, 'kaisarsalan07@gmail.com');
  assert.ok(href.startsWith('mailto:kaisarsalan07@gmail.com?subject='));
  assert.ok(href.includes(encodeURIComponent('Space Planning')));
  assert.ok(href.includes(encodeURIComponent('Jordan Ellis')));

  const gmailHref = buildGmailComposeHref(values, 'kaisarsalan07@gmail.com');
  assert.ok(gmailHref.startsWith('https://mail.google.com/mail/?view=cm&fs=1&to=kaisarsalan07%40gmail.com&su='));
  assert.ok(gmailHref.includes(encodeURIComponent('Space Planning')));
  assert.ok(gmailHref.includes(encodeURIComponent('Jordan Ellis')));
  assert.ok(gmailHref.includes(encodeURIComponent('Looking for help optimizing our apartment layout')));
});
