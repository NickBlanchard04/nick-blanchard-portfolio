# Built by Blanch Design Direction

## Purpose

Build a personal web-design studio website for local small-business owners in
Saratoga, Lake George, and Glens Falls that communicates thoughtful, clear,
modern website design and leads visitors into a short project inquiry.

Primary action: select `Start Build`, choose a preferred date and time, then
prepare an email inquiry for Nick to confirm. This is intentionally a
frontend-only request flow with no scheduling or form backend.

Supporting actions: review selected work and understand the working process.

## Positioning

Built by Blanch is Nick Blanchard's focused personal studio. It serves ambitious
local businesses, including dental offices, medical practices, professional
services, and other goods-and-services businesses that need a clearer online
presence.

Brand promise: a considered website that makes the business easier to
understand and more credible to send people to.

The site must not claim a physical office, years of experience, client counts,
conversion results, testimonials, awards, or local clients that have not been
provided.

## Personality

- Confident
- Precise
- Personal
- Thoughtful
- Practical

Avoid:

- Large-agency posturing
- Startup or SaaS visual cliches
- Fake social proof
- Loud sales language
- Trend-heavy effects that compete with the work

## Voice

Use direct first-person language. Prefer short, concrete sentences over
marketing abstractions. Explain what Nick does, how the process works, and what
the visitor should send to begin.

Every site-wide primary call to action uses exactly "Start Build". Supporting
and task-specific actions use plain language such as "View selected work",
"Prepare inquiry", "Email Nick", and "Copy email".

## Visual System

The visual idea is "quiet confidence in a focused digital workshop." The site
uses the compact, dark, conversion-first composition of the approved
SiteRabbits reference while keeping Built by Blanch's own identity, real work,
and direct first-person voice.

- Canvas: near-black navy graphite
- Text: crisp white with cool gray supporting copy
- Accent: restrained violet used for labels, progress, and focus
- Supporting surfaces: deep navy browser and card surfaces
- Atmosphere: subtle violet light around the active build preview
- Corners: small buttons, medium browser frames, and controlled card rounding
- Borders: one-pixel low-contrast rules
- Shadows: broad and dark, used only to separate the build and project frames

Color tokens:

- `--ink: #030712`
- `--ink-raised: #0a0f1d`
- `--ink-soft: #0d1321`
- `--paper: #ffffff`
- `--muted: #9298a8`
- `--accent: #8b5cf6`
- `--accent-deep: #6d28d9`
- `--line: rgba(255, 255, 255, 0.08)`

Typography:

- Display and body: the same native system UI sans stack used by the
  SiteRabbits reference (`ui-sans-serif`, `system-ui`, platform fallbacks)
- Labels use the same family in compact uppercase settings
- Headings use heavy optical weights, wide measures, and tight tracking
- The longer Built by Blanch hero name may use two lines on desktop and stays
  on one line on mobile beside the brand mark
- Body copy stays between 45 and 70 characters per line

## Layout

- Mobile-first fluid layout
- Maximum content width around 70rem
- Compact sticky navigation with centered desktop links
- Asymmetric hero: brand and conversion copy left, animated build window right
- A restrained horizontal strip shows portfolio logos without individual labels
- Three equal process cards
- A dense three-column project wall with authentic site captures. On the homepage,
  use one disclosure directly under the work heading for the strip and cards
  (“Includes self-directed design projects.”). Never present these as client projects.
- Eight-row accordion for common scope and process questions
- High-contrast centered contact close and quiet two-column footer

## Route Architecture

- `/` — homepage with animated build preview, proof strip, process, selected
  work, FAQ, and contact close
- `/about/` — studio position, selected-project preview, founder story, and
  three-part method
- `/examples/` — 21-card selected-work gallery using wide website captures
- `/start/` — long-form service story, before/after showcase, process, internal
  preferred-time inquiry flow, and FAQ
- `/terms/` — terms template
- `/privacy/` — privacy template
- `/refund-policy/` — refund-policy template
- `/refunds/` — compatibility alias for `/refund-policy/`

Every primary route shares the same sticky header, exact native system font
stack, navigation labels, footer structure, dark/violet tokens, and responsive
breakpoints.

## Components

- Brand wordmark: `Built by Blanch` with the approved B monogram
- Three-line mobile menu that resolves into a close mark
- White primary button and deep outlined secondary button
- Animated browser-like build preview with a real portfolio capture
- Infinite project-name marquee
- Numbered three-card process grid
- Three-column project wall using real site screenshots
- Native disclosure accordions and direct email actions

## Motion

Motion should guide attention and reinforce the drafting-table idea.

- Coordinated hero entrance
- Build progress cycles through realistic project stages
- Project images scale and fade gently as they enter the viewport
- Homepage project cards and buttons may move by only a few pixels on hover;
  the Work gallery remains visually stable because that matches the reference
- The project-name strip moves continuously at a restrained speed
- Respect `prefers-reduced-motion`
- Keep the page complete and readable when GSAP is unavailable

## Imagery

Use the supplied Green Wave Landscaping and Upstate Basketball League
screenshots for those live projects. Keep their natural colors so the projects
remain authentic. Self-directed concept work may use its own original assets
when the card (or the shared homepage disclosure), destination, metadata, and interactions all preserve an
unmistakable concept / non-client disclosure.

- Set explicit width and height attributes
- Use `object-fit: cover` only when the crop is intentional
- Keep mobile screenshots available for narrow compositions
- Use actual rendered captures for portfolio concept cards rather than
  flattening exploratory design frames into the destination
- Do not add stock photography, fake office photos, fake team photos, or client
  logos

## Accessibility And Responsive Rules

- Meet WCAG AA text contrast
- Keep body text at least 1rem
- Interactive targets are at least 44 by 44 pixels
- Provide visible keyboard focus
- The mobile menu is dismissible with Escape
- Prevent horizontal overflow
- Preserve semantic heading order and useful alt text
- Disable nonessential motion when reduced motion is requested
