import { Link } from 'react-router';
import Notes from '../components/Notes';
import { projects } from '../content/projects';
import { Head } from '../head';
import { useLang, useMessages } from '../i18n';
import { sectionPath } from '../paths';
import { useFilter } from './ProjectsScene';

export const Component = () => {
  const lang = useLang();
  const t = useMessages();
  const [chosen, setCategory] = useFilter();

  const all = projects.list(lang);
  const categories = [...new Set(all.flatMap(({ data }) => data.categories))];
  // Categories have other names in the other language.
  const category = chosen && categories.includes(chosen) ? chosen : null;
  const shown = category ? all.filter(({ data }) => data.categories.includes(category)) : all;

  return (
    <>
      <Head
        title={`${t.sections.projects.name} - ${t.siteTitle}`}
        description={t.sections.projects.desc}
        lang={lang}
        path={sectionPath(lang, 'projects')}
      />
      <div className="Projects-filters" role="group" aria-label={t.filterProjects}>
        {[null, ...categories].map((name) => (
          <button key={name ?? ''} type="button" aria-pressed={name === category} onClick={() => setCategory(name)}>
            {name ?? t.all}
          </button>
        ))}
      </div>
      <div className="Projects-cards">
        {shown.map(({ slug, lang: projectLang, data }) => (
          <article key={slug} className="Projects-card">
            <div className="Projects-shot">
              {data.screenshot
                ? <img src={data.screenshot} alt="" width="720" height="403" loading="lazy" />
                : <span lang={projectLang}>{data.categories.join(' / ')}</span>}
            </div>
            <div className="Projects-info">
              <h2 lang={projectLang}>{data.title}</h2>
              <Notes lang={projectLang} example={data.example} />
              <p lang={projectLang}>{data.description}</p>
              <Link
                className="Projects-button"
                to={sectionPath(lang, 'projects', slug)}
                aria-label={`${t.details}: ${data.title}`}
              >
                {t.details}
              </Link>
            </div>
          </article>
        ))}
      </div>
    </>
  );
};
