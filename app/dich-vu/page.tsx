import type { Metadata } from 'next'
import DichVuClient from './dich-vu-client'
import { fallbackServices, slugifyServiceName } from '../../lib/services'

const SITE_URL = 'https://kaylee-beauty.com'

export const metadata: Metadata = {
  title: 'Dịch vụ & Bảng giá',
  description:
    'Khám phá đầy đủ bảng giá dịch vụ nối mi, chăm sóc da, nối móng, sơn gel và thiết kế móng tại Kaylee Beauty Studio. Đặt lịch online dễ dàng, bảo hành 3 ngày.',
  alternates: { canonical: '/dich-vu' },
  openGraph: {
    title: 'Dịch vụ & Bảng giá | Kaylee Beauty Studio',
    description: 'Bảng giá nối mi, nail, sơn gel tại Kaylee Beauty Studio — bảo hành 3 ngày, đặt lịch online.',
    url: `${SITE_URL}/dich-vu`,
    images: [{ url: '/images/logo/kaylee-logo-nau.png', width: 1200, height: 630, alt: 'Kaylee Beauty Studio' }],
  },
}

const itemListJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Bảng giá dịch vụ Kaylee Beauty Studio',
  itemListElement: fallbackServices.slice(0, 30).map((s, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': 'Service',
      name: s.vi,
      url: `${SITE_URL}/dich-vu/${slugifyServiceName(s.vi)}`,
    },
  })),
}

export default function DichVuPage() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }} />
    <DichVuClient />
  </>
}
