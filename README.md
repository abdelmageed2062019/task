# Security System Bundle Builder

A single-page React app for configuring a security system bundle — choose cameras, a plan, sensors, and accessories, then review and save.

## Getting started

```bash
npm install
npm run dev
```

Open the URL printed in the terminal (default `http://localhost:5173`).

## Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Type-check (`tsc -b`) + production build (`vite build`) |
| `npm run preview` | Serve production build locally |
| `npm run lint` | Run ESLint (flat config) |

## Decisions & tradeoffs

- **Single-open accordion changed to multi-open** late in development. The state type changes from `openStep: StepId` to `openSteps: StepId[]` and a `migrateState` function handles old localStorage data.
- **Persistence is automatic.** Every state change writes to `localStorage` under `bundle-builder-state`. No explicit save button needed, but a "Save my system for later" button stamps a `savedAt` timestamp for user feedback.
- **No test framework.** The project has no test infrastructure. All verification is manual via `npm run build`.
- **Font:** Gilroy (Light 300 only) loaded from CDN. Heavier weights faux-render in the browser.
- **Tailwind v4** uses `@import "tailwindcss"` and `@theme` blocks — no `tailwind.config.*` file.
- **Brand color** (`#4E2FD2`) defined as `--color-brand` in the `@theme` block and reused throughout.

## Unfinished

- No server-side persistence or authentication.
- Multi-open accordion was not part of the original design; the "Expand all / Collapse all" UI was removed but the `setOpenSteps` context function remains wired (unused) in case it's needed later.
