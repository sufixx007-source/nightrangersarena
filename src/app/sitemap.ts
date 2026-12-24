import type { MetadataRoute } from 'next';
import { SITE } from '@/data/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/privacy-policy', '/terms', '/support'].map((p) => ({ url: SITE.url + p }));
}
