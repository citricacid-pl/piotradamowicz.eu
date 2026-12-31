import { useRef } from 'react';
import { Link } from 'react-router';
import LanguageSwitch from '../components/header/LanguageSwitch';
import LogoText from '../components/header/LogoText';
import { Head } from '../head';
import { MESSAGES, type Lang } from '../i18n';
import { homePath, SECTIONS, sectionPath } from '../paths';
import Cockpit from '../scenes/home/Cockpit';
import { useFlight } from '../scenes/stage/flight';
import './Home.css';

/** End of the longest intro in Home.css and Stage.css, in milliseconds. */
const INTRO_END = 5900;

const Home = ({ lang }: { lang: Lang }) => {
  const t = MESSAGES[lang];
  const { phase, to, intro } = useFlight();
  const hudRef = useRef<HTMLElement>(null);

  // The intro is a CSS timeline, so it needs no JavaScript to reach the HUD. Skipping moves its clock forward.
  const skipIntro = () => {
    document.getAnimations().forEach((animation) => {
      if (Number(animation.currentTime) < INTRO_END) {
        animation.currentTime = INTRO_END;
      }
    });
    hudRef.current?.focus();
  };

  const classes = ['Home'];
  if (intro) classes.push('Home_intro');
  if (phase !== 'idle') classes.push(to === 'home' ? 'Home_arriving' : 'Home_leaving');

  return (
    <div className={classes.join(' ')}>
      <Head title={`${t.siteTitle} - ${t.bio}`} description={t.sections.home.desc} lang={lang} path={homePath(lang)} />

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
