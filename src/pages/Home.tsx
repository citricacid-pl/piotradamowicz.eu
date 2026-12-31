import { Link } from 'react-router';
import PageSection from '../components/PageSection';
import { Head } from '../head';
import { MESSAGES, type Lang } from '../i18n';
import { homePath, SECTIONS, sectionPath } from '../paths';

const Home = ({ lang }: { lang: Lang }) => {
  const t = MESSAGES[lang];
  return (
    <PageSection title={t.hello}>
      <Head title={`${t.siteTitle} - ${t.bio}`} description={t.sections.home.desc} lang={lang} path={homePath(lang)} />
      <p>{t.bio}</p>
      {SECTIONS.map((section) => (
        <article key={section}>
          <h3>{t.sections[section].name}</h3>
          <p>{t.sections[section].desc}</p>
          <Link to={sectionPath(lang, section)} aria-label={`${t.more}: ${t.sections[section].name}`}>{t.more}</Link>
        </article>
      ))}
    </PageSection>
  );
};

export default Home;
