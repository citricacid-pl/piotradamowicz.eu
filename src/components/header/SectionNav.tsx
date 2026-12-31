import { NavLink } from 'react-router';
import { useLang, useMessages } from '../../i18n';
import { homePath, SECTIONS, sectionPath } from '../../paths';

/** Menu of the sections, shown on the screen of a section's scene. */
const SectionNav = ({ className }: { className: string }) => {
  const lang = useLang();
  const t = useMessages();
  return (
    <nav className={className} aria-label={t.mainMenu}>
      <NavLink to={homePath(lang)} end>{t.sections.home.name}</NavLink>
      {SECTIONS.map((section) => (
        <NavLink key={section} to={sectionPath(lang, section)}>{t.sections[section].name}</NavLink>
      ))}
    </nav>
  );
};

export default SectionNav;
