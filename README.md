# Nawal El-aaraj — Portfolio

Personal portfolio of Nawal El-aaraj, final-year Big Data & Cloud Computing engineering student at ENSET Mohammedia.

**Stack:** Vite · React · TypeScript · Tailwind CSS v4 · Framer Motion · lucide-react

## Run locally

Requires Node.js 20+.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build on http://localhost:4173
```

## Edit the content

All text lives in **`src/data/portfolio.ts`**: profile, links, about, experience, education, projects, skills, certifications, languages and navigation. Components only render it, so you never need to touch them for content changes.

The site is bilingual (EN / FR switch in the navbar, remembered per visitor; the default follows the browser language):

- **`src/data/portfolio.fr.ts`**: French version of the content. It reuses links, dates and tags from `portfolio.ts` and only overrides text, so when you add a project, add its French text here too (TypeScript will flag anything missing).
- **`src/data/ui.ts`**: button, heading and accessibility labels in both languages.

Common edits:

| What | Where in `portfolio.ts` |
|---|---|
| Add a project | add an object to `projects` (set `codeUrl`, `liveUrl`, or `noLinkNote`; optional `badge`) |
| Add a certification | add an object to `certifications` (ISO date `YYYY-MM-DD`; they are sorted newest first automatically) |
| Use real badge images | put files in `public/badges/` and map them in `badgeImages`, e.g. `'ccna-itn': '/badges/ccna-itn.png'` |
| Link a certification to its own Credly page | set `verifyUrl` on it (defaults to the Credly profile) |
| Update a CV | replace `public/cv/Nawal_El-aaraj_CV_PFE_2027_EN.pdf` or `..._FR.pdf` (keep the names, or update the `cvs` list) |
| Company / school logos | square images (128×128 recommended) in `public/logos/`, then set `logo: '/logos/name.webp'` on the experience or education entry. Without a logo, `initials` are shown |
| Change the photo | replace `public/images/nawal.webp` (640×640) and `public/images/nawal.jpeg` (fallback) |

Other files:

- `public/images/og-image.jpg`: social preview image (1200×630) shown when the link is shared on LinkedIn, WhatsApp, etc.
- `public/favicon.svg`: "NE" favicon.
- `src/index.css`: colors (the `--color-accent-*` black & white scale), fonts and shared styles.
- `index.html`: page title, meta description and Open Graph tags.

## Contact form

The form uses [Formspree](https://formspree.io). Create a form there and copy its ID (the part after `https://formspree.io/f/`).

```bash
cp .env.example .env
# then set VITE_FORMSPREE_ID=yourFormId
```

If `VITE_FORMSPREE_ID` is empty, the form opens the visitor's email app (mailto) instead.

## Deploy on Vercel

1. Push this folder to a GitHub repository.
2. On [vercel.com](https://vercel.com) → **Add New → Project** → import the repository. Vercel detects Vite automatically (build: `npm run build`, output: `dist`).
3. Under **Settings → Environment Variables**, add `VITE_FORMSPREE_ID` (optional) and redeploy.

The absolute URL used by the Open Graph and canonical tags is taken from Vercel's production domain automatically. To force another domain, set `VITE_SITE_URL` (e.g. `https://nawal-el-aaraj.vercel.app`).
