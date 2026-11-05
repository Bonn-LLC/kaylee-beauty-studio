'use client'

import { useLocale } from '../../../components/LocaleProvider'
import Link from 'next/link'
import { ArrowRight, ShieldCheck } from 'lucide-react'
import { SiteHeader, SiteFooter } from '../../components/chrome'
import { formatPriceVnd } from '../../../lib/booking'
import {
  categoryLabel,
  findServiceBySlug,
  slugifyServiceName,
  type Service,
} from '../../../lib/services'
import { copy, serviceCatalog, useServiceCatalog } from '../../page'

export default function ServiceDetailClient({
  slug,
  initialService,
}: {
  slug: string
  initialService: Service
}) {
  const { locale, setLocale, localeHref } = useLocale()
  const t = copy[locale]
  useServiceCatalog()
  const service = findServiceBySlug(serviceCatalog, slug) ?? initialService
  const name = locale === 'vi' ? service.vi : service.en
  const related = serviceCatalog
    .filter((s) => s.category === service.category && slugifyServiceName(s.vi) !== slug)
    .slice(0, 4)
  return (
    <div className="min-h-screen bg-camel-50 text-camel-900">
      <SiteHeader t={t} locale={locale} onLocaleChange={setLocale} />
      <main className="mx-auto max-w-7xl px-5 py-10 lg:px-10">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-camel-500">
          <Link href={localeHref('/')} className="hover:text-camel-800">
            {t.navigation.home}
          </Link>
          <span>/</span>
          <Link href={localeHref('/dich-vu')} className="hover:text-camel-800">
            {t.navigation.products}
          </Link>
          <span>/</span>
          <span className="font-semibold text-camel-800">{name}</span>
        </nav>
        <div className="mt-6 grid gap-8 md:grid-cols-2">
          {service.image && (
            <div className="overflow-hidden rounded-[2rem] border border-camel-200">
              <img src={service.image} alt={name} className="aspect-[4/3] w-full object-cover" />
            </div>
          )}
          <div className={service.image ? '' : 'md:col-span-2 md:max-w-2xl'}>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-camel-600">
              {categoryLabel(service.category, locale)}
            </p>
            <h1 className="mt-3 font-serif text-4xl leading-tight text-camel-900 sm:text-5xl">
              {name}
            </h1>
            {locale === 'vi' && service.en !== service.vi && (
              <p className="mt-2 text-sm text-camel-500">{service.en}</p>
            )}
            <p className="mt-5 font-serif text-3xl font-bold text-camel-800">
              {formatPriceVnd(service.price)}
            </p>
            <div className="mt-4 flex w-fit max-w-full items-center gap-2 rounded-full border border-camel-200 bg-camel-100 px-4 py-2.5 text-xs text-camel-700">
              <ShieldCheck size={15} className="shrink-0 text-camel-600" />
              <span>
                {locale === 'vi'
                  ? 'Mi nối được bảo hành 3 ngày kể từ ngày nối.'
                  : 'Lash extensions include a 3-day warranty from the application date.'}
              </span>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={localeHref('/dat-lich')}
                className="rounded-full bg-camel-800 px-6 py-4 text-sm font-semibold text-camel-50 transition hover:bg-camel-700"
              >
                {t.navigation.bookNow}
                <ArrowRight className="ml-2 inline" size={16} />
              </Link>
              <Link
                href={localeHref('/dich-vu')}
                className="rounded-full border border-camel-300 bg-camel-100 px-6 py-4 text-sm font-semibold text-camel-800 transition hover:bg-camel-200"
              >
                {locale === 'vi' ? 'Xem bảng giá' : 'View price list'}
              </Link>
            </div>
          </div>
        </div>
        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="font-serif text-2xl text-camel-900 sm:text-3xl">
              {locale === 'vi' ? 'Dịch vụ liên quan' : 'Related services'}
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((s) => {
                const sSlug = slugifyServiceName(s.vi)
                const sName = locale === 'vi' ? s.vi : s.en
                return (
                  <Link
                    key={s.vi}
                    href={localeHref(`/dich-vu/${sSlug}`)}
                    className="group overflow-hidden rounded-2xl border border-camel-200 bg-camel-50 transition hover:border-camel-500 hover:shadow-sm"
                  >
                    {s.image && (
                      <div className="aspect-[4/3] overflow-hidden">
                        <img
                          src={s.image}
                          alt={sName}
                          loading="lazy"
                          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                        />
                      </div>
                    )}
                    <div className="p-4">
                      <p className="font-serif text-base font-semibold leading-snug text-camel-900">
                        {sName}
                      </p>
                      <p className="mt-1 text-sm font-bold text-camel-700">
                        {formatPriceVnd(s.price)}
                      </p>
                    </div>
                  </Link>
                )
              })}
            </div>
          </section>
        )}
      </main>
      <SiteFooter t={t} />
    </div>
  )
}
