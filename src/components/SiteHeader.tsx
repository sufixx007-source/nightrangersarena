import Link from 'next/link';
import { SITE } from '@/data/site';

export default function SiteHeader() {
  return (
    <header className="top">
      <Link href="/" className="top-brand">
        <img src="/logo-128.webp" alt="" width={44} height={44} />
        <span>{SITE.name}</span>
      </Link>
      <nav className="top-nav" aria-label="Main">
        <Link href="/#games">Games</Link>
        <Link href="/support">Support</Link>
        <Link href="/privacy-policy">Privacy</Link>
      </nav>
    </header>
  );
}
