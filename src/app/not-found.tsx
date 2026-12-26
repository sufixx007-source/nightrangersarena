import Link from 'next/link';
import SiteFooter from '@/components/SiteFooter';
import SiteHeader from '@/components/SiteHeader';
import { gameBySlug } from '@/data/games';

export default function NotFound() {
  const frog = gameBySlug('pixel-frog-jam')?.hero;
  return (
    <>
      <SiteHeader />
      <main className="wrap lost">
        {frog && <img src={frog} alt="" width={480} height={423} />}
        <h1>Nothing at this address</h1>
        <p>The page may have moved. All games are on the home page.</p>
        <Link className="btn" href="/">
          Home page
        </Link>
      </main>
      <SiteFooter />
    </>
  );
}
