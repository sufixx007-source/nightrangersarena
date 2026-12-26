import type { Metadata } from 'next';
import Link from 'next/link';
import InShort from '@/components/InShort';
import LegalPage from '@/components/LegalPage';
import { GAMES } from '@/data/games';
import { policySections } from '@/data/policy';
import { SITE } from '@/data/site';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: `The privacy policy of every ${SITE.name} game: what is collected, why, and how to have it deleted.`,
  alternates: { canonical: '/privacy-policy' },
};

export default function PrivacyPolicy() {
  return (
    <LegalPage title="Privacy Policy" date={SITE.policyDate} intro="This text covers all our games. Looking for one of them? Its own page is right here." sections={policySections()}>
      <nav className="wrap pick" aria-label="Privacy policy of one game">
        {GAMES.map((g) => (
          <Link key={g.slug} href={`/privacy-policy/${g.slug}`} style={{ background: g.color, color: g.ink }}>
            <img src={g.icon} alt="" width={40} height={40} />
            {g.name}
          </Link>
        ))}
      </nav>
      <InShort />
    </LegalPage>
  );
}
