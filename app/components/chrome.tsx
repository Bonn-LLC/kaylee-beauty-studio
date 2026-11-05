'use client'

import { useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'motion/react'
import { MapPin, Menu, Phone, X } from 'lucide-react'
import type { Locale } from '@/lib/services'
import { useLocale } from '@/components/LocaleProvider'

const ADDRESS = '26 Hoa Huệ, phường Đức Nhuận, TP. Hồ Chí Minh'

export function SiteHeader({
  t,
  locale,
  onLocaleChange,
}: {
  t: any
  locale: Locale
  onLocaleChange: (l: Locale) => void
}) {
  const [menu, setMenu] = useState(false)
  const { localeHref } = useLocale()
  return (
    <header className="sticky top-0 z-40 border-b border-camel-200/70 bg-camel-50/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-10">
        <Link
          href={localeHref('/')}
          className="group flex items-center"
          aria-label="Kaylee Beauty Studio — về trang chủ"
        >
          <img
            src="/images/logo/kaylee-logo-nau.png"
            alt="Kaylee Beauty Studio"
            className="h-11 w-auto transition group-hover:opacity-80"
          />
        </Link>
        <nav className="hidden items-center gap-9 md:flex">
          <Link href={localeHref('/')} className="nav-link">
            {t.navigation.home}
          </Link>
          <Link href={localeHref('/dich-vu')} className="nav-link">
            {t.navigation.products}
          </Link>
          <Link href={localeHref('/dat-lich')} className="nav-link">
            {t.navigation.appointment}
          </Link>
        </nav>
        <div className="hidden items-center gap-5 md:flex">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-widest">
            <button
              onClick={() => onLocaleChange('vi')}
              className={locale === 'vi' ? 'text-camel-800' : 'text-camel-400'}
            >
              VI
            </button>
            <span className="text-camel-300">|</span>
            <button
              onClick={() => onLocaleChange('en')}
              className={locale === 'en' ? 'text-camel-800' : 'text-camel-400'}
            >
              EN
            </button>
          </div>
          <Link
            href={localeHref('/dat-lich')}
            className="rounded-full bg-camel-800 px-5 py-3 text-xs font-semibold uppercase tracking-widest text-camel-50 transition hover:bg-camel-700"
          >
            {t.navigation.bookNow}
          </Link>
        </div>
        <button className="md:hidden" onClick={() => setMenu(!menu)} aria-label="Toggle menu">
          {menu ? <X /> : <Menu />}
        </button>
      </div>
      <AnimatePresence initial={false}>
        {menu && (
          <motion.div
            key="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-camel-200 bg-camel-50 md:hidden"
          >
            <div className="px-5 py-5">
              <div className="flex flex-col gap-5">
                <Link href={localeHref('/')} onClick={() => setMenu(false)} className="text-left">
                  {t.navigation.home}
                </Link>
                <Link
                  href={localeHref('/dich-vu')}
                  onClick={() => setMenu(false)}
                  className="text-left"
                >
                  {t.navigation.products}
                </Link>
                <Link
                  href={localeHref('/dat-lich')}
                  onClick={() => setMenu(false)}
                  className="text-left"
                >
                  {t.navigation.appointment}
                </Link>
                <div className="flex items-center gap-3 pt-2 text-sm">
                  <button
                    onClick={() => onLocaleChange('vi')}
                    className={locale === 'vi' ? 'font-bold text-camel-800' : 'text-camel-400'}
                  >
                    VI
                  </button>
                  <span>|</span>
                  <button
                    onClick={() => onLocaleChange('en')}
                    className={locale === 'en' ? 'font-bold text-camel-800' : 'text-camel-400'}
                  >
                    EN
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export function SiteFooter({ t }: { t: any }) {
  return (
    <footer className="border-t border-camel-200 bg-camel-100/50">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-10">
        <div className="lg:col-span-2">
          <div className="flex items-center">
            <img
              src="/images/logo/kaylee-logo-nau.png"
              alt="Kaylee Beauty Studio"
              className="h-10 w-auto"
            />
          </div>
          <p className="mt-5 max-w-xs text-sm leading-6 text-camel-700/75">
            {t.footer.description}
          </p>
        </div>
        <div>
          <h3 className="text-xs font-bold uppercase tracking-widest text-camel-600">
            {t.footer.explore}
          </h3>
          <div className="mt-5 flex flex-col gap-3 text-sm">
            <Link href="/" className="text-left">
              {t.navigation.home}
            </Link>
            <Link href="/dich-vu" className="text-left">
              {t.navigation.products}
            </Link>
            <Link href="/dat-lich" className="text-left">
              {t.navigation.appointment}
            </Link>
          </div>
        </div>
        <div>
          <h3 className="text-xs font-bold uppercase tracking-widest text-camel-600">
            {t.footer.contact}
          </h3>
          <p className="mt-5 text-sm leading-7 text-camel-700/80">
            {t.footer.hours}
            <br />
            {t.footer.hoursValue}
            <br />
            <span className="inline-flex items-center gap-2">
              <MapPin size={13} /> {ADDRESS}
            </span>
            <br />
            <span className="inline-flex items-center gap-2">
              <Phone size={13} /> +84 912 345 678
            </span>
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {[
              { href: 'https://www.facebook.com/profile.php?id=61584428326954', label: 'Facebook' },
              { href: 'https://www.tiktok.com/@kaylee.beautystu', label: 'TikTok' },
              { href: 'https://www.instagram.com/kayleebeautystudio', label: 'Instagram' },
            ].map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="rounded-full border border-camel-200 bg-camel-50 px-3.5 py-1.5 text-xs font-semibold text-camel-700 transition hover:bg-camel-800 hover:text-camel-50"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-camel-200 px-5 py-5 text-center text-xs text-camel-600 lg:px-10">
        © 2026 Kaylee Beauty Studio. Crafted with care.
      </div>
    </footer>
  )
}
