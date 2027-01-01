import { Link, useLocation } from 'react-router';
import { LANGS, useLang, useMessages } from '../../i18n';
import { saveLang } from '../../language';
import { translatePath } from '../../paths';

const LanguageSwitch = ({ className, onChange }: { className: string; onChange?: () => void }) => {
  const { pathname } = useLocation();
  const lang = useLang();
  const t = useMessages();
  return (
    <div role="group" aria-label={t.language} className={className}>
      {LANGS.map((target) => (
        <Link
          key={target}
          to={translatePath(pathname, target)}
          lang={target}
          hrefLang={target}
          aria-label={target === 'pl' ? 'Polski' : 'English'}
          aria-current={target === lang ? 'true' : undefined}
          onClick={() => {
            saveLang(target);
            onChange?.();
          }}
        >
          {target.toUpperCase()}
        </Link>
      ))}
    </div>
  );
};

export default LanguageSwitch;
