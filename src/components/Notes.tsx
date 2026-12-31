import { useLang, useMessages, type Lang } from '../i18n';

/** Marks content that is not in the page language yet and content that only shows the layout. */
const Notes = ({ lang, example }: { lang: Lang; example?: boolean }) => {
  const t = useMessages();
  const untranslated = useLang() !== lang;
  return (
    <>
      {untranslated && <p role="note"><small>{t.untranslated}</small></p>}
      {example && <p role="note"><strong>[{t.example}]</strong></p>}
    </>
  );
};

export default Notes;
