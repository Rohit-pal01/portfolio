<div align="center">

# 🌐 Rohit Pal — Personal Portfolio

**Engineering Intelligent AI Applications & Scalable Software Architectures**

[![Next.js](https://img.shields.io/badge/Next.js-14.2-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-18.3-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](LICENSE)

[Live Portfolio](https://github.com/Rohit-pal01/portfolio) • [Resume (PDF)](public/resume.pdf) • [Connect on LinkedIn](https://linkedin.com/in/rohit-pal02)

---

</div>

## 📌 Executive Summary

This repository houses the source code for the personal engineering portfolio of **Rohit Pal**, an **AI & Software Developer** and Computer Science student based in New Delhi, India. 

Designed with an editorial **"Ink Wash"** aesthetic, this application blends high-performance web engineering with interactive 3D mathematics, deterministic agent architectures, and ultra-fluid micro-interactions.

---

## ⚡ Core Technical Architecture

```
                    ┌─────────────────────────────────────────┐
                    │      Next.js 14 App Router (React)      │
                    └────────────────────┬────────────────────┘
                                         │
                 ┌───────────────────────┼───────────────────────┐
                 ▼                       ▼                       ▼
      ┌─────────────────────┐ ┌─────────────────────┐ ┌─────────────────────┐
      │  3D Canvas Sphere   │ │   Staggered Comet   │ │  Ink Wash Palette   │
      │  Spherical Geometry │ │   Custom Cursor     │ │  Dark / Light Mode  │
      │  Shortest-Arc Lerp  │ │   Velocity Tracking │ │  CSS Variables      │
      └─────────────────────┘ └─────────────────────┘ └─────────────────────┘
                 │                       │                       │
                 └───────────────────────┼───────────────────────┘
                                         │
                                         ▼
                    ┌─────────────────────────────────────────┐
                    │      Static HTML Production Export      │
                    │      Sub-200ms Global CDN Latency       │
                    └─────────────────────────────────────────┘
```

### 1. 🪐 3D Core Tech Architecture Globe
- **Cartesian Projection**: Implements exact spherical coordinate mapping ($$\theta, \phi$$) rendering technology nodes in 3D space onto an HTML5 Canvas.
- **Shortest-Path Rotational Physics**: Mathematical modulo lerp ($$[-\pi, \pi]$$) bringing any clicked technology node directly to front-center view.
- **Hardware-Accelerated Interaction**: Zero-lag drag-to-rotate physics with auto-spin momentum dampening.

### 2. 💫 Comet-Tail Magnetic Cursor
- **Instant Core Pointer**: Direct DOM transform tracking cursor coordinates with 0ms latency.
- **Multi-Stage Spring Trail**: 3-node interpolated trailing particle tail with velocity deformation.
- **Context-Aware Scaling**: Expands to `1.75x` on clickable triggers, morphs into an optical reading lens on text, and executes an elastic compression ripple on click.

### 3. 🎯 Centralized Data Model (`portfolio.ts`)
- All projects, skill categories, educational milestones, and credentials consume a single typed TypeScript source of truth ([`src/data/portfolio.ts`](src/data/portfolio.ts)), eliminating hardcoded markup.

### 4. 🕒 Universal Local Time Engine
- Real-time Indian Standard Time (IST) clock powered by native browser internationalization (`Intl.DateTimeFormat`) configured for `Asia/Kolkata` with zero external API dependencies.

---

## 🛠️ Tech Stack & Tooling

| Domain | Technologies |
| :--- | :--- |
| **Framework** | Next.js 14 (App Router, Static Export `output: 'export'`) |
| **Language** | TypeScript (Strict Mode) |
| **UI Library** | React 18 |
| **Styling** | Tailwind CSS (Ink Wash Custom Tokens, Backdrop Blur) |
| **Icons** | Lucide React |
| **Deployment** | Vercel / Static CDN |
| **Package Manager** | pnpm |

---

## 📁 Repository Structure

```text
portfolio/
├── public/                     # Static media & downloadable assets
│   └── resume.pdf              # Official Curriculum Vitae
├── src/
│   ├── app/                    # Next.js 14 App Router
│   │   ├── globals.css         # Ink wash color tokens & typography
│   │   ├── layout.tsx          # Root layout & SEO metadata
│   │   └── page.tsx            # Composition root
│   ├── components/             # Modular UI Components
│   │   ├── AboutCards.tsx      # 4 Architectural Principles
│   │   ├── AboutSection.tsx    # Biography & Education credentials
│   │   ├── ActivitiesSection.tsx# Campus leadership & initiatives
│   │   ├── BackgroundParticles.tsx # Ambient canvas particle dust
│   │   ├── ContactSection.tsx  # Interactive contact form & 3D tilt card
│   │   ├── CustomCursor.tsx    # Multi-node fluid comet cursor
│   │   ├── HeaderNav.tsx       # Fullscreen blurred navigation modal & clock
│   │   ├── Hero.tsx            # Hero fold with tech identity
│   │   ├── InteractiveTechGlobe.tsx # 3D Cartesian tech globe canvas
│   │   ├── InteractiveTiltCard.tsx  # Perspective 3D mouse tilt wrapper
│   │   ├── Preloader.tsx       # Editorial intro loading screen
│   │   ├── ProjectModal.tsx    # Fullscreen architecture inspection modal
│   │   ├── ProjectsTable.tsx   # Interactive projects index table
│   │   ├── SkillsSection.tsx   # Categorized technical inventory
│   │   └── TimelineSection.tsx # Experience & education records
│   └── data/
│       └── portfolio.ts        # Single source of truth for all data
├── tailwind.config.ts          # Custom design system tokens
├── tsconfig.json               # Strict TypeScript configuration
└── next.config.mjs             # Next.js static export build configuration
```

---

## 💻 Local Development

### Prerequisites
- **Node.js**: `v18.17.0` or higher
- **pnpm**: `v8.0.0` or higher (recommended)

### 1. Clone the repository
```bash
git clone https://github.com/Rohit-pal01/portfolio.git
cd portfolio
```

### 2. Install dependencies
```bash
pnpm install
```

### 3. Run development server
```bash
pnpm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to inspect the application.

### 4. Build production static export
```bash
pnpm run build
```
Compiles and verifies the application, outputting production-ready static assets to the `out/` directory.

---

## 🚢 Deployment on Vercel

This repository is optimized for one-click deployment on **[Vercel](https://vercel.com/)**:

1. Fork or push this repository to your GitHub account.
2. Sign in to **Vercel** and click **"Add New..."** ➡️ **"Project"**.
3. Select the `portfolio` repository and click **"Import"**.
4. Leave settings as default (Framework: `Next.js`).
5. Click **"Deploy"**.

Any subsequent commits pushed to the `main` branch will automatically trigger automated production deployments.

---

## 📬 Contact & Inquiries

- **Developer**: Rohit Pal
- **Role**: AI & Software Developer
- **Location**: New Delhi, India
- **Email**: [rohitpal98222@gmail.com](mailto:rohitpal98222@gmail.com)
- **LinkedIn**: [linkedin.com/in/rohit-pal02](https://linkedin.com/in/rohit-pal02)
- **GitHub**: [github.com/Rohit-pal01](https://github.com/Rohit-pal01)

---

<div align="center">
  <sub>Designed &amp; Engineered by Rohit Pal • Built with Next.js 14, React &amp; TypeScript</sub>
</div>
