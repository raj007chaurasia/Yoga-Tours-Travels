# Design System Rules

## Brand Feel

The site should feel like a premium yoga and wellness travel brand: peaceful, grounded, warm, and polished. It should not feel like a generic hotel template, a SaaS dashboard, or a neon adventure travel page.

## Color Tokens

Use the tokens already defined in `src/index.css`:

- Primary teal: `primary`, `primary-light`, `primary-dark`
- Copper accent: `accent`, `accent-light`, `accent-dark`
- Warm neutrals: `cream`, `ivory`, `sand`, `sand-light`
- Text/dark surfaces: `charcoal`, `charcoal-light`
- Nature support: `sage`, `sage-light`

Preferred combinations:

- Light sections: `bg-cream` or `bg-ivory`, `text-charcoal`, accents in `text-primary` and `text-accent`.
- Dark sections: `bg-charcoal`, white text with opacity levels, copper accents.
- CTA sections: dark teal/charcoal gradient with subtle accent glow.
- Cards: white on light sections; translucent white borders on dark sections.

Avoid:

- Large new palettes.
- Strong purple/blue gradients.
- Flat black/white blocks without the warm neutral system.
- Random hex values when an existing token works.

## Typography

- Page and section headings: `font-heading`, bold, tight leading.
- Eyebrow labels: `font-alt`, uppercase, high tracking, `text-xs sm:text-sm`.
- Body copy: normal body font, relaxed line-height, usually `text-charcoal-light` or `text-white/40` to `text-white/80`.
- Do not use viewport-based font sizing. Use Tailwind responsive breakpoints.

Common heading pattern:

```jsx
<span className="text-accent font-alt font-medium uppercase tracking-[0.25em] text-xs sm:text-sm">
  Eyebrow
</span>
<h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-charcoal font-bold mt-2.5">
  Section <span className="text-primary">Highlight</span>
</h2>
<div className="section-divider mx-auto mt-4" />
```

## Spacing And Layout

- Section padding: `py-16 sm:py-20 lg:py-24` for standard sections; `lg:py-28` for bigger storytelling sections.
- Container: `max-w-7xl mx-auto px-4 sm:px-6`.
- Card grids: mobile first, then `sm:grid-cols-2`, then `lg:grid-cols-3` or `lg:grid-cols-4`.
- Use stable image heights such as `h-44 sm:h-52 lg:h-56`, `h-56 sm:h-64`, or fixed auto rows for gallery grids.
- Use `relative overflow-hidden` on visual sections with subtle decorative layers.

## Cards

Light card baseline:

```jsx
className="bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-500 group"
```

Dark card baseline:

```jsx
className="group relative rounded-2xl sm:rounded-3xl border border-white/[0.06] bg-white/[0.03] hover:bg-white/[0.06] p-5 sm:p-6 transition-all duration-500 overflow-hidden"
```

Image cards should include:

- `overflow-hidden`
- `object-cover`
- `loading="lazy"`
- hover scale around `group-hover:scale-105` or `group-hover:scale-110`
- subtle gradient overlay when text or badges sit on the image

## Motion

Use one of these spring configs unless a component already defines its own:

```jsx
const smooth = { type: 'spring', stiffness: 60, damping: 18 };
const softSmooth = { type: 'spring', stiffness: 50, damping: 16 };
```

Entrance pattern:

```jsx
initial={{ opacity: 0, y: 25 }}
whileInView={{ opacity: 1, y: 0 }}
viewport={{ once: true, margin: '-60px' }}
transition={{ ...smooth }}
```

Hover pattern:

```jsx
whileHover={{ y: -6 }}
whileTap={{ scale: 0.98 }}
```

Keep animation subtle. Use blur/scale transitions only for special focus changes such as carousels or lightboxes.

## Icons

- Use `react-icons` already installed.
- Prefer `Gi*` icons for yoga, wellness, nature, retreat, and spiritual concepts.
- Prefer `Hi*` icons for UI actions like arrows, menu, close, clock, location, mail, phone.
- Keep icons inside stable square containers: `w-12 h-12`, `w-14 h-14`, or `w-9 h-9`.

