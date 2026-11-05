import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { allServiceSlugs, fallbackServices, findServiceBySlug } from '../../../lib/services'
import ServiceDetailClient from './service-detail-client'
import { SITE_URL } from '../../../lib/site'

export async function generateStaticParams() {
  return allServiceSlugs(fallbackServices).map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const service = findServiceBySlug(fallbackServices, slug)
  if (!service) return { title: 'Không tìm thấy dịch vụ' }
  const url = `/dich-vu/${slug}`
  const description = `${service.vi} tại Kaylee Beauty Studio — bảng giá ${service.price}, đặt lịch online dễ dàng, bảo hành 3 ngày cho mi nối.`
  return {
    title: `${service.vi} — Bảng giá`,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${service.vi} | Kaylee Beauty Studio`,
      description,
      url: `${SITE_URL}${url}`,
      images: service.image
        ? [{ url: service.image, alt: service.vi }]
        : [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Kaylee Beauty Studio' }],
    },
  }
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = findServiceBySlug(fallbackServices, slug)
  if (!service) notFound()
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.vi,
    alternateName: service.en,
    url: `${SITE_URL}/dich-vu/${slug}`,
    provider: { '@type': 'BeautySalon', name: 'Kaylee Beauty Studio', url: SITE_URL },
    ...(service.image ? { image: `${SITE_URL}${service.image}` } : {}),
  }
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ServiceDetailClient slug={slug} initialService={service} />
    </>
  )
}
