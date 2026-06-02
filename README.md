# Glam House Entertainment

A modern, premium, multi-page marketing website for **Glam House Entertainment** — Ghana's premier talent development, management, and entertainment company.

## About

Glam House Entertainment discovers, trains, develops, manages, and promotes talents across modeling, dance, content creation, influencer marketing, media production, and entertainment. This website positions the company as one of Africa's leading talent and creative agencies.

## Key Technologies

- **TanStack Start** — React-based full-stack framework with file-based routing
- **TailwindCSS v4** — Utility-first CSS framework for all styling
- **Netlify Forms** — Serverless form handling for talent applications, bookings, and contact enquiries
- **Vite** — Fast build tooling

## Pages

| Route | Description |
|-------|-------------|
| `/` | Homepage with hero, stats, divisions preview, featured talents, CTA |
| `/about` | Company story, vision, mission, values, leadership |
| `/divisions` | All 8 divisions with detailed descriptions |
| `/services` | Full service catalogue with process breakdown |
| `/talents` | Talent directory with filterable profiles |
| `/events` | Events and project portfolio |
| `/gallery` | Media gallery (photos, videos, campaigns) |
| `/join` | Talent application form (model, dancer, creator, influencer) |
| `/hire` | Talent booking request form for brands and agencies |
| `/contact` | Contact page with all phone numbers and enquiry form |

## Running Locally

```bash
npm install
npm run dev
```

The dev server starts at `http://localhost:3000`.

For Netlify-specific features (Forms), deploy to Netlify or use the Netlify CLI:

```bash
npx netlify dev
```

## Design

- **Color palette**: Black, gold (`#C9A84C`), white
- **Typography**: Playfair Display (headings) + Inter (body)
- **Mobile-first** responsive design throughout
