import Link from 'next/link';
import { GAMES } from '@/data/games';
import { SITE } from '@/data/site';
import Hills from './Hills';

export default function SiteFooter() {
  return (
    <footer className="foot">
      <Hills />
      <div className="foot-ground">
        <div className="wrap foot-in">
          <div className="foot-studio">
            <img src="/logo-128.webp" alt="" width={72} height={72} />
            <p className="foot-name">{SITE.name}</p>
            <p>Questions, ideas or a bug? Write to us.</p>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </div>
          <nav aria-label="Games">
            <p className="foot-head">Games</p>
            <div className="foot-games">
              {GAMES.map((g) => (
                <Link key={g.slug} href={`/games/${g.slug}`}>
                  {g.name}
                </Link>
              ))}
            </div>
          </nav>
          <nav aria-label="Footer" className="foot-links">
            <p className="foot-head">Studio</p>
            <Link href="/privacy-policy">Privacy policy</Link>
            <Link href="/terms">Terms of service</Link>
            <Link href="/support">Support</Link>
            <a href={SITE.play} target="_blank" rel="noopener noreferrer">
              Google Play
            </a>
          </nav>
        </div>
        <p className="wrap foot-small">
          © {new Date().getFullYear()} {SITE.name}. Google Play is a trademark of Google LLC.
        </p>
      </div>
    </footer>
  );
}
