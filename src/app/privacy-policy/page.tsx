import type { Metadata } from 'next';
import LegalPage, { type Section } from '@/components/LegalPage';
import { SITE } from '@/data/site';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'One privacy policy for every Night Rangers Arena game: what is collected, why, and how to have it deleted.',
  alternates: { canonical: '/privacy-policy' },
};

const mail = <a href={`mailto:${SITE.email}`}>{SITE.email}</a>;
const ext = (href: string, text: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    {text}
  </a>
);

const sections: Section[] = [
  {
    id: 'scope',
    title: 'Which games this covers',
    body: (
      <>
        <p>
          This policy applies to every game and app that {SITE.name} (“we”, “us”) publishes on Google Play, now and in the future, and to this website. It is the same
          for all of them, and every one of our games links to this page.
        </p>
        <p>Our games have no user accounts. You never have to give us your name, email address, phone number or a password to play.</p>
      </>
    ),
  },
  {
    id: 'device',
    title: 'What stays on your device',
    body: (
      <>
        <p>Your progress, coins, unlocked items and settings are saved on your own device. We do not receive a copy.</p>
        <p>
          If a game lets you pick a photo (for example to turn it into a picture to color), the photo is opened and changed on your device only. It is not
          uploaded, and we cannot see it.
        </p>
        <p>
          If you share a picture or a result from a game, your phone’s own share menu opens. It goes only to the app and the person you choose there.
        </p>
        <p>If device backup is switched on in your Android settings, Google may include a game’s saved data in your personal backup.</p>
      </>
    ),
  },
  {
    id: 'collected',
    title: 'What is collected',
    body: (
      <>
        <p>The services built into our games collect the following automatically:</p>
        <ul>
          <li>
            <strong>Device and app details:</strong> device model, Android version, language, screen size, app version and country.
          </li>
          <li>
            <strong>Identifiers:</strong> the Android advertising ID and an app instance ID. You can reset or delete the advertising ID in your device settings.
          </li>
          <li>
            <strong>IP address and approximate location:</strong> the city or region that can be worked out from your internet connection. Our games do not ask
            for your precise (GPS) location.
          </li>
          <li>
            <strong>Play activity:</strong> for example which level was started, won or lost, which button was used, and how long a session lasted.
          </li>
          <li>
            <strong>Ad activity:</strong> which ads were requested, shown, tapped or watched to the end.
          </li>
          <li>
            <strong>Diagnostics:</strong> crash details and performance figures, such as the frame rate.
          </li>
        </ul>
        <p>We do not collect your contacts, messages, call logs, files, microphone or camera recordings.</p>
      </>
    ),
  },
  {
    id: 'why',
    title: 'Why it is collected',
    body: (
      <ul>
        <li>To show ads, which keep our games free, and to limit how often you see the same ad.</li>
        <li>To give you the reward after you choose to watch a rewarded ad.</li>
        <li>To understand which levels are too hard or too easy, and which phones need a lighter version.</li>
        <li>To find and fix crashes, and to detect fraud and invalid ad traffic.</li>
      </ul>
    ),
  },
  {
    id: 'partners',
    title: 'Who receives it',
    body: (
      <>
        <p>We do not sell your personal information for money. These services process data for our games under their own policies:</p>
        <ul>
          <li>
            <strong>Google AdMob</strong> (ads): {ext('https://policies.google.com/privacy', 'Google Privacy Policy')} and{' '}
            {ext('https://policies.google.com/technologies/partner-sites', 'how Google uses data from apps that use its services')}
          </li>
          <li>
            <strong>Google Analytics for Firebase</strong> (play statistics): {ext('https://firebase.google.com/support/privacy', 'Firebase privacy information')}
          </li>
          <li>
            <strong>Google Play services</strong> (needed by the two above): {ext('https://policies.google.com/privacy', 'Google Privacy Policy')}
          </li>
          <li>
            <strong>Unity</strong> (only in games built with the Unity engine): {ext('https://unity.com/legal/game-player-and-app-user-privacy-policy', 'Unity player privacy policy')}
          </li>
        </ul>
        <p>AdMob may pass data to its own advertising partners. We may also disclose information when the law requires it.</p>
      </>
    ),
  },
  {
    id: 'choices',
    title: 'Your choices',
    body: (
      <ul>
        <li>
          <strong>Ad consent:</strong> in the European Economic Area, the United Kingdom, Switzerland and other places where the law asks for it, a consent message
          appears before ads are shown. Your answer also decides whether Google may use our play statistics for ads; the statistics themselves are part of every game. You can change your answer later in the game’s Settings, under “Ad
          privacy”.
        </li>
        <li>
          <strong>Advertising ID:</strong> open your phone’s Settings, then Google or Privacy, then Ads, and choose “Delete advertising ID”. Ads are then no longer
          based on your interests.
        </li>
        <li>
          <strong>Rewarded ads</strong> are always your choice. A game never needs one to be playable.
        </li>
        <li>
          <strong>Playing offline:</strong> most of our games work without a connection. Nothing is sent until the device is online again.
        </li>
      </ul>
    ),
  },
  {
    id: 'deletion',
    title: 'Deleting your data',
    body: (
      <>
        <p>
          <strong>On your device:</strong> use “Reset” or “Reset progress” in the game’s Settings, clear the app’s storage in Android settings, or uninstall the game. This
          removes everything the game has saved.
        </p>
        <p>
          <strong>Statistics about your device:</strong> write to {mail} with the name of the game and your advertising ID (shown in your phone’s ad settings). We will
          ask for the matching data to be deleted and answer within 30 days.
        </p>
      </>
    ),
  },
  {
    id: 'retention',
    title: 'How long it is kept',
    body: (
      <p>
        Play statistics tied to a device are kept for up to 14 months in Google Analytics for Firebase and are then deleted automatically. Totals that no longer point
        to any device may be kept longer. Google keeps ad data for the periods stated in its own policy.
      </p>
    ),
  },
  {
    id: 'rights',
    title: 'Your legal rights',
    body: (
      <>
        <p>
          Depending on where you live (for example under the GDPR, the UK GDPR or the California Consumer Privacy Act), you may have the right to see, correct, delete or
          receive a copy of data about you, to object to its use, to withdraw consent, to opt out of the sharing of data for targeted ads, and to complain to your
          local data protection authority. You can opt out of targeted ads at any time by deleting the advertising ID as described above. To use any of these rights, write to {mail}. We will never treat you differently for doing so.
        </p>
        <p>
          Our legal bases are your consent (personalized ads and the identifiers they use) and our legitimate interest in running, improving and protecting our games.
        </p>
      </>
    ),
  },
  {
    id: 'children',
    title: 'Children',
    body: (
      <p>
        Our games are made for a general audience and are not directed at children under 13 (or the higher minimum age in your country). We do not knowingly collect
        personal information from children. If you believe a child has given us personal information, write to {mail} and we will delete it.
      </p>
    ),
  },
  {
    id: 'security',
    title: 'Security and transfers',
    body: (
      <p>
        Data travels over encrypted connections. The services listed above may process it on servers outside your country, with the safeguards described in their
        policies. No system is perfectly secure, so we keep what is collected to what this page describes.
      </p>
    ),
  },
  {
    id: 'website',
    title: 'This website',
    body: (
      <p>
        This website sets no advertising or tracking cookies. Our hosting provider, Netlify, keeps ordinary server logs (such as IP addresses) for security.
      </p>
    ),
  },
  {
    id: 'changes',
    title: 'Changes to this policy',
    body: (
      <p>
        When something changes, this page is updated and the date at the top changes with it. Because every game links here, you always read the current version.
      </p>
    ),
  },
  { id: 'contact', title: 'Contact', body: <p>Questions about privacy in any of our games: {mail}</p> },
];

export default function PrivacyPolicy() {
  return (
    <LegalPage
      title="Privacy Policy"
      date={SITE.policyDate}
      intro="One policy for all our games. In short: your progress stays on your phone, our games show ads and count how levels are played, and you can have your data deleted."
      sections={sections}
    />
  );
}
