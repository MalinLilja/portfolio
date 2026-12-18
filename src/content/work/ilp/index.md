---
# Built from the slides ILP approved in writing (ILP case.pptx, October 2026) and Malin's
# ILP story (her Eversports call prep, November 2026), which she confirmed is approved.
title: Planning platform for VFX
client: ILP VFX
order: 0
# Portfolio 2.0 (from the Figma design)
cover: ../../../assets/covers/ilp.jpg
cardCover: ./ilp-banner.webp
# The laptop from Figma's card, floating over the banner
cardFloat: ./ilp-card-laptop.webp
cardBadge: recommended case study
pageTitle: Resource planning platform for VFX production
cardText: A modular planning platform for studio teams, starting with skill mapping and growing into crewing and bid comparison.
cardTags: [Service blueprinting, IA, 0→1, shadcn-based design system, usability testing, adoption-first rollout]
filters: [Workflow mapping, Design systems, Adoption & onboarding]
glance: side
accent: ilp
summary: Planning platform for VFX, from research to live product.
description: How Malin Lilja designed a planning platform that brings crewing and bidding together at ILP VFX, replacing a legacy system and disconnected spreadsheets.
tags: [Product design, UX design]
# Badges on the home page card: your role on the project
roles: [Senior UX designer, Design lead]
# Big tile in the summary bento: why the project existed (from the slides)
purpose: "Bring crewing and bidding into one planning platform, replacing a legacy system and disconnected spreadsheets."
hero: ./all-crews.webp
cardBackground: ./card-background.webp
# Card pictures: the approved All crews view, plus a crew detail view and the ILP banner
# (both approved by ILP in writing, October 2026)
cardImages:
  - ./all-crews.webp
  - ./crew-detail.webp
  - ./ilp-banner.webp
logo: ./logo.png
# The crewing pilot recording (names blurred, address bar cropped) replaces the picture in the summary bento
heroVideo:
  src: /work/ilp/crewing-pilot.mp4
  poster: /work/ilp/crewing-pilot.jpg
  label: "Screen recording of crewing in the pilot: a timeline of shows with their crew slots, a slot opened to see its assignment and matching artists, then filtering by discipline and grouping people. Names are blurred."
  note: "*I know it's a little jumpy. I tried my best to mask sensitive information"
heroAlt: A dark timeline view of all crews, with shows as coloured bars from April 2026 to February 2027, FX supervisor slots under each show, and a list of people below. Names are masked.
tldr:
  company: ILP VFX, one of Scandinavia's largest VFX and animation studios (200+ people)
  role: Senior UX Designer
  timeline: 2025–present
  # "3 designers" confirmed by Malin, December 2026
  team: "A product manager and 3–4 developers. I also set direction for a team of 3 designers across ILP's internal tools."
  # Stakeholders tile in the summary bento (from the slides)
  stakeholders: [Executive producers, Crewing managers, Talent managers, Producers]
  # problem, whatIDid and result: drafts by Claude from the slides, rewrite freely
  # DRAFTS by Claude from the case text (brief, insight, designIntent): rewrite freely
  # From Malin's restructured draft ("ILP VFX case, restructured draft", December 2026)
  brief: "I led design for a new planning platform at ILP, one of Scandinavia's largest VFX studios. Instead of rebuilding the legacy system in one go, I guided the team to start where adoption would come fastest and where we could start to collect feedback. I initially joined the project as a consultant and was later employed."
  # DRAFT by Claude from "The problem" section below: rewrite freely
  problem: "The studio's legacy system had become the answer to everything, from time off and who was on each show to finances. As the studio grew, each role kept its own picture of the plan, no one could trace what had changed or which scenarios were possible, and it all relied on a few people knowing how to handle it."
  # DRAFT lesson from the restructured draft, marked [check] there: rewrite in your own words
  insight: "The scope changed often, so it was hard to know what quality to design for. Next time I'd agree on a quality level for each module with the PM up front, like pilot quality for learning and production quality once adoption is proven. That would save us from polishing things that were about to change."
  # Malin's design intent, tightened by Claude: rewrite freely
  designIntent: "Break the big system into modules we could ship and validate with users one at a time: people and skills, bid import, then drafting and assigning key artists, building towards the studio's full planning. A living service blueprint and a shadcn-based design system kept the team aligned and let us focus on flows rather than component details."
  whatIDid: Collected the user research in a living service blueprint, designed the modules with the product manager and developers, and built a design system based on shadcn.
  result: "The skill-mapping spreadsheet is retired and double entry is reduced: talent managers now map skills in the tool for 3 studios, around 200 artists. Crewing is live as a pilot with the 4-person crewing team and production management. Bids can be imported and compared with the crew plan, where before this meant manual cross-checking across spreadsheets."
links: []
---

<!-- Malin's restructured draft ("ILP VFX case, restructured draft", December 2026): reordered around
     three decisions. Lines marked [check] in that draft are kept as DRAFTS: rewrite freely.
     Gaps in [brackets] are hidden until Malin fills them in. -->

## The VFX business problem

A VFX studio wins work through bids, then staffs each show for months. Profit comes down to two things: staying within the bid hours and keeping everyone booked.

At ILP, all of that ran on a legacy system that had become the answer to everything, plus spreadsheets that didn't talk to each other. A few people kept it alive. If one of them was away for a few weeks, salaries couldn't be paid out correctly. Crewing managers, talent managers and producers each kept their own picture of the plan.

We were a new team with a new product and no backlog. Everything was connected, and we couldn't build it all at once. So I mapped how it all connects, from forecast to bid to staffing to reporting, in a living [service blueprint](https://www.nngroup.com/articles/service-blueprints-definition/).

![Two service blueprints: an early one with the planning process in swimlanes, and a fuller one with phases from day-to-day operations through bidding, assignments and the production plan.](./service-blueprint.webp "The living service blueprint, with the yellow areas identifying what to build.")

## The calls I made

### Everything was connected. So I started with something we could change

<!-- DRAFT: check whether a bigger first release, like crewing or finance, was actually on the table. -->
The most visible pain was in crewing and finances, and that's where management wanted results. To get the whole picture, we needed **everything** in place first, as the finances heavily depended on having access to the most recent information. I argued for skill mapping instead, as the first step for the platform. It removed double entry, people could use it right away, and it would give us feedback fast. It also mattered because the rest of the planning depended on it.

I pitched it to our product manager, and we cut it down to an MVP together. **What we gave up:** an early win for management. **What we got:** a foundation the rest could build on, plus real users a few months after the team was finalized.

![A focused part of the service blueprint in four lanes: bidding, planning, crewing and people. Updating the bid leads to planning the project needs, drafting a core team, drafting a crew and suggesting a crew. Skill mapping, in the people lane, feeds drafting a crew. Skill mapping, drafting a crew and suggesting a crew are highlighted as what to build first.](./blueprint-focus-light.png "From the blueprint: what to build first") ![Presentation slides about the MVP's skill mapping, showing a table of artists with seniority, disciplines and skills.](./skill-mapping.webp "Skill mapping: assigning seniority, discipline and skills")

### Adoption first, polish later

Inspired by Google's HEART framework, we made adoption the only goal at first. The signal was simple: talent managers using the tool instead of Google Sheets.

When we moved on to crewing, the users were more critical and the stakes were higher. So I widened the goals to retention, happiness and task success too. **What we gave up:** polish and satisfaction scores in the first module, on purpose.

![The HEART goals as a table, for skill mapping and crewing. Adoption, the first goal, is highlighted: talent managers use the tool instead of Google Sheets; for crewing, they choose the tool over Miro for planning key skills. Retention for skill mapping: use spreads among them, and the quarterly assessment moves over to the tool; for crewing, they keep using it after the pilot. Crewing also has happiness: the tone in our regular feedback sessions; and task success: fewer clicks and manual inputs, and less time to prepare the plan. Engagement has no goal.](./heart-goals-light.png "The HEART goals, with adoption first")

### Continuous improvements

Usability tests showed that crewing managers look at about 20 artists at once. Our components were too roomy for that. I suggested a compact mode for daily work and a roomier one for presenting in meetings, both built into our shadcn-based design system along with light and dark mode.

**What we gave up:** one simple layout, in exchange for two density modes to maintain. It was worth it because the tool is used all day and our token-based design system made it maintainable.

![A show's crew on a timeline with a side panel for one Production Manager slot: its timespans, comments, the assigned person and matching artists. Names are masked.](./crew-detail.webp "Shipped: a show's crew, with one slot open for assignment")

## What happened

The spreadsheet is gone, crewing is in pilot, and users save their own filters and views, plan key skills and compare imported bids with the crew plan. We worked in two-week cycles. I used [Umami](https://umami.is/) to see what people did and usability tests to understand why, then turned both into the next sprint's priorities, keeping close contact with our primary users and stakeholders.

*I can't show more of the live product because its screens hold real financial, personal and planning data.*

Alongside it, I designed concept prototypes for the modules further ahead, like the forecast, all shows and the bid summary. I often start with pen and paper, to work out what a view needs to do before I open Figma.

<!-- carousel: Sketch and concept prototypes -->
![A pen sketch in a notebook: a list on the left and a timeline in the middle, where new requests are marked "New!", a "Live" label at the top, and a button at the bottom to review and publish. A note says to only publish things that need review.](./sketch-review-publish.webp "Pen and paper first: reviewing requests before publishing") ![Concept prototype of crewing per discipline: each person's availability and booked days per day, with time off and the shows they're booked on.](./concept-crewing.webp "Concept prototype: crewing per discipline") ![Concept prototype of the forecast: a stacked chart of capacity per show over the coming weeks, above people needed and available per discipline.](./concept-forecast.webp "Concept prototype: forecast") ![Concept prototype of the people list: a recruitment chart above a table of artists with role, discipline, current show and who they report to.](./concept-people.webp "Concept prototype: people") ![Concept prototype of a show's crew on a timeline, grouped by discipline, with unassigned slots and requests.](./concept-crew.webp "Concept prototype: a show's crew") ![Concept prototype of all shows: each show as a card with its status, dates, potential revenue and crew days as progress bars, a sailing gauge from rough seas to smooth sailing, and its project margin against target. Revenue figures are masked.](./concept-shows.webp "Concept prototype: all shows") ![Concept prototype of a bid summary: total potential revenue per bid version as a bar chart, tracking and speculative revenue, and bid and crew days over time as line charts. Revenue figures are examples.](./concept-bid.webp "Concept prototype: bid summary")

**Beyond the screens and UX/UI design, I also**

- set up the user feedback and acceptance process with my product manager
- recorded design walkthroughs so developers could give feedback when it suited them
- built the shadcn-based design system, including light and dark mode

> Start small where the value is biggest, and let the adoption show the way.
