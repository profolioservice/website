# Profolio `/pricing` five-card stack

## Scope and design direction

Replace only the current `/pricing` route’s four-category modal presentation with the user-confirmed five-card scroll stack. Keep the existing site shell, navigation, footer, Home, Services, Work, About, Contact, legal routes, fonts, and global color tokens untouched. Reuse the existing warm ivory (`#f5f4ed`), ink (`#10110e`), and lime (`#d8f35a`) identity, Outfit headings, Inter UI/body type, and Georgia italic serif accent. The uploaded follow-up is the written visual specification; no screenshot or video file accompanied it. Do not add stock art or new dependencies.

## Design

- **Movement:** modern editorial web design with tactile cards and a restrained, kinetic stack.
- **Core principles:** precise hierarchy, readable package scope, purposeful overlap, accessible controls.
- **Color philosophy:** cream grounds the page, black carries the typography and outline, lime is reserved for accent and small glow highlights.
- **Layout paradigm:** a wide intro aligns the heading left and scope note right; a tall vertical scroll runway presents one sticky card per service, each offset slightly lower than the last; each card uses a two-column desktop composition and a single-column mobile composition.
- **Signature elements:** oversized italic numerals; a fine scroll-progress rule; rounded cream cards with a quiet lime radial glow.
- **Interaction philosophy:** Portfolio tier buttons update that card’s price/features; each “Get a quote” link selects the matching service in the existing contact form. No scroll hijacking or nonfunctional controls.
- **Animation:** tie a thin progress fill and card y/opacity/scale transforms to the pricing container’s scroll progress using Motion `useScroll` and `useTransform`. Later cards rise 120px and fade in; earlier cards settle to 0.95 scale and 0.6 opacity behind them. Reduce sticky offsets on mobile and use a normal visible card list when reduced motion is requested.
- **Typography:** preserve Outfit for headings and Inter for descriptions, labels, and controls; use the existing Georgia italic serif for the single emphasized heading word and the large card numerals.
- **Brand essence:** a small digital studio helping students, clubs, local businesses, online sellers, and product teams establish a clear digital identity; thoughtful, direct, capable.
- **Brand voice:** concise and practical. Examples: “Five ways to build. One clear price.” “Starting prices. Final cost depends on your project scope.”
- **Wordmark/logo:** retain the existing Profolio black-ribbon P logo and shared site chrome without modification.
- **Signature brand color:** existing acid lime `#d8f35a`, used sparingly.

## Implementation approach

- Keep `src/app/pricing/page.tsx` as the metadata-aware App Router page. Replace only its pricing body with `<PricingStack />`; preserve the existing compact `ClosingCTA` after the new section.
- Add one reusable client component in `src/components/pricing-stack.tsx`. It maps a typed card array, handles Portfolio’s three selectable one-time tiers, tracks the container’s scroll progress, and derives each card’s entrance and previous-card dimming with Motion transforms. Keep sticky card shells margin-free and use separate spacer siblings to create predictable scroll distance without prematurely ending their sticky phase.
- Store the five service cards, exact supplied copy/prices/features/add-ons, and per-Portfolio-tier data as a typed array in `src/data/site.ts`; keep the pre-existing Home `pricingPlans` data intact.
- Keep quote actions on the existing `/contact#project` route with only allow-listed `service` values that already exist in `serviceOptions`. Do not change Contact form or inquiry API behavior.
- Add only `.pricing-stack*` CSS in `src/app/globals.css`; reuse established CSS variables. On reduced-motion preferences, remove sticky/transformed presentation and show all cards normally in document flow.

## Project structure

- `src/app/pricing/page.tsx` — unchanged route and metadata boundary; render the new stack.
- `src/components/pricing-stack.tsx` — reusable scroll-linked card stack and Portfolio tier state.
- `src/data/site.ts` — typed stack-card content; preserve Home pricing data and legacy Contact query data.
- `src/app/globals.css` — isolated stack layout, card, and responsive/reduced-motion styling.
- `src/app/contact/page.tsx`, `src/components/contact-form.tsx`, and the inquiry API — unchanged; quote links use supported service values.
