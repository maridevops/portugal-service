import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SERVICES,
  SITE_COPY,
  CONTACT,
  resolveInitialLocale,
  resolveInitialTheme,
  formatEuroPrice,
  getPriceRangeLabel,
  buildWhatsAppUrl,
} from './content';

test('catalog preserves all 5 exact administrative services and fixed prices', () => {
  assert.equal(SERVICES.length, 5);
  assert.deepEqual(
    SERVICES.map((s) => [s.id, s.priceEur]),
    [
      ['nif', 40],
      ['niss', 130],
      ['morada', 40],
      ['seguranca-social', 20],
      ['atividade-independente', 40],
    ],
  );
  assert.equal(getPriceRangeLabel(SERVICES), '€20 – €130');
});

test('resolveInitialLocale defaults safely to pt and honors stored en', () => {
  assert.equal(resolveInitialLocale(null), 'pt');
  assert.equal(resolveInitialLocale(undefined), 'pt');
  assert.equal(resolveInitialLocale('fr'), 'pt');
  assert.equal(resolveInitialLocale('pt'), 'pt');
  assert.equal(resolveInitialLocale('en'), 'en');
});

test('resolveInitialTheme honors explicit preference and falls back to system media query', () => {
  assert.equal(resolveInitialTheme('dark', false), 'dark');
  assert.equal(resolveInitialTheme('light', true), 'light');
  assert.equal(resolveInitialTheme(null, true), 'dark');
  assert.equal(resolveInitialTheme(null, false), 'light');
  assert.equal(resolveInitialTheme('invalid', true), 'dark');
});

test('formatEuroPrice renders clean euro notation', () => {
  assert.equal(formatEuroPrice(20), '€20');
  assert.equal(formatEuroPrice(130), '€130');
});

test('buildWhatsAppUrl constructs valid base, per-service, and custom URLs in PT and EN', () => {
  assert.equal(buildWhatsAppUrl('pt'), `https://wa.me/${CONTACT.whatsappNumber}`);

  const nif = SERVICES[0];
  const ptNifUrl = buildWhatsAppUrl('pt', nif);
  assert.ok(ptNifUrl.startsWith(`https://wa.me/${CONTACT.whatsappNumber}?text=`));
  assert.ok(decodeURIComponent(ptNifUrl).includes('NIF (€40)'));

  const enNifUrl = buildWhatsAppUrl('en', nif);
  assert.ok(decodeURIComponent(enNifUrl).includes('information about NIF (€40)'));

  const ptCustomUrl = buildWhatsAppUrl('pt', 'custom');
  assert.ok(decodeURIComponent(ptCustomUrl).includes('outro serviço administrativo'));

  const enCustomUrl = buildWhatsAppUrl('en', 'custom');
  assert.ok(decodeURIComponent(enCustomUrl).includes('another administrative service'));
});

test('PT and EN dictionaries include complete steps and brand copy', () => {
  for (const locale of ['pt', 'en'] as const) {
    const copy = SITE_COPY[locale];
    assert.ok(copy.brand.length > 0);
    assert.ok(copy.hero.headline.length > 0);
    assert.equal(copy.process.steps.length, 3);
    assert.ok(copy.footer.copyright.length > 0);
  }
});
