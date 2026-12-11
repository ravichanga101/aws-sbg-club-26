<div align="center">

<img src="./frontend/public/banner.png" alt="AWS Student Builder Group CHARUSAT Banner" width="320" />

# AWS Student Builder Group — CHARUSAT

**Official web portal for the AWS Student Builder Group at Charotar University of Science and Technology (CHARUSAT).**

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Nodemailer](https://img.shields.io/badge/Email-Nodemailer_SMTP-00E676?style=flat-square)](https://nodemailer.com/)

[Features](#-features) • [Tech Stack](#-tech-stack) • [Project Structure](#-repository-structure) • [Getting Started](#-getting-started) • [Contact Form Setup](#-environment-variables--contact-form) • [Updating Content](#-updating-content) • [Deploy on Vercel](#-deploying-on-vercel)

</div>

---

## Overview

The **AWS Student Builder Group (SBG) at CHARUSAT** is a student-led cloud community focused on hands-on workshops, certification bootcamps, architecture sessions, and peer collaboration on Amazon Web Services.

This repository houses the active **Next.js (App Router)** web application under [`frontend/`](./frontend), alongside project documentation and the legacy static prototype.

---

## ✨ Features

- **Preloader & Smooth Scrolling**: Custom `WordsPreloader` entrance animation, `Lenis` smooth scrolling (`SmoothScrollProvider`), and a GSAP-powered fullscreen `StaggeredMenu`.
- **Interactive Cloud Visuals**:
  - **Hero Section**: Animated starfield canvas, `TechText` scramble display, and floating cloud technology badges.
  - **About Section**: Interactive 3D **Cobe** WebGL globe pinned to CHARUSAT, orbiting AWS service badges (`aws-orbiting-circles`), and a rotating 3D tech icon cloud.
  - **Meetup Hub**: Animated SVG circuit train tracks (`CircuitBridgeTrack` / `MobileCircuitRail`) and background collision beams.
- **Events & Dynamic Detail Pages (`/events/[slug]`)**:
  - Filter tabs ordered **Upcoming → Ongoing → Past** with automatic date-based classification (`date` and optional `startDate` in `src/data/events.ts`).
  - Statically generated event pages (`generateStaticParams`) displaying event schedules, speakers, key highlights, **Organised By** leadership cards, posters, and photo galleries.
  - Floating event announcement toast (`FloatingEventToast`) highlighting active ongoing or upcoming events.
- **Team & Leadership Showcase**: Academic mentors, student leadership, and founding club divisions (`src/data/team.ts`).
- **FAQ & Contact Portal**:
  - Interactive FAQ accordion with pulsing ripple emblem.
  - Contact form (`Send us a Message`) backed by `/api/contact` (`POST`) using **Nodemailer** (Gmail SMTP) to deliver styled HTML + plain-text inquiries to both `manavmerja@gmail.com` and `awssbg@charusat.ac.in` with `replyTo` set to the sender.
- **Self-Hosted Typography**: Local `.woff2` fonts (`Geist`, `Geist Mono`, `Space Grotesk`, `Silkscreen`, `Doto`) loaded via `next/font/local` for fast, offline-safe builds without external font timeouts.

---

## 🛠 Tech Stack

| Layer                    | Technologies                                                                                       |
| :----------------------- | :------------------------------------------------------------------------------------------------- |
| **Framework & Language** | Next.js `16.3.8` (App Router / Turbopack), React `19.2.8`, TypeScript `5`                          |
| **Styling & UI**         | Tailwind CSS `v4`, `tw-animate-css`, Base UI, `class-variance-authority`, `clsx`, `tailwind-merge` |
| **Animations & 3D**      | `framer-motion` / `motion`, `gsap`, `lenis`, `cobe`, `embla-carousel-react`                        |
| **Icons**                | `lucide-react`, `@tabler/icons-react`, `react-icons`, `@hugeicons/react`                           |
| **Email Backend**        | `nodemailer` (`^10.6.4`) via Next.js Route Handler (`/api/contact`)                                |
| **Linting**              | ESLint `9` (`eslint-config-next`)                                                                  |

---

## 📁 Repository Structure

```text
Charusat_AWS_Club/
├── README.md                              # Project documentation (this file)
├── PROJECT_STRUCTURE.md                   # Detailed architecture & component guide
├── index.html                             # Legacy static HTML prototype
├── backend/                               # Backend reference notes
└── frontend/                              # Active Next.js application
    ├── package.json
    ├── next.config.ts
    ├── pnpm-lock.yaml / package-lock.json
    ├── public/                            # Event galleries, team portraits, branding assets
    └── src/
        ├── app/
        │   ├── api/contact/route.ts       # Contact form email API (Nodemailer SMTP / Resend fallback)
        │   ├── events/[slug]/page.tsx     # Dynamic SSG event detail pages
        │   ├── fonts/                     # Self-hosted .woff2 font files
        │   ├── globals.css
        │   ├── layout.tsx                 # Root layout, local fonts, SmoothScrollProvider
        │   └── page.tsx                   # Main landing page
        ├── components/
        │   ├── animate-ui/                # Stars background, MotionCarousel, accordion
        │   ├── archive/                   # Preserved experimental/legacy components
        │   ├── navigation/                # StaggeredMenu navigation
        │   ├── providers/                 # Lenis SmoothScrollProvider
        │   ├── sections/                  # Hero, About, Events, Meetup, Team, FAQ, Contact, Footer
        │   └── ui/                        # Reusable visual & interactive primitives
        ├── data/
        │   ├── events.ts                  # Events, schedules, speakers, organizers & date helpers
        │   └── team.ts                    # Academic mentors, leadership & division members
        ├── lib/                           # Utility helpers
        └── types/                         # TypeScript declarations
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** `v18+` (recommended `v20+`)
- **pnpm** (preferred) or **npm**

### Local Setup

1. **Clone the repository**

   ```bash
   git clone https://github.com/manavmerja/Charusat_AWS_Club.git
   cd Charusat_AWS_Club/frontend
   ```

2. **Install dependencies**

   ```bash
   pnpm install
   # or: npm install
   ```

3. **Configure environment variables**

   Create `frontend/.env.local` (already ignored by `.gitignore`) and add your Gmail SMTP credentials for the contact form:

   ```env
   SMTP_USER=manavmerja@gmail.com
   SMTP_PASS=your-16-char-app-password
   ```

4. **Run the development server**

   ```bash
   pnpm dev
   # or: npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts (`frontend/package.json`)

| Command      | Description                                                        |
| :----------- | :----------------------------------------------------------------- |
| `pnpm dev`   | Starts the Next.js development server                              |
| `pnpm build` | Creates the optimized production build (static + SSG + API routes) |
| `pnpm start` | Runs the production server after building                          |
| `pnpm lint`  | Runs ESLint across the frontend codebase                           |

---

Most content updates require editing only the data files in `frontend/src/data/`:

### Events (`frontend/src/data/events.ts`)

Add or update entries in `EVENTS`:

- **Upcoming / Ongoing / Past tabs**:
  - Set `date` (`YYYY-MM-DD`) to automatically classify events relative to the current date.
  - For multi-week/active series, also set `startDate` (`YYYY-MM-DD`) and `dateLabel` — between `startDate` and `date`, the event automatically shows under **Ongoing** with an `Ongoing` badge and moves to **Past** after `date`.
- **Organised By**: Attach `organizers` (e.g., `ORGANIZERS_2026` for Convenor, Faculty Coordinator, and Student Coordinator).
- **Media**: Place event images under `frontend/public/<Event Folder>/` and reference them from `/` (e.g., `"/SAA Exam Bootcamp/cover.jpg"`).

### Team (`frontend/src/data/team.ts`)

- Update `ACADEMIC_MENTORS`, `STUDENT_LEADERSHIP`, or `FOUNDING_DIVISIONS`.
- Drop profile images into `frontend/public/team/` and set the `image` path.

---

## 🌐 Community & Socials

- **Meetup**: [AWS SBG at CHARUSAT](https://www.meetup.com/aws-sbg-at-charotar-university-of-science-and-technology/)
- **LinkedIn**: [AWS Student Club CHARUSAT](https://www.linkedin.com/company/asc-charusat/posts/?feedView=all)
- **Instagram**: [@awssbg_charusat](https://www.instagram.com/awssbg_charusat/)
- **Club Email**: `awssbg@charusat.ac.in`

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feat/your-feature`)
3. Commit your changes
4. Push to your branch and open a Pull Request

---

## 📄 License

Intended for educational and community use by the **AWS Student Builder Group at CHARUSAT**. Ensure institutional branding and guidelines are respected before public or commercial reuse.
#   A W S - S B G - C l u b 
 
 
