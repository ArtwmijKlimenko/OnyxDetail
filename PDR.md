# ONYX DETAIL — Product Design Requirements

## Product

A premium auto-detailing demo that makes craftsmanship feel cinematic and booking feel effortless. It serves two audiences: customers choosing and booking a service, and an owner viewing a fictional business snapshot at `/admin`.

## Goals

- Establish ONYX DETAIL as meticulous, modern, and high-trust.
- Make vehicles the dominant visual subject.
- Turn booking into a guided, visual decision rather than a generic form.
- Demonstrate a credible owner dashboard with coherent fictional data.

## Experience map

### Customer site

- **Home:** cinematic vehicle hero, concise promise, primary “Book a detail” action.
- **Services:** exterior, interior, correction, ceramic protection, and signature packages with duration and demo pricing.
- **Craft/process:** close-up proof of precision, materials, and staged before/after storytelling.
- **Vehicle gallery:** Range Rover, Mercedes-Benz, BMW, Porsche, and Volkswagen shown as editorial subjects—not partner logos.
- **Trust:** fictional testimonials, care principles, FAQ, location/hours, and trademark disclaimer.

### Visual booking (`/booking`)

1. Choose service.
2. Choose vehicle/model or size class.
3. Select optional treatments.
4. Pick a fictional date and time.
5. Enter contact details.
6. Review and receive a clearly labeled demo confirmation.

Show price and duration updates throughout. Preserve progress on back/forward navigation; validation should be calm, specific, and inline.

### Owner dashboard (`/admin`)

- Overview KPIs: demo revenue, bookings, average ticket, and utilization.
- Upcoming schedule and recent bookings.
- Revenue trend and service mix.
- Customer/vehicle table with lightweight filters.
- Session/local demo actions only; never imply live operational data.

## Visual direction

**Concept: cinematic editorial workshop.** A near-black canvas gives way to large, art-directed car media, disciplined typography, and precise utility details.

- **From [Augment](https://augment.org/?ref=land-book.com):** dramatic black field, oversized editorial hierarchy, modular media stages, serif/sans contrast, generous spacing, and a sharp high-visibility accent.
- **From [Squarespace](https://www.squarespace.com/?ref=land-book.com):** full-bleed visual scenes, sticky framing, layered page transitions, scroll-led reveals, and consistently polished interaction timing.
- **Palette:** Onyx `#080909`, graphite `#171918`, warm white `#F2F0E9`, steel `#A7ABA6`, controlled signal lime `#C8FF2E`. Lime is reserved for primary actions, progress, and active states.
- **Type:** modern grotesk for display/UI; one refined editorial serif for selected statements and numerals. Headlines are short, large, and tightly tracked; body copy stays compact.
- **Layout:** wide editorial grid, strong alignment, alternating full-bleed media and quiet text fields, minimal card chrome, squared or subtly rounded geometry.
- **Imagery:** low-angle hero frames, wet reflections, controlled studio light, paint/trim close-ups, and negative space for type. Favor authentic detailing moments over generic showroom stock.

## Motion direction

- Use motion to reveal material, depth, and sequence—not as decoration.
- Hero media enters with a restrained mask/scale settle; type follows in a short stagger.
- Sections reveal through opacity, vertical translation, crop masks, and occasional sticky media transitions.
- Booking selections use tactile state changes and shared visual continuity between steps.
- Keep interaction feedback around 160–240ms and scene transitions around 500–900ms with smooth ease-out curves.
- No scroll hijacking, cursor gimmicks, perpetual parallax, or autoplay audio. Reduced-motion mode removes transforms and keeps simple fades/state changes.

## Content and data

- All names, customers, reviews, appointments, prices, analytics, and business details are fictional.
- Use a single typed demo-data source so public pricing, booking totals, and admin metrics remain consistent.
- Vehicle manufacturer marks are not navigation or trust badges. Add: “Vehicle names and trademarks belong to their respective owners. ONYX DETAIL is not affiliated with or endorsed by the manufacturers shown.”

## Responsive and quality bar

- Desktop should feel immersive; mobile should preserve hierarchy, readable crops, thumb-friendly booking, and a compact persistent CTA.
- Meet WCAG AA contrast, keyboard navigation, visible focus, semantic landmarks, labeled controls, and useful alt text.
- Prevent layout shift, compress media, provide video posters/fallbacks, and keep animation smooth on mid-range devices.

## Out of scope

Backend, accounts/authentication, real payments, real availability, email/SMS, maps integration, CMS, manufacturer partnerships, and production analytics.

## Success criteria

- The brand reads as premium automotive within the first viewport.
- A user can complete the demo booking path without confusion on mobile or desktop.
- Pricing and fictional metrics agree across customer and admin views.
- Motion feels deliberate and remains fully usable with reduced motion.
- No copy or imagery implies manufacturer endorsement.
