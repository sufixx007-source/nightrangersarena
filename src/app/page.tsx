import Link from 'next/link';
import GameCard from '@/components/GameCard';
import Hills from '@/components/Hills';
import SiteFooter from '@/components/SiteFooter';
import SiteHeader from '@/components/SiteHeader';
import { gameBySlug, GAMES } from '@/data/games';
import { SITE } from '@/data/site';

/** Who stands on the hill at the top, from back to front. Their places are in globals.css (.on-<name>). */
const SCENE = ['balloon-patrol', 'pixel-museum', 'cooking-bay', 'pixel-frog-jam', 'cube-conquest'];
/** Pictures from three upright games next to the promise. */
const FAN = ['pixel-frog-jam', 'toy-screw-jam', 'word-search-panorama'];

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="hello">
          <span className="cloud cloud-a" />
          <span className="cloud cloud-b" />
          <span className="cloud cloud-c" />
          <Hills />
          <div className="wrap hello-in">
            <div className="hello-text">
              <h1>Sort, pour, cook and conquer.</h1>
              <p>{SITE.name} makes free Android games. They start fast, run well on older phones and need no account.</p>
              <div className="go">
                <a className="btn" href="#games">
                  See the games
                </a>
                <a className="btn btn-plain" href={SITE.play} target="_blank" rel="noopener noreferrer">
                  Google Play
                </a>
              </div>
            </div>
            <div className="scene" aria-hidden="true">
              {SCENE.map((slug) => {
                const hero = gameBySlug(slug)?.hero;
                return (
                  hero && (
                    <span key={slug} className={`on on-${slug}`}>
                      <img src={hero} alt="" />
                    </span>
                  )
                );
              })}
            </div>
          </div>
        </section>

        <section id="games" className="wrap games">
          <h2>Our games</h2>
          <div className="cards">
            {GAMES.map((g) => (
              <GameCard key={g.slug} game={g} />
            ))}
          </div>
        </section>

        <section className="promise">
          <div className="wrap promise-in">
            <div className="fan" aria-hidden="true">
              {FAN.map((slug) => {
                const shot = gameBySlug(slug)?.shots[0];
                return shot && <img key={slug} src={shot} alt="" width={540} height={960} loading="lazy" />;
              })}
            </div>
            <div>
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
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
