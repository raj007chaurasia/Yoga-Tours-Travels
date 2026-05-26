---
name: yoga-tour-frontend
description: Build, extend, refactor, or review the Yoga Tours React/Vite frontend while preserving its existing premium wellness travel design system, Tailwind v4 tokens, Framer Motion patterns, reusable section/card architecture, responsive behavior, and project folder conventions. Use when working in this repository on UI sections, components, assets, styling, animation, navigation, layout consistency, or frontend build quality.
---

# Yoga Tour Frontend

## Workflow

1. Read `AGENTS.md`.
2. Read the relevant files under `agents/rules/`.
3. Inspect the closest existing component in `src/components/` before implementing.
4. Match existing design tokens from `src/index.css`.
5. Implement in the smallest reasonable scope.
6. Run `npm run build`; run `npm run lint` for broader changes.

## Design Rules

- Preserve the premium wellness travel feel: calm, warm, polished, image-led.
- Use `font-heading` for headings, `font-alt` for eyebrows/badges, body font for paragraphs.
- Use color tokens: `primary`, `accent`, `cream`, `ivory`, `charcoal`, `sage`.
- Use standard section rhythm: `py-16 sm:py-20 lg:py-24` or `lg:py-28`, with `max-w-7xl mx-auto px-4 sm:px-6`.
- Use `framer-motion` with `whileInView`, `viewport={{ once: true }}`, and spring transitions.
- Use `react-icons`: `Gi*` for wellness/nature, `Hi*` for UI controls.

## Component Rules

- Keep one section per component.
- Keep local section data arrays above the component.
- Move data to `src/data/` only when reused or large.
- Extract shared components only after repetition is real.
- Keep `App.jsx` as composition plus Lenis setup only.
- Use semantic HTML and accessible labels.

## Common Patterns

Section header:

```jsx
<motion.div
  initial={{ opacity: 0, y: 25 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, margin: '-60px' }}
  transition={{ ...smooth }}
  className="text-center mb-12 sm:mb-16"
>
  <span className="text-accent font-alt font-medium uppercase tracking-[0.25em] text-xs sm:text-sm">
    Eyebrow
  </span>
  <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-charcoal font-bold mt-2.5">
    Title <span className="text-primary">Highlight</span>
  </h2>
  <div className="section-divider mx-auto mt-4" />
</motion.div>
```

Motion config:

```jsx
const smooth = { type: 'spring', stiffness: 60, damping: 18 };
```

Image card:

```jsx
<motion.div
  initial={{ opacity: 0, y: 35 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, margin: '-40px' }}
  transition={{ ...smooth, delay: i * 0.1 }}
  whileHover={{ y: -6 }}
  className="bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-500 group"
>
  <div className="relative overflow-hidden h-44 sm:h-52 lg:h-56">
    <img src={item.img} alt={item.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-[800ms] ease-out group-hover:scale-105" />
  </div>
</motion.div>
```

## Validation

- `npm run build` is required after code changes.
- `npm run lint` is required for broad edits or hook/state changes.
- Check responsive behavior mentally from mobile first; use browser screenshots when layout is complex.

