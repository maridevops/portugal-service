# Portugal Made Easy — Commercial Landing Page

Modern, conversion-focused bilingual landing page for private administrative assistance services in Portugal (NIF, NISS, Change of Address, Social Security Details Update, and Self-Employment Activity Registration).

## Key Features

- **Bilingual (English default + European Portuguese `pt-PT`)** with automatic `localStorage` persistence and extensible architecture ready for Spanish (`es`) and French (`fr`).
- **Individual Service Cards & Fixed Pricing** (`€40`, `€130`, `€40`, `€20`, `€40`, plus custom requests) with service-specific, localized WhatsApp messages directed to `+351 924 440 447`.
- **Interactive Smart Inquiry Form ("How can we help you?")** with automatic fee preview on service selection, client-side validation, privacy-first safeguards (no database storage, no sensitive document collection), and formatted WhatsApp message generation.
- **Complete Conversion & Trust Flow**: 3-step How It Works guide, Why Choose Us section, About & Transparency disclaimer (private service, non-governmental), Client Feedback area ready for verified reviews, 7-item FAQ accordion, Privacy Policy modal, and floating WhatsApp button.
- **Technical SEO**: Semantic HTML5, dynamic bilingual `<title>`, meta description & Open Graph tags, Schema.org `ProfessionalService` + `FAQPage` JSON-LD, custom SVG favicon, `robots.txt`, and `sitemap.xml`.

---

## Local Development

```bash
npm install
npm run dev
```

The development server runs at `http://localhost:3000`.

## Running Tests & Production Build

```bash
# Run unit tests (pricing, WhatsApp formatting, validation, i18n completeness)
npx tsx --test src/utils/whatsapp.test.ts src/i18n/translations.test.ts

# Type-check
npm run lint

# Production build (outputs to /dist)
npm run build
```

---

## Customization

### Updating Contact Details or Prices
Edit `src/data/services.ts` (`CONTACT_INFO` and `SERVICES`).

### Updating Production Domain for SEO
Before going live, replace `https://portugalmadeeasy.example/` in `public/sitemap.xml` (and optionally add a `<link rel="canonical">` tag in `index.html`) with your final production domain.

### Adding Spanish (`es`) or French (`fr`)
1. Add `'es'` and/or `'fr'` to the `Locale` union type in `src/i18n/types.ts`.
2. Duplicate `src/i18n/en.ts` into `src/i18n/es.ts` (or `src/i18n/fr.ts`) and translate every string. TypeScript will enforce 100% key coverage.
3. Register the new locale inside `AVAILABLE_LOCALES` and `TRANSLATIONS` in `src/i18n/index.ts`.

---

## Deployment

This project builds into a lightweight static bundle inside `dist/` and works out of the box on:

### Vercel
1. Import the repository or upload the project folder in Vercel.
2. Framework preset: **Vite** (Build command: `npm run build`, Output directory: `dist`).
3. Click **Deploy**.

### Netlify
1. Connect your repository or drag-and-drop the built `dist/` folder into Netlify Drop.
2. Build command: `npm run build` | Publish directory: `dist`.

### GitHub Pages
1. If deploying under a repository subpath (e.g. `https://username.github.io/repo-name/`), set `base: '/repo-name/'` in `vite.config.ts`.
2. Run `npm run build` and publish the `dist/` directory using GitHub Actions (`actions/deploy-pages`) or `gh-pages`.
