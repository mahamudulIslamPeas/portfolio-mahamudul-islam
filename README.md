# Mahamudul Islam — Portfolio Website

> Personal portfolio for a Software Test Automation Engineer with 4+ years of QA experience across web, mobile, and API testing.

**Live:** [portfolio-mahamudul-islam.vercel.app](https://portfolio-mahamudul-islam.vercel.app)

---

## Preview

```
┌──────────────────────────────────────────────┐
│  MI.   Home  About  Experience  Skills        │  ← Sticky navbar
│        Projects  Contact                      │
├──────────────────────────────────────────────┤
│                                              │
│  Mahamudul Islam                             │  ← Hero with
│  Software Test Automation Engineer           │     typewriter
│  Playwright & TypeScript |                   │     animation
│                                              │
│  [ View My Work ]  [ Download Resume ]       │
│                                              │
├──────────────────────────────────────────────┤
│  4+ Years  ·  3 Companies  ·  10+ Tools      │  ← Stats strip
└──────────────────────────────────────────────┘
```

---

## Pages

| Route | Description |
|---|---|
| `/` | Hero section, typewriter animation, stat strip |
| `/about` | Photo, bio, education timeline, certifications |
| `/experience` | Vertical timeline of all work experience |
| `/skills` | Skill cards grouped by category |
| `/projects` | Project showcases with tags |
| `/contact` | EmailJS contact form + social links |

All page transitions use a **fade + slide animation** powered by Framer Motion.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + Vite |
| Language | TypeScript |
| Routing | React Router v6 |
| Animations | Framer Motion (`AnimatePresence`) |
| Styling | Tailwind CSS v3 |
| Icons | React Icons |
| Contact Form | EmailJS (no backend) |
| Hosting | Vercel (free hobby plan) |

---

## Project Structure

```
portfolio/
├── public/
│   ├── favicon.svg
│   ├── photo.jpg
│   └── MahamudulIslam_Resume_V-6.0.pdf
├── src/
│   ├── components/
│   │   ├── Navbar.tsx          # Sticky top nav + mobile hamburger
│   │   ├── Footer.tsx
│   │   ├── PageWrapper.tsx     # Framer Motion page transition wrapper
│   │   └── ui/
│   │       ├── ExperienceCard.tsx
│   │       ├── SkillBadge.tsx
│   │       └── ProjectCard.tsx
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── About.tsx
│   │   ├── Experience.tsx
│   │   ├── Skills.tsx
│   │   ├── Projects.tsx
│   │   └── Contact.tsx
│   ├── data/
│   │   └── portfolio.ts        # All resume content as typed TS constants
│   ├── App.tsx                 # Router + AnimatePresence
│   ├── main.tsx
│   └── index.css
├── planning/
│   └── portfolio-plan.md
├── index.html
├── vite.config.ts
├── tailwind.config.ts
└── tsconfig.json
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server (http://localhost:5173)
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview
```

---

## Updating Content

All resume content lives in one file — **`src/data/portfolio.ts`**. Edit it to update any text, then push to redeploy.

| What to update | Where |
|---|---|
| Name, title, bio, links | `personal` object |
| Work history | `experiences` array |
| Skill groups | `skillGroups` array |
| Projects | `projects` array |
| Education & certifications | `education` / `certifications` arrays |
| Stats on Home page | `stats` array |

### Updating the resume PDF

Replace the file and push:

```bash
# Overwrite the old PDF
copy "new-resume.pdf" "public\MahamudulIslam_Resume_V-6.0.pdf"

# Commit and push — Vercel auto-deploys in ~1 minute
git add public/MahamudulIslam_Resume_V-6.0.pdf
git commit -m "Update resume PDF"
git push
```

---

## Contact Form Setup (EmailJS)

The contact form sends emails directly from the browser — no backend needed.

1. Create a free account at [emailjs.com](https://emailjs.com)
2. Add an **Email Service** (Gmail) → copy the **Service ID**
3. Create an **Email Template** using `{{from_name}}`, `{{from_email}}`, `{{message}}` → copy the **Template ID**
4. Go to **Account → API Keys** → copy the **Public Key**
5. Paste all three into `src/pages/Contact.tsx`:

```ts
const EMAILJS_SERVICE_ID  = 'service_xxxxxxx'
const EMAILJS_TEMPLATE_ID = 'template_xxxxxxx'
const EMAILJS_PUBLIC_KEY  = 'abc123XYZxxxxxxxx'
```

---

## Deployment

The site deploys automatically on every push to `main` via **Vercel**.

| Service | Plan | URL |
|---|---|---|
| Vercel | Hobby (free) | `portfolio-mahamudul-islam.vercel.app` |
| EmailJS | Free (200 emails/mo) | — |
| GitHub | Free | source repo |

---

## Author

**Mahamudul Islam** — Software Test Automation Engineer

- LinkedIn: [mahamudul-islam-38bba5183](https://www.linkedin.com/in/mahamudul-islam-38bba5183)
- GitHub: [mahamudulIslamPeas](https://github.com/mahamudulIslamPeas)
- Email: mahamudulpeas@gmail.com
