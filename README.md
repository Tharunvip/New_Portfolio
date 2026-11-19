# Rajendran Tharun Kumar — Developer Portfolio

A premium, fully responsive personal developer portfolio built with **React + Vite**, designed for Java full-stack, mobile, frontend, backend and entry-level software engineering opportunities.

---

## Quick start

```bash
npm install
npm run dev        # local dev server
npm run build      # production build -> dist/
npm run preview    # preview production build
```

---

## Before you publish — editable placeholders

Everything you need to personalise lives in a handful of files. No fabricated links, employment history or certifications are included.

| Item | File | What to change |
|---|---|---|
| **WhatsApp number** | `src/data/profile.js` | Replace `links.whatsapp.number` with your number including country code and set `configured: true`. One-click chat then works from the hero rail, floating button and contact section. |
| **LinkedIn URL** | `src/data/profile.js` | Replace `links.linkedin.url` and set `configured: true`. |
| **Profile photo** | `public/profile.jpg` + `src/data/profile.js` | Already in use — optimised from `assets/Polished Teal Suit Portrait.png`. Replace the file and keep `photoUrl: './profile.jpg'` to update the hero and contact avatar. |
| **Resume** | `public/resume.pdf` | Already in use — copied from `assets/Tharun_Resume.pdf`. Download, View and Preview all point to this one file. |
| **Project screenshots** | `public/projects/` + `src/data/projects.js` | Drop images in `public/projects/` and set each project's `image` field. Designed visual placeholders display until then. |
| **Missing project links** | `src/data/projects.js` | Set `liveUrl` / `githubUrl` for projects that have them. Missing links show an honest editable placeholder — never a fake URL. |
| **Contact form** | `.env` (see below) | Configure EmailJS for real in-page email delivery. |

Placeholders that are not configured show a clear on-screen note instead of navigating to a broken link.

---

## Contact form setup (EmailJS)

The form validates input, uses a honeypot + minimum-time spam check, shows loading/error/success states, and **only reports success after EmailJS confirms delivery**.

1. Create a free account at [emailjs.com](https://www.emailjs.com/).
2. Add an email service (Gmail / Outlook / etc.) and note its **Service ID**.
3. Create a template with these variables in the body:
   ```
   From: {{from_name}} <{{from_email}}>
   Subject: {{subject}}

   {{message}}
   ```
   Note the **Template ID**.
4. Copy `.env.example` to `.env` and fill in:
   ```
   VITE_EMAILJS_SERVICE_ID=service_xxxxxxx
   VITE_EMAILJS_TEMPLATE_ID=template_xxxxxxx
   VITE_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxx
   VITE_CONTACT_EMAIL=tharunvip65@gmail.com
   ```
   The EmailJS **public key** is a client-side identifier restricted by allowed domain — it is not a secret. Never place a private/secret key in this repo.
5. In EmailJS → Account → Security, add your deployed domain to the allowlist.
6. Restart the dev server after editing `.env`.

**Without EmailJS configured:** submitting opens the visitor's email app with the recipient, subject and message pre-filled. The UI explicitly states that nothing has been sent until they press send in their email app. There is no fake success message.

---

## Deployment (GitHub Pages)

This project uses `base: './'` in `vite.config.js`, so the built site works from any subpath.

```bash
npm run build
```

Then publish the `dist/` folder using GitHub Actions (`peaceiris/actions-gh-pages`) or copy it to your `gh-pages` branch. `public/404.html` is copied into the build automatically for GitHub Pages friendly 404s.

Update `canonical`, Open Graph and Twitter URLs in `index.html`, plus `public/sitemap.xml` and `public/robots.txt`, if your final deployment URL changes.

---

## Structure

```
src/
├─ data/        Single source of truth (profile, skills, projects, education)
├─ hooks/       Reveal, active section, theme, reduced motion
├─ utils/       Contact delivery + link/WhatsApp/email helpers
├─ components/
│  ├─ layout/   Navbar, Footer, SideRail, Preloader, FABs
│  ├─ ui/       Buttons, SectionHeading, Reveal, Modal, Thumbnails, Toaster, Cursor
│  └─ sections/ Hero, About, Skills, Projects, Opportunities, Resume, Contact
└─ styles/      base, components, sections, responsive
```

---

## Features

- Dark-first design with a light theme toggle (persisted)
- Sticky navigation with active-section indicator + mobile overlay menu
- Scroll-reveal animations with `prefers-reduced-motion` support
- Project filtering + accessible detail modal
- Interactive project cards with designed thumbnail placeholders
- Resume download, new-tab view and in-page PDF preview
- WhatsApp click-to-chat with a pre-filled professional message
- `mailto:` actions with pre-filled subject/body
- Validated contact form with honest delivery states and spam protection
- SEO metadata, Open Graph / Twitter cards, JSON-LD Person + WebSite
- Custom SVG favicon, OG image, sitemap, robots.txt and styled 404 page
- Custom desktop cursor halo, back-to-top button, floating WhatsApp button
- Fully responsive from 320px phones to large desktops

---

## Accessibility

Semantic landmarks, skip link, visible focus rings, labelled form fields with inline errors, `aria-current` navigation, `aria-live` status messages, Escape-key modal closing with focus return, keyboard-operable controls and reduced-motion handling.
