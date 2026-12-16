# Project State
- **Project:** Spanish with Alex — Online European Spanish tutor (UK-based, Murcia home, 8 yrs teaching, TES resource author). Framework-free.
- **Active Page:** Home (`/`) — pending `/plan-page`

## Completed Pages & Shell
- [x] Shell & UI Primitives — `BaseLayout`, `Header`, `Footer`, `404`, `src/data/navigation.ts`

## Active Page Progress
1. [ ] **Plan Home Page (`/`)** — Run `/plan-page` to lock section rhythm for Hero, Lesson Tracks, How I Teach, About, FAQ, and Enquire (+ optional 30s level check)

## Available UI Primitives (`src/components/ui/`)
- `AbanicoMark`, `Button`, `Badge`, `SectionHeader`

## Locked Decisions & Quirks
- Fonts: `Kiwi Maru` (max weight `500`, locked in `global.css`) + `Zen Maru Gothic` — self-hosted Latin/Latin-Ext subsets only.
- Mobile nav: Modal `<dialog>` scroll-snap drawer (`Header.astro`) with `@property --drawer-backdrop` registered in `global.css`.
- Brand cues: Subtle *abanico* hand-fan mark + TES shop (`tes.com/teaching-resources/shop/alexvaughan11`) & Instagram (`@spanish.with.alex`).
- Enquiry & Quiz: Provider-agnostic enquiry form + optional non-blocking 30s Conversational Level Check (`<dialog>`) pre-filling current level.
- Temporary route `src/pages/styleguide.astro` exists for design preview — remove before launch.
