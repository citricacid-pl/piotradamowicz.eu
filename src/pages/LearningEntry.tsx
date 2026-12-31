import { Link, useLoaderData, type LoaderFunctionArgs } from 'react-router';
import Notes from '../components/Notes';
import { learning } from '../content/learning';
import { Head } from '../head';
import { useLang, useMessages } from '../i18n';
import { langFromPath, sectionPath } from '../paths';

export async function loader({ request, params }: LoaderFunctionArgs) {
  const entry = await learning.load(langFromPath(new URL(request.url).pathname), params.slug!);
  if (!entry) {
    throw new Response(null, { status: 404 });
  }
  return entry;
}

export const Component = () => {
  const { slug, lang: entryLang, langs, data, html } = useLoaderData<typeof loader>();
  const lang = useLang();
  const t = useMessages();
  return (
    <article className="Learning-entry">
      <Head
        title={`${data.title} - ${t.siteTitle}`}
        description={data.description}
        lang={lang}
        path={sectionPath(lang, 'learning', slug)}
        langs={langs}
      />
      <h1 lang={entryLang}>{data.title}</h1>
      <p lang={entryLang}>{[data.date, ...(data.tags ?? [])].join(' / ')}</p>
      <Notes lang={entryLang} example={data.example} />
      <div lang={entryLang} dangerouslySetInnerHTML={{ __html: html }} />
      <Link className="Learning-button" to={sectionPath(lang, 'learning')}>{t.allEntries}</Link>
    </article>
  );
};
