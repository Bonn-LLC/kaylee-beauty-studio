import { ImageResponse } from 'next/og'

// Ảnh preview 1200x630 hiển thị khi share link lên Facebook / Zalo / Messenger.
// Next.js tự sinh <meta property="og:image"> trỏ tới route này (absolute theo metadataBase).
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const alt = 'Kaylee Beauty Studio — Nối mi & Nail'

async function loadFont(url: string): Promise<ArrayBuffer> {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`OG font fetch failed: ${url}`)
  return res.arrayBuffer()
}

export default async function OgImage() {
  const [serifBold, sansRegular] = await Promise.all([
    loadFont(
      'https://cdn.jsdelivr.net/fontsource/fonts/noto-serif@latest/vietnamese-700-normal.woff',
    ),
    loadFont(
      'https://cdn.jsdelivr.net/fontsource/fonts/noto-sans@latest/vietnamese-400-normal.woff',
    ),
  ])

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#251a0e',
        backgroundImage: 'linear-gradient(135deg, #251a0e 0%, #4a341c 55%, #704e29 100%)',
        color: '#f8f2ec',
        fontFamily: 'Noto Sans',
      }}
    >
      <div
        style={{
          display: 'flex',
          fontFamily: 'Noto Serif',
          fontWeight: 700,
          fontSize: 128,
          lineHeight: 1,
        }}
      >
        Kaylee<span style={{ color: '#d6b48f' }}>.</span>
      </div>
      <div style={{ marginTop: 20, fontSize: 30, letterSpacing: 18, color: '#d6b48f' }}>
        BEAUTY STUDIO
      </div>
      <div style={{ marginTop: 36, width: 120, height: 2, backgroundColor: '#ba8145' }} />
      <div style={{ marginTop: 32, fontSize: 36, color: '#f1e6da' }}>
        Nối mi &amp; Nail · Bảo hành 3 ngày
      </div>
      <div style={{ marginTop: 18, fontSize: 24, color: '#c8a87e' }}>
        26 Hoa Huệ, P. Đức Nhuận, TP. Hồ Chí Minh · 09:00 – 19:00
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: 'Noto Serif', data: serifBold, weight: 700 as const, style: 'normal' as const },
        { name: 'Noto Sans', data: sansRegular, weight: 400 as const, style: 'normal' as const },
      ],
    },
  )
}
