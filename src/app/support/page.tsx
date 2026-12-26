import type { Metadata } from 'next';
import Link from 'next/link';
import LegalPage from '@/components/LegalPage';
import type { Section } from '@/data/policy';
import { SITE } from '@/data/site';

export const metadata: Metadata = {
  title: 'Support',
  description: 'Help with Night Rangers Arena games: slow play, missing rewards, lost progress and data deletion.',
  alternates: { canonical: '/support' },
};

const mail = <a href={`mailto:${SITE.email}`}>{SITE.email}</a>;

const sections: Section[] = [
  { id: 'write', title: 'Write to us', body: <p>Send the name of the game, your phone model and what happened to {mail}. A screenshot helps.</p> },
  { id: 'slow', title: 'The game runs slowly', body: <p>Open Settings in the game and choose a lower graphics level, or 30 FPS. Close other apps and switch off battery saver while you play.</p> },
  { id: 'reward', title: 'I watched an ad and got nothing', body: <p>A reward is given once the ad has played to its end. If the ad was closed early or the connection dropped, please try again. If it keeps happening, write to us with the time it happened.</p> },
  { id: 'ads', title: 'Change my ad choices', body: <p>Where the law asks for it, the game’s Settings have a line called “Ad privacy”. Open it to change your answer. On every phone you can also delete the advertising ID in the Android settings, under Google or Privacy, then Ads.</p> },
  { id: 'progress', title: 'My progress is gone', body: <p>Progress is saved on your phone, not on a server. It is deleted when the app’s storage is cleared or the game is uninstalled, and we have no copy to bring back.</p> },
  { id: 'delete', title: 'Delete my data', body: <p>Use “Reset” or “Reset progress” in the game’s Settings to delete what is saved on your phone. For statistics about your device, follow the steps in the <Link href="/privacy-policy#deletion">privacy policy</Link>.</p> },
];

export default function Support() {
  return <LegalPage title="Support" date={SITE.policyDate} intro="Quick answers first. If yours is not here, write to us." sections={sections} />;
}
