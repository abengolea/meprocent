import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'MEPROCENT INDUSTRIAL PARTNERS — Tu conocimiento. Tu oportunidad. Nuestro respaldo.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#14263b',
          color: 'white',
          padding: '64px 72px',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              fontSize: 22,
              letterSpacing: 4,
              textTransform: 'uppercase',
              color: '#F07D3F',
              fontWeight: 700,
            }}
          >
            MEPROCENT INDUSTRIAL PARTNERS
          </div>
          <div style={{ marginTop: 28, fontSize: 54, fontWeight: 800, lineHeight: 1.1, maxWidth: 900 }}>
            Tu conocimiento. Tu oportunidad. Nuestro respaldo.
          </div>
          <div style={{ marginTop: 24, fontSize: 26, color: 'rgba(255,255,255,0.72)', maxWidth: 820 }}>
            Respaldo empresarial para técnicos independientes y contratistas industriales.
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 20, color: 'rgba(255,255,255,0.55)' }}>
          <span>San Nicolás · Buenos Aires · Argentina</span>
          <span>meprocent.com.ar</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
