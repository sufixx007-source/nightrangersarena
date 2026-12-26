import Link from 'next/link';
import { SITE } from '@/data/site';

export default function SiteHeader() {
  return (
    <header className="top">
      <div className="wrap top-in">
        <Link href="/" className="top-brand" aria-label={`${SITE.name}, home page`}>
          <img src="/logo-128.webp" alt="" width={48} height={48} />
          <span>{SITE.name}</span>
        </Link>
        <nav className="top-nav" aria-label="Main">
          <Link href="/#games">Games</Link>
          <Link href="/support">Support</Link>
          <Link href="/privacy-policy">Privacy</Link>
        </nav>
      </div>
    </header>
  );
}
