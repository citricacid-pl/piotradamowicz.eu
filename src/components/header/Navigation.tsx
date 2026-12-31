import { useState } from 'react';
import { IoClose, IoMenu } from 'react-icons/io5';
import { NavLink } from 'react-router';
import { useLang, useMessages } from '../../i18n';
import { homePath, SECTIONS, sectionPath } from '../../paths';
import LanguageSwitch from './LanguageSwitch';
import './Navigation.css';

const Navigation = () => {
  const [menuOpened, setMenuOpened] = useState(false);
  const lang = useLang();
  const t = useMessages();
  const close = () => setMenuOpened(false);

  return (
    <div className="Navigation-container">
      <nav className="Navigation" aria-label={t.mainMenu}>
        <div>Piotr Adamowicz</div>
        <ul className={menuOpened ? 'Navigation-links Navigation-links_opened' : 'Navigation-links'}>
          <li className="Navigation-close">
            <button type="button" aria-label={t.closeMenu} onClick={close}><IoClose /></button>
          </li>
          <li><NavLink to={homePath(lang)} end onClick={close}>{t.sections.home.name}</NavLink></li>
          {SECTIONS.map((section) => (
            <li key={section}>
              <NavLink to={sectionPath(lang, section)} onClick={close}>{t.sections[section].name}</NavLink>
            </li>
          ))}
          <li>
            <LanguageSwitch className="Navigation-langs" onChange={close} />
          </li>
        </ul>
        <button
          type="button"
          className="Navigation-open"
          aria-label={t.openMenu}
          aria-expanded={menuOpened}
          onClick={() => setMenuOpened(true)}
        >
          <IoMenu />
        </button>
      </nav>
    </div>
  );
};

export default Navigation;
