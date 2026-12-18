import { gamesDatabase } from '@/data/games-database';
import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from '@/lib/og-card';

// Social card for every game requirements page, built from the game's own data.
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = 'PC system requirements check on Developers Matrix';

export function generateStaticParams() {
  return gamesDatabase.map((g) => ({ game: g.id }));
}

export default async function Image({ params }: { params: Promise<{ game: string }> }) {
  const { game: id } = await params;
  const game = gamesDatabase.find((g) => g.id === id);
  const name = game?.name ?? 'PC games';
  const announced = game?.requirementsStatus !== 'unannounced';
  return renderOgCard({
    eyebrow: 'Can You Run It',
    title: announced ? `${name} PC System Requirements` : `${name}: PC Requirements Status`,
    subtitle: announced
      ? 'Minimum and recommended specs from the publisher, plus a free check of your own PC.'
      : 'What is confirmed, what is not, and how to judge your own PC.',
  });
}
