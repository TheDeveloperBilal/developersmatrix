import { trackerCounts } from '@/data/windows-11-games';
import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from '@/lib/og-card';

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = '2027 PC games that need Windows 11, tracked by Developers Matrix';

export default function Image() {
  const { total, eleven, ten } = trackerCounts;
  return renderOgCard({
    eyebrow: 'PC game tracker',
    title: '2027 PC Games That Need Windows 11',
    subtitle: `${eleven} of the ${eleven + ten} games with a published Windows version ask for Windows 11. ${total} games tracked.`,
  });
}
