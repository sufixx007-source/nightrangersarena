import type { MetadataRoute } from 'next';
import { GAMES } from '@/data/games';
import { SITE } from '@/data/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const games = GAMES.flatMap((g) => [`/games/${g.slug}`, `/privacy-policy/${g.slug}`]);
  return ['', '/privacy-policy', '/terms', '/support', ...games].map((p) => ({ url: SITE.url + p }));
}
