# piotradamowicz.eu

Osobista strona Piotra Adamowicza w stylu synthwave. Z Piotrem rozmawiaj po polsku.

## Specyfikacja

Przed pracą nad wyglądem, scenami, treścią lub routingiem przeczytaj [docs/spec.md](docs/spec.md). Fragmenty oznaczone **Decyzja** są ustalone z Piotrem: nie zmieniaj ich bez jego zgody. Gdy Piotr zmieni ustalenie, popraw spec w tej samej zmianie co kod.

Spec opisuje stronę docelową. W kodzie są już trasy PL/EN, prerendering i wczytywanie treści, a strona główna ma docelową scenę z intro i HUD. Działają też loty między stroną główną a działami. Projekty mają docelową scenę z animacją wejścia. Nauka, Muzyka i Kontakt to nadal zwykłe listy we wcześniejszym wyglądzie (`SectionLayout`), bez własnych scen.

## Grafika scen

Wzór wizualny jest w Claude Design: https://claude.ai/artifact/1TCrSMLRHypP84p3331MnP (prywatny, wymaga konta Piotra; jeśli nie możesz go otworzyć, powiedz o tym, zamiast zgadywać wygląd). Plansze to pliki `project/<nazwa>.dc.html`:

| Część | Plansze |
| --- | --- |
| Obecna strona | `Main` |
| Strona główna | `Scena-1a-Wlot`, `Scena-1b-HUD` |
| Wejścia do działów | `Scena-2a-Szkola`, `Scena-3a-Klub`, `Scena-4a-Budowa`, `Scena-5a-Dzielnica` |
| Sceny działów | `Scena-2-Learning`, `Scena-3-Muzyka`, `Scena-4-Projekty`, `Scena-5-Kontakt` |
| Telefon | `Telefon-HUD`, `Telefon-Learning`, `Telefon-Muzyka`, `Telefon-Projekty`, `Telefon-Kontakt` |
| Wspólne elementy | `Motocyklista`, `Motocyklista-bok`, `Krajobraz` |

## Stack i komendy

Vite, React 19, TypeScript, styled-components, React Router, Vitest.

- `npm run dev`: serwer deweloperski, http://localhost:3000
- `npm run typecheck`: sprawdzenie typów (`vite build` ich nie sprawdza)
- `npm test -- --run`: testy jednorazowo, bez trybu watch
- `npm run build`: wersja produkcyjna w katalogu `build` (build klienta, build SSR do `node_modules/.prerender`, potem `scripts/prerender.mjs`)

## Trasy i treści

- Adresy działów są w `src/paths.ts`, trasy w `src/routes.tsx`. Nowy rodzaj podstrony dopisz też do `getPaths()` w `src/entry-server.tsx`, inaczej nie powstanie jej plik HTML.
- Komponenty renderują się też w Node, więc `window` i `document` są dostępne tylko w efektach i obsłudze zdarzeń.
- Loty: `flightMiddleware` w `src/scenes/stage/flight.ts` wstrzymuje podmianę strony, aż scena (`Stage`) ją zasłoni, a dane ładują się w tym czasie. Faza trwa tyle, ile jej skończone animacje w `Stage.css` i `Home.css`, więc czasy zmieniaj tylko w CSS.
- Intro strony głównej to oś czasu w CSS (`Home.css` i `Stage.css`), a stan bez animacji to gotowy HUD. „Pomiń” przesuwa zegar animacji, więc po zmianie czasów popraw też `INTRO_END` w `Home.tsx`.
- Scena działu to trasa układu z podstronami w środku (wzór: `src/pages/ProjectsScene.tsx`). Animacja wejścia to oś czasu w CSS dodana na stan końcowy; `useEntrance` włącza ją tylko po locie i kończy razem z ostatnią skończoną animacją. Element z `data-entrance` nie wstrzymuje lotów. Trasa sceny ma `handle.styles`, z którego prerendering dołącza jej CSS do HTML; bez tego strona mignie bez stylów.
- Zrzuty ekranu projektów: `public/screenshots/*.webp`, 720 × 403, ścieżka w polu `screenshot`.
- Grafika w `src/scenes` pochodzi z plansz Claude Design. Zmiany rysunku rób najpierw na planszy.
- Każda strona renderuje `<Head>` (tytuł, opis, canonical, hreflang).
- Treści: `content/<en|pl>/learning/*.md`, `content/<en|pl>/projects/*.md`, `content/<en|pl>/music.json`, wspólny `content/contact.json`. Ta sama nazwa pliku (w muzyce to samo `id`) łączy wersje językowe.
- `example: true` oznacza treść przykładową, z widoczną etykietą. Przed wydaniem zapytaj Piotra, czy takie treści mogą trafić na produkcję.

## Gałęzie i wdrożenie

- Pracuj na branchu utworzonym z `development` i tam kieruj każdy pull request (`gh pr create --base development`).
- Na `master` trafia tylko pull request z gałęzi `release/vdate`, utworzonej bezpośrednio z `development`, bez własnych commitów. Inne zmiany blokują ruleset `master` na GitHubie i check `release-guard` ([workflow](.github/workflows/release-guard.yml)).
- Do `master` merguj tylko przez merge commit. Squash i rebase zrywają wspólną historię z `development`.

Gałąź wydania:

```sh
git fetch origin
release="release/v$(date +%Y-%m-%d-%H-%M)"
git switch --no-track -c "$release" origin/development
git push -u origin "$release"
gh pr create --base master
```

Merge do `master` od razu wdraża stronę na produkcję: [workflow](.github/workflows/main.yml) buduje ją i wysyła `build` przez SFTP (lftp) na OVH. Dlatego wydanie merguj tylko za zgodą Piotra. Workflow nie uruchamia testów ani typecheck, więc zrób to wcześniej lokalnie.

Na tym samym serwerze, w `www/arti`, jest osobna gra Piotra (piotradamowicz.eu/arti), której nie ma w tym repo:

- Nie dodawaj do wysyłki `--delete` ani innego czyszczenia zdalnego katalogu.
- Build nie może zawierać katalogu ani pliku `arti` (uważaj na `public/arti`).
- Żadna trasa strony nie może zająć `/arti`. Link do gry to zwykły `<a href="/arti">`, nie `Link` z routera.

## Repo jest publiczne

Nie zapisuj w nim haseł, kluczy, prywatnych danych ani nazw klientów objętych poufnością. Dane do serwera są w GitHub Secrets.
