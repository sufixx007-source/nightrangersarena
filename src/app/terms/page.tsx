import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';
import type { Section } from '@/data/policy';
import { SITE } from '@/data/site';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'The terms for playing Night Rangers Arena games.',
  alternates: { canonical: '/terms' },
};

const sections: Section[] = [
  { id: 'accept', title: 'Using our games', body: <p>These terms apply to every game published by {SITE.name}, now and in the future, and to this website. By installing or playing a game you agree to them. If you do not agree, please do not use the game.</p> },
  { id: 'license', title: 'What you may do', body: <p>We give you a personal, non-exclusive right to install and play our games on your devices for entertainment. You may share screenshots and videos of your play. You may not copy, sell, modify or reverse engineer a game, or remove its notices, except where the law allows it.</p> },
  { id: 'fair', title: 'Fair play', body: <p>Do not use our games for anything unlawful, do not interfere with how they work, and do not create false ad views or clicks.</p> },
  { id: 'virtual', title: 'Coins, items and rewards', body: <p>Coins and unlocked items exist only inside a game. They have no value in money and cannot be exchanged or refunded. Progress is saved on your device: resetting it, clearing the app’s storage or uninstalling the game deletes it, and we cannot bring it back.</p> },
  { id: 'ads', title: 'Ads', body: <p>Our games are free and show ads. Watching a rewarded ad is always optional. We do not control the products or websites that ads lead to.</p> },
  { id: 'ip', title: 'Ownership', body: <p>The code, art, music, names and levels of our games belong to {SITE.name} or are used under license. The Credits page of each game lists the open-source software in it.</p> },
  { id: 'liability', title: 'No guarantee', body: <p>Our games are provided “as they are”. We work to keep them running well, but we cannot promise that they are free of faults on every device. As far as the law allows, we are not liable for indirect losses that come from using them. Nothing here limits rights you have as a consumer.</p> },
  { id: 'changes', title: 'Changes', body: <p>We may update these terms. The date at the top shows the latest version, and playing on after a change means that you accept it.</p> },
  { id: 'contact', title: 'Contact', body: <p>Questions about these terms: <a href={`mailto:${SITE.email}`}>{SITE.email}</a></p> },
];

export default function Terms() {
  return <LegalPage title="Terms of Service" date={SITE.termsDate} intro="The short rules for playing our games." sections={sections} />;
}
