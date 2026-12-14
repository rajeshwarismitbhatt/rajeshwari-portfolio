# Rajeshwari Ranjeet Dhavale — Portfolio

A premium, production-ready personal portfolio for **Rajeshwari Ranjeet Dhavale**, SAP Datasphere Analyst at Capgemini, Mumbai. The site presents her data modeling and integration work through a dark, glass-and-gradient design, an animated data architecture hero, and four interactive case studies.

**Live site:** <https://rajeshwari-portfolio-rouge.vercel.app>

**Live sections:** Hero · About · Technical Skills · Experience · Featured Projects · Education & Certifications · Contact · Footer

---

## Tech stack

| Layer      | Choice                                             |
| ---------- | -------------------------------------------------- |
| Framework  | Next.js 16 (App Router, Turbopack)                 |
| UI runtime | React 19                                           |
| Styling    | Tailwind CSS v4 (CSS-first theme, no config file)  |
| Motion     | Framer Motion                                      |
| Icons      | Lucide React                                       |
| Fonts      | Sora (display), Inter (body), JetBrains Mono (mono) via `next/font` |

No database, CMS, or third-party analytics are required.

---

## Run locally

**Requirements:** Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

Production check:

```bash
npm run build
npm start
```

---

## Environment variables

Everything works with zero configuration. Optional variables:

| Variable                       | Purpose                                                                 |
| ------------------------------ | ----------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`         | Canonical site URL for metadata, Open Graph, sitemap and robots.        |
| `NEXT_PUBLIC_CONTACT_ENDPOINT` | A URL that accepts `POST` JSON `{ name, email, subject, message }`.     |

- If `NEXT_PUBLIC_SITE_URL` is omitted on Vercel, the production/preview URL is detected automatically. Locally it falls back to `http://localhost:3000`.
- If no contact endpoint is configured, the contact form still validates every field and then opens the visitor's email app with the message pre-filled — no server storage, no silent failures. Set the endpoint only if you wire up a real form backend (Formspree, Resend proxy, API route, etc.).

---

## Deploy to Vercel

1. Push this folder to a GitHub/GitLab/Bitbucket repository.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Keep the detected defaults: framework **Next.js**, build command `next build`, output handled automatically.
4. Add `NEXT_PUBLIC_SITE_URL` (for example `https://rajeshwaridhawale.com`) under **Settings → Environment Variables** for Production. This makes canonical URLs, Open Graph and the sitemap absolute.
5. Click **Deploy**, then attach a custom domain under **Settings → Domains** if desired.

CLI alternative:

```bash
npx vercel
npx vercel --prod
```

The generated pages (`/`, `/robots.txt`, `/sitemap.xml`, `/opengraph-image`, `/icon.svg`) are statically rendered.

---

## Editing content

All copy, links, skills, experience, projects and certifications live in:

```
lib/content.js
```

- **Resume:** replace `public/Rajeshwari-Dhavale-SAP-Datasphere-Analyst-Resume.pdf`. If the filename changes, update `site.resume` in `lib/content.js`.
- **Projects:** each entry carries the business challenge, solution, architecture stages, technologies and outcomes. Architecture stage labels are shortened for the card chips via `shortLabels`.
- **Site URL logic:** `lib/site-url.js`.

---

## Project structure

```
app/
  layout.js            Fonts, metadata, global shell (nav, footer, background)
  page.js              Section assembly + Person JSON-LD
  globals.css          Tailwind v4 theme, utilities, keyframes, reduced motion
  icon.svg             Favicon
  opengraph-image.js   1200×630 social image (next/og)
  robots.js            robots.txt
  sitemap.js           sitemap.xml
  error.js             Route error boundary
  not-found.js         404 page
  loading.js           Loading state
components/
  Navbar, Hero, About, Skills, Experience, Projects,
  ProjectModal, ArchitectureFlow, DataArchitecture,
  Education, Contact, ContactForm, CopyEmailButton,
  BackgroundFX, CursorGlow, Footer, BackToTop
  ui/                  Reveal, SectionHeading, ButtonLink, Magnetic, LinkedInIcon
lib/
  content.js           Single source of truth for content
  site-url.js          Deployment-aware canonical URL
public/
  Rajeshwari-Davale-SAP-Datasphere-Analyst-Resume.pdf
```

---

## Accessibility & quality notes

- Skip-to-content link, semantic landmarks, one `h1`, labelled sections.
- Project case studies open in a modal with focus trap, Escape to close, scroll lock, and focus restoration.
- Tabs for skill clusters with arrow-key navigation; mobile navigation uses `aria-expanded` / `aria-controls`.
- Copy-email button with clipboard fallback; contact form has inline validation, `aria-invalid`, live status regions and a mailto fallback.
- `prefers-reduced-motion` disables non-essential animation.
- Metadata includes canonical, Open Graph, Twitter card, Person JSON-LD, sitemap and robots.
- Content integrity: figures and outcomes are limited to what the resume supports. The 100% pre-cutover reconciliation is labelled "as reported". No invented clients, testimonials, proficiency percentages or fake downloads.
