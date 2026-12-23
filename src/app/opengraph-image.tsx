import { ImageResponse } from 'next/og';

export const alt = 'Better Bulacan';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        background: '#0A44BD',
        color: '#FFFFFF',
        padding: '72px',
      }}
    >
      <div
        style={{ fontSize: 28, letterSpacing: 2, textTransform: 'uppercase' }}
      >
        Community project
      </div>
      <div style={{ fontSize: 84, fontWeight: 700, marginTop: 16 }}>
        Better Bulacan
      </div>
      <div style={{ fontSize: 32, marginTop: 24, maxWidth: 900 }}>
        Government services and public information for Bulacan, in one place.
      </div>
    </div>,
    size,
  );
}
