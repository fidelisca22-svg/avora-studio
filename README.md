# Avora Business & Creative Studio — website

Next.js 15 (App Router) · TypeScript · Tailwind CSS 4 · next-intl (EN/PT/ES)

Type: Inter Tight 800 uppercase for large headlines; Nunito for everything else. Orange curved parentheses (from the logo) frame section numbers.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000  →  redirects to /en, /pt or /es
npm run build && npm start
```

Deploys to Netlify as-is (`netlify.toml` included; Netlify's Next.js runtime is detected automatically).

## Where things live

| What | File |
| --- | --- |
| Prices, inclusions, fees (single source) | `src/data/pricing.ts` |
| Business details (email, phone, WhatsApp, GA4 ID) | `src/data/site.ts` |
| Navigation | `src/data/navigation.ts` |
| All UI text, EN / PT / ES | `src/messages/en.json`, `src/messages/pt.json`, `src/messages/es.json` |
| Spanish text for prices & projects (keyed by the English text) | `src/data/es.ts` |
| Design tokens (color, type, radius, motion) | `src/styles/tokens.css` |
| URLs + translated PT slugs | `src/i18n/routing.ts` |
| Logo | `src/components/brand/Logo.tsx` |
| Internal design-system preview (noindex) | `/en/design-system` |
| Internal component library (noindex) | `/en/design-system/components` |
| Portfolio projects (verified facts only) | `src/data/projects.ts` |

## Logos

Camila's hand-drawn butterfly + "Avora" signature, traced to vector, lives in `public/brand/`:

- `avora-logo.svg` — main logo, slightly bolder line so it reads at header size (header, footer)
- `avora-logo-paper.svg` — off-white version for dark backgrounds (`<Logo tone="reverse" />`)
- `avora-logo-fine.svg` — original pen weight, for large uses (print, banners)
- `avora-butterfly.svg` — butterfly on a pink tile; also `src/app/icon.svg` (favicon) and `src/app/apple-icon.png`

The previous logo files are still in the folder, unused. To swap the logo, replace `avora-logo.svg` with a file of the same name.

## Forms (Contact + Get started)

Both forms send to **Netlify Forms**: no email service or business inbox needed.

1. Deploy the site on Netlify. Netlify detects the forms from `public/__forms.html`.
2. In Netlify: **Forms → Enable form detection** (first time only), then redeploy.
3. Get every submission by email: **Site configuration → Forms → Form notifications → Add notification → Email notification**, choose the form (`contact` or `get-started`) and enter your email.

Submissions also appear in Netlify under **Forms**. Running locally (`npm run dev`) the forms show an error message, because there is no Netlify there.

If you add or rename a form field, add it to `public/__forms.html` too.

## Get started flow

Each fixed-price package has its own page: `/en/get-started/<package-id>` (`/pt/comecar/<package-id>`, `/es/empezar/<package-id>`).
It shows the package, an onboarding form (questions change with the package) and an order summary:
websites and bundles with a website = 50% deposit, marketing = monthly, business assistance = paid in full.
"+" packages go to the Contact page for a quote. Online payment is not live: orders arrive by email and you send an invoice.

## Change a price

Edit `price` on the package in `src/data/pricing.ts`. Cards, tables, the home "From" strip and the quote form all read from it.

## Phase status

- [x] Phase 1 — Foundation: tokens, fonts, EN/PT routing with translated slugs, data files, header, mobile menu, footer, stub pages, design-system page
- [x] Phase 2 — Component library: Parens/SectionNumber, Section + SectionHeading, SpecRows, SplitPanel + InsetFrame, ProcessSteps, FAQ, CTABanner, Notice/Badge, PricingExplorer (tabs, cards, comparison, fees), ProjectCard, form fields + ServicePicker
- [ ] Phase 3 — Home page
- [ ] Phase 4 — Inner pages + case studies
- [ ] Phase 5 — Forms, GA4, SEO
- [x] Spanish version (`/es`: /es/servicios, /es/portafolio, /es/precios, /es/nuestra-historia, /es/contacto)
- [ ] Phase 6 — Portuguese + Spanish review, launch

**Adding or editing a price/project?** Write the English and Portuguese in `src/data/pricing.ts` / `projects.ts`, then add the Spanish line to `src/data/es.ts` (same English text as the key). If you forget, the Spanish site shows the English text instead of breaking.

Search the code for `TODO(Camila)` and `PROPOSED` to find values waiting on you.

## Services & pricing (Nov 2026)

28 services in 5 categories, all in `src/data/pricing.ts` (`category`: business = Start Your Business, branding = Build Your Brand, website = Create Your Website, marketing = Grow Your Business, bundle = Complete Launch Packages).

- `priceSuffix: "+"` = "Starting at" → button opens the contact form with the service pre-selected.
- `custom: true` = "Custom quote" (Business Launch Assistance) → "Let's talk about your project".
- Everything else = fixed price → "Get started" opens the quote request form (`/get-started/<id>`).
- Card extras: `audience` (Best for), `note`, `upgrades`. Bundle savings are calculated automatically from `bundleOf`.
- Spanish for new text is the 3rd argument of `L(en, pt, es)`.
- Services menu / Services page: `src/data/navigation.ts`, `src/data/services.ts`. `/pricing?tab=branding` opens a tab.
- Online payment is still OFF. Every request is a quote request.
