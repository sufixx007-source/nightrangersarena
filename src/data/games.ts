// Turns games.json into what the pages use. A new game needs only its entry in games.json: its page, its privacy policy, the
// home page and the sitemap follow by themselves. Pictures are found by their name in public/games/<slug>/ (all optional):
//   icon.webp    256 x 256
//   hero.webp    the figure of the icon without its background
//   1.webp …     screenshots, in this order
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import list from './games.json';

interface Entry {
  name: string;
  package: string;
  /** On Google Play. false: "Coming soon", without a link. */
  live: boolean;
  /** The color of the game's card and pages. */
  color: string;
  kind: string;
  text: string;
  points: string[];
  policy: {
    updated: string;
    /** The game can open photos of the player. */
    photos?: boolean;
    /** The game can share a picture through the phone's share menu. */
    sharing?: boolean;
    /** The game can save a picture to the phone's gallery. */
    saving?: boolean;
    /** Made with the Unity engine. */
    unity?: boolean;
    /** false: no Google Analytics for Firebase in it. The only Google service is AdMob. */
    analytics?: boolean;
    /** false: Android's own backup is switched off for this game. */
    backup?: boolean;
    /** Only for adults, for example because of realistic fights. */
    adult?: boolean;
    /** What the button in Settings that deletes the saved game is called, if not "Reset". */
    reset?: string;
  };
  /** Only if the address must differ from the name. */
  slug?: string;
}
export interface Game extends Entry {
  slug: string;
  icon: string;
  hero: string | null;
  shots: string[];
  store: string;
}

export const slugOf = (name: string): string =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const has = (file: string): boolean => existsSync(join(process.cwd(), 'public', file));

export const GAMES: Game[] = (list as Entry[]).map((g) => {
  const slug = g.slug ?? slugOf(g.name), dir = `/games/${slug}/`, shots: string[] = [];
  for (let i = 1; has(`${dir}${i}.webp`); i++) shots.push(`${dir}${i}.webp`);
  return {
    ...g,
    slug,
    icon: has(`${dir}icon.webp`) ? `${dir}icon.webp` : '/logo-128.webp',
    hero: has(`${dir}hero.webp`) ? `${dir}hero.webp` : null,
    shots,
    store: `https://play.google.com/store/apps/details?id=${g.package}`,
  };
});

export const gameBySlug = (slug: string): Game | undefined => GAMES.find((g) => g.slug === slug);
