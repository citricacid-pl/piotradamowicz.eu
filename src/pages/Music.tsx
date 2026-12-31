import { useEffect, useRef, useState } from 'react';
import LanguageSwitch from '../components/header/LanguageSwitch';
import SectionNav from '../components/header/SectionNav';
import Notes from '../components/Notes';
import { music, playerUrl, serviceName, type Track } from '../content/music';
import { Head } from '../head';
import { useLang, useMessages } from '../i18n';
import { sectionPath } from '../paths';
import { Arrival, SkipEntrance } from '../scenes/Arrival';
import { Club, Jukebox, PhoneButtons, Rider, Vinyl } from '../scenes/music/Drawing';
import Entrance from '../scenes/music/Entrance';
import { useEntrance } from '../scenes/useEntrance';
import './Music.css';

/** The player comes from another service, so it loads only for the chosen track. */
const Player = ({ track }: { track: Track }) => {
  const src = playerUrl(track);
  return src ? <iframe className="Music-player" src={src} title={track.title} allow="autoplay; encrypted-media" /> : null;
};

/** Club, where the rider chooses the tracks on a jukebox. */
export const Component = () => {
  const lang = useLang();
  const t = useMessages();
  const { name, desc } = t.sections.music;
  const [chosen, setChosen] = useState<string | null>(null);
  const { ref, entering, skip } = useEntrance<HTMLDivElement>();
  const screenRef = useRef<HTMLElement>(null);
  const tracks = music.list(lang);

  // On a phone the player is below the whole list.
  useEffect(() => {
    if (chosen) document.getElementById(`track-${chosen}`)?.scrollIntoView?.({ block: 'nearest' });
  }, [chosen]);

  /** Without its player the track goes silent. */
  const stop = () => {
    // The focus also brings the track back into view on a phone.
    document.querySelector<HTMLElement>(`[aria-controls="track-${chosen}"]`)?.focus();
    setChosen(null);
  };

  const skipEntrance = () => {
    skip();
    screenRef.current?.focus();
  };

  return (
    <div ref={ref} className={entering ? 'Music Music_entering' : 'Music'} data-entrance={entering || undefined}>
      <Head title={`${name} - ${t.siteTitle}`} description={desc} lang={lang} path={sectionPath(lang, 'music')} />

      {entering && <Arrival landing={[60, 468]} door={[960, 500]}><Entrance /></Arrival>}

      <div className="Music-view">
        <div className="Music-backdrop" aria-hidden="true"><div className="Music-club"><Club /></div></div>
        <div className="Music-jukebox" aria-hidden="true"><Jukebox /></div>
        <LanguageSwitch className="Music-langs" />

        <main className="Music-screen" ref={screenRef} tabIndex={-1}>
          <div className="Music-arch" aria-hidden="true"><i /><i /><i /></div>
          <h1>{name}</h1>
          <SectionNav className="Music-nav" />
          <div className="Music-page">
            <ul className="Music-tracks">
              {tracks.map(({ slug, lang: trackLang, data }) => (
                <li key={slug}>
                  <button
                    type="button"
                    aria-expanded={slug === chosen}
                    aria-controls={`track-${slug}`}
                    onClick={() => (slug === chosen ? stop() : setChosen(slug))}
                  >
                    <span className="Music-cover">
                      {data.cover ? <img src={data.cover} alt="" width="48" height="48" loading="lazy" /> : <Vinyl />}
                    </span>
                    <span>
                      <strong lang={trackLang}>{data.title}</strong>
                      <span>{data.year} / {data.genre}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
            {!chosen && <p className="Music-hint">{t.chooseTrack}</p>}
            {tracks.map(({ slug, lang: trackLang, data }) => (
              <section key={slug} id={`track-${slug}`} className="Music-details" aria-label={data.title} hidden={slug !== chosen}>
                {slug === chosen && <Player track={data} />}
                <button type="button" className="Music-stop" onClick={stop}>{playerUrl(data) ? t.stopTrack : t.backToTracks}</button>
                {data.url && (
                  <a href={data.url} target="_blank" rel="noopener noreferrer">{t.listenOn} {serviceName(data.url)}</a>
                )}
                <p lang={trackLang}>{data.description}</p>
                <Notes lang={trackLang} example={data.example} />
              </section>
            ))}
          </div>
          <div className="Music-phoneButtons" aria-hidden="true"><PhoneButtons /></div>
        </main>

        <div className="Music-rider" aria-hidden="true"><Rider /></div>
      </div>

      {entering && <SkipEntrance onClick={skipEntrance} />}
    </div>
  );
};
