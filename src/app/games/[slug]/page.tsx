import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import SiteFooter from '@/components/SiteFooter';
import SiteHeader from '@/components/SiteHeader';
import { gameBySlug, GAMES } from '@/data/games';
import { SITE } from '@/data/site';

export const dynamicParams = false;
export const generateStaticParams = () => GAMES.map(({ slug }) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const g = gameBySlug((await params).slug);
  if (!g) return {};
  return { title: g.name, description: g.text, alternates: { canonical: `/games/${g.slug}` }, openGraph: { title: g.name, description: g.text, images: [g.icon] } };
}

export default async function GamePage({ params }: Props) {
  const g = gameBySlug((await params).slug);
  if (!g) notFound();
  return (
    <>
      <SiteHeader />
      <main>
        <section className="game-top" style={{ background: g.color, color: g.ink }}>
          <div className="wrap game-top-in">
            <div>
              <p className="game-kind">{g.kind}</p>
              <h1>{g.name}</h1>
              <p className="game-text">{g.text}</p>
              {g.live ? (
                <a className="btn btn-dark" href={g.store} target="_blank" rel="noopener noreferrer">
                  Get it on Google Play
                </a>
              ) : (
                <p className="game-soon">Coming soon to Google Play</p>
              )}
            </div>
            <img className={g.hero ? 'game-hero' : 'game-hero game-hero-icon'} src={g.hero ?? g.icon} alt="" />
          </div>
        </section>
        {g.shots.length > 0 && (
          <section className="shots" aria-label="Pictures from the game">
            <div>
              {g.shots.map((s, i) => (
                <img key={s} src={s} alt={`${g.name}, picture ${i + 1} from the game`} loading={i > 2 ? 'lazy' : undefined} />
              ))}
            </div>
          </section>
        )}
        <section className="wrap game-more">
          <div>
            <h2>What is in it</h2>
            <ul>
              {g.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
              <li>Free, offline, no account</li>
            </ul>
          </div>
          <div>
            <h2>Help and privacy</h2>
            <p>
              <Link href={`/privacy-policy/${g.slug}`}>Privacy policy of {g.name}</Link>
            </p>
            <p>
              <Link href="/support">Quick answers to common questions</Link>
            </p>
            <p>
              Or write to <a href={`mailto:${SITE.email}?subject=${encodeURIComponent(g.name)}`}>{SITE.email}</a>
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
