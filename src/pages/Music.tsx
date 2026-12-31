import Notes from '../components/Notes';
import SectionPage from '../components/SectionPage';
import { music } from '../content/music';
import { useLang, useMessages } from '../i18n';

export const Component = () => {
  const lang = useLang();
  const t = useMessages();
  return (
    <SectionPage section="music">
      {music.list(lang).map(({ slug, lang: trackLang, data }) => (
        <article key={slug}>
          <h3 lang={trackLang}>{data.title}</h3>
          <Notes lang={trackLang} example={data.example} />
          <p>{data.year} / {data.genre}</p>
          <p lang={trackLang}>{data.description}</p>
          {data.url && <a href={data.url} aria-label={`${t.listen}: ${data.title}`}>{t.listen}</a>}
        </article>
      ))}
    </SectionPage>
  );
};
