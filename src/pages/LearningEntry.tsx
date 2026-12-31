import { useLoaderData, type LoaderFunctionArgs } from 'react-router';
import Notes from '../components/Notes';
import PageSection from '../components/PageSection';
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
    <PageSection title={data.title} lang={entryLang}>
      <Head
        title={`${data.title} - ${t.siteTitle}`}
        description={data.description}
        lang={lang}
        path={sectionPath(lang, 'learning', slug)}
        langs={langs}
      />
      <Notes lang={entryLang} example={data.example} />
      <p>{[data.date, ...(data.tags ?? [])].join(' / ')}</p>
      <div lang={entryLang} dangerouslySetInnerHTML={{ __html: html }} />
    </PageSection>
  );
};
