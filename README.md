# NEBULA — An Immersive 3D Anime Developer Portfolio

> *"A Personal Universe Where Technology Meets Creativity."*  
> **Headline:** Exploring Intelligence. Building Beyond Limits.

NEBULA is a production-grade, multi-page 3D cosmic developer portfolio built with **React 18**, **TypeScript**, **Vite**, **Tailwind CSS**, **Three.js**, **React Three Fiber**, **Drei**, **Framer Motion**, **React Router**, and **Lucide React**, paired with a secure server-side Vite/Node API plugin (`server/apiPlugin.ts`).

---

## Quick Start

```bash
npm install
npm run dev
```

For production build & preview:

```bash
npm run build
npm run preview
```

---

## Multi-Page Routes

| Route | Sector |
| --- | --- |
| `/` | **Home — The Universe** (3D Galaxy Hero, Anime Developer Avatar & Interactive 3D Solar-System Planet Navigation) |
| `/about` | **About Me** (Origin Narrative, Research Pillars & Identity Switcher) |
| `/skills` | **Skills Galaxy** (10 Engineering Categories, Editable Nodes, Zero Arbitrary Percentages) |
| `/projects` | **Mission Control Projects** (Domain Filters, Search & Case Study Cards) |
| `/projects/:slug` | **Dedicated Project Detail Page** (Problem Statement, Solution, Features, Tech Stack & Live Links) |
| `/achievements` | **Achievements & Internships** (Animated Timeline + Certificate Upload & Preview Vault) |
| `/education` | **Education & Academic Milestones** (University, Workshops, Thesis + Academic Credentials) |
| `/avatar-studio` | **Anime Avatar Studio** (Photo Upload, Portrait Tone Harmony, Server Cloud AI API + Studio Parametric Engine, Optional Hijab & Mask Styling, Outfits, Poses, 1024px PNG Export & Profile Sync) |
| `/contact` | **Contact — Subspace Uplink** (Validated Form backed by `/api/contact`, Social Coordinates & Dynamic CV Download) |
| `/dashboard` | **Owner Customization Dashboard** (Passphrase-Protected CMS for Profile, Photo, Avatar, Projects, Skills, Achievements, Education, Certificates, Resume & Themes) |

---

## Server Environment Variables (`.env`)

Copy `.env.example` to `.env` to configure server-side credentials (never exposed to frontend code):

- `ADMIN_PASSPHRASE` — Passphrase for `/dashboard` owner CMS (default local dev passphrase: `nebula-commander-2026`).
- `GEMINI_API_KEY` or `OPENAI_API_KEY` — Enables live cloud photo-to-anime generation on `POST /api/avatar/generate`.
- `RESEND_API_KEY` / `CONTACT_WEBHOOK_URL` — Optional external email/webhook relay for `POST /api/contact` (all submissions are also safely persisted in `server/data/messages.json`).
