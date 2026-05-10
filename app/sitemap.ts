import type { MetadataRoute } from 'next';
import { PLAYS } from '@/lib/plays';

const BASE = process.env.NEXT_PUBLIC_SITE_URL || 'https://skene.show';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = ['', '/plays', '/about', '/events', '/history'].map((path) => ({
    url: `${BASE}${path}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: path === '' ? 1.0 : 0.8,
  }));
  const playRoutes = PLAYS.map((p) => ({
    url: `${BASE}/plays/${p.slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));
  return [...staticRoutes, ...playRoutes];
}
