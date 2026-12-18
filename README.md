# Harshal Ahire | Developer Portfolio

A personal developer portfolio built with Next.js, React, TypeScript, and Tailwind CSS, showcasing my development projects, technical experience, writing, and academic background.

## Overview

This repository contains the source code for my personal portfolio website. It presents:

- A concise introduction and professional positioning
- Academic background and internship experience
- Selected full-stack, backend, and applied systems projects with case studies
- Technical writing and engineering notes
- A contact page backed by Resend email delivery

## Live Website

[https://harshal-ahire.vercel.app/](https://harshal-ahire.vercel.app/)

## Technology Stack

### Portfolio Implementation
- **Framework:** Next.js 16 (App Router)
- **UI Library:** React 19
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS 4 (`@tailwindcss/postcss`, `@tailwindcss/typography`)
- **Icons:** `lucide-react`
- **Email Delivery:** `resend`
- **Hosting:** Vercel

### Technologies Featured in Projects
- **Backend & Databases:** Python, Django, Django REST Framework, Flask, SQLAlchemy, PostgreSQL, MySQL, SQLite, REST APIs, WebSockets
- **Frontend:** React, Next.js, TypeScript, Tailwind CSS

## Features

- Responsive editorial layout (`Warm Paper Editorial` light theme)
- Project showcase on the homepage and structured case studies at `/projects`
- Technical blog index and static-generated article pages with light-mode code blocks
- Contact form with client-side validation, server-side sanitization, and Resend integration
- SEO metadata (`metadataBase`, Open Graph, Twitter cards), `sitemap.xml`, and `robots.txt`
- Direct PDF resume download (`/Harshal_Ahire_Resume.pdf`)
- Custom `404` page

## Website Routes

- `/` — Homepage (Hero, About & Education, Experience, Selected Projects, Core Technologies, Contact CTA)
- `/projects` — Detailed project case studies with `#slug` anchor links
- `/blog` — Technical writing index
- `/blog/[slug]` — Individual blog article pages
- `/contact` — Contact details and message form

*(Form submissions are handled internally by `POST /api/contact`.)*

## Project Structure

```text
portfolio/
├── public/
│   ├── Harshal_Ahire_Resume.pdf
│   ├── Professional_Image.png
│   └── og-image.png
├── src/
│   ├── app/
│   │   ├── api/contact/route.ts
│   │   ├── blog/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── projects/page.tsx
│   │   ├── favicon.ico
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── not-found.tsx
│   │   ├── page.tsx
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Footer.tsx
│   │   │   └── Navbar.tsx
│   │   ├── sections/
│   │   │   ├── AboutSection.tsx
│   │   │   ├── CTASection.tsx
│   │   │   ├── ContactForm.tsx
│   │   │   ├── ExperienceSection.tsx
│   │   │   ├── HeroSection.tsx
│   │   │   ├── ProjectsSection.tsx
│   │   │   └── TechStackSection.tsx
│   │   └── ui/
│   │       ├── Badge.tsx
│   │       ├── Button.tsx
│   │       └── ProjectCard.tsx
│   └── lib/
│       ├── blog.ts
│       ├── config.ts
│       └── projects.ts
├── .env.example
├── .gitignore
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── package-lock.json
├── postcss.config.mjs
└── tsconfig.json
```

## Getting Started

### Prerequisites
- Node.js 20+ and npm

### Installation

```powershell
git clone https://github.com/harshal-ahire07/portfolio.git
cd portfolio
npm ci
```

Copy `.env.example` to `.env.local` and configure your environment variables if you want to test the contact form locally, then start the development server:

```powershell
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables

The contact API (`src/app/api/contact/route.ts`) requires the following environment variables (see `.env.example`):

| Variable | Description | Where to Obtain |
| --- | --- | --- |
| `RESEND_API_KEY` | API key used by the Resend SDK to send emails | [Resend Dashboard](https://resend.com/api-keys) |
| `CONTACT_TO_EMAIL` | Email address that receives contact form submissions | Your personal/recipient email address |

Do not commit `.env.local` or expose API keys in client-side code.

## Available Scripts

Defined in `package.json`:

- `npm run dev` — Start the Next.js development server
- `npm run build` — Build the production application
- `npm run start` — Start the production server after building
- `npm run lint` — Run ESLint across the repository

## Deployment

This project is connected to GitHub and deployed on **Vercel**:

1. Push changes to the GitHub repository (`https://github.com/harshal-ahire07/portfolio`).
2. Vercel builds and serves preview deployments for feature branches and production deployments from the configured production branch (`main`).
3. Ensure `RESEND_API_KEY` and `CONTACT_TO_EMAIL` are configured in the Vercel project's Environment Variables settings.

## Contact

- **Email:** [harshddahire@gmail.com](mailto:harshddahire@gmail.com)
- **GitHub:** [@harshalahire07](https://github.com/harshalahire07)
- **LinkedIn:** [@harshal-ahire07](https://linkedin.com/in/harshal-ahire07)
