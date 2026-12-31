import { useRef, useState } from 'react';
import { Link } from 'react-router';
import LanguageSwitch from '../components/header/LanguageSwitch';
import LogoText from '../components/header/LogoText';
import { Head } from '../head';
import { MESSAGES, type Lang } from '../i18n';
import { homePath, SECTIONS, sectionPath } from '../paths';
import Cockpit from '../scenes/home/Cockpit';
import Landscape from '../scenes/home/Landscape';
import Rider from '../scenes/home/Rider';
import { isIntroDue } from '../scenes/home/visit';
import './Home.css';

/** End of the longest intro in Home.css, in milliseconds. */
const INTRO_END = 5900;

const Home = ({ lang }: { lang: Lang }) => {
  const t = MESSAGES[lang];
  const [intro] = useState(isIntroDue);
  const sceneRef = useRef<HTMLDivElement>(null);
  const hudRef = useRef<HTMLElement>(null);

  // The intro is a CSS timeline, so it needs no JavaScript to reach the HUD. Skipping moves its clock forward.
  const skipIntro = () => {
    sceneRef.current?.getAnimations({ subtree: true }).forEach((animation) => {
      if (Number(animation.currentTime) < INTRO_END) {
        animation.currentTime = INTRO_END;
      }
    });
    hudRef.current?.focus();
  };

  return (
    <div className={intro ? 'Home Home_intro' : 'Home'} ref={sceneRef}>
      <Head title={`${t.siteTitle} - ${t.bio}`} description={t.sections.home.desc} lang={lang} path={homePath(lang)} />

      <div className="Home-camera"><div className="Home-drift"><Landscape /></div></div>
      <div className="Home-introLogo" aria-hidden="true"><LogoText /></div>
      <div className="Home-rider"><div className="Home-riderFly"><div className="Home-riderSway"><Rider /></div></div></div>
      {intro && <button type="button" className="Home-skip" onClick={skipIntro}>{t.skipIntro}</button>}

      <main className="Home-hud" ref={hudRef} tabIndex={-1}>
        <Cockpit />
        <div className="Home-screen">
          <h1 className="Home-logo"><LogoText /></h1>
          <LanguageSwitch className="Home-langs" />
          <div className="Home-welcome">
            <p className="Home-hello">{t.hello}</p>
            <p>{t.bio}</p>
          </div>
          <nav className="Home-menu" aria-label={t.mainMenu}>
            {SECTIONS.map((section) => (
              <div key={section} className="Home-item">
                <div>
                  <h2>{t.sections[section].name}</h2>
                  <p>{t.sections[section].desc}</p>
                </div>
                <Link to={sectionPath(lang, section)} aria-label={`${t.more}: ${t.sections[section].name}`}>{t.more}</Link>
              </div>
            ))}
          </nav>
        </div>
      </main>
    </div>
  );
};

export default Home;
