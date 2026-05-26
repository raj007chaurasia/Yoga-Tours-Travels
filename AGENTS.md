# Yoga Tour Frontend Agent Rules

Use these rules before changing anything under `frontend/`.

## Project Snapshot

- App type: Vite + React 19 single-page marketing site.
- Styling: Tailwind CSS v4 tokens in `src/index.css`.
- Motion: `framer-motion` for entrance, hover, lightbox, carousel, and micro-interactions.
- Smooth scroll: `Lenis` is initialized once in `src/App.jsx`.
- Icons: `react-icons`, mainly `hi`, `gi`, `md`, and `fa`.
- Source root: `src/`.
- Existing sections live in `src/components/` and are composed in `src/App.jsx`.

## Non-Negotiable Rules

- Keep the existing visual language: premium wellness travel, calm but rich, teal/copper/sand/ivory/charcoal palette.
- Use existing theme tokens from `src/index.css` before adding hard-coded colors.
- Match existing section rhythm: `py-16 sm:py-20 lg:py-24` or `lg:py-28`, `max-w-7xl mx-auto px-4 sm:px-6`.
- Use `font-heading` for major headings, `font-alt` for labels/badges, and body font for paragraphs.
- Use `framer-motion` for new visible sections. Prefer `whileInView`, `viewport={{ once: true }}`, and the existing spring style.
- Keep content data arrays at the top of each section component unless the data becomes shared across sections.
- Keep components reusable and small. Extract a shared component only after the pattern appears in at least two places.
- Do not introduce a new styling system, UI kit, routing library, global state library, or animation library without a clear reason.
- Do not edit `node_modules`, generated build output, or unrelated dirty files.
- Before finishing frontend work, run `npm run build`. Run `npm run lint` when code changes are broad or touch hooks/state.

## Required Reading For Larger Changes

- `agents/rules/design-system.md`
- `agents/rules/component-architecture.md`
- `agents/rules/implementation-checklist.md`
- `agents/skills/yoga-tour-frontend/SKILL.md`
- `agents/prompt-template.md`
