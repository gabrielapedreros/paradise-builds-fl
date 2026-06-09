# Site-wide design refresh

Fix the issues from the review while preserving what's already working: responsive behavior, color tokens, semantic structure, credential chips, and the existing route architecture. No stock people imagery anywhere — interiors, kitchens, materials, and architectural details only.

## What stays
- Layered blue color system and semantic tokens in `src/styles.css`
- Responsive breakpoints and mobile-first layouts (including the recent grid-list paragraph fix)
- Header restraint and route structure (`/`, `/about`, `/services`, etc.)
- Credential chips, testimonial content, simplified copy from the last pass

## 1. Hero rebuild
- Replace generic subhead with a tighter single-sentence value line
- Collapse two similar CTAs into one dominant primary CTA + one quiet text link
- Swap hero image for a tighter architectural crop (kitchen interior, material close-up, or facade detail — no people, no awkward palm/sky composition)
- Bump H1 to a true display tier (≈1.6–2x current section H2), tighten line-height, add subtle entrance motion

## 2. "What we do" / services grid
- Replace the 4 identical icon-caption cards with an image-led grid using interior/material photography
- Larger card headlines, short descriptive line, hover state with subtle lift
- Keep responsive stacking already in place; ensure paragraph breathing room on mobile

## 3. Typography hierarchy
- Introduce a distinctive display font for H1/H2 (paired with current body font)
- Establish clear scale: Display (hero) > Section H2 > Card H3 > body
- Load via `<link>` in `__root.tsx`, register family token in `@theme`

## 4. Testimonials marquee
- Fix edge clipping with proper fade masks
- Differentiate star ratings visually (or remove if all 5-star)
- Improve name contrast — move off muted gold to readable foreground tone

## 5. "Ready to start your project?" closer
- Promote to a real closing moment: full-bleed interior image background, large statement, single CTA
- Keep the swapped "better builds / better prices" order from the last pass

## 6. Footer polish
- Add a brand moment (logo treatment + short tagline) above the link columns
- Unify link styles with the rest of the site
- Keep existing nav/contact info

## Smaller fixes bundled in
- Credential chip wrapping at mid-widths
- Unify link hover/underline styles globally
- Vary section padding rhythm (not uniform) for better pacing
- Add one motion signature (consistent ease + timing token)

## Imagery rules
- Allowed: kitchens, bathrooms, joinery, materials, facades, architectural details, construction-in-progress shots without faces
- Not allowed: any stock photo containing people, hands, lifestyle shots
- Source via existing asset pipeline; upload through `lovable-assets`

## Technical notes
- All color/spacing additions go through `src/styles.css` tokens (no hardcoded colors in components)
- Font load via `<link>` in `src/routes/__root.tsx`, family declared in `@theme`
- Reuse shadcn primitives; add variants rather than one-off classes
- Verify mobile (390px), tablet, and desktop after each section change

## Out of scope
- No backend/data changes
- No new routes
- No copy rewrites beyond the hero subhead and one closer line (last pass already simplified wording)
