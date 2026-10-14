"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import {
  ArrowRight,
  CalendarDays,
  Check,
  Clock3,
  Phone,
  Search,
  ShoppingBag,
  ShieldCheck,
  Sparkles,
  ZoomIn,
  X,
} from "lucide-react";
import vi from "../messages/vi.json";
import en from "../messages/en.json";
import {
  formatPriceVnd,
  isValidPhone,
  normalizePhone,
  parsePriceVnd,
  todayDateString,
  type DaySlot,
} from "../lib/booking";
import TikTokEmbed from "../components/TikTokEmbed";
import { useInitialLoadTask, useSiteReady } from "../components/SitePreloader";
import { SiteHeader, SiteFooter } from "./components/chrome";
import { motion, AnimatePresence } from "motion/react";
import type { Variants } from "motion/react";
import Reveal from "../components/motion/Reveal";
import { StaggerGroup, StaggerItem } from "../components/motion/Stagger";
import Pressable from "../components/motion/Pressable";
import {
  springSoft,
  springSnappy,
  easeOutExpo,
} from "../components/motion/tokens";
import {
  fallbackServices,
  fallbackCategories,
  categoryLabel,
  type Locale,
  type Service,
} from "../lib/services";

export type View = "home" | "products" | "appointment";
export type { Locale } from "../lib/services";
export const copy = { vi, en };

// Variants entrance dùng chung — khai báo 1 lần để mọi section nhất quán
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease: easeOutExpo },
  },
};
const LashPhotoModal = dynamic(() => import("../components/LashPhotoModal"), {
  ssr: false,
  loading: () => (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-camel-900/60 p-4 backdrop-blur-sm">
      <div className="h-72 w-full max-w-xl animate-pulse rounded-[2rem] bg-camel-100" />
    </div>
  ),
});
const images = {
  hero: "/images/impressive_product/heros.png",
  products: [
    "/images/impressive_product/product_1.png",
    "/images/impressive_product/product_2.png",
    "/images/impressive_product/product_3.png",
    "/images/impressive_product/product_4.png",
  ],
};
// Catalog được nạp từ DB (admin quản lý tại app kaylee-admin) — dữ liệu dưới đây chỉ là fallback khi API lỗi
export let serviceCatalog: Service[] = [...fallbackServices];
export let serviceCategories: string[] = [...fallbackCategories];

let catalogFetchPromise: Promise<void> | null = null;
function refreshServiceCatalog(): Promise<void> {
  if (!catalogFetchPromise) {
    catalogFetchPromise = fetch("/api/services")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data) return;
        const cats = data.categories ?? [];
        const mapped: Service[] = [];
        const names: string[] = [];
        for (const c of cats) {
          names.push(c.name);
          for (const s of c.services ?? [])
            mapped.push({
              vi: s.vi,
              en: s.en,
              price: s.price,
              category: c.name,
              image: s.image ?? undefined,
            });
        }
        if (mapped.length > 0) {
          serviceCatalog = mapped;
          serviceCategories = names;
        }
      })
      .catch(() => {});
  }
  return catalogFetchPromise;
}
const catalogListeners = new Set<() => void>();
export function useServiceCatalog() {
  const [, setTick] = useState(0);
  const [pending, setPending] = useState(true);
  useInitialLoadTask(pending);
  useEffect(() => {
    let active = true;
    const bump = () => setTick((t) => t + 1);
    catalogListeners.add(bump);
    refreshServiceCatalog().then(() => {
      catalogListeners.forEach((fn) => fn());
      if (active) setPending(false);
    });
    return () => {
      active = false;
      catalogListeners.delete(bump);
    };
  }, []);
}
const categoryNotes: Partial<Record<string, { vi: string; en: string }>> = {
  "Style Tự Nhiên": {
    vi: "Tất cả các loại mi đều được sử dụng mi lông thỏ",
    en: "All lash styles are done with rabbit-fur lashes",
  },
};

function groupedServices() {
  return serviceCategories.map((category) => ({
    category,
    services: serviceCatalog.filter((service) => service.category === category),
  }));
}

export default function Home() {
  const [locale, setLocale] = useState<Locale>("vi");
  const router = useRouter();
  const t = copy[locale];
  useServiceCatalog();
  const go = (next: View) =>
    router.push(
      next === "home" ? "/" : next === "products" ? "/dich-vu" : "/dat-lich",
    );
  return (
    <div className="min-h-screen bg-camel-50 text-camel-900">
      <SiteHeader t={t} locale={locale} onLocaleChange={setLocale} />
      <HomeView t={t} locale={locale} go={go} />
      <SiteFooter t={t} />
    </div>
  );
}

function HomeView({ t, locale, go }: any) {
  const ready = useSiteReady();
  return (
    <main>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/background/background.jpeg"
            alt=""
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-camel-50/70" />
        </div>
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-12 md:grid-cols-[1fr_0.9fr] md:py-20 lg:px-10">
          <motion.div
            className="max-w-xl"
            initial="hidden"
            animate={ready ? "show" : "hidden"}
            variants={{
              hidden: {},
              show: {
                transition: { staggerChildren: 0.18, delayChildren: 0.1 },
              },
            }}
          >
            <motion.p
              variants={fadeUp}
              className="mb-6 text-xs font-bold tracking-[0.25em] text-camel-600"
            >
              {t.home.eyebrow}
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="font-serif text-5xl leading-[1.03] tracking-tight text-camel-900 sm:text-7xl"
            >
              {t.home.title}
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="mt-7 max-w-lg text-base leading-7 text-[lab(13 24.71 12.57)]"
            >
              {t.home.description}
            </motion.p>
            <motion.div variants={fadeUp} className="mt-9 flex flex-wrap gap-3">
              <Pressable
                onClick={() => go("appointment")}
                className="rounded-full bg-camel-800 px-6 py-4 text-sm font-semibold text-camel-50 transition-colors hover:bg-camel-700"
              >
                {t.navigation.bookNow}
                <ArrowRight className="ml-2 inline" size={16} />
              </Pressable>
              <Pressable
                onClick={() => go("products")}
                className="rounded-full border border-camel-300 bg-camel-100 px-6 py-4 text-sm font-semibold text-camel-800 transition-colors hover:bg-camel-200"
              >
                {t.home.explore}
              </Pressable>
            </motion.div>
          </motion.div>
          <motion.div
            className="relative"
            initial={{ opacity: 0, y: 36, scale: 0.97 }}
            animate={
              ready
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 0, y: 36, scale: 0.97 }
            }
            transition={{ ...springSoft, delay: 0.35 }}
          >
            <div className="absolute -bottom-5 -left-5 hidden h-28 w-28 rounded-full border border-camel-300 md:block" />
            <img
              src={images.hero}
              alt="Elegant manicure"
              className="relative h-[500px] w-full rounded-[2rem] object-cover shadow-xl shadow-camel-900/10"
            />
            <motion.div
              className="absolute bottom-5 left-5 rounded-2xl bg-camel-50/90 px-5 py-4 backdrop-blur"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              <p className="font-serif text-2xl text-camel-800">01</p>
              <p className="text-xs tracking-wide text-camel-600">
                {locale === "vi"
                  ? "Không gian tinh tế"
                  : "A refined experience"}
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>
      <section className="border-y border-camel-200 bg-camel-100/60">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-10">
          <SectionHeader
            eyebrow={locale === "vi" ? "DỊCH VỤ NỔI BẬT" : "FEATURED SERVICES"}
            title={t.home.services}
          />
          <StaggerGroup className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {serviceCatalog.slice(0, 4).map((service) => (
              <StaggerItem
                key={service.vi}
                className="overflow-hidden rounded-2xl border border-camel-200 bg-camel-50 transition-colors hover:border-camel-500 hover:shadow-sm"
              >
                <motion.div
                  className="h-full"
                  whileHover={{ y: -5 }}
                  transition={springSoft}
                >
                  {service.image && (
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src={service.image}
                        alt={locale === "vi" ? service.vi : service.en}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                    </div>
                  )}
                  <div className="p-5">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-camel-600">
                      {categoryLabel(service.category, locale)}
                    </p>
                    <h3 className="mt-2 font-serif text-xl font-semibold text-camel-900">
                      {locale === "vi" ? service.vi : service.en}
                    </h3>
                    <p className="mt-2 text-sm font-bold text-camel-700">
                      {formatPriceVnd(service.price)}
                    </p>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerGroup>
          <button
            onClick={() => go("products")}
            className="mt-8 text-xs font-bold uppercase tracking-wider text-camel-700 underline underline-offset-4"
          >
            {locale === "vi" ? "Xem toàn bộ dịch vụ" : "View all services"}{" "}
            <ArrowRight className="ml-1 inline" size={13} />
          </button>
        </div>
      </section>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/background/background2.jpeg"
            alt=""
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-camel-50/70" />
        </div>
        <div className="relative mx-auto max-w-7xl px-5 py-20 lg:px-10">
          <SectionHeader
            eyebrow="Nổi bật" //vietnamese
            title={t.home.products}
            desc={t.home.productsDesc}
          />
          <StaggerGroup className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {images.products.map((image) => (
              <StaggerItem key={image}>
                <ProductCard
                  name={image}
                  image={image}
                  button={t.products.view}
                />
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <div className="w-full bg-camel-100/60">
        <TikTokEmbed t={t} />
      </div>

      <section className="relative overflow-hidden mb-10">
        <div className="absolute inset-0">
          <img
            src="/images/background/background3.jpeg"
            alt=""
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-camel-50/70" />
        </div>
        <div className="relative mx-auto max-w-7xl px-5 py-20 lg:px-10">
          <SectionHeader
            eyebrow={locale === "vi" ? "KHÁCH HÀNG NÓI GÌ" : "CLIENT LOVE"}
            title={
              locale === "vi"
                ? "Những lời yêu thương từ khách hàng"
                : "Loved by our clients"
            }
            desc={
              locale === "vi"
                ? "Một vài đánh giá 5 sao gần đây từ Google."
                : "Recent 5-star reviews from Google."
            }
          />
          <StaggerGroup className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              {
                name: "Tuyết Ngân Cao",
                time: "3 tháng trước",
                text: "Mình làm bên này nhiều lần rồi, lần nào dịch vụ cũng tốt như lần đầu mình đến. Nhân viên nhiệt tình, làm kỹ chỉnh chu và giá tốt.",
              },
              {
                name: "Hân Trúc",
                time: "8 tháng trước",
                text: "Bạn làm nail cho mình siêu siêu kỹ, tư vấn nhiệt tình với dễ thương. Mẫu thì ưng quá ưng.",
              },
              {
                name: "Ánh Trần",
                time: "7 tháng trước",
                text: "Mình làm nails ở tiệm lần đầu rất hài lòng. Nhân viên tư vấn kỹ, làm nhẹ tay và rất tỉ mỉ.",
              },
            ].map((review) => (
              <StaggerItem
                key={review.name}
                className="rounded-2xl border border-camel-200 bg-camel-50 p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-camel-700">★★★★★</span>
                  <span className="text-xs text-camel-500">{review.time}</span>
                </div>
                <p className="mt-4 text-sm leading-6 text-camel-700">
                  “{review.text}”
                </p>
                <p className="mt-5 text-sm font-semibold text-camel-900">
                  {review.name}
                </p>
                <p className="mt-1 text-xs text-camel-500">Google review</p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>
      <section className="mx-5 mb-20 overflow-hidden rounded-[2rem] bg-camel-800 px-7 py-16 text-center text-camel-50 lg:mx-auto lg:max-w-7xl">
        <Reveal>
          <img
            src="/images/logo/kaylee-logo-trang.png"
            alt="Kaylee Beauty Studio"
            className="mx-auto h-12 w-auto"
          />
          <h2 className="mx-auto mt-5 max-w-2xl font-serif text-4xl leading-tight sm:text-5xl">
            {t.home.ctaTitle}
          </h2>
          <p className="mx-auto mt-5 text-camel-200">{t.home.ctaDesc}</p>
          <Pressable
            onClick={() => go("appointment")}
            className="mt-8 rounded-full bg-camel-300 px-7 py-4 text-sm font-bold text-camel-900 transition-colors hover:bg-camel-200"
          >
            {t.navigation.bookNow}
            <ArrowRight className="ml-2 inline" size={16} />
          </Pressable>
        </Reveal>
      </section>
    </main>
  );
}

function SectionHeader({ eyebrow, title, desc }: any) {
  return (
    <Reveal>
      <p className="text-xs font-bold tracking-[0.25em] text-camel-600">
        {eyebrow}
      </p>
      <h2 className="mt-3 font-serif text-4xl text-camel-900 sm:text-5xl">
        {title}
      </h2>
      {desc && (
        <p className="mt-4 max-w-md text-sm leading-6 text-[lab(13 24.71 12.57)]">
          {desc}
        </p>
      )}
    </Reveal>
  );
}

export function ServiceCard({
  service,
  locale,
  compact = false,
  active = false,
  onSelect,
  onPreview,
}: {
  service: Service;
  locale: Locale;
  compact?: boolean;
  active?: boolean;
  onSelect?: () => void;
  onPreview?: () => void;
}) {
  const mainAction = onSelect ?? onPreview;
  const serviceName = locale === "vi" ? service.vi : service.en;
  const viewPhotoLabel = locale === "vi" ? "Xem ảnh" : "View photo";
  const viewPhotoHint =
    locale === "vi" ? "Bấm để xem ảnh rõ hơn" : "Click to view photo";
  // Phương án A: thẻ dọc — ảnh trên, tên + giá bên dưới
  if (service.image && onPreview) {
    return (
      <motion.div
        whileHover={{ y: -5 }}
        transition={springSoft}
        className={`group relative overflow-hidden rounded-2xl border transition-colors ${active ? "border-camel-700 bg-camel-100 shadow-md" : "border-camel-200 bg-camel-50 hover:border-camel-500 hover:shadow-sm"}`}
      >
        {active && (
          <motion.span
            aria-hidden="true"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={springSnappy}
            className="absolute right-2.5 top-2.5 z-10 flex h-6 w-6 items-center justify-center rounded-full bg-camel-800 text-camel-50"
          >
            <Check size={14} strokeWidth={3} />
          </motion.span>
        )}
        <button
          type="button"
          onClick={onPreview}
          aria-label={`${viewPhotoLabel}: ${serviceName}`}
          title={viewPhotoHint}
          className="relative block aspect-[4/3] w-full cursor-pointer overflow-hidden"
        >
          <img
            src={service.image}
            alt={serviceName}
            loading="lazy"
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
          <span className="absolute bottom-2 right-2 flex items-center justify-center rounded-full bg-camel-50/85 p-1.5 text-camel-800">
            <ZoomIn size={compact ? 12 : 14} />
          </span>
        </button>
        <button
          type="button"
          onClick={mainAction}
          aria-pressed={onSelect ? active : undefined}
          className={`flex w-full flex-col gap-1 p-4 text-left ${mainAction ? "cursor-pointer" : "cursor-default"}`}
        >
          <span
            className={`font-serif ${compact ? "text-[15px]" : "text-lg"} font-semibold leading-snug text-camel-900`}
          >
            {serviceName}
          </span>
          <span className="text-sm font-bold text-camel-700">
            {formatPriceVnd(service.price)}
          </span>
        </button>
      </motion.div>
    );
  }
  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={springSoft}
      className={`group relative rounded-2xl border transition-colors ${active ? "border-camel-700 bg-camel-100 shadow-md" : "border-camel-200 bg-camel-50 hover:border-camel-500 hover:bg-camel-100 hover:shadow-sm"}`}
    >
      {active && (
        <motion.span
          aria-hidden="true"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={springSnappy}
          className="absolute right-2.5 top-2.5 z-10 flex h-6 w-6 items-center justify-center rounded-full bg-camel-800 text-camel-50"
        >
          <Check size={14} strokeWidth={3} />
        </motion.span>
      )}
      <button
        type="button"
        onClick={mainAction}
        aria-pressed={onSelect ? active : undefined}
        className={`flex w-full flex-col justify-center gap-1.5 p-4 pr-10 text-left ${mainAction ? "cursor-pointer" : "cursor-default"} ${compact ? "min-h-[64px]" : "min-h-[88px]"}`}
      >
        <span
          className={`font-serif ${compact ? "text-[15px]" : "text-lg"} font-semibold leading-snug text-camel-900`}
        >
          {serviceName}
        </span>
        <span className="text-sm font-bold text-camel-700">
          {formatPriceVnd(service.price)}
        </span>
      </button>
    </motion.div>
  );
}
export function ServiceGroups({
  locale,
  onBook,
  filter = "",
}: {
  locale: Locale;
  onBook?: () => void;
  filter?: string;
}) {
  const [preview, setPreview] = useState<number | null>(null);
  const query = filter.trim().toLowerCase();
  const groups = groupedServices()
    .map(({ category, services }) => ({
      category,
      services: services.filter(
        (service) =>
          !query ||
          `${service.vi} ${service.en} ${service.category}`
            .toLowerCase()
            .includes(query),
      ),
    }))
    .filter(({ services }) => services.length > 0);
  return (
    <div className="mt-10 space-y-10">
      {groups.length === 0 && (
        <p className="text-sm text-camel-600">
          {locale === "vi"
            ? `Không tìm thấy dịch vụ nào phù hợp với từ khóa “${filter.trim()}”.`
            : `No services match “${filter.trim()}”.`}
        </p>
      )}
      {groups.map(({ category, services }) => (
        <section key={category}>
          <div className="flex items-end justify-between gap-4 border-b border-camel-200 pb-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-camel-600">
                {categoryLabel(category, locale)}
              </p>
              <h3 className="mt-2 font-serif text-2xl text-camel-900">
                {locale === "vi" ? "Bảng giá dịch vụ" : "Service price list"}
              </h3>
              {categoryNotes[category] && (
                <p className="mt-2 text-xs text-camel-600">
                  {locale === "vi"
                    ? categoryNotes[category]!.vi
                    : categoryNotes[category]!.en}
                </p>
              )}
            </div>
            <span className="text-xs text-camel-500">
              {services.length} {locale === "vi" ? "dịch vụ" : "services"}
            </span>
          </div>
          <motion.div
            layout
            className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {services.map((service) => (
                <motion.div
                  key={service.vi}
                  layout
                  initial={{ opacity: 0, scale: 0.92, y: 18 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={springSoft}
                >
                  <ServiceCard
                    service={service}
                    locale={locale}
                    onPreview={
                      service.image
                        ? () => setPreview(serviceCatalog.indexOf(service))
                        : undefined
                    }
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </section>
      ))}
      <AnimatePresence>
        {preview !== null && (
          <LashPhotoModal
            service={serviceCatalog[preview]}
            locale={locale}
            onBook={onBook}
            onClose={() => setPreview(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
function ServicePicker({
  locale,
  selected,
  onSelect,
}: {
  locale: Locale;
  selected: number[];
  onSelect: (index: number) => void;
}) {
  const [activeCategory, setActiveCategory] = useState(serviceCategories[0]);
  const [preview, setPreview] = useState<number | null>(null);
  const services = serviceCatalog
    .map((service, index) => ({ service, index }))
    .filter(({ service }) => service.category === activeCategory);
  return (
    <div className="mt-4">
      <div className="flex flex-wrap gap-2">
        {serviceCategories.map((category) => (
          <button
            type="button"
            key={category}
            onClick={() => setActiveCategory(category)}
            aria-pressed={category === activeCategory}
            className={`relative rounded-full px-3 py-1.5 text-[11px] font-semibold transition-colors ${category === activeCategory ? "text-camel-50" : "border border-camel-200 bg-camel-50 text-camel-700 hover:border-camel-500 hover:bg-camel-100"}`}
          >
            {category === activeCategory && (
              <motion.span
                layoutId="picker-pill"
                className="absolute inset-0 rounded-full bg-camel-800 shadow-sm"
                transition={springSnappy}
              />
            )}
            <span className="relative z-10">
              {categoryLabel(category, locale)}
            </span>
          </button>
        ))}
      </div>
      <motion.div layout className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {services.map(({ service, index }) => (
            <motion.div
              key={service.vi}
              layout
              initial={{ opacity: 0, scale: 0.92, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={springSoft}
            >
              <ServiceCard
                service={service}
                locale={locale}
                compact
                active={selected.includes(index)}
                onSelect={() => onSelect(index)}
                onPreview={service.image ? () => setPreview(index) : undefined}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      {selected.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-camel-200 pt-4">
          <span className="text-[11px] font-semibold text-camel-600">
            {locale === "vi" ? "Đã chọn:" : "Selected:"}
          </span>
          <AnimatePresence mode="popLayout">
            {selected.map((index) => (
              <motion.button
                type="button"
                key={index}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={springSnappy}
                onClick={() => onSelect(index)}
                aria-label={`${locale === "vi" ? "Bỏ chọn" : "Remove"} ${locale === "vi" ? serviceCatalog[index].vi : serviceCatalog[index].en}`}
                className="flex items-center gap-1.5 rounded-full bg-camel-800 py-1 pl-2.5 pr-2 text-[11px] font-semibold text-camel-50 transition-colors hover:bg-camel-700"
              >
                <span className="max-w-[160px] truncate sm:max-w-[220px]">
                  {locale === "vi"
                    ? serviceCatalog[index].vi
                    : serviceCatalog[index].en}
                </span>
                <X size={11} className="text-camel-300" />
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      )}
      <AnimatePresence>
        {preview !== null && (
          <LashPhotoModal
            service={serviceCatalog[preview]}
            locale={locale}
            selected={selected.includes(preview)}
            onToggleSelect={() => {
              onSelect(preview);
              setPreview(null);
            }}
            onClose={() => setPreview(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
function ProductCard({ name, image, price, label, button }: any) {
  return (
    <motion.article
      className="group"
      whileHover={{ y: -5 }}
      transition={springSoft}
    >
      <div className="relative overflow-hidden rounded-2xl bg-camel-100">
        <img
          src={image}
          alt={name}
          className="h-72 w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
    </motion.article>
  );
}

export function ProductsView({ t, locale, go }: any) {
  const [query, setQuery] = useState("");
  return (
    <main className="mx-auto min-h-[70vh] max-w-7xl px-5 py-16 lg:px-10">
      <SectionHeader
        eyebrow={locale === "vi" ? "BẢNG GIÁ DỊCH VỤ" : "SERVICE MENU"}
        title={locale === "vi" ? "Dịch vụ & bảng giá" : "Services & pricing"}
        desc={
          locale === "vi"
            ? "Khám phá đầy đủ các dịch vụ nối mi, chăm sóc da, nối móng, sơn gel và thiết kế móng."
            : "Explore our complete menu of lash extensions, nail care, gel polish and nail design services."
        }
      />
      <div className="mt-12 flex items-center gap-3 rounded-full border border-camel-200 bg-camel-100 px-4 py-3 sm:w-96">
        <Search size={17} className="text-camel-500" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={
            locale === "vi" ? "Tìm kiếm dịch vụ..." : "Search services..."
          }
          className="w-full bg-transparent text-sm outline-none placeholder:text-camel-500/70"
        />
      </div>
      <div className="mt-4 flex w-fit max-w-full items-center gap-2 rounded-full border border-camel-200 bg-camel-100 px-4 py-2.5 text-xs text-camel-700">
        <ShieldCheck size={15} className="shrink-0 text-camel-600" />
        <span>
          {locale === "vi"
            ? "Quý khách sẽ được bảo hành 3 ngày (tính từ ngày nối)"
            : "Lash sets include a 3-day warranty, counted from the application date"}
        </span>
      </div>
      <ServiceGroups
        locale={locale}
        onBook={() => go("appointment")}
        filter={query}
      />
    </main>
  );
}

export function AppointmentView({ t, locale, go }: any) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [selectedServices, setSelectedServices] = useState<number[]>([]);
  const estimatedTotal = selectedServices.reduce(
    (total, index) => total + parsePriceVnd(serviceCatalog[index].price),
    0,
  );
  const [date, setDate] = useState(todayDateString());
  const [time, setTime] = useState("09:00");
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const days = [
    "09",
    "10",
    "11",
    "12",
    "13",
    "14",
    "15",
    "16",
    "17",
    "18",
    "19",
    "20",
  ];
  const times = [
    "09:00",
    "10:00",
    "11:00",
    "13:00",
    "14:00",
    "15:00",
    "16:00",
    "17:00",
  ];
  const submit = async () => {
    if (!name) {
      setError(t.appointment.validationName);
      return;
    }
    const phoneNormalized = normalizePhone(phone);
    if (!phoneNormalized) {
      setError(t.appointment.validationPhone);
      return;
    }
    if (!isValidPhone(phoneNormalized)) {
      setPhoneError(t.appointment.validationPhoneFormat);
      setError("");
      return;
    }
    if (selectedServices.length === 0) {
      setError(
        locale === "vi"
          ? "Vui lòng chọn ít nhất một dịch vụ"
          : "Please choose at least one service",
      );
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone: phoneNormalized,
          date,
          time,
          services: selectedServices.map((index) => serviceCatalog[index]),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(
          data.error ||
            (locale === "vi"
              ? "Có lỗi xảy ra, vui lòng thử lại."
              : "Something went wrong, please try again."),
        );
        setSubmitting(false);
        return;
      }
      setDone(true);
    } catch {
      setError(
        locale === "vi"
          ? "Không thể kết nối máy chủ. Vui lòng thử lại."
          : "Cannot reach the server. Please try again.",
      );
    }
    setSubmitting(false);
  };
  return (
    <main className="mx-auto max-w-7xl px-5 py-16 lg:px-10">
      <SectionHeader
        eyebrow="SALON STUDIO"
        title={t.appointment.title}
        desc={t.appointment.subtitle}
      />
      <div className="mt-12 grid gap-10 lg:grid-cols-[1.35fr_0.75fr]">
        <div className="relative flex flex-col rounded-[2rem] border border-camel-200 bg-camel-100/50 p-6 sm:p-9">
          <h2 className="font-serif text-2xl">{t.appointment.customer}</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <label className="text-sm font-semibold">
              {t.appointment.name}
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.appointment.namePlaceholder}
                className="mt-2 w-full rounded-xl border border-camel-200 bg-camel-50 px-4 py-3 font-normal outline-none ring-camel-400 focus:ring-2"
              />
            </label>
            <label className="text-sm font-semibold">
              {t.appointment.phone}
              <input
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (phoneError) setPhoneError("");
                }}
                placeholder={t.appointment.phonePlaceholder}
                inputMode="tel"
                className="mt-2 w-full rounded-xl border border-camel-200 bg-camel-50 px-4 py-3 font-normal outline-none ring-camel-400 focus:ring-2"
              />
              {phoneError && (
                <span className="mt-1.5 block text-xs font-medium text-red-600">
                  {phoneError}
                </span>
              )}
            </label>
          </div>
          <h2 className="mt-10 font-serif text-2xl">
            {locale === "vi" ? "Chọn ngày & giờ" : "Choose date & time"}
          </h2>
          <CalendarPicker
            locale={locale}
            date={date}
            setDate={setDate}
            time={time}
            setTime={setTime}
          />
          <h2 className="mt-10 font-serif text-2xl">
            {t.appointment.chooseService}
          </h2>
          <div className="mt-6 rounded-2xl border border-camel-200 bg-camel-50/60 p-4">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs text-camel-600">
                {locale === "vi"
                  ? "Chọn một hoặc nhiều dịch vụ"
                  : "Choose one or more services"}
              </p>
              <span className="text-xs font-semibold text-camel-700">
                {selectedServices.length}{" "}
                {locale === "vi" ? "đã chọn" : "selected"}
              </span>
            </div>
            <ServicePicker
              locale={locale}
              selected={selectedServices}
              onSelect={(index) =>
                setSelectedServices((current) =>
                  current.includes(index)
                    ? current.filter((item) => item !== index)
                    : [...current, index],
                )
              }
            />
            <p className="mt-3 text-xs text-camel-600">
              {locale === "vi"
                ? "Mi nối được bảo hành 3 ngày kể từ ngày nối."
                : "Lash extensions include a 3-day warranty from the application date."}
            </p>
          </div>
          <div className="hidden">
            <div>
              <h2 className="font-serif text-2xl">{t.appointment.date}</h2>
              <div className="mt-5 grid grid-cols-4 gap-2">
                {days.map((d) => (
                  <button
                    key={d}
                    onClick={() => setDate(`2026-09-${d}`)}
                    className={`rounded-lg border py-3 text-sm ${date.endsWith(d) ? "border-camel-800 bg-camel-800 text-camel-50" : "border-camel-200 bg-camel-50 hover:border-camel-400"}`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h2 className="font-serif text-2xl">{t.appointment.time}</h2>
              <div className="mt-5 grid grid-cols-2 gap-2">
                {times.map((x) => (
                  <button
                    key={x}
                    onClick={() => setTime(x)}
                    className={`rounded-lg border py-3 text-sm ${time === x ? "border-camel-800 bg-camel-800 text-camel-50" : "border-camel-200 bg-camel-50 hover:border-camel-400"}`}
                  >
                    {x}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <AnimatePresence>
            {error && (
              <motion.p
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={springSoft}
                className="mt-6 text-sm font-semibold text-red-700"
              >
                {error}
              </motion.p>
            )}
          </AnimatePresence>
          <Pressable
            onClick={submit}
            disabled={submitting}
            className="mt-10 w-full rounded-full bg-camel-800 py-4 text-sm font-bold text-camel-50 transition-colors hover:bg-camel-700 disabled:opacity-60"
          >
            {submitting ? (
              locale === "vi" ? (
                "Đang xử lý..."
              ) : (
                "Processing..."
              )
            ) : (
              <>
                {t.appointment.confirm}
                <ArrowRight className="ml-2 inline" size={16} />
              </>
            )}
          </Pressable>
        </div>
        <aside className="h-fit rounded-[2rem] bg-camel-800 p-7 text-camel-50 lg:sticky lg:top-28">
          <h3 className="mt-5 font-serif text-3xl">
            {locale === "vi" ? "Thông tin đặt lịch" : "Appointment details"}
          </h3>
          <div className="mt-8 space-y-5 border-t border-camel-700 pt-6 text-sm">
            <SummaryRow
              icon={<CalendarDays size={16} />}
              label={locale === "vi" ? "Ngày" : "Date"}
              value={date.split("-").reverse().join("/")}
            />
            <SummaryRow
              icon={<Clock3 size={16} />}
              label={locale === "vi" ? "Giờ" : "Time"}
              value={time}
            />
            <SummaryRow
              icon={<Sparkles size={16} />}
              label={locale === "vi" ? "Khách hàng" : "Customer"}
              value={name || "—"}
            />
            <SummaryRow
              icon={<Phone size={16} />}
              label={locale === "vi" ? "Số điện thoại" : "Phone"}
              value={phone || "—"}
            />
          </div>
          <div className="mt-8 rounded-xl border border-camel-600 bg-camel-700/50 p-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-camel-200">
                {locale === "vi" ? "Bảng giá tạm tính" : "Estimated total"}
              </p>
              <p className="mt-1 text-xs text-camel-300">
                {locale === "vi"
                  ? "Có thể thay đổi khi thực hiện thực tế"
                  : "May change after the appointment"}
              </p>
            </div>
            {selectedServices.length > 0 ? (
              <p className="mt-4 font-serif text-2xl text-camel-50">
                {locale === "vi" ? "Từ " : "From "}
                {estimatedTotal.toLocaleString("vi-VN")}₫
              </p>
            ) : (
              <p className="mt-4 text-xs text-camel-300">
                {locale === "vi"
                  ? "Chưa chọn dịch vụ nào"
                  : "No services selected yet"}
              </p>
            )}
            <div className="mt-4 space-y-2 border-t border-camel-600 pt-4">
              {selectedServices.map((index) => (
                <div key={index} className="flex justify-between gap-3 text-xs">
                  <span>
                    {locale === "vi"
                      ? serviceCatalog[index].vi
                      : serviceCatalog[index].en}
                  </span>
                  <span className="font-medium">
                    {formatPriceVnd(serviceCatalog[index].price)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
      <AnimatePresence>
        {done && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-camel-900/40 p-5 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="w-full max-w-md rounded-[2rem] bg-camel-50 p-9 text-center shadow-2xl"
              initial={{ opacity: 0, y: 44, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.96 }}
              transition={springSoft}
            >
              <motion.span
                className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-camel-200 text-camel-800"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ ...springSnappy, delay: 0.15 }}
              >
                <Check size={28} />
              </motion.span>
              <h2 className="mt-6 font-serif text-4xl text-camel-900">
                {t.appointment.success}
              </h2>
              <p className="mt-4 leading-7 text-camel-700/80">
                {t.appointment.successDesc}
              </p>
              <Pressable
                onClick={() => go("home")}
                className="mt-7 rounded-full bg-camel-800 px-7 py-4 text-sm font-semibold text-camel-50 transition-colors hover:bg-camel-700"
              >
                {t.appointment.home}
              </Pressable>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
// Lịch chọn ngày & giờ: slot sinh từ lịch làm việc của salon theo từng ngày
// (capacity = số nhân viên làm trong slot đó). Shape mới của /api/availability?month=:
// days: { 'YYYY-MM-DD': { closed, remaining, slots: [{ time, capacity, remaining }] } }
function CalendarPicker({ locale, date, setDate, time, setTime }: any) {
  const today = todayDateString();
  const [month, setMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const [days, setDays] = useState<
    Record<string, { closed: boolean; remaining: number; slots: DaySlot[] }>
  >({});
  const [loadError, setLoadError] = useState(false);
  const [initialPending, setInitialPending] = useState(true);
  useInitialLoadTask(initialPending);
  const monthKey = `${month.getFullYear()}-${String(month.getMonth() + 1).padStart(2, "0")}`;
  const dayInfo = days[date] ?? null;
  const slots: DaySlot[] = dayInfo && !dayInfo.closed ? dayInfo.slots : [];
  const openSlots = slots.filter((slot) => slot.remaining > 0);
  useEffect(() => {
    let alive = true;
    setLoadError(false);
    fetch(`/api/availability?month=${monthKey}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (alive) {
          if (data?.days) setDays(data.days);
          else setLoadError(true);
        }
      })
      .catch(() => {
        if (alive) setLoadError(true);
      })
      .finally(() => {
        if (alive) setInitialPending(false);
      });
    return () => {
      alive = false;
    };
  }, [monthKey]);
  // Tự chọn slot đầu tiên còn chỗ khi ngày / dữ liệu thay đổi làm lựa chọn hiện tại mất
  useEffect(() => {
    if (openSlots.some((slot) => slot.time === time)) return;
    if (openSlots[0]) setTime(openSlots[0].time);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [date, days]);
  const firstDay = new Date(month.getFullYear(), month.getMonth(), 1).getDay();
  const daysInMonth = new Date(
    month.getFullYear(),
    month.getMonth() + 1,
    0,
  ).getDate();
  const monthLabel = month.toLocaleDateString(
    locale === "vi" ? "vi-VN" : "en-US",
    { month: "long", year: "numeric" },
  );
  const dayDisabled = (value: string) =>
    value < today ||
    !days[value] ||
    days[value].closed ||
    days[value].remaining === 0;
  const pickDay = (day: number) => {
    const value = `${month.getFullYear()}-${String(month.getMonth() + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    setDate(value);
    const firstOpen = (
      days[value] && !days[value].closed ? days[value].slots : []
    ).find((slot) => slot.remaining > 0);
    if (firstOpen) setTime(firstOpen.time);
  };
  const slotNote = (slot: DaySlot) => {
    if (slot.remaining <= 0) return locale === "vi" ? "Hết chỗ" : "Full";
    if (slot.capacity > 1)
      return locale === "vi"
        ? `Còn ${slot.remaining}`
        : `${slot.remaining} left`;
    return "";
  };
  return (
    <div className="mt-5 grid gap-8 rounded-[1.75rem] border border-camel-200 bg-camel-50 p-5 shadow-[0_12px_35px_rgba(74,52,28,0.06)] sm:p-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(260px,1fr)] lg:gap-10">
      <div className="min-w-0">
        <div className="flex items-center justify-between border-b border-camel-100 pb-4">
          <motion.button
            type="button"
            onClick={() =>
              setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))
            }
            whileTap={{ scale: 0.88 }}
            transition={springSnappy}
            className="flex h-9 w-9 items-center justify-center rounded-full text-xl text-camel-700 transition-colors hover:bg-camel-100"
            aria-label="Previous month"
          >
            ‹
          </motion.button>
          <p className="font-serif text-lg capitalize text-camel-900">
            {monthLabel}
          </p>
          <motion.button
            type="button"
            onClick={() =>
              setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))
            }
            whileTap={{ scale: 0.88 }}
            transition={springSnappy}
            className="flex h-9 w-9 items-center justify-center rounded-full text-xl text-camel-700 transition-colors hover:bg-camel-100"
            aria-label="Next month"
          >
            ›
          </motion.button>
        </div>
        <div className="mt-5 grid grid-cols-7 gap-2 text-center text-[10px] font-bold uppercase tracking-wider text-camel-500">
          {(locale === "vi"
            ? ["CN", "T2", "T3", "T4", "T5", "T6", "T7"]
            : ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
          ).map((day) => (
            <span key={day}>{day}</span>
          ))}
        </div>
        <div className="mt-3 grid grid-cols-7 gap-2">
          {Array.from({ length: firstDay }).map((_, i) => (
            <span key={`empty-${i}`} />
          ))}
          {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => {
            const value = `${month.getFullYear()}-${String(month.getMonth() + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
            const isSelected = value === date;
            const isClosed = dayDisabled(value);
            return (
              <motion.button
                type="button"
                key={value}
                disabled={isClosed}
                onClick={() => pickDay(day)}
                whileTap={isClosed ? undefined : { scale: 0.85 }}
                transition={springSnappy}
                className={`relative aspect-square rounded-xl text-sm font-medium transition-colors ${isSelected ? "text-camel-50" : isClosed ? "text-camel-300 line-through" : "text-camel-800 hover:bg-camel-100"}`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="cal-day-pill"
                    className="absolute inset-0 rounded-xl bg-camel-800 shadow-sm"
                    transition={springSnappy}
                  />
                )}
                <span className="relative z-10">{day}</span>
              </motion.button>
            );
          })}
        </div>
        <p className="mt-4 text-xs leading-5 text-camel-500">
          {locale === "vi"
            ? "Ngày bị gạch đã kín lịch hoặc salon không nhận lịch."
            : "Crossed-out days are fully booked or closed."}
        </p>
      </div>
      <div className="border-t border-camel-100 pt-6 lg:border-l lg:border-t-0 lg:pl-8">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-camel-600">
          {locale === "vi" ? "Khung giờ còn trống" : "Available slots"}
        </p>
        {loadError ? (
          <p className="mt-4 rounded-xl border border-camel-200 bg-camel-100/60 px-4 py-3 text-sm text-camel-600">
            {locale === "vi"
              ? "Không tải được lịch. Vui lòng thử lại sau."
              : "Could not load the schedule. Please try again later."}
          </p>
        ) : dayInfo === null ? (
          <p className="mt-4 rounded-xl border border-camel-200 bg-camel-100/60 px-4 py-3 text-sm text-camel-600">
            {locale === "vi"
              ? "Salon không nhận đặt lịch ngày này."
              : "We are not taking bookings for this day."}
          </p>
        ) : dayInfo.closed || slots.length === 0 ? (
          <p className="mt-4 rounded-xl border border-camel-200 bg-camel-100/60 px-4 py-3 text-sm text-camel-600">
            {locale === "vi"
              ? "Ngày này đã kín lịch hoặc không nhận đặt."
              : "This day is fully booked or closed."}
          </p>
        ) : (
          <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-3">
            {slots.map((slot) => {
              const unavailable = slot.remaining <= 0;
              return (
                <motion.button
                  type="button"
                  key={slot.time}
                  disabled={unavailable}
                  onClick={() => setTime(slot.time)}
                  whileTap={unavailable ? undefined : { scale: 0.93 }}
                  transition={springSnappy}
                  className={`flex min-h-12 flex-col items-center justify-center rounded-xl border px-1 py-2.5 text-sm font-medium transition-colors ${time === slot.time && !unavailable ? "border-camel-700 bg-camel-800 text-camel-50 shadow-sm" : unavailable ? "cursor-not-allowed border-camel-100 bg-camel-100 text-camel-300 line-through" : "border-camel-200 text-camel-700 hover:border-camel-500 hover:bg-camel-50"}`}
                >
                  <span>{slot.time}</span>
                  {slotNote(slot) && (
                    <span
                      className={`text-[10px] font-normal leading-none ${time === slot.time && !unavailable ? "text-camel-200" : "text-camel-500"}`}
                    >
                      {slotNote(slot)}
                    </span>
                  )}
                </motion.button>
              );
            })}
          </div>
        )}
        <div className="mt-4 flex items-center gap-2 text-xs text-camel-600">
          <span className="h-2 w-2 rounded-full bg-camel-800" />
          {locale === "vi" ? "Đã chọn" : "Selected"}
          <span className="ml-3 h-2 w-2 rounded-full bg-camel-200" />
          {locale === "vi" ? "Còn trống" : "Available"}
        </div>
      </div>
    </div>
  );
}

function SummaryRow({ icon, label, value }: any) {
  return (
    <div className="flex gap-3">
      <span className="text-camel-300">{icon}</span>
      <div>
        <p className="text-xs text-camel-300">{label}</p>
        <p className="mt-1">{value}</p>
      </div>
    </div>
  );
}
