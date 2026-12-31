# Portfolio Website Plan — Mahamudul Islam

## Context

Mahamudul Islam is a Software Test Automation Engineer with 4+ years of QA experience (Playwright, Selenium, Appium, TypeScript). The goal is to build a multi-page portfolio website that showcases his professional profile, work experience, skills, and projects — and host it for free. The existing project has only a bare `index.html` shell. Style chosen: **Light / Clean Minimal**.

---

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                        BROWSER (Client)                         │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                    React SPA (Vite)                       │  │
│  │                                                          │  │
│  │  ┌─────────────────────────────────────────────────┐    │  │
│  │  │               Top Navigation Bar                │    │  │
│  │  │  Logo | Home | About | Experience | Skills |    │    │  │
│  │  │         Projects | Contact                      │    │  │
│  │  └─────────────────────────────────────────────────┘    │  │
│  │                         │                               │  │
│  │              React Router v6 (client-side)              │  │
│  │                         │                               │  │
│  │  ┌──────────┐ ┌───────┐ ┌──────────┐ ┌──────────────┐  │  │
│  │  │  /home   │ │/about │ │/experience│ │   /skills    │  │  │
│  │  └──────────┘ └───────┘ └──────────┘ └──────────────┘  │  │
│  │  ┌──────────┐ ┌──────────────────────────────────────┐  │  │
│  │  │/projects │ │            /contact                  │  │  │
│  │  └──────────┘ └──────────────────────────────────────┘  │  │
│  │                         │                               │  │
│  │        Framer Motion AnimatePresence (page transitions)  │  │
│  │                                                          │  │
│  │  ┌────────────────┐    ┌────────────────────────────┐   │  │
│  │  │  portfolio.ts  │    │       EmailJS (CDN)         │   │  │
│  │  │  (data layer)  │    │  (contact form, no backend) │   │  │
│  │  └────────────────┘    └────────────────────────────┘   │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                              │  build (Vite)
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                      GitHub Repository                          │
│                   (mahamudulIslamPeas/portfolio)                 │
└──────────────────────────────┬──────────────────────────────────┘
                               │  auto-deploy on push to main
                               ▼
┌─────────────────────────────────────────────────────────────────┐
│                   Vercel (Free Hobby Plan)                       │
│           https://mahamudul-islam.vercel.app                     │
│           (custom domain optional — free CNAME)                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## Technology Stack

| Layer | Tool | Reason |
|---|---|---|
| Framework | **React 18 + Vite** | Fast HMR, modern bundler, tiny output |
| Language | **TypeScript** | Matches candidate's own skill set |
| Routing | **React Router v6** | Client-side multi-page navigation |
| Animations | **Framer Motion** | `AnimatePresence` for smooth page transitions + scroll reveals |
| Styling | **Tailwind CSS v3** | Utility-first, clean minimal design with no extra CSS files |
| Icons | **React Icons** | Covers tech logos (devicons), social icons |
| Contact | **EmailJS** | Send emails from frontend — no backend needed, free tier 200/mo |
| Hosting | **Vercel** | Free, GitHub auto-deploy, SSL, global CDN, `*.vercel.app` domain |

---

## Pages & Content (from Resume)

### 1. Home `/`
- Full-screen hero: name **Mahamudul Islam**, title "Software Test Automation Engineer"
- Animated typewriter for sub-title cycle: Playwright · Selenium · Appium · CI/CD
- CTA buttons: "View My Work" → `/experience`, "Download Resume" → PDF
- Quick stat strip: 4+ Years Experience · 3 Companies · Playwright + TS + Java

### 2. About `/about`
- Photo from `photo/IMG-20201209-WA0108.jpg` (will be copied to `public/photo.jpg`)
- Bio paragraph from resume "About Me"
- Personal info table: Location Dhaka, LinkedIn, GitHub
- Education timeline:
  - East West University — BSc Electronics & Telecom Engineering (2016–2021)
  - Govt. Science College — HSC (2013–2014)
  - Motijheel Model H.S. — SSC (2006–2012)
- Certifications:
  - Learn Playwright with TypeScript — Udemy / SELISE
  - AI Coding Agents & LLM Fundamentals — Udemy / SELISE
  - Deep Dive into LLMs — Andrej Karpathy (YouTube)

### 3. Experience `/experience`
Vertical timeline component, newest first:

| Company | Role | Dates |
|---|---|---|
| SELISE Digital Platforms | Product Acceptance Analyst (Automation) | Nov 2025–Present |
| ADN DigiNet → MetLife BD | Test Automation Engineer | Jun 2024–Oct 2025 |
| INIVOS Technology | QA Automation Engineer | Nov 2023–Jun 2024 |
| SELISE Digital Platforms | Product Acceptance Analyst (SQA) | May 2022–Nov 2023 |
| SELISE Digital Platforms | Intern | Jan 2022–Apr 2022 |

### 4. Skills `/skills`
Grouped skill cards:

- **Automation:** Playwright, Selenium, Appium, WebdriverIO, Cucumber (BDD)
- **Languages:** TypeScript, Java, SQL, HTML, CSS
- **CI/CD & Cloud:** GitHub Actions, Git, AWS Device Farm
- **API & Performance:** K6, Postman, Swagger, JMeter, ZebraTester, Apica
- **Mobile:** Appium Inspector, Appium Server, Vysor
- **Management:** Jira, Azure DevOps, GitHub Board, AIO Test
- **Databases:** MongoDB, SSMS, Robo3T, Studio3T
- **AI:** AI coding agents, Prompt Engineering, LLM Fundamentals

### 5. Projects `/projects`
- **Test Visualizer Web App** — Built at SELISE with AI-assisted (vibe) coding; visualizes tests from GitHub repo, fetches run results, triggers new runs
- **Playwright CI/CD Framework** — Three Playwright projects with GitHub Actions integration
- *(Placeholder card: "More on GitHub →")*

### 6. Contact `/contact`
- EmailJS-powered form: Name, Email, Message, Send button
- Social links: LinkedIn, GitHub, Phone (clickable `tel:`)
- Download Resume button

---

## Page Transition Animation

Using Framer Motion `AnimatePresence` in `App.tsx` with `useLocation()`. Each page wraps in:

```tsx
// Every page component
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  exit={{ opacity: 0, y: -20 }}
  transition={{ duration: 0.3, ease: 'easeInOut' }}
>
  {/* page content */}
</motion.div>
```

Scroll-reveal on cards: `motion.div` with `whileInView` + `viewport={{ once: true }}`.

---

## Project File Structure

```
portfolio/
├── public/
│   ├── favicon.ico
│   └── MahamudulIslam_Resume_V-6.0.pdf   (copy from /resume)
├── resume/                                (original, keep)
├── planning/                              (this file)
├── src/
│   ├── components/
│   │   ├── Navbar.tsx                     (sticky top nav, mobile hamburger)
│   │   ├── Footer.tsx
│   │   ├── PageWrapper.tsx                (Framer Motion wrapper — shared)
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
│   │   └── portfolio.ts                   (all resume data as typed constants)
│   ├── App.tsx                            (router + AnimatePresence)
│   ├── main.tsx
│   └── index.css                          (Tailwind directives)
├── index.html
├── vite.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## Implementation Steps

1. **Bootstrap** — `npm create vite@latest . -- --template react-ts` in the portfolio dir
2. **Install deps** — `npm i react-router-dom framer-motion react-icons @emailjs/browser`; `npm i -D tailwindcss postcss autoprefixer`; `npx tailwindcss init -p`
3. **Configure Tailwind** — set `content` paths, add base font (Inter via Google Fonts in `index.html`)
4. **Data layer** — write `src/data/portfolio.ts` with all resume content as typed TS constants
5. **Router + AnimatePresence** — set up `App.tsx` with `BrowserRouter`, `Routes`, `AnimatePresence` keyed on location
6. **Navbar** — sticky, responsive (hamburger on mobile), active-link underline
7. **Pages** — build one page at a time: Home → About → Experience → Skills → Projects → Contact
8. **EmailJS** — create free account, get service/template/public key, wire up contact form
9. **Polish** — scroll-reveal animations on cards, hover states, mobile responsiveness
10. **GitHub** — `git init`, create repo, push
11. **Vercel** — connect GitHub repo, deploy, get `*.vercel.app` URL

---

## Free Hosting Details

| Service | Plan | Limits | URL |
|---|---|---|---|
| Vercel | Hobby (free) | Unlimited static deploys, 100GB bandwidth/mo | `mahamudul-islam.vercel.app` |
| EmailJS | Free | 200 emails/month | n/a (API only) |
| GitHub | Free | Unlimited public repos | repo host |

No credit card required for any of the above.

---

## Verification

1. Run `npm run dev` → all 6 pages load, no console errors
2. Click every nav link → page changes with fade/slide transition (no full refresh)
3. Resize to 375px mobile → hamburger menu opens/closes, layout is readable
4. Submit contact form → email arrives in inbox
5. Run `npm run build` → no TypeScript errors, `dist/` is created
6. Push to GitHub → Vercel auto-deploys, live URL works
