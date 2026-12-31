import { useRef } from 'react';
import { Link, Outlet, useLocation, useParams } from 'react-router';
import LanguageSwitch from '../components/header/LanguageSwitch';
import SectionNav from '../components/header/SectionNav';
import { useLang, useMessages } from '../i18n';
import { sectionPath } from '../paths';
import { Arrival, SkipEntrance } from '../scenes/Arrival';
import { Classroom, PhoneAntenna, PhoneKnobs, Tablet, Thumbs } from '../scenes/learning/Drawing';
import School from '../scenes/learning/School';
import { useEntrance } from '../scenes/useEntrance';
import './LearningScene.css';

/** Classroom, where the rider reads the entries on an analogue tablet. */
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
    <div ref={ref} className={entering ? 'Learning Learning_entering' : 'Learning'} data-entrance={entering || undefined}>
      {entering && <Arrival landing={[80, 472]} door={[990, 535]}><School /></Arrival>}

      <div className="Learning-view">
        <div className="Learning-room" aria-hidden="true"><Classroom /></div>

        <div className="Learning-tablet">
          <div className="Learning-body" aria-hidden="true"><Tablet /></div>
          <div className="Learning-phoneAntenna" aria-hidden="true"><PhoneAntenna /></div>

          <main className="Learning-screen" ref={screenRef} tabIndex={-1}>
            <div className="Learning-display">
              <header className="Learning-header">
                <SectionNav className="Learning-nav" />
                {slug
                  ? <Link className="Learning-title" to={sectionPath(lang, 'learning')}>{t.sections.learning.name}</Link>
                  : <h1 className="Learning-title">{t.sections.learning.name}</h1>}
                <LanguageSwitch className="Learning-langs" />
              </header>
              {/* The key brings a new page back to the top. */}
              <div className="Learning-page" key={pathname}><Outlet /></div>
            </div>
          </main>

          <div className="Learning-body" aria-hidden="true"><Thumbs /></div>
          <div className="Learning-phoneKnobs" aria-hidden="true"><PhoneKnobs /></div>
        </div>
      </div>

      {entering && <SkipEntrance onClick={skipEntrance} />}
    </div>
  );
};
