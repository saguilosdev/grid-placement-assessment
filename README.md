# Grid Placement Visualizer

A small React + Vite + Material UI app that visualizes the placement and direction of an object on a 5x5 grid.
It also includes Storybook stories, unit tests (Vitest), Cypress e2e + component tests, bundle analysis,
Sentry-ready telemetry hooks, theming tokens and a dark mode toggle, and a production-ready Dockerfile.

## Tech stack

- React 18 + TypeScript
- Vite (dev server + build)
- Material UI v6 (MUI)
- Storybook 8 (`@storybook/react-vite`)
- Vitest + Testing Library
- Cypress (e2e + component testing)
- Sentry wiring (`@sentry/react` + `@sentry/vite-plugin`)
- Bundle analysis (rollup-plugin-visualizer) and size budgets (size-limit)
- Docker + Nginx for production

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Scripts

- `npm run dev` – start Vite dev server
- `npm run build` – production build
- `npm run preview` – preview production build locally
- `npm test` – run Vitest unit tests
- `npm run test:watch` – Vitest in watch mode
- `npm run storybook` – run Storybook at http://localhost:6006
- `npm run build-storybook` – build static Storybook
- `npm run cy:open` – open Cypress e2e runner
- `npm run cy:run` – run Cypress e2e tests headless
- `npm run cy:open:ct` – open Cypress component test runner
- `npm run cy:run:ct` – run Cypress component tests headless
- `npm run analyze` – build with bundle visualizer (output: dist/bundle-analysis.html)
- `npm run size` – run size-limit bundle budget check

## Sentry

To enable Sentry:

1. Create a Sentry project and obtain a DSN.
2. Create `.env` at project root with:

```env
VITE_SENTRY_DSN=your-dsn-here
SENTRY_AUTH_TOKEN=your-auth-token
SENTRY_ORG=your-org
SENTRY_PROJECT=grid-app
```

Without these values, Sentry is effectively disabled.

## Docker

Build and run production image:

```bash
docker build -t grid-placement-app .
docker run -p 8080:80 grid-placement-app
```

Then open http://localhost:8080

## Notes

- Bottom-left of the grid is (0,0) (South West); top-right is (4,4).
- The object is rendered with a navigation icon rotated according to direction.
- Invalid input is handled gracefully and shown as an error message in the UI.
