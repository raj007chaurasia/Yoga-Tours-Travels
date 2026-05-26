# Component Architecture Rules

## Folder Structure

Current structure:

```text
frontend/
  src/
    App.jsx
    App.css
    index.css
    main.jsx
    assets/
    components/
```

Keep this structure until complexity justifies expansion.

Recommended next structure when the app grows:

```text
src/
  assets/
  components/
    common/
      SectionHeader.jsx
      MotionCard.jsx
      CTAButton.jsx
    sections/
      DestinationsSection.jsx
      ActivitiesSection.jsx
      PackagesSection.jsx
  data/
    destinations.js
    packages.js
    testimonials.js
  lib/
    motion.js
```

Only move to this structure when at least two new sections or shared patterns are being added. Do not create empty folders.

## Section Component Pattern

Each new section should:

- Export one default React component.
- Use a stable section `id` if it is linked from navigation.
- Keep local static data above the component.
- Define a local `smooth` motion config or import it from `src/lib/motion.js` if that file exists.
- Use semantic `section`, `h2`, `p`, `a`, `button`, `ul`, and `li` where appropriate.
- Use accessible labels for icon-only buttons.

Skeleton:

```jsx
import { motion } from 'framer-motion';
import { HiOutlineArrowRight } from 'react-icons/hi';

const items = [
  { title: 'Title', desc: 'Short description' },
];

const smooth = { type: 'spring', stiffness: 60, damping: 18 };

export default function NewSection() {
  return (
    <section id="new-section" className="py-16 sm:py-20 lg:py-24 bg-cream relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* content */}
      </div>
    </section>
  );
}
```

## Data Rules

- Keep arrays near the component for one-off section content.
- Move arrays to `src/data/` when reused, large, or likely to be managed externally later.
- Use stable keys from content (`item.title`, `item.name`) instead of array index when possible.
- Keep object fields consistent across arrays: `title`, `desc`, `img`, `badge`, `duration`, `price`, `href`.

## Reusable Components

Create shared components only for repeated behavior:

- `SectionHeader`: repeated eyebrow + title + divider + optional description.
- `CTAButton`: repeated pill buttons with primary/secondary variants.
- `ImageCard`: repeated image card with overlay, badge, title, metadata.
- `MotionCard`: repeated `motion.div` with standard entrance and hover.

Do not over-abstract unique sections. This app benefits from custom composition, but repeated cards should not drift visually.

## App Composition

`src/App.jsx` should stay focused on:

- global scroll setup with Lenis
- importing sections
- ordering the page

Avoid putting section data, layout logic, or UI fragments inside `App.jsx`.

## State Rules

- Use local `useState` for UI state such as filters, mobile menu, carousels, and lightboxes.
- Use `useEffect` cleanup for timers, resize listeners, and scroll listeners.
- Avoid global state unless real cross-section state appears.
- Keep timers slow and calm. Existing carousel interval is `6000ms`.

## Accessibility

- Every image needs useful `alt` text.
- Icon-only buttons need `aria-label`.
- Buttons that navigate should usually be links (`a href="#section"`).
- Interactive cards need clear click targets; avoid putting a button inside another clickable card.
- Preserve focus styles from `src/index.css`.

