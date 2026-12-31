import { useLocation } from 'react-router';
import { langFromPath } from './paths';

export const LANGS = ['en', 'pl'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'en';

const en = {
  siteTitle: 'Piotr Adamowicz',
  hello: "Hi, I'm Piotr.",
  bio: 'JavaScript/TypeScript web and mobile developer',
  mainMenu: 'Main',
  openMenu: 'Open menu',
  closeMenu: 'Close menu',
  language: 'Language',
  skipIntro: 'Skip intro',
  more: 'More',
  details: 'Details',
  open: 'Open',
  example: 'Example content',
  untranslated: 'This text has no English version yet, so it is shown in Polish.',
  listenOn: 'Listen on',
  chooseTrack: 'Choose a track to play it here.',
  album: 'Album',
  tracks: 'tracks',
  allMusic: 'All music',
  stopTrack: 'Stop and go back to the list',
  backToTracks: 'Go back to the list',
  technologies: 'Technologies',
  all: 'All',
  filterProjects: 'Filter projects',
  allProjects: 'All projects',
  allEntries: 'All entries',
  screenshot: 'Screenshot',
  skipEntrance: 'Skip',
  qrCode: 'QR code',
  notFound: 'There is no such page.',
  error: 'Something went wrong. Try reloading the page.',
  backHome: 'Go to the home page',
  sections: {
    home: { name: 'Home', desc: 'Personal website of Piotr Adamowicz, JavaScript and TypeScript developer. Web and mobile.' },
    learning: { name: 'Learning', desc: "Notes on the technologies I'm learning" },
    music: { name: 'Music', desc: 'Tracks I have made' },
    projects: { name: 'Projects', desc: 'Open source, games, websites, client work' },
    contact: { name: 'Contact', desc: 'LinkedIn and GitHub' },
  },
};

const pl: typeof en = {
  siteTitle: 'Piotr Adamowicz',
  hello: 'Cześć, tu Piotr.',
  bio: 'Programista JavaScript/TypeScript, aplikacje webowe i mobilne',
  mainMenu: 'Główne',
  openMenu: 'Otwórz menu',
  closeMenu: 'Zamknij menu',
  language: 'Język',
  skipIntro: 'Pomiń intro',
  more: 'Więcej',
  details: 'Detale',
  open: 'Otwórz',
  example: 'Treść przykładowa',
  untranslated: 'Ten tekst nie ma jeszcze polskiej wersji, dlatego jest po angielsku.',
  listenOn: 'Posłuchaj w',
  chooseTrack: 'Wybierz utwór, żeby go tu odtworzyć.',
  album: 'Album',
  tracks: 'utwory',
  allMusic: 'Cała muzyka',
  stopTrack: 'Zatrzymaj i wróć do listy',
  backToTracks: 'Wróć do listy',
  technologies: 'Technologie',
  all: 'Wszystkie',
  filterProjects: 'Filtruj projekty',
  allProjects: 'Wszystkie projekty',
  allEntries: 'Wszystkie wpisy',
  screenshot: 'Zrzut ekranu',
  skipEntrance: 'Pomiń',
  qrCode: 'Kod QR',
  notFound: 'Nie ma takiej strony.',
  error: 'Coś poszło nie tak. Spróbuj odświeżyć stronę.',
  backHome: 'Przejdź na stronę główną',
  sections: {
    home: { name: 'Start', desc: 'Osobista strona Piotra Adamowicza, programisty JavaScript i TypeScript. Aplikacje webowe i mobilne.' },
    learning: { name: 'Nauka', desc: 'Wpisy o technologiach, których się uczę' },
    music: { name: 'Muzyka', desc: 'Moje utwory' },
    projects: { name: 'Projekty', desc: 'Open source, gry, strony, praca dla klientów' },
    contact: { name: 'Kontakt', desc: 'LinkedIn i GitHub' },
  },
};

export const MESSAGES: Record<Lang, typeof en> = { en, pl };

export function useLang(): Lang {
  return langFromPath(useLocation().pathname);
}

export function useMessages() {
  return MESSAGES[useLang()];
}
