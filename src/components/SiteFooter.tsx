import Link from 'next/link';
import { GAMES } from '@/data/games';
import { SITE } from '@/data/site';

export default function SiteFooter() {
  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <div className="foot-studio">
          <p className="foot-name">{SITE.name}</p>
          <p>Free Android games. Questions, ideas or a bug?</p>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </div>
        <nav aria-label="Games" className="foot-games">
          {GAMES.map((g) => (
            <Link key={g.slug} href={`/games/${g.slug}`}>
              {g.name}
            </Link>
          ))}
        </nav>
        <nav aria-label="Footer" className="foot-links">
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
    </footer>
  );
}
