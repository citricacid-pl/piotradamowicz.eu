import { useLoaderData, type LoaderFunctionArgs } from 'react-router';
import Notes from '../components/Notes';
import PageSection from '../components/PageSection';
import { projects } from '../content/projects';
import { Head } from '../head';
import { useLang, useMessages } from '../i18n';
import { langFromPath, sectionPath } from '../paths';

export async function loader({ request, params }: LoaderFunctionArgs) {
  const project = await projects.load(langFromPath(new URL(request.url).pathname), params.slug!);
  if (!project) {
    throw new Response(null, { status: 404 });
  }
  return project;
}

export const Component = () => {
  const { slug, lang: projectLang, langs, data, html } = useLoaderData<typeof loader>();
  const lang = useLang();
  const t = useMessages();
  return (
    <PageSection title={data.title} lang={projectLang}>
      <Head
        title={`${data.title} - ${t.siteTitle}`}
        description={data.description}
        lang={lang}
        path={sectionPath(lang, 'projects', slug)}
        langs={langs}
      />
      <Notes lang={projectLang} example={data.example} />
      <div lang={projectLang} dangerouslySetInnerHTML={{ __html: html }} />
      {data.technologies && <p>{t.technologies}: {data.technologies.join(', ')}</p>}
      {/* Plain links: they lead outside the router, also to /arti. */}
      {data.links?.map(({ label, url }) => <p key={url}><a href={url} lang={projectLang}>{label}</a></p>)}
    </PageSection>
  );
};
