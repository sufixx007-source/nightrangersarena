// Everything about the studio that appears on the site. Change it here only.

export const SITE = {
  name: 'Night Rangers Arena',
  url: 'https://nightrangersarena.netlify.app',
  email: 'aliahmad0262626@gmail.com',
  play: 'https://play.google.com/store/apps/developer?id=Night+Rangers+Arena',
  /** The day the privacy policy or the terms were last changed. Update it with every change of the text. */
  policyDate: '24 December 2026',
  termsDate: '24 December 2026',
} as const;

export interface Game {
  id: string;
  name: string;
  kind: string;
  text: string;
  icon: string;
  picture?: string;
}

/**
 * The games on Google Play. A new game: put its icon (256 x 256) and one wide picture into public/games/ and add a block
 * here. Nothing else on the site has to change; the privacy policy already covers every game.
 */
export const GAMES: Game[] = [
  {
    id: 'com.nra.turkey.taxi',
    name: 'Real Sheru Bhai Taxi Simulator',
    kind: 'Driving simulator',
    text: 'Start with one cab. Pick up passengers across a 3D city, beat the clock through crowded markets and wide highways, and earn your way to a better ride.',
    icon: '/games/taxi-icon.webp',
    picture: '/games/taxi-1.webp',
  },
  {
    id: 'com.nra.van',
    name: 'Sheru Bhai Van Simulator Game',
    kind: 'Driving simulator',
    text: 'Run a passenger van from Central Station to the coast. Board your riders, drive smoothly, arrive on time and grow a fleet of vans.',
    icon: '/games/van-icon.webp',
    picture: '/games/van-1.webp',
  },
];

export const playUrl = (id: string): string => `https://play.google.com/store/apps/details?id=${id}`;
