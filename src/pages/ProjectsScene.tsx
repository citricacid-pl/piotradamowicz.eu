import { useRef, useState } from 'react';
import { Link, Outlet, useLocation, useOutletContext, useParams } from 'react-router';
import LanguageSwitch from '../components/header/LanguageSwitch';
import SectionNav from '../components/header/SectionNav';
import { useLang, useMessages } from '../i18n';
import { sectionPath } from '../paths';
import { Building, City, Crane, PhoneTrolley, Ropes, Trolley } from '../scenes/projects/Drawing';
import Site from '../scenes/projects/Site';
import RiderSide from '../scenes/RiderSide';
import { useEntrance } from '../scenes/useEntrance';
import './ProjectsScene.css';

type Filter = [category: string | null, setCategory: (category: string | null) => void];

/** The chosen category lives in the scene, so that it is still there on the way back from a project. */
export const useFilter = () => useOutletContext<Filter>();

/** Construction site: the catalogue and the projects are shown on a screen that hangs on a crane. */
export const Component = () => {
  const lang = useLang();
  const t = useMessages();
  const { pathname } = useLocation();
  const { slug } = useParams();
  const filter = useState<string | null>(null);
  const { ref, entering, skip } = useEntrance<HTMLDivElement>();
  const screenRef = useRef<HTMLElement>(null);

  const skipEntrance = () => {
    skip();
    screenRef.current?.focus();
  };

  return (
    <div ref={ref} className={entering ? 'Projects Projects_entering' : 'Projects'} data-entrance={entering || undefined}>
      {entering && (
        <div className="Projects-site" aria-hidden="true">
          <Site />
          <div className="Projects-land"><div className="Projects-hover"><RiderSide /></div></div>
        </div>
      )}

      <div className="Projects-view">
        <div className="Projects-backdrop" aria-hidden="true">
          <div className="Projects-city"><City /></div>
          <div className="Projects-building"><Building /></div>
          <div className="Projects-crane"><Crane /><Trolley /></div>
          <PhoneTrolley />
          {entering && <div className="Projects-longRope" />}
        </div>

        <div className="Projects-rig">
          <div className="Projects-hang">
            <div className="Projects-ropes"><Ropes /></div>
            <main className="Projects-screen" ref={screenRef} tabIndex={-1}>
              <div className="Projects-display">
                <header className="Projects-header">
                  {slug
                    ? <Link className="Projects-title" to={sectionPath(lang, 'projects')}>{t.sections.projects.name}</Link>
                    : <h1 className="Projects-title">{t.sections.projects.name}</h1>}
                  <SectionNav className="Projects-nav" />
                  <LanguageSwitch className="Projects-langs" />
                </header>
                {/* The key brings a new page back to the top. */}
                <div className="Projects-page" key={pathname}><Outlet context={filter} /></div>
              </div>
            </main>
          </div>
        </div>
      </div>

      {entering && <button type="button" className="Projects-skip" onClick={skipEntrance}>{t.skipEntrance}</button>}
    </div>
  );
};
