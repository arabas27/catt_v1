<!-- .github/copilot-instructions.md -->

# Repo-focused instructions for AI coding agents

This file gives concise, actionable guidance for AI assistants working in this repository so they can be productive immediately.

- Project type: React + React Router full-stack template (server + client) using Vite and TypeScript. Server-side rendering (SSR) is enabled by default.
- Key entry files/directories:
  - `package.json` — primary scripts and dependencies (dev/build/start/typecheck).
  - `vite.config.ts` — Vite plugins: `@react-router/dev/vite`, Tailwind plugin, `vite-tsconfig-paths`.
  - `react-router.config.ts` — route config; routes are registered here (uses `index("routes/..")`).
  - `app/` — application source. Notable files:
    - `app/root.tsx` — global layout, `links`, `ErrorBoundary`, `Layout` + `Outlet` pattern.
    - `app/routes.ts` and `app/routes/*.tsx` — route module files (e.g. `routes/home.tsx`).
  - `tsconfig.json` — TypeScript config; path alias `~/*` -> `./app/*` and `strict: true`.

What you must know (concise):

- Scripts to run (from repo root):
  - `npm install` — install deps.
  - `npm run dev` — starts the React Router dev server with HMR (development iteration).
  - `npm run build` — runs `react-router build`, produces `build/client` and `build/server` outputs.
  - `npm run start` — runs `react-router-serve ./build/server/index.js` to serve the production build.
  - `npm run typecheck` — runs `react-router typegen && tsc`. `react-router typegen` generates the route `+types` used by route modules.

- Routing and file conventions:
  - Routes are defined as files under `app/routes/`. Each route module exports `meta`, default component, and (optionally) loaders/actions.
  - `react-router.config.ts` registers the route modules using `index("routes/<name>.tsx")` style. When adding routes, update this file or follow the same registration pattern.
  - Route modules often import generated types from `./+types/<route>` — these are produced by `react-router typegen` (run via `npm run typecheck`).

- Important patterns in `app/root.tsx` (copy these when adding global behaviors):
  - Export `links` to add `<link>` tags (fonts, preconnect).
  - Default export returns `<Outlet />` (root-level route host).
  - Export `ErrorBoundary` to render route errors (uses `isRouteErrorResponse` check). Follow the same shape for new route-level boundaries.

- TypeScript & imports:
  - `tsconfig.json` defines `~/*` mapping to `app/*`. Use imports like `import X from "~/components/X"` when referencing code under `app/`.
  - `strict` mode is enabled; prefer explicit types in public module signatures.

- Styling & assets:
  - Tailwind CSS is configured via `@tailwindcss/vite` plugin and `app/app.css` is imported from `app/root.tsx`.

- SSR / runtime considerations:
  - SSR is enabled (`react-router.config.ts` exports `ssr: true`). Code must be isomorphic (guard browser-only APIs behind checks or `import.meta.env.SSR`).
  - Build output expectation: `build/client/` (static) and `build/server/index.js` (server). Dockerfile in repo can be used to containerize the `npm run build` output.

Examples (copy/paste patterns):

- Add a new route `features`: create `app/routes/features.tsx` with default export and optional `meta` and then add `index("routes/features.tsx")` in `react-router.config.ts`.

- Run typegen before relying on `+types`: `npm run typecheck` (this runs `react-router typegen && tsc`).

Notes & constraints (discovered, not aspirational):

- There are no test files or test runner configured in the repo — do not add test assumptions without adding config.
- Use `react-router` dev plugins and commands instead of plain `vite` commands for dev/build flows — the project relies on the `@react-router/dev` toolchain.

If anything in this file is unclear or you want more examples (e.g., typical loaders/actions, common SSR pitfalls in this app), tell me which area to expand and I will iterate.
