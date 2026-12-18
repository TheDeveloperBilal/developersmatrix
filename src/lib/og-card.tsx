import { ImageResponse } from 'next/og';

// One branded 1200 x 630 social card, used by pages that have no picture of
// their own (game requirement pages and trend reports). It is generated at
// build time from the page's own title, so every shared link shows what the
// page is about instead of a generic logo.
export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = 'image/png';

type OgCardProps = {
  eyebrow: string;
  title: string;
  subtitle?: string;
};

export function renderOgCard({ eyebrow, title, subtitle }: OgCardProps) {
  const titleSize = title.length > 60 ? 54 : title.length > 40 ? 62 : 72;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background: '#120b2e',
          color: '#ffffff',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ width: 14, height: 44, background: '#a78bfa', borderRadius: 4 }} />
          <div style={{ fontSize: 30, letterSpacing: 2, textTransform: 'uppercase', color: '#c4b5fd' }}>{eyebrow}</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ fontSize: titleSize, fontWeight: 700, lineHeight: 1.1, maxWidth: 1050 }}>{title}</div>
          {subtitle ? (
            <div style={{ fontSize: 30, lineHeight: 1.35, color: '#d4d4e8', maxWidth: 1000 }}>{subtitle}</div>
          ) : null}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 28, color: '#c4b5fd' }}>
          <div style={{ fontWeight: 700, color: '#ffffff' }}>Developers Matrix</div>
          <div>developersmatrix.com</div>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
