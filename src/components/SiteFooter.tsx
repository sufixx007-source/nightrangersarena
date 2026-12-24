import Link from 'next/link';
import { SITE } from '@/data/site';

export default function SiteFooter() {
  return (
    <footer className="foot">
      <div className="foot-in">
        <p className="foot-name">{SITE.name}</p>
        <nav aria-label="Footer">
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/terms">Terms of Service</Link>
          <Link href="/support">Support</Link>
          <a href={SITE.play} target="_blank" rel="noopener noreferrer">
            Google Play
          </a>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </nav>
        <p className="foot-small">© {new Date().getFullYear()} {SITE.name}. Google Play is a trademark of Google LLC.</p>
      </div>
    </footer>
  );
}
