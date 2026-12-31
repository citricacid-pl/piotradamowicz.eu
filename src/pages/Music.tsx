import { TrackList } from '../components/TrackList';
import { music } from '../content/music';
import { Head } from '../head';
import { useLang, useMessages } from '../i18n';
import { sectionPath } from '../paths';

export const Component = () => {
  const lang = useLang();
  const t = useMessages();
  const { name, desc } = t.sections.music;
  return (
    <>
      <Head title={`${name} - ${t.siteTitle}`} description={desc} lang={lang} path={sectionPath(lang, 'music')} />
      <TrackList items={music.list(lang)}><p className="Music-hint">{t.chooseTrack}</p></TrackList>
    </>
  );
};
