import { getIndexableTrendSlugs, getTrendBySlug } from '@/data/trends-data';
import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from '@/lib/og-card';

// Social card for every trend report, built from the report's own title.
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = 'Trend report on Developers Matrix';

export const dynamicParams = false;

export function generateStaticParams() {
  return getIndexableTrendSlugs().map((slug) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const trend = getTrendBySlug(slug);
  return renderOgCard({
    eyebrow: 'Trend Radar',
    title: trend?.title ?? 'Trend reports',
    subtitle: trend ? `Sourced and dated. Updated ${new Date(trend.updatedAt || trend.publishedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })}.` : undefined,
  });
}
