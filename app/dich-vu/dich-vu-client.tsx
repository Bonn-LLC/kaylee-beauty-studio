'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { SiteHeader, SiteFooter } from '../components/chrome'
import { ProductsView, copy, useServiceCatalog, type Locale, type View } from '../page'

export default function DichVuClient() {
  const [locale, setLocale] = useState<Locale>('vi')
  const router = useRouter()
  const t = copy[locale]
  useServiceCatalog()
  const go = (next: View) => router.push(next === 'home' ? '/' : next === 'products' ? '/dich-vu' : '/dat-lich')
  return <div className="min-h-screen bg-camel-50 text-camel-900">
    <SiteHeader t={t} locale={locale} onLocaleChange={setLocale} />
    <ProductsView t={t} locale={locale} go={go} />
    <SiteFooter t={t} />
  </div>
}
