# ONYX DETAIL — Agent Guide

## Source of truth

- Read `PDR.md` before planning or editing.
- Build only the scope requested in the current session; preserve the boundaries below.
- This is a polished fictional demo, not a production service.

## Product boundaries

- Customer-facing premium auto-detailing site with a visual booking flow.
- `/admin` owner dashboard using fictional local data.
- No backend, authentication, payments, external CRM, or real appointment submission.
- Never claim endorsement, affiliation, or partnership with Range Rover, Mercedes-Benz, BMW, Porsche, or Volkswagen. Use vehicle names only as illustrative demo content and include a short trademark disclaimer.

## Visual standard

- Brand: **ONYX DETAIL** — dark, cinematic, minimal, precise, quietly luxurious.
- Let automotive photography/video carry the page; UI should frame the cars, not compete with them.
- Take composition and typography cues from Augment; take motion quality and transition cues from Squarespace. Do not clone either site.
- Avoid generic luxury tropes: excessive gold, glossy gradients, neon overload, crowded cards, or fake technical diagrams.
- Use an onyx/graphite palette, warm white type, muted steel, and one controlled acid-lime accent.
- Prefer editorial scale, generous negative space, crisp grids, and restrained borders/radii.

## Future implementation rules

- Default to Next.js App Router + TypeScript, semantic HTML, CSS design tokens, and a small motion layer.
- Keep public site, booking, and admin concerns isolated. Shared primitives remain presentation-only.
- Keep fictional content in typed files under `src/data`; do not bury data in components.
- Booking state may persist in `localStorage`, clearly labeled as a demo.
- Respect `prefers-reduced-motion`; preserve focus visibility, keyboard access, contrast, and readable media alternatives.
- Optimize car media deliberately: responsive sources, controlled crops, poster frames, and lazy loading below the fold.
- Verify desktop and mobile layouts plus the complete booking path before calling work complete.

## Planned structure

```text
src/
  app/
    (site)/                 # Home and customer-facing pages
    booking/                # Multi-step visual booking route
    admin/                  # Fictional owner dashboard
  components/
    site/ booking/ admin/   # Domain-specific UI
    ui/ motion/             # Small shared primitives
  data/                     # Services, vehicles, bookings, metrics
  lib/                      # Types, formatters, demo state helpers
  styles/                   # Tokens, typography, motion rules
public/
  media/cars/               # Licensed/approved car imagery and video
  brand/                    # Logo and brand assets
tests/                      # Critical flows and responsive checks
```

Do not create this structure until implementation is explicitly requested.
