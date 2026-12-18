import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildGeneralWhatsAppUrl,
  buildInquiryWhatsAppMessage,
  buildInquiryWhatsAppUrl,
  buildServiceWhatsAppMessage,
  buildServiceWhatsAppUrl,
  getServiceFeeDisplay,
  hasValidationErrors,
  validateInquiryForm,
  type InquiryFormData,
} from './whatsapp';
import { SERVICES } from '../data/services';

test('exact required service prices are preserved', () => {
  const byId = Object.fromEntries(SERVICES.map((s) => [s.id, s.priceEur]));
  assert.equal(byId.nif, 40);
  assert.equal(byId.niss, 130);
  assert.equal(byId['change-address'], 40);
  assert.equal(byId['update-social-security'], 20);
  assert.equal(byId['self-employment'], 40);
  assert.equal(byId.other, null);
});

test('NIF English WhatsApp message matches required template and phone number', () => {
  const msg = buildServiceWhatsAppMessage('nif', 'en');
  assert.equal(
    msg,
    "Hello! I'm interested in the NIF service (€40). Could you please provide more information about the process?",
  );

  const url = buildServiceWhatsAppUrl('nif', 'en');
  assert.ok(url.startsWith('https://wa.me/351924440447?text='));
  assert.equal(decodeURIComponent(url.split('?text=')[1]), msg);
});

test('Portuguese WhatsApp service message includes localized fee and phone number', () => {
  const msg = buildServiceWhatsAppMessage('niss', 'pt-PT');
  assert.ok(msg.includes('€130'));
  assert.ok(msg.includes('NISS'));
  assert.ok(msg.startsWith('Olá!'));

  const generalUrl = buildGeneralWhatsAppUrl('pt-PT');
  assert.ok(generalUrl.startsWith('https://wa.me/351924440447?text='));
});

test('form validation flags all missing required fields', () => {
  const empty: InquiryFormData = {
    fullName: '',
    nationality: '   ',
    countryOfResidence: '',
    inPortugal: '',
    serviceId: '',
    preferredLanguage: 'en',
    additionalInfo: '',
  };

  const errors = validateInquiryForm(empty, 'en');
  assert.equal(hasValidationErrors(errors), true);
  assert.ok(errors.fullName);
  assert.ok(errors.nationality);
  assert.ok(errors.countryOfResidence);
  assert.ok(errors.inPortugal);
  assert.ok(errors.serviceId);
});

test('valid form generates structured WhatsApp message with automatic price', () => {
  const form: InquiryFormData = {
    fullName: 'Maria Silva',
    nationality: 'Canadian',
    countryOfResidence: 'Canada',
    inPortugal: 'no',
    serviceId: 'niss',
    preferredLanguage: 'en',
    additionalInfo: 'Arriving in Lisbon next month.',
  };

  const errors = validateInquiryForm(form, 'en');
  assert.equal(hasValidationErrors(errors), false);

  assert.equal(getServiceFeeDisplay('niss', 'en'), '€130');
  assert.equal(getServiceFeeDisplay('update-social-security', 'en'), '€20');
  assert.equal(getServiceFeeDisplay('other', 'pt-PT'), 'Sob consulta');

  const message = buildInquiryWhatsAppMessage(form, 'en');
  assert.ok(message.includes('Maria Silva'));
  assert.ok(message.includes('Canadian'));
  assert.ok(message.includes('Canada'));
  assert.ok(message.includes('NISS – Social Security Number'));
  assert.ok(message.includes('€130'));
  assert.ok(message.includes('Arriving in Lisbon next month.'));

  const url = buildInquiryWhatsAppUrl(form, 'en');
  assert.ok(url.startsWith('https://wa.me/351924440447?text='));
  assert.equal(decodeURIComponent(url.split('?text=')[1]), message);
});
