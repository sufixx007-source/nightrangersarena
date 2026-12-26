import Link from 'next/link';
import SiteFooter from '@/components/SiteFooter';
import SiteHeader from '@/components/SiteHeader';

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="wrap lost">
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
