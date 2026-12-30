// The privacy policy: one text for all games. For a single game the sentences name it, and what only some games do (photos,
// saving, sharing, the Unity engine) is there only when games.json says so. Change the text here, then the dates in site.ts and
// games.json.
import type { ReactNode } from 'react';
import type { Game } from './games';
import { SITE } from './site';

export interface Section {
  id: string;
  title: string;
  body: ReactNode;
}

const mail = <a href={`mailto:${SITE.email}`}>{SITE.email}</a>;
const ext = (href: string, text: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    {text}
  </a>
);

/** Without a game: the text for all games together. */
export function policySections(game?: Game): Section[] {
  const it = game ? game.name : 'our games', It = game ? game.name : 'Our games', s = Boolean(game), photos = !game || game.policy.photos, sharing = !game || game.policy.sharing, saving = !game || game.policy.saving, unity = !game || game.policy.unity;
  const stats = !game || game.policy.analytics !== false, backup = !game || game.policy.backup !== false, adult = Boolean(game?.policy.adult);
  return [
    {
      id: 'scope',
      title: 'What this page covers',
      body: game ? (
        <>
          <p>
            This is the privacy policy of <strong>{game.name}</strong> for Android (app ID <code>{game.package}</code>), published on Google Play by {SITE.name} (“we”, “us”).
          </p>
          <p>The game has no user accounts. You never have to give us your name, email address, phone number or a password to play.</p>
        </>
      ) : (
        <>
          <p>
            This policy covers every game that {SITE.name} (“we”, “us”) publishes on Google Play, now and in the future, and this website. Most games also have a page of their
            own, linked above, that names what that one game does.
          </p>
          <p>Our games have no user accounts. You never have to give us your name, email address, phone number or a password to play.</p>
        </>
      ),
    },
    {
      id: 'device',
      title: 'What stays on your phone',
      body: (
        <>
          <p>Your progress, coins, unlocked items and settings are saved on your own phone. We do not receive a copy.</p>
          {photos && (
            <p>
              {game ? 'You can pick a photo and turn it into a picture to paint.' : 'If a game lets you pick a photo (for example to turn it into a picture to paint), this happens on your phone only.'} The photo is
              opened and changed on your phone. It is not uploaded, and we cannot see it.
            </p>
          )}
          {saving && (
            <p>{game ? 'When you take a picture, the game saves it to your phone’s own gallery.' : 'If a game lets you save a picture, it goes to your phone’s own gallery.'} It is not uploaded, and we cannot see it.</p>
          )}
          {sharing && <p>When you share a picture, your phone’s own share menu opens. The picture goes only to the app and the person you choose there.</p>}
          {backup && <p>If backup is switched on in your Android settings, Google may include the saved game in your personal backup.</p>}
        </>
      ),
    },
    {
      id: 'collected',
      title: 'What is collected',
      body: (
        <>
          <p>
            {stats ? `The Google services built into ${it} collect the following automatically:` : `${It} itself collects nothing. The ad service in it, Google AdMob, collects the following automatically when the phone is online:`}
          </p>
          <dl className="facts">
            <div>
              <dt>Phone and app</dt>
              <dd>Phone model, Android version, language, screen size, app version and country.</dd>
            </div>
            <div>
              <dt>Identifiers</dt>
              <dd>The Android advertising ID and {stats ? 'an app instance ID' : 'similar IDs that belong to the app on your phone'}. You can reset or delete the advertising ID in your phone’s settings.</dd>
            </div>
            <div>
              <dt>Rough location</dt>
              <dd>The city or region that can be worked out from your internet address. {s ? 'The game does' : 'Our games do'} not ask for your precise (GPS) location.</dd>
            </div>
            {stats && (
              <div>
                <dt>Play activity</dt>
                <dd>Which level was started, won or lost, which helper was used, and how long a session lasted.</dd>
              </div>
            )}
            <div>
              <dt>Ad activity</dt>
              <dd>Which ads were requested, shown, tapped or watched to the end.</dd>
            </div>
            <div>
              <dt>Diagnostics</dt>
              <dd>{stats ? 'Crash details and performance figures, such as the frame rate.' : 'Crash details and performance figures of the ad service, such as how fast it starts.'}</dd>
            </div>
          </dl>
          <p>We do not collect your contacts, messages, call logs, files, or recordings from the microphone or camera.</p>
        </>
      ),
    },
    {
      id: 'why',
      title: 'Why it is collected',
      body: (
        <ul>
          <li>To show ads, which keep {it} free, and to limit how often you see the same ad.</li>
          <li>To give you the reward after you chose to watch a rewarded ad.</li>
          {stats && <li>To see which levels are too hard or too easy, and which phones need a lighter version.</li>}
          <li>{stats ? 'To find and fix crashes, and to detect fraud and invalid ad traffic.' : 'To measure how ads perform, and to detect fraud and invalid ad traffic.'}</li>
        </ul>
      ),
    },
    {
      id: 'partners',
      title: 'Who receives it',
      body: (
        <>
          <p>We do not sell your personal information for money. These services process data for {it} under their own policies:</p>
          <ul>
            <li>
              <strong>Google AdMob</strong> (ads): {ext('https://policies.google.com/privacy', 'Google Privacy Policy')} and{' '}
              {ext('https://policies.google.com/technologies/partner-sites', 'how Google uses data from apps that use its services')}
            </li>
            {stats && (
              <li>
                <strong>Google Analytics for Firebase</strong> (play statistics): {ext('https://firebase.google.com/support/privacy', 'Firebase privacy information')}
              </li>
            )}
            <li>
              <strong>Google Play services</strong> (needed by {stats ? 'the two above' : 'AdMob'}): {ext('https://policies.google.com/privacy', 'Google Privacy Policy')}
            </li>
            {unity && (
              <li>
                <strong>Unity</strong> ({game ? 'the engine this game is made with' : 'only in games built with the Unity engine'}):{' '}
                {ext('https://unity.com/legal/game-player-and-app-user-privacy-policy', 'Unity player privacy policy')}
              </li>
            )}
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
            <strong>Ad consent:</strong> in the European Economic Area, the United Kingdom, Switzerland and other places where the law asks for it, a consent message appears before
            ads are shown. You can change your answer later in the game’s Settings, under “Ad privacy”.
          </li>
          <li>
            <strong>Advertising ID:</strong> open your phone’s Settings, then Google or Privacy, then Ads, and choose “Delete advertising ID”. Ads are then no longer based on your
            interests.
          </li>
          <li>
            <strong>Rewarded ads</strong> are always your choice. No {adult ? 'part of the game' : 'level'} needs one.
          </li>
          <li>
            <strong>Playing offline:</strong> {s ? 'the game works' : 'most of our games work'} without a connection. Nothing is sent until the phone is online again.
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
            <strong>On your phone:</strong> use “{game?.policy.reset ?? 'Reset'}” in the game’s Settings, clear the app’s storage in the Android settings, or uninstall the game. This removes everything the
            game has saved.
          </p>
          <p>
            <strong>{stats ? 'Statistics about your phone' : 'Ad data about your phone'}:</strong> {stats ? 'write' : 'delete the advertising ID as described above, or write'} to {mail} with the name of the game{game ? ` (${game.name})` : ''} and your advertising ID, which your phone shows in
            its ad settings. We will ask for the matching data to be deleted and answer within 30 days.
          </p>
        </>
      ),
    },
    {
      id: 'retention',
      title: 'How long it is kept',
      body: (
        <p>
          {stats
            ? 'Play statistics tied to a phone are kept for up to 14 months in Google Analytics for Firebase and are then deleted automatically. Totals that no longer point to any phone may be kept longer.'
            : 'We keep no data about you or your phone ourselves.'}{' '}
          Google keeps ad data for the periods stated in its own policy.
        </p>
      ),
    },
    {
      id: 'rights',
      title: 'Your legal rights',
      body: (
        <>
          <p>
            Depending on where you live (for example under the GDPR, the UK GDPR or the California Consumer Privacy Act), you may have the right to see, correct, delete or receive a
            copy of data about you, to object to its use, to withdraw consent, to opt out of the sharing of data for targeted ads, and to complain to your local data protection
            authority. You can opt out of targeted ads at any time by deleting the advertising ID as described above. To use any of these rights, write to {mail}. We will never treat
            you differently for doing so.
          </p>
          <p>Our legal bases are your consent (personalized ads and the identifiers they use) and our legitimate interest in running, improving and protecting {it}.</p>
        </>
      ),
    },
    {
      id: 'children',
      title: 'Children',
      body: (
        <p>
          {adult
            ? `${It} is made for adults (18 and over). It shows realistic fights and shooting and is not meant for children or teenagers.`
            : `${It} ${s ? 'is' : 'are'} made for a general audience and ${s ? 'is' : 'are'} not directed at children under 13 (or the higher minimum age in your country).`}{' '}
          We do not knowingly
          collect personal information from children. If you believe a child has given us personal information, write to {mail} and we will delete it.
        </p>
      ),
    },
    {
      id: 'security',
      title: 'Security and transfers',
      body: (
        <p>
          Data travels over encrypted connections. The services listed above may process it on servers outside your country, with the safeguards described in their policies. No system is
          perfectly secure, so we keep what is collected to what this page describes.
        </p>
      ),
    },
    ...(game
      ? []
      : [
          {
            id: 'website',
            title: 'This website',
            body: <p>This website sets no advertising or tracking cookies. Our hosting provider, Netlify, keeps ordinary server logs (such as IP addresses) for security.</p>,
          },
        ]),
    {
      id: 'changes',
      title: 'Changes to this policy',
      body: <p>When something changes, this page is updated and the date at the top changes with it. The link inside {s ? 'the game' : 'each game'} always leads to the current version.</p>,
    },
    { id: 'contact', title: 'Contact', body: <p>Questions about privacy in {game ? game.name : 'any of our games'}: {mail}</p> },
  ];
}

/** The four things most people want to know, above the long text. */
export const inShort = (game?: Game): { title: string; text: string }[] => [
  { title: 'No account', text: 'No name, no email, no password. You just play.' },
  { title: 'Progress stays with you', text: 'Levels and coins are saved on your phone, not with us.' },
  { title: 'Google shows the ads', text: game?.policy.analytics === false ? 'Only AdMob receives device and ad data, listed below.' : 'AdMob and Firebase receive device and play data, listed below.' },
  { title: 'You can have it deleted', text: 'One email is enough. We answer within 30 days.' },
];
