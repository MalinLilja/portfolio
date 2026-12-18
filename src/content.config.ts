import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One folder per case study: src/content/work/<slug>/index.md, images beside it.
// The ILP case is built only from the slides ILP approved in writing (see CLAUDE.md).
const work = defineCollection({
  loader: glob({
    base: './src/content/work',
    pattern: '*/index.md',
    generateId: ({ entry }) => entry.split('/')[0],
  }),
  schema: ({ image }) =>
    z.object({
      // Hero title, written as an outcome
      title: z.string(),
      client: z.string(),
      // Position on the home page and in "Next case" ("Coming soon" cards always come first)
      order: z.number(),
      // Colour set from tokens.css: [data-case="<accent>"]
      accent: z.enum(['ilp', 'smartopt', 'qmatic', 'lansforsakringar', 'ziklo']),
      // One line for the home page card, so recruiters see the result before they click
      summary: z.string(),
      // Search engines and link previews
      description: z.string(),
      tags: z.array(z.string()),
      // Badges on the home page card: Malin's role on the project
      roles: z.array(z.string()).default([]),
      // Big tile in the summary bento: why the project existed
      purpose: z.string().optional(),
      hero: image(),
      // Portfolio 2.0 (Figma "Portfolio 2.0"):
      // Cover art on the home page card and behind the screenshot at the top of the case.
      // Placeholders from Figma for now (src/assets/covers/).
      cover: image().optional(),
      // A different picture on the home page card only (ILP: the approved banner)
      cardCover: image().optional(),
      // A picture floating over cardCover (ILP's laptop, Figma card group at 42.4% / 11.75%, 63.6% wide)
      cardFloat: image().optional(),
      // A finished picture that fills the cover box at the top of the case, instead of
      // cover art + screenshot (Ziklo: Figma's isometric stage, Dec 18 2026). Alt: coverShotAlt.
      coverArt: image().optional(),
      // Screenshots laid out on a tilted (isometric) plane over the lilac grain, drifting slowly,
      // (Ziklo, SmartOpt, Qmatic, Länsförsäkringar, Dec 18 2026). Up to 4. Alt: coverShotAlt.
      coverStack: z.array(image()).max(4).optional(),
      // A small badge on the home page card's picture (ILP: "recommended case study")
      cardBadge: z.string().optional(),
      // The screenshot laid over the cover art at the top of the case
      coverShot: image().optional(),
      coverShotAlt: z.string().optional(),
      // Case page title, when it differs from the card title
      pageTitle: z.string().optional(),
      // Home page card: one line under the title, and the method tags under that
      cardText: z.string().optional(),
      cardTags: z.array(z.string()).default([]),
      // Filter chips on the home page this case shows up under
      filters: z
        .array(z.enum(['Workflow mapping', 'Design systems', 'Product ownership', 'Adoption & onboarding']))
        .default([]),
      // Problem / design intent / outcome next to the cover art ("side") or in a row under it
      glance: z.enum(['side', 'row']).default('side'),
      // Up to three pictures laid over the liquid background on the home page card (the first
      // one gets heroAlt); spots without a picture show an empty frame. `cardImages: []` gives
      // three empty frames. Left out, the card shows the hero picture.
      cardImages: z.array(image()).max(3).optional(),
      // The liquid background behind the home page card; without it, the shared gradient
      cardBackground: image().optional(),
      // Small round company logo next to the client name on the home page card (square works best)
      logo: image().optional(),
      heroAlt: z.string(),
      // Optional video in place of the hero picture in the case page's summary bento (files in
      // public/). The hero picture is still used for link previews (og:image).
      heroVideo: z
        .object({ src: z.string(), poster: z.string(), label: z.string(), note: z.string().optional() })
        .optional(),
      tldr: z.object({
        company: z.string(),
        role: z.string(),
        timeline: z.string().optional(),
        team: z.string().optional(),
        // Who Malin worked with and for (kept in the content, not shown in the summary bento)
        stakeholders: z.array(z.string()).default([]),
        // The summary bento follows a case study template: brief, problem, design intent and
        // outcome (result); the insight closes the case page. Without a brief the bento shows
        // the purpose; without a design intent, "What I did".
        brief: z.string().optional(),
        problem: z.string(),
        insight: z.string().optional(),
        designIntent: z.string().optional(),
        whatIDid: z.string(),
        result: z.string().optional(),
      }),
      process: z.array(z.string()).optional(),
      links: z.array(z.object({ label: z.string(), url: z.string().url().or(z.literal('')) })).default([]),
    }),
});

// Home page, profile and CV copy.
const site = defineCollection({
  loader: glob({ base: './src/content/site', pattern: '*.md' }),
  schema: ({ image }) =>
    z.object({
    name: z.string().optional(),
    title: z.string().optional(),
    description: z.string().optional(),
    positioning: z.string().optional(),
    // A phrase in the positioning line that visitors can click to see other things you
    // design for, one at a time
    positioningCycle: z.object({ phrase: z.string(), options: z.array(z.string()) }).optional(),
    email: z.string().email().optional(),
    phone: z.string().optional(),
    linkedin: z.string().url().optional(),
    city: z.string().optional(),
    experience: z
      .array(z.object({ role: z.string(), org: z.string(), years: z.string(), work: z.array(z.string()).default([]) }))
      .optional(),
    comingSoon: z
      .array(
        z.object({
          client: z.string(),
          summary: z.string(),
          note: z.string(),
          roles: z.array(z.string()).default([]),
          company: z.string().optional(),
          purpose: z.string().optional(),
        }),
      )
      .optional(),
    testimonials: z.array(z.object({ text: z.string(), name: z.string(), title: z.string() })).default([]),
    // Home page: companies Malin has worked with or for, in a scrolling strip. Logos are white
    // on transparent. Without a logo, the name is shown on its own; with a logo that is just a
    // mark (no name in it), the name is shown next to it unless logoOnly is true.
    companies: z
      .array(z.object({
          name: z.string(),
          logo: image().optional(),
          logoOnly: z.boolean().default(false),
          // Logo height in px, for logos that need more room (e.g. two lines of text)
          logoHeight: z.number().optional(),
        }))
      .default([]),
    beyondWork: z.string().optional(),
    // Portfolio 2.0 resume overlay (cv.md)
    resume: z
      .object({
        role: z.string(),
        intro: z.string(),
        jobs: z.array(z.object({ org: z.string(), role: z.string(), years: z.string(), text: z.array(z.string()) })),
        education: z.object({ degree: z.string(), school: z.string(), years: z.string() }),
        skills: z.array(z.string()),
        tools: z.string(),
        languages: z.array(z.string()),
        beyondWork: z.array(z.object({ title: z.string().optional(), text: z.string() })),
      })
      .optional(),
    practice: z
      .object({
        hidden: z.boolean().default(false),
        title: z.string(),
        lead: z.string().optional(),
        stages: z.array(z.object({ title: z.string(), text: z.string(), points: z.array(z.string()).default([]) })),
      })
      .optional(),
    // Home page: connect-the-dots game, from first idea to shipped product (up to 6 steps)
    journey: z
      .object({
        hidden: z.boolean().default(false),
        title: z.string(),
        steps: z.array(z.object({ title: z.string(), text: z.string() })),
      })
      .optional(),
    // Home page: cut-out photo over the hero. Put the file next to home.md.
    photo: image().optional(),
    photoAlt: z.string().optional(),
  }),
});

export const collections = { work, site };
