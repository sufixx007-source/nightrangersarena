import NightScene from '@/components/NightScene';
import SiteFooter from '@/components/SiteFooter';
import SiteHeader from '@/components/SiteHeader';
import { GAMES, playUrl, SITE } from '@/data/site';

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero">
          <NightScene />
          <div className="hero-in">
            <h1>Games for the ride home, and for one more round after it.</h1>
            <p>{SITE.name} makes free Android games. They start fast, run on modest phones and play without an account.</p>
            <div className="hero-go">
              <a className="btn" href={SITE.play} target="_blank" rel="noopener noreferrer">
                See us on Google Play
              </a>
              <a className="btn btn-quiet" href="#games">
                Our games
              </a>
            </div>
          </div>
        </section>

        <section id="games" className="games">
          <h2>Our games</h2>
          <div className="game-list">
            {GAMES.filter((g) => g.picture).map((g) => (
              <article key={g.id} className="game">
                {g.picture && <img className="game-pic" src={g.picture} alt={`${g.name}, a view from the game`} loading="lazy" />}
                <div className="game-text">
                  <img className="game-icon" src={g.icon} alt="" width={84} height={84} loading="lazy" />
                  <div>
                    <h3>{g.name}</h3>
                    <p className="game-kind">{g.kind}</p>
                  </div>
                  <p className="game-about">{g.text}</p>
                  <a className="btn btn-small" href={playUrl(g.id)} target="_blank" rel="noopener noreferrer">
                    Get it on Google Play
                  </a>
                </div>
              </article>
            ))}
          </div>
          <ul className="cards">
            {GAMES.filter((g) => !g.picture).map((g) => (
              <li key={g.id} className="card">
                <img src={g.icon} alt="" width={96} height={96} loading="lazy" />
                <div>
                  <h3>{g.name}</h3>
                  <p className="game-kind">{g.kind}</p>
                </div>
                <p className="card-text">{g.text}</p>
                {g.soon ? (
                  <p className="card-soon">Coming soon</p>
                ) : (
                  <a className="card-link" href={playUrl(g.id)} target="_blank" rel="noopener noreferrer">
                    Get it on Google Play
                  </a>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section className="promise">
          <img src="/logo-640.webp" alt={`${SITE.name} logo`} width={420} height={420} loading="lazy" />
          <div>
            <h2>What you can count on</h2>
            <dl>
              <div>
                <dt>Free to play</dt>
                <dd>Ads pay for our games. Rewarded ads are always your choice, and no level needs one.</dd>
              </div>
              <div>
                <dt>No sign-up</dt>
                <dd>No account, no email, no password. Your progress is saved on your own phone.</dd>
              </div>
              <div>
                <dt>One clear policy</dt>
                <dd>
                  The same <a href="/privacy-policy">privacy policy</a> covers every game we publish.
                </dd>
              </div>
            </dl>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
