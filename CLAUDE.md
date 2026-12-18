# Malin Lilja – portfolio site

## What this is
Static portfolio for a senior UX & product designer, aimed at recruiters and hiring managers.
Positioning: "Design for what matters."
Spec: docs/portfolio-spec.md (read before larger changes).

## Stack
Astro, Markdown content in src/content/, Tailwind CSS v4. The design tokens in src/styles/tokens.css are the Tailwind @theme.
Commands: npm run dev | npm run build | npm run preview | npm run check:copy

## Where things live
- src/content/work/<slug>/index.md – one case study per folder, images next to it. Front matter holds the card, TL;DR, accent colour and process steps.
- src/content/site/home.md, src/content/site/cv.md – home page and CV copy.
- src/components/ – Portfolio 2.0 (Figma "Portfolio-2.0", Dec 2026): Header, ThemeToggle (sun/moon, saved in localStorage, follows the system until chosen), Footer, Hero (grainy swirl from src/lib/swirl.ts, "From sketch / to pixel pushing" title; pixel-pushing.svg is the outlined Dark Reborn lettering from Figma), SelectedWork (case cards), HomeView, Overlay (the <dialog> and client router), CaseView, ResumeView, AboutView (placeholder, hidden for now: no nav link, page at src/pages/_about.astro), ImageZoom.
- Overlays: /work/<slug>, /resume and /about render the home page with an open overlay, so every case keeps its own URL. Links with data-overlay open in the overlay without a page load; Esc, Back and Close all close it. Content swapped in fires `content:loaded`.
- Pictures (Dec 18 2026): cardCover is the home card picture (ILP: ilp-banner.webp, with cardFloat ilp-card-laptop.webp, Figma's card laptop with all-crews on screen, floating slowly, centred over it; the case cover laptop stays still); coverArt (optional) fills the case's cover box with one finished picture; coverStack lays up to 4 screenshots on a plane over the company logo on its company colour with grain (LogoBackdrop, logos traced to src/assets/logos/, Color/Brand/* tokens; ILP shows its logo behind the laptop). Each case has its own pose and motion (data-iso): Ziklo isometric drift, SmartOpt mirrored, Qmatic perspective bob, Länsförsäkringar fanned papers (IsoStack, on both the case cover and the home card). Home cards rest still (logo on one side, screens on the other) and only move on hover/focus; cardBadge puts an accent pill on the card picture (ILP).
- Light/dark: data-theme on <html>; dark values are overrides in tokens.css. The CV keeps its paper look in both themes.
- src/lib/brackets.ts and src/lib/markdown-plugins.mjs – hide [bracketed] gaps; turn image-only paragraphs into figures (title → caption, two images → side-by-side pair; a `<!-- carousel: Label -->` line before an image row makes it a carousel, shown as a slowly drifting isometric stack from md up).
- scripts/check-copy.mjs – forbidden-terms check. Runs after every build and on demand.

## Rules
- Never change copy in content files unless asked. Copy is owned by Malin.
- Never invent numbers, results or quotes. Leave [brackets] in place and hide them from rendered output.
- Never use internal ILP system names, internal URLs or business plans.
- Never add the reference letter file, personal identity numbers or the Amply email.
- Email is liljacmalin@gmail.com. Ziklo copy says "residual value".
- The ILP case (src/content/work/ilp/) is built from the slides ILP approved in writing ("ILP case.pptx", October 2026) and, since November 2026, from Malin's ILP story in her Eversports call prep doc, which she confirmed is approved (HEART goals, Umami, skill mapping as the MVP, the crewing pilot, compact and roomy modes). Add nothing about ILP beyond those; new ILP content needs new approval. Leave out the expansion plan (no studio names). In December 2026 Malin chose to publish that skill mapping covers 3 studios (around 200 artists), and approved the other facts in her restructured draft doc (4-person crewing team, consultant then employed, real users a few months after the team was finalized, token-based design system). The approved screenshots show the system name, but never write it in text. The home page card also uses two later approved pictures (crew-detail.webp, ilp-banner.webp, approved in writing October 2026); crew-detail.webp is also used under Outcome on the case page, at Malin's request; ilp-banner.webp only on the card. Since December 2026 the card shows ilp-banner.webp with ilp-card-laptop.webp (Figma's laptop with all-crews.webp on screen) floating over it; ilp-card-cover.webp is the flat composite of the two. concept-shows.webp (the All shows concept) was also approved in writing later and is shown with the concept prototypes under "Designing ahead", and concept-bid.webp (the bid summary concept, approved later, November 2026), together with a pen sketch (sketch-review-publish.webp) Malin added in November 2026. The crewing pilot recording (public/work/ilp/crewing-pilot.mp4) was approved by ILP with all names blurred and the browser address bar cropped; keep it that way if it is re-cut. It is the cover video in the case summary bento (heroVideo), not in the body, shown in a laptop (src/assets/site/laptop.svg, fully inside the box) over the hero's grainy swirl, as in Figma (Dec 18 2026). In December 2026 the case was restructured from Malin's "ILP VFX case, restructured draft" doc (three decisions); she confirmed the line about setting direction for a team of 3 designers across ILP's internal tools.
- Style with Tailwind utility classes in the markup. Only token classes exist (the default palette and type scale are off): bg-surface, text-muted, text-18, rounded-lg, font-display, max-w-reading.
- Spacing uses Tailwind's 4 px grid: Figma space/16 → p-4, space/48 → mt-12. Breakpoints: md = 720px, lg = 1080px.
- No hard-coded colours. A new colour is a new token in tokens.css (and a Figma variable).
- Custom CSS only where utilities can't reach: Markdown output (.prose, .figure in global.css) and print styles.
- WCAG 2.1 AA: semantic HTML, alt text, focus states, reduced motion.
- Minimal JavaScript. No new dependencies without asking.

## Workflow
- Plan first for anything touching more than one component.
- After UI changes: build, screenshot at 375/768/1440 px, compare with the Figma frame.
- Small commits with clear messages.
