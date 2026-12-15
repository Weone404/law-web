import { ImageResponse } from 'next/og';

export const alt = 'Legal Justice Group — advocates';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 80, background: '#F7F4EE', color: '#0F1B2D', fontFamily: 'Georgia, serif' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div style={{ width: 64, height: 64, border: '2px solid #0F1B2D', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28 }}>LG</div>
          <div style={{ fontSize: 40 }}>Legal Justice Group</div>
        </div>
        <div style={{ fontSize: 72, lineHeight: 1.05, maxWidth: 980 }}>Clear counsel for criminal, family, property and civil matters.</div>
        <div style={{ display: 'flex', width: '100%', height: 6, background: '#A07A3F' }} />
      </div>
    ),
    size,
  );
}
