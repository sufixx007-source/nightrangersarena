import Link from 'next/link';
import SiteFooter from '@/components/SiteFooter';
import SiteHeader from '@/components/SiteHeader';

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="legal-head" style={{ minHeight: '60vh' }}>
        <h1>This page does not exist</h1>
        <p className="legal-intro">The address may have changed. Start again from the home page.</p>
        <p style={{ marginTop: 26 }}>
          <Link className="btn" href="/">
            Home page
          </Link>
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
