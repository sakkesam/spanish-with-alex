# Project State
- **Project:** **Spanish with Alex** — Online European Spanish tutor (UK-based, home in Murcia, 8 years' teaching, TES resource author `tes.com/teaching-resources/shop/alexvaughan11`)
- **Active Page:** Design foundation locked; ready for `/build` (shell) in a fresh chat

## Sitemap & Planned Sections
- `/` (`index.astro`): Sticky anchor nav (`#lessons`, `#how-i-teach`, `#about`, `#faq`, `#enquire`)
  - **Hero:** Clear value prop + primary enquiry CTA + credentials strip (`8 years`, UK curriculum & conversation)
  - **Lesson Tracks (`#lessons`):** GCSE / iGCSE / A Level / International A Level vs. Conversational & Travel Spanish
  - **How Alex Teaches (`#how-i-teach`):** Talk-first, active speaking method (`01`, `02`, `03`)
  - **About Alex (`#about`):** UK/Murcia story, credentials, TES teaching resources shop link
  - **FAQ (`#faq`):** Native `<details>` accordion for busy parents & adult learners
  - **Enquire (`#enquire`):** Provider-agnostic enquiry form (Formspree/Web3Forms-ready) + optional non-blocking 30s Conversational Level Check (`<dialog>` pre-filling current level)
- `/404` (`404.astro`): Minimal fallback matching site shell

## Completed Pages & Shell
- [ ] Shell & UI Primitives — `BaseLayout`, `Header`, `Footer`, `404`

## Active Page Progress
- Design foundation locked (`docs/DESIGN_SYSTEM.md`, `src/styles/tokens.css`, `src/styles/global.css`, `src/layouts/BaseLayout.astro`). Next: run `/build` for the site shell.

## Available UI Primitives (`src/components/ui/`)
- None yet

## Locked Decisions & Quirks
- Fonts: `Kiwi Maru` (max weight `500`, headings locked in `global.css`, Latin subsets only) + `Zen Maru Gothic` (Latin subsets only).
- Brand cues: Subtle *abanico* hand-fan SVG mark + TES resources shop credibility link.
- Enquiry & Quiz: Form uses semantic markup + configurable endpoint placeholder; optional 30s level check must never block parents from submitting an enquiry directly.
