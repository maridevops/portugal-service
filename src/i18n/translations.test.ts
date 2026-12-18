import test from 'node:test';
import assert from 'node:assert/strict';
import {
  AVAILABLE_LOCALES,
  DEFAULT_LOCALE,
  getTranslation,
  resolveInitialLocale,
  TRANSLATIONS,
} from './index';

test('default locale is English and invalid values safely fall back to English', () => {
  assert.equal(DEFAULT_LOCALE, 'en');
  assert.equal(resolveInitialLocale(null), 'en');
  assert.equal(resolveInitialLocale(''), 'en');
  assert.equal(resolveInitialLocale('fr'), 'en');
  assert.equal(resolveInitialLocale('pt-PT'), 'pt-PT');
});

test('all registered locales provide complete service, step, benefit, and FAQ entries', () => {
  const en = getTranslation('en');
  const pt = getTranslation('pt-PT');

  assert.equal(AVAILABLE_LOCALES.length, 2);
  assert.equal(Object.keys(TRANSLATIONS).length, 2);

  // Required hero exact English strings
  assert.equal(en.hero.title, 'Your new life in Portugal starts here.');
  assert.equal(
    en.hero.subtitle,
    'Professional administrative assistance for expats, immigrants and freelancers. We simplify Portuguese bureaucracy so you can focus on your new life.',
  );
  assert.equal(en.finalCta.title, 'Ready to start your journey in Portugal?');

  // Matching structural counts across EN and PT-PT
  assert.deepEqual(Object.keys(en.services.items), Object.keys(pt.services.items));
  assert.equal(en.howItWorks.steps.length, 3);
  assert.equal(pt.howItWorks.steps.length, 3);
  assert.equal(en.benefits.items.length, 5);
  assert.equal(pt.benefits.items.length, 5);
  assert.equal(en.faq.items.length, 7);
  assert.equal(pt.faq.items.length, 7);
  assert.equal(en.privacyModal.sections.length, pt.privacyModal.sections.length);
});
