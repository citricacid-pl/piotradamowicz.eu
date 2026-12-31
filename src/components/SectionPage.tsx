import type { ReactNode } from 'react';
import { Head } from '../head';
import { useLang, useMessages } from '../i18n';
import { sectionPath, type Section } from '../paths';
import PageSection from './PageSection';

/** Main page of a section, with its title and description. */
const SectionPage = ({ section, children }: { section: Section; children: ReactNode }) => {
  const lang = useLang();
  const t = useMessages();
  const { name, desc } = t.sections[section];
  return (
    <PageSection title={name}>
      <Head title={`${name} - ${t.siteTitle}`} description={desc} lang={lang} path={sectionPath(lang, section)} />
      <p>{desc}</p>
      {children}
    </PageSection>
  );
};

export default SectionPage;
