import { trackerCounts } from '@/data/windows-11-games';
import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from '@/lib/og-card';

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = 'Games that require Windows 11, tracked by Developers Matrix';

export default function Image() {
  const { total, eleven, ten } = trackerCounts;
  return renderOgCard({
    eyebrow: 'PC game tracker',
    title: 'Games That Require Windows 11',
    subtitle: `Do they run on Windows 10? What Steam reviews show, plus ${total} PC games due in 2027: ${eleven} of the ${eleven + ten} that name a Windows version ask for Windows 11.`,
  });
}
