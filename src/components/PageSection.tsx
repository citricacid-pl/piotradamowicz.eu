import type { ReactNode } from 'react';
import './PageSection.css';

const PageSection = ({ title, lang, children }: { title: string; lang?: string; children: ReactNode }) => (
  <section className="PageSection">
    <h2 lang={lang}>{title}</h2>
    <div>{children}</div>
  </section>
);

export default PageSection;
