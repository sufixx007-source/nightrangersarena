import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import type { Game } from '@/data/games';
import type { Section } from '@/data/policy';
import { GamePicture } from './GameCard';
import SiteFooter from './SiteFooter';
import SiteHeader from './SiteHeader';

interface Props {
  title: string;
  date: string;
  intro: ReactNode;
  sections: Section[];
  /** The page of one game: its color and figure on top. */
  game?: Game;
  /** Between the top and the text. */
  children?: ReactNode;
}

export default function LegalPage({ title, date, intro, sections, game, children }: Props) {
  return (
    <>
      <SiteHeader />
      <main className="legal">
        <header className="legal-top" style={game && ({ '--c': game.color } as CSSProperties)}>
          <div className="wrap legal-top-in">
            <div>
              {game && (
                <p className="legal-game">
                  <Link href={`/games/${game.slug}`}>{game.name}</Link>
                </p>
              )}
              <h1>{title}</h1>
              <p className="legal-intro">{intro}</p>
              <p className="legal-date">Last updated {date}</p>
            </div>
            {game && <GamePicture game={game} className="legal-pic" />}
          </div>
        </header>
        {children}
        <div className="wrap legal-body">
          <nav aria-label="On this page" className="legal-nav">
            <p>On this page</p>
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
