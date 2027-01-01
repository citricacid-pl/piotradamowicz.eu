import { Link, useLoaderData, type LoaderFunctionArgs } from 'react-router';
import Notes from '../components/Notes';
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

/** Full addresses open in a new tab, paths on this domain in the same one. */
const isExternal = (url: string) => /^https?:\/\//.test(url);

export const Component = () => {
  const { slug, lang: projectLang, langs, data, html } = useLoaderData<typeof loader>();
  const lang = useLang();
  const t = useMessages();
  return (
    <article className="Projects-details">
      <Head
        title={`${data.title} - ${t.siteTitle}`}
        description={data.description}
        lang={lang}
        path={sectionPath(lang, 'projects', slug)}
        langs={langs}
      />
      {data.screenshot && (
        <img src={data.screenshot} alt={`${t.screenshot}: ${data.title}`} width="720" height="403" loading="lazy" />
      )}
      <div className="Projects-text">
        <h1 lang={projectLang}>{data.title}</h1>
        <Notes lang={projectLang} example={data.example} />
        <div lang={projectLang} dangerouslySetInnerHTML={{ __html: html }} />
        {data.technologies && <p>{t.technologies}: {data.technologies.join(', ')}</p>}
        <p className="Projects-links">
          {/* Plain links: they lead outside the router, also to the Arti game. */}
          {data.links?.map(({ label, url }) => (
            <a
              key={url}
              className="Projects-button"
              href={url}
              lang={projectLang}
              {...(isExternal(url) && { target: '_blank', rel: 'noopener noreferrer' })}
            >
              {label}
            </a>
          ))}
          <Link className="Projects-back" to={sectionPath(lang, 'projects')}>{t.allProjects}</Link>
        </p>
      </div>
    </article>
  );
};
