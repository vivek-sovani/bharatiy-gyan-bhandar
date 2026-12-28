import type { MetadataRoute } from 'next';
import { pageEntries } from '@/lib/page-list';

export const dynamic = 'force-static';

const SITE = `https://vivek-sovani.github.io${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}`;

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['/', '/today/', '/stories/', '/library/', '/introduction/', '/concepts/', '/contributors/', '/living-knowledge/', '/journeys/', '/map/', '/quiz/', '/verses/', '/verses/cards/', '/vedas/suktas/', '/privacy/', ...pageEntries().map((e) => e.path)];
  return paths.map((p) => ({ url: SITE + p }));
}
