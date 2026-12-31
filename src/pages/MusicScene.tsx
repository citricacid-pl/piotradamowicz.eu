import { useRef } from 'react';
import { Link, Outlet, useLocation, useParams } from 'react-router';
import LanguageSwitch from '../components/header/LanguageSwitch';
import SectionNav from '../components/header/SectionNav';
import { useLang, useMessages } from '../i18n';
import { sectionPath } from '../paths';
import { Arrival, SkipEntrance } from '../scenes/Arrival';
import { Club, Jukebox, PhoneButtons, Rider } from '../scenes/music/Drawing';
import Entrance from '../scenes/music/Entrance';
import { useEntrance } from '../scenes/useEntrance';
import './MusicScene.css';

/** Club, where the rider chooses the tracks on a jukebox. */
export const Component = () => {
  const lang = useLang();
  const t = useMessages();
  const { pathname } = useLocation();
  const { slug } = useParams();
  const { ref, entering, skip } = useEntrance<HTMLDivElement>();
  const screenRef = useRef<HTMLElement>(null);

  const skipEntrance = () => {
    skip();
    screenRef.current?.focus();
  };

  return (
    <div ref={ref} className={entering ? 'Music Music_entering' : 'Music'} data-entrance={entering || undefined}>
      {entering && <Arrival landing={[60, 468]} door={[960, 500]}><Entrance /></Arrival>}

      <div className="Music-view">
        <div className="Music-backdrop" aria-hidden="true"><div className="Music-club"><Club /></div></div>
        <div className="Music-jukebox" aria-hidden="true"><Jukebox /></div>
        <LanguageSwitch className="Music-langs" />

        <main className="Music-screen" ref={screenRef} tabIndex={-1}>
          <div className="Music-arch" aria-hidden="true"><i /><i /><i /></div>
          {slug
            ? <Link className="Music-title" to={sectionPath(lang, 'music')}>{t.sections.music.name}</Link>
            : <h1 className="Music-title">{t.sections.music.name}</h1>}
          <SectionNav className="Music-nav" />
          {/* The key stops the track when the page changes. */}
          <div className="Music-page" key={pathname}><Outlet /></div>
          <div className="Music-phoneButtons" aria-hidden="true"><PhoneButtons /></div>
        </main>

        <div className="Music-rider" aria-hidden="true"><Rider /></div>
      </div>

      {entering && <SkipEntrance onClick={skipEntrance} />}
    </div>
  );
};
