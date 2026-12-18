import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BRAND_NAME,
  CLIENT_PROFILES,
  CONTACT_INFO,
  SERVICES,
  SITE_COPY,
  buildDirectWhatsAppUrl,
  formatEuroPrice,
  getServiceById,
  resolveInitialLocale,
} from './content';
import {
  buildLeadEnginePayload,
  buildLeadWhatsAppMessage,
  buildLeadWhatsAppUrl,
  validateLeadForm,
  type LeadFormValues,
} from './leadEngine';

test('defaults to English locale and switches cleanly to Portuguese', () => {
  assert.equal(BRAND_NAME, 'Portugal Made Easy');
  assert.equal(resolveInitialLocale(null), 'en');
  assert.equal(resolveInitialLocale(undefined), 'en');
  assert.equal(resolveInitialLocale('en'), 'en');
  assert.equal(resolveInitialLocale('pt'), 'pt');
  assert.equal(resolveInitialLocale('es'), 'en');
});

test('preserves all 5 services with exact prices and complete bilingual descriptions', () => {
  assert.equal(SERVICES.length, 5);
  assert.deepEqual(
    SERVICES.map((s) => [s.id, s.priceEur]),
    [
      ['nif', 40],
      ['niss', 130],
      ['change-of-address', 40],
      ['social-security-update', 20],
      ['activity-registration', 40],
    ],
  );

  for (const service of SERVICES) {
    assert.ok(service.name.en.length > 0 && service.name.pt.length > 0);
    assert.ok(service.summary.en.length > 20 && service.summary.pt.length > 20);
    assert.ok(service.purposes.en.length >= 3 && service.purposes.pt.length >= 3);
  }
});

test('all client profiles map to valid service IDs', () => {
  assert.equal(CLIENT_PROFILES.length, 3);
  for (const profile of CLIENT_PROFILES) {
    assert.ok(profile.relatedServiceIds.length >= 2);
    for (const id of profile.relatedServiceIds) {
      assert.ok(getServiceById(id), `Expected valid service for id: ${id}`);
    }
  }
});

test('form validation flags missing required fields and accepts valid input', () => {
  const emptyForm: LeadFormValues = {
    fullName: '   ',
    nationality: '',
    serviceId: 'nif',
    countryOfResidence: '',
    preferredLanguage: 'en',
    message: '',
  };
  const errors = validateLeadForm(emptyForm, 'en');
  assert.ok(errors.fullName);
  assert.ok(errors.countryOfResidence);

  const validForm: LeadFormValues = {
    fullName: 'Clara Mendes',
    nationality: 'Brazilian',
    serviceId: 'niss',
    countryOfResidence: 'Portugal',
    preferredLanguage: 'pt',
    message: 'Preciso de apoio com o NISS.',
  };
  assert.deepEqual(validateLeadForm(validForm, 'pt'), {});
});

test('builds structured Lead Engine payload and organized WhatsApp URL with automatic price', () => {
  const form: LeadFormValues = {
    fullName: 'Alex Morgan',
    nationality: 'United Kingdom',
    serviceId: 'niss',
    countryOfResidence: 'Spain',
    preferredLanguage: 'en',
    message: 'Relocating to Lisbon next month.',
  };

  const payload = buildLeadEnginePayload(form, 'en', new Date('2026-12-18T12:00:00Z'));
  assert.equal(payload.schemaVersion, '1.0');
  assert.equal(payload.source, 'portugal_made_easy_web');
  assert.equal(payload.service.id, 'niss');
  assert.equal(payload.service.estimatedPriceEur, 130);
  assert.equal(payload.lead.fullName, 'Alex Morgan');
  assert.equal(payload.lead.nationality, 'United Kingdom');

  const msg = buildLeadWhatsAppMessage(form);
  assert.ok(msg.includes('NISS'));
  assert.ok(msg.includes(formatEuroPrice(130)));
  assert.ok(msg.includes('Alex Morgan'));
  assert.ok(msg.includes('Spain'));

  const url = buildLeadWhatsAppUrl(form);
  assert.ok(url.startsWith(`https://wa.me/${CONTACT_INFO.whatsappNumber}?text=`));
  assert.ok(buildDirectWhatsAppUrl('en').includes(CONTACT_INFO.whatsappNumber));
});

test('EN and PT dictionaries contain exact required hero copy and 7 FAQ entries', () => {
  assert.equal(SITE_COPY.en.hero.headline, 'Your new life in Portugal starts here.');
  assert.equal(SITE_COPY.pt.hero.headline, 'A sua nova vida em Portugal começa aqui.');
  assert.equal(SITE_COPY.en.faqSection.items.length, 7);
  assert.equal(SITE_COPY.pt.faqSection.items.length, 7);
});
