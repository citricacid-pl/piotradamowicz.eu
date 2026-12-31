import { Link } from 'react-router';
import Notes from '../components/Notes';
import SectionPage from '../components/SectionPage';
import { learning } from '../content/learning';
import { useLang, useMessages } from '../i18n';
import { sectionPath } from '../paths';

export const Component = () => {
  const lang = useLang();
  const t = useMessages();
  return (
    <SectionPage section="learning">
      {learning.list(lang).map(({ slug, lang: entryLang, data }) => (
        <article key={slug}>
          <h3 lang={entryLang}>{data.title}</h3>
          <Notes lang={entryLang} example={data.example} />
          <p>{[data.date, ...(data.tags ?? [])].join(' / ')}</p>
          <p lang={entryLang}>{data.description}</p>
          <Link to={sectionPath(lang, 'learning', slug)} aria-label={`${t.open}: ${data.title}`}>{t.open}</Link>
        </article>
      ))}
    </SectionPage>
  );
};
