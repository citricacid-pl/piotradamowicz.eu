import { useRef } from 'react';
import links from 'virtual:contact';
import LanguageSwitch from '../components/header/LanguageSwitch';
import SectionNav from '../components/header/SectionNav';
import { Head } from '../head';
import { useLang, useMessages } from '../i18n';
import { sectionPath } from '../paths';
import { Arrival, SkipEntrance } from '../scenes/Arrival';
import { Monitors, Rider, Room, RoomCopy } from '../scenes/contact/Drawing';
import Street from '../scenes/contact/Street';
import { useEntrance } from '../scenes/useEntrance';
import './Contact.css';

/** Den in a shady district: the rider plugs a cable into his helmet and the screens come alive. */
export const Component = () => {
  const lang = useLang();
  const t = useMessages();
  const { name, desc } = t.sections.contact;
  const { ref, entering, skip } = useEntrance<HTMLDivElement>();
  const screenRef = useRef<HTMLElement>(null);

  const skipEntrance = () => {
    skip();
    screenRef.current?.focus();
  };

  return (
    <div ref={ref} className={entering ? 'Contact Contact_entering' : 'Contact'} data-entrance={entering || undefined}>
      <Head title={`${name} - ${t.siteTitle}`} description={desc} lang={lang} path={sectionPath(lang, 'contact')} />

      {entering && <Arrival landing={[70, 478]} door={[1110, 500]}><Street /></Arrival>}

      <div className="Contact-view">
        <div className="Contact-top" aria-hidden="true">
          <div className="Contact-room"><Room /></div>
          <div className="Contact-monitors"><Monitors /></div>
        </div>

        <main className="Contact-screen" ref={screenRef} tabIndex={-1}>
          <div className="Contact-frame">
            <div className="Contact-display">
              <header className="Contact-header">
                <SectionNav className="Contact-nav" />
                <h1>{name}</h1>
                <LanguageSwitch className="Contact-langs" />
              </header>
              <ul className="Contact-links">
                {links.map((link) => (
                  <li key={link.url}>
                    <h2>{link.name}</h2>
                    <svg
                      role="img"
                      aria-label={`${t.qrCode}: ${link.url}`}
                      viewBox={`0 0 ${link.qr.size} ${link.qr.size}`}
                      shapeRendering="crispEdges"
                    >
                      <path d={link.qr.path} fill="#120034" />
                    </svg>
                    <a href={link.url} target="_blank" rel="noopener noreferrer">{link.handle}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </main>

        <div className="Contact-bottom" aria-hidden="true">
          <div className="Contact-roomCopy"><RoomCopy /></div>
          <div className="Contact-rider"><Rider /></div>
        </div>
      </div>

      {entering && <SkipEntrance onClick={skipEntrance} />}
    </div>
  );
};
