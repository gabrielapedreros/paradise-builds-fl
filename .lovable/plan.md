# Typography unification pass

The site now runs on two font families: **Fraunces** (serif) for display headlines (h1, h2) and **Plus Jakarta Sans** for everything else. The "all over the place" feeling comes from a few spots that still use the wrong family or inconsistent weights/tracking.

## Design review findings

**What's working**
- h1/h2 in Fraunces — strong editorial display voice
- Hero hierarchy reads clean: eyebrow → display headline → sans subhead → CTA
- Image-led services grid, full-bleed closer, footer brand moment all on-brand

**What's mismatched**

1. **Header wordmark** "Paradise Homes Remodeling" — sans bold, doesn't match the serif voice used in every page hero/section heading. This is your main complaint and the biggest visual offender.
2. **Footer brand mark** is already Fraunces — header should match it, not the other way around.
3. **Eyebrows are slightly inconsistent** — same look but with three different weights (500/600) and four different letter-spacings (0.18 / 0.22 / 0.28 / 0.32em) scattered across pages.
4. **Nav links** — desktop nav uses `font-medium`, mobile menu uses `font-normal`. Should match.
5. **Card titles (h3)** — global rule sets these to sans 600, but some places add `font-semibold` redundantly or in different weights. Should rely on the global rule.

## Changes

1. **Header wordmark → Fraunces** (font-display), slightly larger, normal weight 500 with tight tracking. Matches footer + every page H1/H2.
2. **Mobile nav** → `font-medium` to match desktop.
3. **Standardize eyebrows**: one weight (500), one tracking (0.28em). Sweep the ad-hoc inline eyebrow paragraphs in `index.tsx`, `about.tsx`, `services.tsx`, `CallCta.tsx`, `ReviewsScroll.tsx` so they all use either the existing `.eyebrow-dark` or `.eyebrow-light` utility (already in styles.css). Keep the gold ★ prefix where it exists.
4. **Card h3 cleanup** — remove redundant `font-semibold` overrides where the global h3 rule already handles it.

## Out of scope
- No new fonts, no palette changes, no layout changes
- No copy changes
- Hero, services grid, testimonials, closer, footer structures stay exactly as they are now
