import Link from 'next/link';
import type { CSSProperties } from 'react';
import SiteFooter from '@/components/SiteFooter';
import SiteHeader from '@/components/SiteHeader';
import { GAMES } from '@/data/games';
import { SITE } from '@/data/site';

export default function Home() {
  const crew = GAMES.filter((g) => g.hero);
  return (
    <>
      <SiteHeader />
      <main>
        <section className="stage">
          <div className="wrap stage-in">
            <h1>Games for people who stay up one level too long.</h1>
            <p>
              {SITE.name} makes free Android games: puzzles, arcade and a few taxis. They start fast, run well on older phones and never ask you to sign up.
            </p>
            <p className="stage-go">
              <a className="btn" href="#games">
                Pick a game
              </a>
              <a className="btn btn-line" href={SITE.play} target="_blank" rel="noopener noreferrer">
                Google Play
              </a>
            </p>
          </div>
          <div className="crew" aria-hidden="true">
            {crew.map((g, i) => (
              <img key={g.slug} src={g.hero!} alt="" style={{ '--i': i } as CSSProperties} />
            ))}
          </div>
        </section>

        <section id="games" className="tiles" aria-label="Our games">
          {GAMES.map((g) => (
            <Link key={g.slug} href={`/games/${g.slug}`} className={`tile ${g.hero ? '' : 'tile-photo'}`} style={{ background: g.color, color: g.ink }}>
              <span className="tile-text">
                <strong>{g.name}</strong>
                <span>{g.kind}</span>
                <em>{g.live ? 'On Google Play' : 'Coming soon'}</em>
              </span>
              <img src={g.hero ?? g.icon} alt="" loading="lazy" />
            </Link>
          ))}
        </section>

        <section className="wrap promise">
          <h2>What you can count on</h2>
          <dl>
            <div>
              <dt>Free, all of it</dt>
              <dd>Ads pay for our games. The ones with a reward are always your choice, and no level needs one.</dd>
            </div>
            <div>
              <dt>Your phone is good enough</dt>
              <dd>Small downloads, a graphics setting in every new game, and 30 or 60 frames per second, as you like it.</dd>
            </div>
            <div>
              <dt>Nobody asks who you are</dt>
              <dd>
                No account and no email. What little is collected is written down in plain words in our <Link href="/privacy-policy">privacy policy</Link>.
              </dd>
            </div>
          </dl>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
