# piotradamowicz.eu

Personal website of Piotr Adamowicz in a synthwave style. Talk to Piotr in Polish. Everything that lands on GitHub is in English: code, comments, documents, commits, branches, pull requests. The only exception is the Polish version of the site itself (`content/pl`, the `pl` texts in `src/i18n.ts`, Polish addresses).

## Specification

Read [docs/spec.md](docs/spec.md) before working on the look, scenes, content or routing. Parts marked **Decision** are agreed with Piotr: do not change them without his consent. When Piotr changes a decision, update the spec in the same change as the code.

The spec describes the target site. The code already has the PL/EN routes, prerendering and content loading, and the home page has its target scene with the intro and the HUD. Flights between the home page and the sections work too. All sections have their target scenes with entrance animations. Only the error page keeps the earlier look.

## Scene graphics

The visual reference is in Claude Design: https://claude.ai/artifact/1TCrSMLRHypP84p3331MnP (private, needs Piotr's account; if you cannot open it, say so instead of guessing the look). The boards are the files `project/<name>.dc.html`:

| Part | Boards |
| --- | --- |
| Current site | `Main` |
| Home page | `Scena-1a-Wlot`, `Scena-1b-HUD` |
| Entrances to sections | `Scena-2a-Szkola`, `Scena-3a-Klub`, `Scena-4a-Budowa`, `Scena-5a-Dzielnica` |
| Section scenes | `Scena-2-Learning`, `Scena-3-Muzyka`, `Scena-4-Projekty`, `Scena-5-Kontakt` |
| Phone | `Telefon-HUD`, `Telefon-Learning`, `Telefon-Muzyka`, `Telefon-Projekty`, `Telefon-Kontakt` |
| Shared elements | `Motocyklista`, `Motocyklista-bok`, `Krajobraz` |

## Stack and commands

Vite, React 19, TypeScript, styled-components, React Router, Vitest.

- `npm run dev`: development server, http://localhost:3000
- `npm run typecheck`: type check (`vite build` does not check types)
- `npm test -- --run`: run the tests once, without watch mode
- `npm run check`: the type check, the tests and the build at the same time
- `npm run build`: production version in the `build` folder (client build, SSR build into `node_modules/.prerender`, then `scripts/prerender.mjs`)

## Routes and content

- Section addresses are in `src/paths.ts`, routes in `src/routes.tsx`. Add a new kind of subpage to `getPaths()` in `src/entry-server.tsx` too, otherwise its HTML file will not be made.
- The address `/` picks the language with the inline script in `index.html`, which shares its storage keys with `src/language.ts`. Add a new language there too.
- Components also render in Node, so `window` and `document` are available only in effects and event handlers.
- Flights: `flightMiddleware` in `src/scenes/stage/flight.ts` holds the page change until the scene (`Stage`) covers it, and the data loads in the meantime. A phase lasts as long as its finite animations in `Stage.css` and `Home.css`, so change times only in CSS.
- The home page intro is a timeline in CSS (`Home.css` and `Stage.css`), and the state without animations is the finished HUD. "Skip" moves the clock of the animations, so after changing times update `INTRO_END` in `Home.tsx` too.
- A section's scene is a route of its own, a layout when the section has subpages (examples: `src/pages/ProjectsScene.tsx`, `src/pages/Contact.tsx`). The landing, the camera going in and the skip button are shared: `src/scenes/Arrival.tsx`. The entrance is a timeline in CSS added on top of the final state; `useEntrance` plays it only after a flight and ends it with the last finite animation. An element with `data-entrance` does not hold up flights. The scene's route has `handle.styles`, from which prerendering adds its CSS to the HTML; without it the page flashes unstyled.
- Project screenshots: `public/screenshots/*.webp`, 720 × 403, with the path in the `screenshot` field.
- The graphics in `src/scenes` come from the Claude Design boards. Change a drawing on its board first.
- A track in `music.json` needs a `url`. SoundCloud plays from it; for Bandcamp add `player`, the `src` of the iframe from "Share / Embed" (small player, 120 px high). The player loads only after a click.
- An item of `music.json` with `tracks` is an album. It has its own page, and its tracks take the year, genre and cover from it unless they have their own. Covers: `public/covers/*.webp`, 240 × 240.
- `virtual:contact` (`vite-plugins/contact.ts`) gives the links of `content/contact.json` with their QR codes, drawn during the build.
- Every page renders `<Head>` (title, description, canonical, hreflang). It also counts the visit in GoatCounter (`src/analytics.ts`), when the build has `VITE_GOATCOUNTER_URL`.
- Content: `content/<en|pl>/learning/*.md`, `content/<en|pl>/projects/*.md`, `content/<en|pl>/music.json`, and `content/contact.json` shared by both languages. The same file name (in music the same `id`) links the language versions.
- `example: true` means example content, with a visible label. Before a release ask Piotr whether such content may go to production.

## Branches and deployment

- Work on a branch made from `development` and point every pull request there (`gh pr create --base development`).
- Only a pull request from a `release/vdate` branch, made directly from `development` and without commits of its own, may go to `master`. Other changes are blocked by the `master` ruleset on GitHub and by the `release-guard` check ([workflow](.github/workflows/release-guard.yml)).
- Merge to `master` only with a merge commit. Squash and rebase break the shared history with `development`.

Release branch:

```sh
git fetch origin
release="release/v$(date +%Y-%m-%d-%H-%M)"
git switch --no-track -c "$release" origin/development
git push -u origin "$release"
gh pr create --base master
```

A merge to `master` deploys the site to production at once: the [workflow](.github/workflows/main.yml) builds it and sends `build` over SFTP (lftp) to OVH. So merge a release only with Piotr's consent. The workflow does not run the tests or the type check, so run `npm run check` locally first.

The same server has, in `www/arti`, a separate game by Piotr (piotradamowicz.eu/arti) that is not in this repo:

- Do not add `--delete` or any other cleaning of the remote folder to the upload.
- The build must not contain a folder or file named `arti` (watch out for `public/arti`).
- `public/.htaccess` (redirects to https without www) works for the game too. Check `/arti` after changing it.
- No route of the site may take `/arti`. The link to the game is a plain `<a>` with the full address, `https://piotradamowicz.eu/arti`, not a router `Link`. Project links with a full address open in a new tab.

## The repo is public

Do not store passwords, keys, private data or names of clients under confidentiality in it. The server credentials are in GitHub Secrets.
