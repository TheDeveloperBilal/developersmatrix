import { gamesDatabase, type Game } from "@/data/games-database";
import type { CheckableSpecs } from "@/lib/hardware/check";

/** One game as the homepage checker needs it: the publisher's specs and where they came from. */
export type HomeGame = CheckableSpecs & {
  id: string;
  name: string;
  /** What people type: "GTA 5" for Grand Theft Auto V Enhanced. */
  short: string;
  developer: string;
  /** False when the publisher has released no PC specs, so there is nothing to check. */
  published: boolean;
  source: { label: string; url: string } | null;
  checkedOn: string | null;
  /** Short forms of the minimum spec for the game list. */
  brief: { graphics: string; memory: string; space: string; windows: string };
};

// "NVIDIA GeForce GTX 1060 / AMD Radeon RX 580" becomes "GTX 1060 or RX 580".
// The brand stays where the model number alone would be unclear (GeForce 6600).
const shortGraphics = (text: string) => {
  const cards = text
    .replace(/NVIDIA GeForce (?=GTX|RTX|GT)|AMD Radeon (?=RX|HD|R\d|Vega)/g, "")
    .replace(/NVIDIA (?=GeForce)/g, "")
    .split(/\s+\/\s+/);
  return cards.length > 1 ? `${cards.slice(0, -1).join(", ")} or ${cards[cards.length - 1]}` : text;
};

const shortWindows = (os: string) =>
  /windows 10/i.test(os) ? "Windows 10" : /windows 11/i.test(os) ? "Windows 11" : /64 bit/i.test(os) ? "Any 64 bit" : "Not listed";

const amount = (text: string) => text.match(/\d+(?:\.\d+)?\s*(?:GB|MB)/i)?.[0] ?? "Not listed";

function toHomeGame(g: Game): HomeGame {
  return {
    id: g.id,
    name: g.name,
    short: g.searchName ?? g.name,
    developer: g.developer,
    published: g.requirementsStatus !== "unannounced",
    source: g.requirementsSource ?? null,
    checkedOn: g.requirementsCheckedOn ?? null,
    minimumRequirements: g.minimumRequirements,
    recommendedRequirements: g.recommendedRequirements,
    recommendedPublished: g.recommendedPublished,
    checkerFloor: g.checkerFloor,
    brief: {
      graphics: shortGraphics(g.minimumRequirements.graphics),
      memory: amount(g.minimumRequirements.memory),
      space: amount(g.minimumRequirements.storage),
      windows: shortWindows(g.minimumRequirements.os),
    },
  };
}

// Most searched first, with games that have no PC specs yet at the end. Server
// only: the page passes this list to the checker, so visitors never download
// the whole games database.
const unpublishedLast = (g: Game) => (g.requirementsStatus === "unannounced" ? 1 : 0);
export const homeGames: HomeGame[] = gamesDatabase
  .slice()
  .sort(
    (a, b) => unpublishedLast(a) - unpublishedLast(b) || (b.popularity ?? 0) - (a.popularity ?? 0) || a.name.localeCompare(b.name)
  )
  .map(toHomeGame);

export const publishedGameCount = homeGames.filter((g) => g.published).length;

/** Games whose minimum names Windows 11 only, for the Windows 10 question on the page. */
export const windows11Games = homeGames.filter((g) => g.brief.windows === "Windows 11");
