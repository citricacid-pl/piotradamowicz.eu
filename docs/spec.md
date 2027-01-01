# Specification of piotradamowicz.eu (preliminary)

2026-12-31 · Piotr Adamowicz

## Purpose and status of this document

piotradamowicz.eu is a personal website in a synthwave style, told like an animated story: a hero on a flying motorcycle carries the visitor between the sections. What Piotr has settled is marked **Decision**, and answered questions are collected under Open questions.

Sections of the site: Home (HUD), Learning (Nauka in Polish), Music, Projects, Contact.

## Visual style

The whole site keeps a synthwave/retrowave look with references to the C64 demoscene.

- **Background:** a moving landscape (perspective grid, mountains) animated in CSS, and a striped sun.
- **Logo / lettering:** old-style text with an animated fill, styled after C64 demos. Currently the Faster One font with a chrome gradient.
- **Palette (current site):** #120034, #380552, #ED277E, #FDDD88, #DCA000, text #fff5e9.
- **Visual reference:** the current site is reproduced in a [Claude Design project](https://claude.ai/artifact/1TCrSMLRHypP84p3331MnP); further changes to the look are developed on that canvas.
- **Characters and scenes** (the motorcyclist, the DJs) are to be original designs inspired by the motifs named here, not copies of characters from films or comics, to avoid copyright problems. **Decision:** the graphics are vector (SVG), matched in style to the current scene on the home page.

## Technical architecture

The site is a static React application without a database, built in GitHub Actions and sent over SFTP to OVH hosting.

### Current state

| Element | Value |
| --- | --- |
| Stack | Vite 8.4, React 19.3, TypeScript, styled-components 6 |
| Repository | citricacid-pl/piotradamowicz.eu; development branch `development`, production branch `master` |
| Build | `build` folder |
| Deployment | merging a `release/vdate` branch into `master` starts a workflow that sends `build` with lftp |
| Hosting | OVH, Starter plan, folder `/home/piotrada/www` |

### Branches and releases

**Decision:** development happens on `development`, and `master` is only for releases.

- All pull requests go to `development`.
- Only a pull request from a `release/vdate` branch, made directly from `development` and without commits of its own, may point to `master`. Fixes for a release also go to `development` first.
- `vdate` is the date and time the branch was made, `vYYYY-MM-DD-HH-MM`, e.g. `release/v2026-12-30-15-09`.
- Any other merge or commit to `master` is blocked.
- A release works as before: a merge to `master` deploys the site to production.
- The whole new look and content are available locally from `development` before they go into a release.

### Requirements

- The build produces only static files (HTML, JS, CSS, graphics, content files).
- Subpages load as separate chunks (code splitting, e.g. `React.lazy`), and their content as separate files, so that it is easy to edit without touching the code.
- The content of a subpage loads in the background during the transition animation (see Transitions).
- **The /arti constraint:** the server has the Arti game in `www/arti`, at piotradamowicz.eu/arti. A deployment must not overwrite or delete that folder (no cleanup/delete option), and the routing of the site must not take over the `/arti` path.

**Two languages:** all content (entries, descriptions of projects and tracks, texts of the HUD and the interface) exists in PL and EN. Content files are separate for each language (`content/pl/`, `content/en/`), and interface texts are in dictionaries (`src/i18n.ts`). **Decision:** an entry without a translation is shown in the language it exists in, with a short note that there is no translation yet.

### Content format

| Content | Format | Why |
| --- | --- | --- |
| Blog entries | Markdown with frontmatter (title, date, tags) | long text with formatting and graphics |
| List of projects | frontmatter of the project files, as in Learning | fields to filter by: category, technologies, screenshot |
| Project details | Markdown | longer description |
| Music tracks | JSON | list of albums and single tracks: title, year, genre, description, cover (optional), player and SoundCloud/Bandcamp link |
| Contact | JSON | a few links and QR codes |

The combination of Markdown and JSON is the accepted format; the split in the table can still be refined. **Decision:** content is read during the build (Vite imports, `import.meta.glob`), and every entry and project description goes to a separate chunk, fetched only when opened. Changing content means an ordinary build and deployment of the whole site.

### Routing

- The address `/` is prerendered as the English home page, with `/en/` as its canonical address. In the browser it opens in the visitor's language (see Language under Non-functional requirements).
- Every section has its own address in both languages (e.g. `/en/projects` and `/pl/projekty`), so that it can be linked directly.
- **Decision:** every route is prerendered to its own `index.html`, in both languages (e.g. `pl/projekty/index.html`). The build puts the content, title and description into the file, and React takes over the page once loaded. No SPA fallback is needed, so `/arti` stays outside the routing of the site.
- A visit straight to a subpage shows the scene of the section at once.

## Home page and HUD

The home page is an intro that ends with a close-up of the motorcycle's fairing, on which the HUD serves as the main menu and the content screen.

1. Against the synthwave background (landscape, sun, logo) a motorcyclist on a flying motorcycle, inspired by the style of a futuristic judge from science fiction comics, flies in from the bottom edge.
2. The motorcycle moves smoothly, swaying left and right.
3. The camera closes in on the fairing.
4. The HUD with the main menu and content appears on the fairing.

**HUD:**

- Main menu: Learning (Nauka in Polish), Music, Projects, Contact.
- Every menu item has a short description of the section and a "more" button, visible at once.
- The whole menu item is clickable, not only "more", and starts the transition to the scene of the section.
- **Decision:** what the HUD shows at the start: a greeting with a short bio and the menu with descriptions. These texts are in the prerendered HTML of the home page, so search engines see them too, whatever happens with the intro.
- The intro can be skipped and plays on every visit. Changing the language and coming back from a section during the same visit do not repeat it.

## Transitions between subpages

Every transition to a section is the same departure sequence, with an animation specific to the section only at the end. The data of the subpage loads meanwhile, so the animation hides the loading time.

1. The camera moves away from the fairing.
2. The motorcycle turns left or right and flies away.
3. The background moves as if the page were scrolled down.
4. The code and content of the chosen subpage load in parallel.
5. The entrance of the section starts (school, club, construction site and so on).

The same logic works between sections: choosing an item in a section's menu makes the hero leave the building and fly away, and then the scene of the next section loads.

- To Learning and Projects the motorcycle leaves to the left, to Music and Contact to the right. It comes back to the HUD from the same side.
- Changing the language and moving between a list and an entry of the same section happen without a flight.
- **Decision:** when the data takes longer to load than the animation, the motorcycle flies in a loop. At 100% it suddenly speeds up and flies away as if an afterburner went on, and then the entrance of the section starts.
- **Decision:** the way back to the home page is the animation in reverse, ending with the close-up of the fairing with the HUD.
- **Decision:** the browser's Back button returns to the home page with the same reversed animation, and between sections it starts an ordinary transition.

## Sections

Every section has its own entrance scene and its own "screen" on which the visitor browses the content.

| Section | Scene | Content screen | Content | Description |
| --- | --- | --- | --- | --- |
| Learning | school, the hero sits down at a desk | analogue tablet | blog entries | done |
| Music | club with DJs, dance floor, lasers | jukebox in the foreground | Piotr's tracks | done |
| Projects | construction site | screen on a crane | catalogue of projects with filters | done |
| Contact | shady district, an armchair and a cable plugged into the head | main screen among many monitors | LinkedIn and GitHub links with QR codes | done |

### Learning

**Scene:** the motorcycle lands by a school, the hero goes inside, sits down at a desk and takes out a tablet with an analogue look: knobs, an antenna, a flickering screen. The entrance (about 6.5 s) plays after arriving from another page and can be skipped; on a phone only the tablet comes up and turns on.

**Screen:** monochrome, in shades of green, with halftone graphics. It shows the list of entries; opening an entry loads its details on the same screen. The screen has the menu of sections; choosing an item makes the hero leave the building and fly away.

**Content:** entries about the technologies Piotr is learning. **Decision:** the section is called Learning, and Nauka in the Polish version (address `/pl/nauka/`); entries have no comments. Categories/tags will be settled as the content appears: an entry gives them in its frontmatter, and the list of categories is made from them during the build.

### Music

**Scene:** the hero flies up to a club and goes in. In the background two DJs in futuristic helmets and glowing outfits (inspired by the look of the electronic duo from "Tron: Legacy", but as an original design), a dance floor with dancing people, a disco ball and lasers. The floor is a colourful chessboard that brings 1980s discos to mind. The entrance (about 6.8 s) plays after arriving from another page and can be skipped: the camera goes back from the dance floor to the hall, where the rider walks up to the jukebox and turns it on. On a phone only the jukebox comes up and turns on.

**Screen:** a jukebox on the left, in the foreground, on which tracks are chosen. The player loads only after a track is chosen, so as not to slow the scene down.

**Content:** a set of Piotr's tracks with links to SoundCloud or Bandcamp. **Decision:** the music plays in an embedded player, with a link to the service next to it. Tracks can be grouped into albums, which open like folders on the jukebox and have their own addresses; single tracks stand next to them. Data of a track or an album: title, year, genre, description and cover; without a cover, a vinyl record icon by default.

### Projects

**Scene:** a construction site, with the content on a screen mounted on a crane. The hero lands on a platform and gets into the cabin of the crane. With the levers he starts the crane, and the trolley with the screen comes along the jib from the right, from outside the frame. The screen sways slightly, stops, turns on and shows the content. In the background there is a Blade Runner style city with flickering billboards. The entrance (about 7.5 s) plays after arriving from another page and can be skipped; on a phone only the panel with the content slides in.

**Content:** a catalogue like in a shop. Filters: open source, games, websites, products for clients. Project card: screenshot, title, short description, "details" button. Details: longer description, technologies used, links. **Decision:** categories work as in Learning: a project gives one or more in its frontmatter, and the list of filters is made from them during the build. The Arti game goes into the catalogue with a link to `/arti`. This website is in the catalogue too, with a note that it looks best on a larger screen. Client projects under confidentiality are for now shown without the client's name and screenshots, with only the industry and technologies.

### Contact

**Scene:** The hero lands in a shady district. He goes into a den, where he sits down in an armchair and plugs a cable into the back of his head. Then the screens come alive. The main screen shows the data. Inspiration: Matrix, Cyberpunk. The entrance (about 6.7 s) plays after arriving from another page and can be skipped; on a phone only the cable plugs in and the screens turn on.

**Content:** links to LinkedIn and GitHub, each with a QR code. No mail form. The codes are generated during the build.

## Non-functional requirements

The site is made of heavy animations, so the requirements below, accepted by Piotr, apply to it.

- **Performance:** animations on `transform` and `opacity`, a smooth 60 fps on a typical laptop; graphics in WebP/AVIF or SVG; section scenes loaded only on the transition.
- **Mobile:** works on a phone held upright. **Decision:** scenes and the transitions between them are simplified on a phone; what matters most is that the content is visible.
- **Accessibility:** respect for `prefers-reduced-motion` (animations shortened or off), a HUD menu that works from the keyboard, content readable by screen readers despite the styling.
- **SEO and linking:** every section and entry has its own address, title and description; content available to search engines despite the animated setting.
- **Language:** a bilingual site, Polish (PL) and English (EN). The language switch is available on the HUD and in the section scenes; each version has its own addresses (e.g. /pl/projekty, /en/projects) and hreflang tags. **Decision:** the default language is English.
- **Choice of language:** on the first visit to `/` the site picks the first of the browser's languages that it has, or English, and remembers it in `localStorage`. The language switch overwrites it with the visitor's choice. Addresses with a language (`/en/...`, `/pl/...`) always open in that language, so that links show what they point to, and do not change the remembered one.
- **Statistics:** page visits are counted with GoatCounter, as in the Arti game: no cookies and no consent banner. Each page opened during a visit counts separately. The count endpoint comes from the build environment (`VITE_GOATCOUNTER_URL`) and is not committed.
- **Sound:** **Decision:** the scenes have no sound. In the future Piotr will make a track for the home page, but for now nothing is implemented towards that.

## Open questions

All questions from the first version are answered; new ones can be added at the end of the list.

- [x] Content format: Markdown, JSON or a combination. Answer: a combination.
- [x] Routing: prerendering of routes or an SPA fallback in `.htaccess` with `/arti` excluded. Answer: prerendering.
- [x] Technique of the graphics and character animation (pixel art, SVG, sprites, 3D). Answer: vector graphics (SVG).
- [x] Topic and name of the Blog/Learning section. Answer: Learning, Nauka in Polish, entries about the technologies I am learning.
- [x] Entrance animation of the Projects section (construction site, crane). Answer: described under Projects.
- [x] Scene and animation of the Contact section. Answer: described under Contact.
- [x] Content of the HUD at the start. Answer: a greeting with a short bio and the menu with descriptions.
- [x] Skipping the intro and visiting a subpage directly. Answer: the intro can be skipped, and a visit from a link shows the scene of the section at once.
- [x] The browser's Back button. Answer: the reversed animation to the home page, an ordinary transition between sections.
- [x] Music: an embedded player or only links. Answer: an embedded player and a link.
- [x] Contact: whether to add an e-mail address or a form. Answer: no form, only links with QR codes.
- [x] Whether the Arti game appears in Projects. Answer: yes.
- [x] What happens when an entry has no translation. Answer: the version in the available language with a note about the missing translation.
- [x] Mobile version: full or simplified scenes. Answer: simplified scenes and transitions.
- [x] Default language and sound in the scenes. Answer: English, no sound.
