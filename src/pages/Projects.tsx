import { Link } from 'react-router';
import Notes from '../components/Notes';
import SectionPage from '../components/SectionPage';
import { projects } from '../content/projects';
import { useLang, useMessages } from '../i18n';
import { sectionPath } from '../paths';

export const Component = () => {
  const lang = useLang();
  const t = useMessages();
  return (
    <SectionPage section="projects">
      {projects.list(lang).map(({ slug, lang: projectLang, data }) => (
        <article key={slug}>
          <h3 lang={projectLang}>{data.title}</h3>
          <Notes lang={projectLang} example={data.example} />
          <p lang={projectLang}>{data.categories.join(' / ')}</p>
          <p lang={projectLang}>{data.description}</p>
          <Link to={sectionPath(lang, 'projects', slug)} aria-label={`${t.details}: ${data.title}`}>{t.details}</Link>
        </article>
      ))}
    </SectionPage>
  );
};
