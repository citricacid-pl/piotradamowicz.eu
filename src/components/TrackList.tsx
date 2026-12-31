import { useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router';
import { isAlbum, playerUrl, serviceName, type Album, type Track } from '../content/music';
import { useLang, useMessages, type Lang } from '../i18n';
import { sectionPath } from '../paths';
import { Vinyl } from '../scenes/music/Drawing';
import Notes from './Notes';

/** The player comes from another service, so it loads only for the chosen track. */
const Player = ({ track }: { track: Track }) => {
  const src = playerUrl(track);
  return src ? <iframe className="Music-player" src={src} title={track.title} allow="autoplay; encrypted-media" /> : null;
};

const Label = ({ lang, item, children }: { lang: Lang; item: Track | Album; children: ReactNode }) => (
  <>
    <span className="Music-cover">
      {item.cover ? <img src={item.cover} alt="" width="48" height="48" loading="lazy" /> : <Vinyl />}
    </span>
    <span className="Music-label">
      <strong lang={lang}>{item.title}</strong>
      <span>{children}</span>
    </span>
  </>
);

export const ServiceLink = ({ url }: { url: string }) => (
  <a className="Music-service" href={url} target="_blank" rel="noopener noreferrer">
    {useMessages().listenOn} {serviceName(url)}
  </a>
);

type Props = {
  items: { lang: Lang; data: Track | Album }[];
  /** Shown below the list until a track is chosen. */
  children: ReactNode;
};

/** Albums, which lead to their own pages, and tracks, which play below the list. */
export const TrackList = ({ items, children }: Props) => {
  const pageLang = useLang();
  const t = useMessages();
  const [chosen, setChosen] = useState<string | null>(null);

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

  return (
    <>
      <ul className="Music-tracks">
        {items.map(({ lang, data }) => (
          <li key={data.id}>
            {isAlbum(data) ? (
              <Link className="Music-item Music-item_album" to={sectionPath(pageLang, 'music', data.id)}>
                <Label lang={lang} item={data}>{t.album} / {data.year} / {t.tracks}: {data.tracks.length}</Label>
              </Link>
            ) : (
              <button
                type="button"
                className="Music-item"
                aria-expanded={data.id === chosen}
                aria-controls={`track-${data.id}`}
                onClick={() => (data.id === chosen ? stop() : setChosen(data.id))}
              >
                <Label lang={lang} item={data}>{data.year} / {data.genre}</Label>
              </button>
            )}
          </li>
        ))}
      </ul>
      {!chosen && children}
      {items.map(({ lang, data }) => !isAlbum(data) && (
        <section
          key={data.id}
          id={`track-${data.id}`}
          className="Music-details"
          aria-label={data.title}
          hidden={data.id !== chosen}
        >
          {data.id === chosen && <Player track={data} />}
          <button type="button" className="Music-stop" onClick={stop}>{playerUrl(data) ? t.stopTrack : t.backToTracks}</button>
          {data.url && <ServiceLink url={data.url} />}
          {data.description && <p lang={lang}>{data.description}</p>}
          <Notes lang={lang} example={data.example} />
        </section>
      ))}
    </>
  );
};
