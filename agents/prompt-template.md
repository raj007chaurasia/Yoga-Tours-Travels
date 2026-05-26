# Future AI Prompt Template

Paste this when asking an AI agent to continue the project:

```text
You are working in the Yoga Tours frontend at `frontend/`.

Before editing, read:
- `AGENTS.md`
- `agents/rules/design-system.md`
- `agents/rules/component-architecture.md`
- `agents/rules/implementation-checklist.md`
- `agents/skills/yoga-tour-frontend/SKILL.md`

Task:
[Describe the exact section, component, page behavior, or fix here.]

Rules:
- Follow the existing premium wellness travel design.
- Use existing Tailwind v4 tokens from `src/index.css`.
- Match existing Framer Motion animation patterns.
- Keep components reusable but do not over-abstract.
- Keep `App.jsx` only for section composition and Lenis setup.
- Use assets from `src/assets/`, and add new assets there if needed.
- Do not touch unrelated dirty files.
- Run `npm run build` before finishing.
```

For design-heavy tasks, ask the agent to inspect at least two similar components in `src/components/` before making changes.
