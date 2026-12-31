import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { isRouteErrorResponse, Link, Outlet, ScrollRestoration, useLocation, useRouteError } from 'react-router';
import PiotrAdamowiczPicture from '../assets/PiotrAdamowiczPicture.jpg';
import Perspective from '../components/design/Perspective';
import GlobalStyles from '../components/GlobalStyles';
import Logo from '../components/header/Logo';
import Navigation from '../components/header/Navigation';
import PageSection from '../components/PageSection';
import Sun from '../components/Sun';
import WindowWatcher from '../components/utils/WindowWatcher';
import { useLang, useMessages } from '../i18n';
import { homePath, sectionFromPath } from '../paths';
import { arrive, useFlight } from '../scenes/stage/flight';
import Stage from '../scenes/stage/Stage';

const Layout = ({ children }: { children: ReactNode }) => {
  const t = useMessages();
  const measuredRef = useRef<HTMLElement>(null);
  const [measuredElement, setMeasuredElement] = useState<HTMLElement | null>(null);

  useEffect(() => setMeasuredElement(measuredRef.current), []);

  return (
    <div className="App">
      <GlobalStyles />
      <Sun />
      <Navigation />
      <header className="App-header" ref={measuredRef}>
        <img src={PiotrAdamowiczPicture} className="App-picture" alt="Piotr Adamowicz" />
        <Logo />
        <p className="App-subtitle">{t.bio}</p>
      </header>
      <main className="App-content">{children}</main>
      <Perspective />
      {measuredElement ? <WindowWatcher element={measuredElement} /> : null}
    </div>
  );
};

export const RootPage = () => {
  const { pathname } = useLocation();
  const flight = useFlight();

  useLayoutEffect(() => {
    arrive(pathname);
  }, [pathname]);

  return (
    <>
      {(flight.phase !== 'idle' || !sectionFromPath(pathname)) && <Stage flight={flight} />}
      <Outlet />
      <ScrollRestoration />
    </>
  );
};

/** Earlier look of the site, used by the sections until they get their scenes. */
export const SectionLayout = () => <Layout><Outlet /></Layout>;

export const ErrorPage = () => {
  const error = useRouteError();
  const t = useMessages();
  const lang = useLang();
  const notFound = isRouteErrorResponse(error) && error.status === 404;
  return (
    <Layout>
      <PageSection title={notFound ? t.notFound : t.error}>
        <Link to={homePath(lang)}>{t.backHome}</Link>
      </PageSection>
    </Layout>
  );
};
