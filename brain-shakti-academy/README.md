# Brain Shakti Academy · Brain Power 10X

Landing page for the free **Brain Power 10X** webinar, built with **Next.js (React) on Node.js**.

## Run it

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Deploy on Vercel

Import the repository. Vercel detects Next.js automatically; set **Root Directory** to `brain-shakti-academy`. `vercel.json` tells Vercel to build it as Next.js.

## Where to change things

| What | File |
| --- | --- |
| WhatsApp number, phone, email, Instagram links, parent reviews, founder facts | `lib/settings.js` |
| Section text and layout | `components/sections/*.jsx` (one file per section, in page order in `app/page.jsx`) |
| Colours, fonts, spacing | `app/globals.css` (brand colours are the `--purple`, `--blue`, `--gold`… variables at the top) |
| Telugu translations for the EN / తెలుగు switch | `lib/i18n/te.json` |
| Page title and sharing preview | `app/layout.jsx` |
| Photos | `public/images/` |

Interactive features (WhatsApp registration, Instagram video cards, "Show more"/"Read more", lotus diagrams, menu, language switch) live in `lib/site.js` and start from `components/SiteBehaviour.jsx`.

When you edit an English sentence that has a Telugu version, update the same sentence in `lib/i18n/te.json`, otherwise it stays in English when Telugu is selected.
