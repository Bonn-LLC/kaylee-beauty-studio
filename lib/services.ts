// Du lieu dung chung cho SEO (server) va client — khong phu thuoc browser API.
export type Locale = 'vi' | 'en'

export type Service = { vi: string; en: string; price: string; category: string; image?: string }

// Catalog fallback (dong bo voi du lieu mac dinh trong app/page.tsx).
// Runtime se duoc refresh tu /api/services; ban static (sitemap/metadata)
// dung fallback nay.
export const fallbackServices: Service[] = [
  {
    vi: 'Anime Douyin',
    en: 'Anime Douyin',
    price: '400.000',
    category: 'Style Thiết Kế',
    image: '/images/lashes/anime-douyin.jpg',
  },
  {
    vi: 'Mi Đuôi Cá',
    en: 'Fishtail lashes',
    price: '400.000',
    category: 'Style Thiết Kế',
    image: '/images/lashes/mi-duoi-ca.jpg',
  },
  {
    vi: 'Foxy',
    en: 'Foxy',
    price: '420.000',
    category: 'Style Thiết Kế',
    image: '/images/lashes/foxy.jpg',
  },
  {
    vi: 'Ulzang',
    en: 'Ulzang',
    price: '400.000',
    category: 'Style Thiết Kế',
    image: '/images/lashes/ulzang.jpg',
  },
  {
    vi: 'Volum',
    en: 'Volume',
    price: '300.000',
    category: 'Style Thiết Kế',
    image: '/images/lashes/volum.jpg',
  },
  {
    vi: 'Katun',
    en: 'Katun',
    price: '350.000',
    category: 'Style Thiết Kế',
    image: '/images/lashes/katun.jpg',
  },
  {
    vi: 'Mi Đa Tầng',
    en: 'Layered lashes',
    price: '450.000',
    category: 'Style Thiết Kế',
    image: '/images/lashes/mi-da-tang.jpg',
  },
  {
    vi: 'Fox eyes',
    en: 'Fox eyes',
    price: '420.000',
    category: 'Style Thiết Kế',
    image: '/images/lashes/fox-eyes.jpg',
  },
  {
    vi: 'Anime',
    en: 'Anime',
    price: '400.000',
    category: 'Style Thiết Kế',
    image: '/images/lashes/anime.jpg',
  },
  {
    vi: 'Classic',
    en: 'Classic',
    price: '300.000',
    category: 'Style Tự Nhiên',
    image: '/images/lashes/classic.jpg',
  },
  {
    vi: 'Anime Baby',
    en: 'Anime Baby',
    price: '350.000',
    category: 'Style Tự Nhiên',
    image: '/images/lashes/anime-baby.jpg',
  },
  {
    vi: 'Sole',
    en: 'Sole',
    price: '350.000',
    category: 'Style Tự Nhiên',
    image: '/images/lashes/sole.jpg',
  },
  { vi: 'Uốn mi', en: 'Lash lift', price: '150.000', category: 'Các dịch vụ khác' },
  {
    vi: 'Uốn mi + phủ đen',
    en: 'Lash lift + black tint',
    price: '200.000',
    category: 'Các dịch vụ khác',
  },
  { vi: 'Mi dưới', en: 'Bottom lashes', price: '50.000', category: 'Các dịch vụ khác' },
  { vi: 'Tháo Mi', en: 'Lash removal', price: '50.000', category: 'Các dịch vụ khác' },
  { vi: 'Dặm mi', en: 'Lash refill', price: '200.000 – 250.000', category: 'Các dịch vụ khác' },
  { vi: 'Cắt da tay', en: 'Manicure cuticle care', price: '30.000/bộ', category: 'Chăm sóc da' },
  {
    vi: 'Cắt da tay (nam)',
    en: 'Men’s manicure cuticle care',
    price: '50.000/bộ',
    category: 'Chăm sóc da',
  },
  { vi: 'Cắt da chân', en: 'Pedicure cuticle care', price: '40.000/bộ', category: 'Chăm sóc da' },
  {
    vi: 'Cắt da chân (nam)',
    en: 'Men’s pedicure cuticle care',
    price: '60.000/bộ',
    category: 'Chăm sóc da',
  },
  { vi: 'Phá sơn gel', en: 'Gel removal', price: '30.000/bộ', category: 'Chăm sóc da' },
  {
    vi: 'Phá gel cứng / móng up / bột',
    en: 'Hard gel, tip or acrylic removal',
    price: '50.000/bộ',
    category: 'Chăm sóc da',
  },
  { vi: 'Sơn gel', en: 'Gel polish', price: '100.000/bộ', category: 'Sơn gel' },
  {
    vi: 'Sơn gel cao cấp Kaise',
    en: 'Kaise premium gel',
    price: '130.000/bộ',
    category: 'Sơn gel',
  },
  { vi: 'Sơn thạch', en: 'Jelly gel', price: '120.000/bộ', category: 'Sơn gel' },
  {
    vi: 'Sơn thạch cao cấp Kaise',
    en: 'Kaise premium jelly gel',
    price: '150.000/bộ',
    category: 'Sơn gel',
  },
  { vi: 'Sơn mắt mèo cao cấp', en: 'Premium cat eye', price: '160.000/bộ', category: 'Sơn gel' },
  { vi: 'Mix nhiều màu', en: 'Multi-color mix', price: '30.000/bộ', category: 'Sơn gel' },
  { vi: 'Mix một màu', en: 'Single-color mix', price: '10.000/bộ', category: 'Sơn gel' },
  { vi: 'Sơn nhũ', en: 'Shimmer polish', price: '150.000/bộ', category: 'Sơn gel' },
  {
    vi: 'Phủ thêm nhũ, kim tuyến',
    en: 'Glitter or shimmer add-on',
    price: '50.000/bộ',
    category: 'Sơn gel',
  },
  { vi: 'Top trứng cút', en: 'Quail egg top coat', price: '80.000/bộ', category: 'Sơn gel' },
  {
    vi: 'Gắn móng giả (Base)',
    en: 'False nail tips (Base)',
    price: '120.000/bộ',
    category: 'Nối móng',
  },
  { vi: 'Fill móng up', en: 'Gel tip fill', price: '80.000/bộ', category: 'Nối móng' },
  {
    vi: 'Nối móng tip + đắp gel',
    en: 'Tip extensions + gel overlay',
    price: '290.000/bộ',
    category: 'Nối móng',
  },
  { vi: 'Fill móng đắp', en: 'Overlay fill', price: '180.000/bộ', category: 'Nối móng' },
  {
    vi: 'Phủ gel + tạo cầu móng',
    en: 'Gel overlay + nail structure',
    price: '100.000/bộ',
    category: 'Nối móng',
  },
  {
    vi: 'Cứng móng + tạo cầu móng',
    en: 'Nail strengthening + structure',
    price: '70.000/bộ',
    category: 'Nối móng',
  },
  { vi: 'Cứng móng', en: 'Nail strengthening', price: '50.000/bộ', category: 'Nối móng' },
  { vi: 'French đầu móng', en: 'French tips', price: '10.000 – 25.000/ngón', category: 'Design' },
  { vi: 'Ombre', en: 'Ombre', price: '15.000 – 20.000/ngón', category: 'Design' },
  { vi: 'Tráng gương', en: 'Chrome', price: '10.000 – 20.000/ngón', category: 'Design' },
  { vi: 'Vẽ gel nổi', en: '3D gel art', price: '10.000 – 50.000/ngón', category: 'Design' },
  {
    vi: 'Vẽ móng, vẽ design',
    en: 'Nail art and design',
    price: '5.000 – 35.000/ngón',
    category: 'Design',
  },
  { vi: 'Vẽ hoạt hình', en: 'Cartoon nail art', price: '35.000 – 60.000/ngón', category: 'Design' },
  {
    vi: 'Nặn nổi thú',
    en: '3D animal sculpting',
    price: '25.000 – 60.000/cái',
    category: 'Design',
  },
  {
    vi: 'Đính đá, charm',
    en: 'Rhinestones and charms',
    price: '5.000 – 60.000/cái',
    category: 'Design',
  },
  {
    vi: 'Đắp nhũ, xà cừ, dán line, hoa khô',
    en: 'Shimmer, shell, line and dried flowers',
    price: '10.000 – 30.000/ngón',
    category: 'Design',
  },
  { vi: 'Dán sticker', en: 'Sticker', price: '5.000 – 20.000/cái', category: 'Design' },
  {
    vi: 'Chà gót chân – phục hồi da',
    en: 'Heel scrub & skin recovery',
    price: '160.000 – 220.000',
    category: 'Chăm sóc da',
  },
]

export const fallbackCategories: string[] = [
  'Style Thiết Kế',
  'Style Tự Nhiên',
  'Các dịch vụ khác',
  'Chăm sóc da',
  'Nối móng',
  'Sơn gel',
  'Design',
]

/** 'Mi Duoi Ca' -> 'mi-duoi-ca' (khong dau, kebab-case). */
export function slugifyServiceName(name: string): string {
  return name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function findServiceBySlug(services: Service[], slug: string): Service | undefined {
  return services.find((s) => slugifyServiceName(s.vi) === slug)
}

export function allServiceSlugs(services: Service[]): string[] {
  const seen = new Set<string>()
  const slugs: string[] = []
  for (const s of services) {
    const slug = slugifyServiceName(s.vi)
    if (!seen.has(slug)) {
      seen.add(slug)
      slugs.push(slug)
    }
  }
  return slugs
}

export function categoryLabel(category: string, locale: Locale) {
  if (locale === 'vi') return category
  return (
    {
      'Style Thiết Kế': 'Designed lash styles',
      'Style Tự Nhiên': 'Natural lash styles',
      'Các dịch vụ khác': 'Other services',
      'Chăm sóc da': 'Nail & skin care',
      'Nối móng': 'Nail extensions',
      'Sơn gel': 'Gel polish',
      Design: 'Nail design',
    }[category as keyof Record<string, string>] || category
  )
}
