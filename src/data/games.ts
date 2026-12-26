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
  /** The color of the game's tile and pages. */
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
    /** Made with the Unity engine. */
    unity?: boolean;
  };
  /** Only if the address must differ from the name. */
  slug?: string;
}
export interface Game extends Entry {
  slug: string;
  icon: string;
  hero: string | null;
  shots: string[];
  /** Letters on the game's color: dark or white. */
  ink: string;
  store: string;
}

export const slugOf = (name: string): string =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

function inkOn(color: string): string {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.3 ? '#17103a' : '#ffffff';
}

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
    ink: inkOn(g.color),
    store: `https://play.google.com/store/apps/details?id=${g.package}`,
  };
});

export const gameBySlug = (slug: string): Game | undefined => GAMES.find((g) => g.slug === slug);
