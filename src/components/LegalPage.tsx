import type { ReactNode } from 'react';
import SiteFooter from './SiteFooter';
import SiteHeader from './SiteHeader';

export interface Section {
  id: string;
  title: string;
  body: ReactNode;
}

export default function LegalPage({ title, date, intro, sections }: { title: string; date: string; intro: string; sections: Section[] }) {
  return (
    <>
      <SiteHeader />
      <main className="legal">
        <header className="legal-head">
          <h1>{title}</h1>
          <p className="legal-date">Last updated {date}</p>
          <p className="legal-intro">{intro}</p>
        </header>
        <div className="legal-body">
          <nav aria-label="On this page" className="legal-nav">
            {sections.map((s) => (
              <a key={s.id} href={`#${s.id}`}>
                {s.title}
              </a>
            ))}
          </nav>
          <article className="legal-text">
            {sections.map((s) => (
              <section key={s.id} id={s.id}>
                <h2>{s.title}</h2>
                {s.body}
              </section>
            ))}
          </article>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
