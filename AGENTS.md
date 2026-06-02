# AGENTS.md

This document provides an overview of the Glam House Entertainment website for developers and AI agents.

## Project Overview

A premium multi-page marketing website for **Glam House Entertainment** — Ghana's leading talent development, management, and entertainment company. Built with TanStack Start and deployed on Netlify.

### Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 + custom CSS variables |
| Forms | Netlify Forms |
| Language | TypeScript 5 |
| Deployment | Netlify |

## Directory Structure

```
src/
  routes/
    __root.tsx    # Root layout: Navbar, Footer, Google Fonts
    index.tsx     # Homepage — hero, stats, divisions, talents, CTA
    about.tsx     # About — story, vision, mission, values, leadership
    divisions.tsx # All 8 divisions with descriptions
    services.tsx  # Full service catalogue
    talents.tsx   # Talent directory
    events.tsx    # Events & project portfolio
    gallery.tsx   # Media gallery
    join.tsx      # Talent application form
    hire.tsx      # Talent booking form
    contact.tsx   # Contact page with enquiry form
  styles.css      # Global CSS, Tailwind import, custom utilities
  router.tsx      # Router setup (auto-generated routeTree)
public/
  forms.html      # Static form skeletons for Netlify Forms detection
```

## Key Concepts

### Netlify Forms
All forms submit via `fetch('/forms.html', ...)` with `Content-Type: application/x-www-form-urlencoded`. Static skeletons in `public/forms.html` register forms at build time (required for TanStack/React apps). Three forms: `contact`, `join-application`, `hire-talent`.

### Styling System
- CSS variables: `--gold: #C9A84C`, `--black: #0A0A0A`, etc.
- Custom utility classes in `styles.css`: `.gradient-text`, `.btn-gold`, `.btn-outline-gold`, `.card-hover`, `.input-dark`, `.nav-link`, `.section-divider`, `.bg-gold-gradient`
- Google Fonts: Playfair Display (headings via `.font-display`) + Inter (body)

### Color Palette
- Gold: `#C9A84C` / `#E8C96B` (light) / `#8B6914` (dark)
- Background: `#0A0A0A` (page) / `#111111` (sections) / `#161616` (cards)

### Data
All content (talents, divisions, services) is static data defined inline in each route file. No database is used.

## Adding New Pages
1. Create `src/routes/newpage.tsx`
2. Export `export const Route = createFileRoute('/newpage')({ component: ... })`
3. Add to `navLinks` in `__root.tsx` if nav-visible

## Adding New Forms
1. Add hidden `<form name="formname" netlify netlify-honeypot="bot-field" hidden>` with all fields to `public/forms.html`
2. React form posts to `/forms.html` via fetch with `form-name: formname`
