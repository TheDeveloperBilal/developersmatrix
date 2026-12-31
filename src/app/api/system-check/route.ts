import { NextRequest, NextResponse } from 'next/server';
import { gamesDatabase } from '@/data/games-database';
import { matchHardware, suggestHardware } from '@/lib/hardware/catalogue';
import { checkPc, meetsMinimum, whatToChange } from '@/lib/hardware/check';

export const runtime = 'nodejs';

interface SystemSpecs {
  cpu: string;
  gpu: string;
  ram: number;
  storage: number;
}

function invalid(field: 'cpu' | 'gpu' | 'ram' | 'storage' | 'game', error: string, suggestions: string[] = []) {
  return NextResponse.json({ error, field, suggestions }, { status: 422 });
}

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Send the game and your hardware as JSON.' }, { status: 400 });
  }

  const { gameId, userSpecs } = (body ?? {}) as { gameId?: string; userSpecs?: Partial<SystemSpecs> };
  if (!gameId || !userSpecs) {
    return NextResponse.json({ error: 'Game ID and user specs are required' }, { status: 400 });
  }

  const game = gamesDatabase.find((g) => g.id === gameId);
  if (!game) {
    return NextResponse.json({ error: 'Game not found in database' }, { status: 404 });
  }
  if (game.requirementsStatus === 'unannounced') {
    return invalid(
      'game',
      `${game.developer} has not published PC requirements for ${game.searchName || game.name}, so there is nothing to check your PC against yet.`
    );
  }

  const cpuText = typeof userSpecs.cpu === 'string' ? userSpecs.cpu.slice(0, 120) : '';
  const gpuText = typeof userSpecs.gpu === 'string' ? userSpecs.gpu.slice(0, 120) : '';
  const ram = Number(userSpecs.ram);
  const storage = Number(userSpecs.storage);

  // Only hardware that exists in the catalogue can be scored. Anything else,
  // including random text, is rejected instead of being given a made up score.
  const cpu = matchHardware(cpuText, 'cpu');
  if (!cpu) {
    return invalid(
      'cpu',
      'We do not recognise that processor. Pick your model from the list.',
      suggestHardware(cpuText, 'cpu', 5).map((h) => h.name)
    );
  }
  const gpu = matchHardware(gpuText, 'gpu');
  if (!gpu) {
    return invalid(
      'gpu',
      'We do not recognise that graphics card. Pick your model from the list.',
      suggestHardware(gpuText, 'gpu', 5).map((h) => h.name)
    );
  }
  if (!Number.isFinite(ram) || ram < 1 || ram > 512) {
    return invalid('ram', 'Enter your memory in GB, between 1 and 512.');
  }
  if (!Number.isFinite(storage) || storage < 0 || storage > 100000) {
    return invalid('storage', 'Enter your free storage in GB.');
  }

  const checked = checkPc(cpu, gpu, { ram, storage }, game);
  const { performance, compared } = checked;
  const hasRecommended = game.recommendedPublished !== false;

  return NextResponse.json({
    game: { id: game.id, name: game.name },
    matched: { cpu: cpu.name, gpu: gpu.name },
    canRun: meetsMinimum(performance),
    performance,
    compared,
    upgrades: whatToChange(game, checked),
    requirements: {
      minimum: game.minimumRequirements,
      recommended: hasRecommended ? game.recommendedRequirements : null,
    },
    note: game.requirementsNote ?? null,
  });
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q');
  const trending = searchParams.get('trending');

  let games = gamesDatabase;
  if (trending === 'true') games = games.filter((g) => g.trending);
  if (query) {
    const q = query.toLowerCase();
    games = games.filter(
      (g) => g.name.toLowerCase().includes(q) || g.genre.some((genre) => genre.toLowerCase().includes(q))
    );
  }

  return NextResponse.json({
    games: games.map((g) => ({
      id: g.id,
      name: g.name,
      genre: g.genre,
      releaseDate: g.releaseDate,
      price: g.price,
      imageUrl: g.imageUrl,
      trending: g.trending,
      popularity: g.popularity,
    })),
  });
}
