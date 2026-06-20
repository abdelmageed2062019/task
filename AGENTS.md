# AGENTS.md

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Start Vite dev server |
| `npm run build` | `tsc -b && vite build` (typecheck, then bundle) |
| `npm run lint` | `eslint .` (flat config) |
| `npm run preview` | Serve production build locally |

Always run `build` before committing — it runs `tsc -b` which checks the full project including both tsconfig refs (app + node).

## TypeScript quirks

- `verbatimModuleSyntax: true` — use `import type` for type-only imports
- `erasableSyntaxOnly: true` — no enums, no namespaces, no `parameter properties`
- `noUnusedLocals` and `noUnusedParameters` are on
- Tsconfig has project references: `tsconfig.app.json` (`src/`) and `tsconfig.node.json` (`vite.config.ts`). `tsc -b` builds both.

## Tailwind v4

- Uses `@import "tailwindcss"` (not `@tailwind` directives) via `@tailwindcss/vite` plugin in `vite.config.ts`
- Custom theme values go in `@theme` blocks (`src/index.css`)
- No `tailwind.config.*` file

## Project architecture

Single-page React app — no router. Entrypoint: `src/main.tsx` → `<BundleProvider>` → `<App>`.

- **State**: `BundleContext` persists to `localStorage` under key `bundle-builder-state`
- **Product data**: `src/data/products.json` (static JSON) and `src/data/plans.ts`
- **Types**: `src/types/product.ts`, `src/types/plan.ts`, `src/types/bundle.ts`
- **Selectors (derived state)**: `src/utils/selectors.ts`
- **Components**: `builder/` (accordion steps), `review/` (order summary), `ui/` (shared primitives)

Steps: `cameras` → `plan` → `sensors` → `accessories`

## Font: Gilroy

Custom font loaded in `src/index.css`. Two weights available via CDN:
- **300** (Light) — the only weight loaded

`--font-sans` is overridden to `"Gilroy", sans-serif` so all text uses it by default. Weights like `font-normal` (400) and `font-semibold` (600) will faux-render.

## No tests

This project has no test framework, no test files, and no test script. Do not look for or run tests.

## ESLint

Uses flat config (`eslint.config.js`). Configures `typescript-eslint` recommended, `react-hooks`, and `react-refresh` plugins.
