import { Link, useLoaderData, type LoaderFunctionArgs } from 'react-router';
import Notes from '../components/Notes';
import { ServiceLink, TrackList } from '../components/TrackList';
import { albumSlugs, albumTracks, music, type Album } from '../content/music';
import { Head } from '../head';
import { useLang, useMessages } from '../i18n';
import { langFromPath, sectionPath } from '../paths';

export function loader({ request, params }: LoaderFunctionArgs) {
  const slug = params.slug!;
  if (!albumSlugs.includes(slug)) {
    throw new Response(null, { status: 404 });
  }
  const { lang, data } = music.find(langFromPath(new URL(request.url).pathname), slug);
  return { slug, lang, langs: music.langs(slug), data: data as Album };
}

export const Component = () => {
  const { slug, lang: albumLang, langs, data } = useLoaderData<typeof loader>();
  const lang = useLang();
  const t = useMessages();
  return (
    <>
      <Head
        title={`${data.title} - ${t.siteTitle}`}
        description={data.description ?? t.sections.music.desc}
        lang={lang}
        path={sectionPath(lang, 'music', slug)}
        langs={langs}
      />
      <header className="Music-album">
        <Link to={sectionPath(lang, 'music')} aria-label={t.allMusic}><span aria-hidden="true">←</span></Link>
        <h1 lang={albumLang}>{data.title}</h1>
      </header>
      <TrackList items={albumTracks(data).map((track) => ({ lang: albumLang, data: track }))}>
        <div className="Music-about">
          {data.description && <p lang={albumLang}>{data.description}</p>}
          <Notes lang={albumLang} example={data.example} />
          {data.url && <ServiceLink url={data.url} />}
        </div>
      </TrackList>
    </>
  );
};
