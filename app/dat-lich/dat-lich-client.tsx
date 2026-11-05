'use client'

import { useLocale } from '../../components/LocaleProvider'
import { useRouter } from 'next/navigation'
import { SiteHeader, SiteFooter } from '../components/chrome'
import { AppointmentView, copy, useServiceCatalog, type View } from '../page'

export default function DatLichClient() {
  const { locale, setLocale, localeHref } = useLocale()
  const router = useRouter()
  const t = copy[locale]
  useServiceCatalog()
  const go = (next: View) =>
    router.push(localeHref(next === 'home' ? '/' : next === 'products' ? '/dich-vu' : '/dat-lich'))
  return (
    <div className="min-h-screen bg-camel-50 text-camel-900">
      <SiteHeader t={t} locale={locale} onLocaleChange={setLocale} />
      <AppointmentView t={t} locale={locale} go={go} />
      <SiteFooter t={t} />
    </div>
  )
}
