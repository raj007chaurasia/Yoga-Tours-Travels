# Implementation Checklist

Use this checklist before and after every meaningful frontend change.

## Before Editing

- Read `src/index.css` for available tokens before adding colors or animation utilities.
- Read nearby components that already solve a similar UI pattern.
- Check `git status --short` from `frontend/` and avoid unrelated dirty files.
- Decide whether the change is a one-off section or deserves a reusable component.

## While Editing

- Keep imports ordered: React hooks, libraries, icons, assets, local files.
- Prefer `const data = [...]` above the component.
- Use `motion` entrance animations on section headers and cards.
- Use responsive Tailwind classes from mobile up.
- Keep text short enough to fit on mobile. Use `line-clamp-*` only when truncation is acceptable.
- Use existing tokens: `primary`, `accent`, `cream`, `ivory`, `charcoal`, `sage`.
- Add new assets to `src/assets/` and import them from components.
- Use `loading="lazy"` for non-hero images.
- Use `href="#..."` ids that match `Navbar.jsx`.

## Before Finishing

- Run `npm run build`.
- Run `npm run lint` if React hooks, state, shared architecture, or many files changed.
- Check mobile classes for every new grid/card/text block.
- Confirm no horizontal overflow is introduced.
- Confirm dark-section text contrast is readable.
- Confirm new nav links match section ids.
- Do not leave placeholder copy like lorem ipsum.

## Things To Avoid

- Adding CSS modules, styled-components, Bootstrap, MUI, or another UI kit.
- Replacing Tailwind classes with broad custom CSS.
- Using random one-off box shadows and gradients when existing patterns fit.
- Overusing glassmorphism on light sections.
- Making every section a floating card.
- Adding heavy animation that distracts from calm wellness positioning.
- Editing package dependencies without a direct need.

