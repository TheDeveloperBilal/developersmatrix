import { LAST_CHECKED, trackerCsv } from '@/data/windows-11-games';

// The tracker as a spreadsheet, written from the same data as the page, so the
// two can never disagree.
export const dynamic = 'force-static';

export function GET() {
  return new Response(trackerCsv(), {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="2027-pc-games-windows-11-${LAST_CHECKED}.csv"`,
      'X-Robots-Tag': 'noindex',
    },
  });
}
