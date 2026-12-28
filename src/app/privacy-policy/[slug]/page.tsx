import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import InShort from '@/components/InShort';
import LegalPage from '@/components/LegalPage';
import { gameBySlug, GAMES } from '@/data/games';
import { policySections } from '@/data/policy';

export const dynamicParams = false;
export const generateStaticParams = () => GAMES.map(({ slug }) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const g = gameBySlug((await params).slug);
  if (!g) return {};
  return {
    title: `${g.name}: Privacy Policy`,
    description: `The privacy policy of ${g.name}: what is collected, why, and how to have it deleted.`,
    alternates: { canonical: `/privacy-policy/${g.slug}` },
  };
}

export default async function GamePolicy({ params }: Props) {
  const g = gameBySlug((await params).slug);
  if (!g) notFound();
  return (
    <LegalPage title="Privacy Policy" date={g.policy.updated} game={g} intro={`What ${g.name} knows about you, what it does not, and how to have it deleted.`} sections={policySections(g)}>
      <InShort game={g} />
    </LegalPage>
  );
}
