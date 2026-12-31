import { Link } from 'react-router';
import Notes from '../components/Notes';
import { learning } from '../content/learning';
import { Head } from '../head';
import { useLang, useMessages } from '../i18n';
import { sectionPath } from '../paths';

export const Component = () => {
  const lang = useLang();
  const t = useMessages();
  const { name, desc } = t.sections.learning;
  return (
    <>
      <Head title={`${name} - ${t.siteTitle}`} description={desc} lang={lang} path={sectionPath(lang, 'learning')} />
      <ul className="Learning-entries">
        {learning.list(lang).map(({ slug, lang: entryLang, data }) => (
          <li key={slug}>
            <div className="Learning-info">
              <h2 lang={entryLang}>{data.title}</h2>
              <p lang={entryLang}>{[data.date, ...(data.tags ?? [])].join(' / ')}</p>
              <Notes lang={entryLang} example={data.example} />
            </div>
            <Link
              className="Learning-button"
              to={sectionPath(lang, 'learning', slug)}
              aria-label={`${t.open}: ${data.title}`}
            >
              {t.open}
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
};
