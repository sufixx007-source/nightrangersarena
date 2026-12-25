// Everything about the studio that appears on the site. Change it here only.

export const SITE = {
  name: 'Night Rangers Arena',
  url: 'https://nightrangersarena.netlify.app',
  email: 'aliahmad0262626@gmail.com',
  play: 'https://play.google.com/store/apps/developer?id=Night+Rangers+Arena',
  /** The day the privacy policy or the terms were last changed. Update it with every change of the text. */
  policyDate: 'December 25, 2026',
  termsDate: 'December 25, 2026',
} as const;

export interface Game {
  id: string;
  name: string;
  kind: string;
  text: string;
  icon: string;
  /** A wide picture (16:9). Games with one get a large block, the others a card. */
  picture?: string;
  /** Not on Google Play yet: the card says "Coming soon" and has no link. Delete this field on the day the game is live. */
  soon?: true;
}

/**
 * All games. A new game: put its icon (256 x 256) into public/games/ and add a block here. Nothing else on the site has to
 * change; the privacy policy and the terms already cover every game.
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
  { id: 'com.nra.goods.sort', name: 'Goods Sort Town', kind: 'Sorting puzzle', text: 'Put three of a kind on one shelf, clear the store and build three shops of your own.', icon: '/games/goods-sort-town.webp', soon: true },
  { id: 'com.nra.pixel.frog', name: 'Pixel Frog Jam', kind: 'Color puzzle', text: 'Send hungry frogs around a picture of cubes. Each one eats only its own color.', icon: '/games/pixel-frog-jam.webp', soon: true },
  { id: 'com.nra.toy.screw', name: 'Toy Screw Jam', kind: '3D screw puzzle', text: 'Turn a toy, take out its screws in the right order and watch it come apart.', icon: '/games/toy-screw-jam.webp', soon: true },
  { id: 'com.nra.juice.sort', name: 'Juice Jug', kind: 'Water sort puzzle', text: 'Pour juice from glass to glass until every glass holds a single color.', icon: '/games/juice-jug.webp', soon: true },
  { id: 'com.nra.word.panorama', name: 'Word Search Panorama', kind: 'Word puzzle', text: 'Find hidden words on photos of 53 beautiful places and collect the postcards.', icon: '/games/word-search-panorama.webp', soon: true },
  { id: 'com.nra.nutty.rings', name: 'Nutty Rings', kind: 'Brain puzzle', text: 'Turn the rings until every gap lets the next one go. Rusty the red panda helps.', icon: '/games/nutty-rings.webp', soon: true },
  { id: 'com.nra.pixel.museum', name: 'Pixel Museum', kind: 'Paint by number', text: 'Color 302 pixel pictures, or your own photos, and hang them on your wall.', icon: '/games/pixel-museum.webp', soon: true },
  { id: 'com.nra.cooking.bay', name: 'Cooking Bay', kind: 'Restaurant game', text: 'Run six restaurants in a sunny harbor town, from burgers to noodles.', icon: '/games/cooking-bay.webp', soon: true },
  { id: 'com.nra.balloon.rise', name: 'Balloon Patrol', kind: 'Arcade', text: 'Guard a rising balloon with one finger and knock everything out of its way.', icon: '/games/balloon-patrol.webp', soon: true },
  { id: 'com.nra.cube.conquest', name: 'Cube Conquest', kind: 'Land battle', text: 'Draw loops, take land from clever rivals and conquer 146 real countries.', icon: '/games/cube-conquest.webp', soon: true },
];

export const playUrl = (id: string): string => `https://play.google.com/store/apps/details?id=${id}`;
