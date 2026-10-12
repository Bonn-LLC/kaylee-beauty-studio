import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Noto_Sans, Noto_Serif } from 'next/font/google'
import './globals.css'
import SitePreloader from '../components/SitePreloader'

const notoSans = Noto_Sans({ subsets: ['latin', 'vietnamese'], variable: '--font-noto-sans' })
const notoSerif = Noto_Serif({ subsets: ['latin', 'vietnamese'], variable: '--font-noto-serif' })

const SITE_URL = 'https://kaylee-beauty.com'
const SITE_NAME = 'Kaylee Beauty Studio'
const SITE_DESCRIPTION =
  'Kaylee Beauty Studio — nối mi chuyên nghiệp, bảo hành 3 ngày, cùng các dịch vụ chăm sóc & thiết kế móng. Đặt lịch online dễ dàng.'
const OG_IMAGE = '/images/logo/kaylee-logo-nau.png'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'Kaylee Beauty Studio — Nối mi & Nail', template: '%s | Kaylee Beauty Studio' },
  description: SITE_DESCRIPTION,
  keywords: [
    'nối mi',
    'nail',
    'sơn gel',
    'nối móng',
    'thiết kế móng',
    'lash extension',
    'beauty studio',
    'làm đẹp',
    'Kaylee',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'vi_VN',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: 'Kaylee Beauty Studio — Nối mi & Nail',
    description: SITE_DESCRIPTION,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kaylee Beauty Studio — Nối mi & Nail',
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE],
  },
  robots: { index: true, follow: true },
}
export const viewport: Viewport = { colorScheme: 'light', themeColor: '#f8f2ec' }

// Structured data — KHÔNG gồm số điện thoại/địa chỉ đường phố cho tới khi được xác nhận
const beautySalonJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BeautySalon',
  name: SITE_NAME,
  url: SITE_URL,
  image: `${SITE_URL}${OG_IMAGE}`,
  description: SITE_DESCRIPTION,
  priceRange: '₫₫',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '26 Hoa Huệ',
    addressLocality: 'phường Đức Nhuận',
    addressRegion: 'TP. Hồ Chí Minh',
    addressCountry: 'VN',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '09:00',
      closes: '19:00',
    },
  ],
  sameAs: [
    'https://www.facebook.com/profile.php?id=61584428326954',
    'https://www.tiktok.com/@kaylee.beautystu',
    'https://www.instagram.com/kayleebeautystudio',
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Dịch vụ Kaylee Beauty Studio',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Nối mi thiết kế' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Nối mi tự nhiên' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Sơn gel' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Nối móng' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Chăm sóc da' } },
    ],
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="vi" className={`${notoSans.variable} ${notoSerif.variable} bg-camel-50`}><body className="antialiased"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(beautySalonJsonLd) }} /><SitePreloader>{children}</SitePreloader>{process.env.NODE_ENV === 'production' && <Analytics />}</body></html>
}
