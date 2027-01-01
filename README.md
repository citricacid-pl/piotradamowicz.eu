# piotradamowicz.eu

Personal website built with [React](https://react.dev) and [Vite](https://vite.dev).

Requires Node.js 22.22+.

## Scripts

- `npm start` (or `npm run dev`) – development server at http://localhost:3000
- `npm run build` – production build into the `build` folder, with every page prerendered to its own `index.html`
- `npm run preview` – serve the production build locally
- `npm test` – run tests with Vitest
- `npm run typecheck` – check types with TypeScript
- `npm run release:check` – show what is on `development` but not yet released to `master`
- `npm run check` – type check, tests and build at the same time
- `npm run cleanup` – delete merged branches locally and on GitHub (`-- --dry-run` only lists them)

## Visit statistics

Page visits are counted with [GoatCounter](https://www.goatcounter.com) (no cookies, no consent banner). The count endpoint comes from `VITE_GOATCOUNTER_URL` during the build: from `.env.local` locally (see `.env.example`), and from a repository variable of the same name in the deployment. Without it nothing is sent. GoatCounter ignores `localhost`.

## Deployment

The site is static. After `npm run build`, upload the contents of the `build` folder to the server.
