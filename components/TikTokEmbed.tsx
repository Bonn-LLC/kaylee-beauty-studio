"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Music2, RotateCcw } from "lucide-react";

const TIKTOK_SCRIPT = "https://www.tiktok.com/embed.js";
const PROFILE_URL = "https://www.tiktok.com/@kaylee.beautystu";
// Thumbnail dự phòng khi embed lỗi: 3 ảnh dịch vụ ghép kiểu lưới TikTok
const THUMBS = [
  "/images/lashes/anime-douyin.jpg",
  "/images/lashes/fox-eyes.jpg",
  "/images/lashes/ulzang.jpg",
];

/**
 * Creator embed TikTok (@kaylee.beautystu) đặt sau section "Sản phẩm nổi bật".
 * Trang chủ là view-switch client-side (HomeView unmount/remount khi chuyển tab),
 * nên mỗi lần mount phải đảm bảo script embed.js quét lại blockquote —
 * script chỉ xử lý các blockquote tồn tại tại thời điểm nó chạy.
 *
 * Embed TikTok hay trả iframe lỗi (VD "overload-protect", chiều cao ~150px) —
 * không đọc được nội dung iframe (cross-origin) nên phát hiện lỗi bằng cách
 * theo dõi: sau ~11s mà chưa có iframe cao >240px thì coi là lỗi và thay bằng
 * thumbnail + link sang TikTok.
 */
export default function TikTokEmbed({ t }: { t: any }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setFailed(false);
    // Gỡ script cũ (nếu có) rồi nạp lại để quét blockquote vừa render
    document.querySelector(`script[src="${TIKTOK_SCRIPT}"]`)?.remove();
    const script = document.createElement("script");
    script.src = TIKTOK_SCRIPT;
    script.async = true;
    document.body.appendChild(script);

    const check = (round: number) => {
      if (cancelled) return;
      const iframe = containerRef.current?.querySelector(
        "blockquote.tiktok-embed iframe",
      );
      if (iframe && iframe.getBoundingClientRect().height > 240) return; // embed đã tải tốt
      if (round < 3) setTimeout(() => check(round + 1), 2500);
      else setFailed(true);
    };
    const timer = setTimeout(() => check(0), 3500);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [attempt]);

  return (
    <section data-preload-ignore className="mx-auto max-w-7xl px-5 py-20 lg:px-10">
      <p className="text-xs font-bold tracking-[0.25em] text-camel-600">
        {t.home.tiktokEyebrow}
      </p>
      <h2 className="mt-3 font-serif text-4xl text-camel-900 sm:text-5xl">
        {t.home.tiktokTitle}
      </h2>
      <p className="mt-4 max-w-md text-sm leading-6 text-camel-700/75">
        {t.home.tiktokDesc}
      </p>

      {failed ? (
        <div className="mt-8 rounded-[2rem] border border-camel-200 p-5 sm:p-7">
          <a
            href={PROFILE_URL}
            target="_blank"
            rel="noreferrer"
            className="group flex flex-col items-center gap-6 text-center sm:flex-row sm:text-left"
          >
            <span className="grid shrink-0 grid-cols-3 gap-1.5 rounded-2xl border border-camel-200 bg-camel-50 p-1.5 shadow-sm transition group-hover:border-camel-400">
              {THUMBS.map((src) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={src}
                  src={src}
                  alt="Kaylee Beauty Studio"
                  className="h-24 w-[9.5vw] max-w-16 rounded-lg object-cover sm:h-28"
                  loading="lazy"
                />
              ))}
            </span>
            <span className="min-w-0">
              <span className="inline-flex items-center gap-2 rounded-full bg-camel-800 px-3 py-1 text-xs font-bold tracking-wide text-camel-50">
                <Music2 size={13} /> @kaylee.beautystu
              </span>
              <span className="mt-3 block text-base font-semibold text-camel-900 sm:text-lg">
                {t.home.tiktokFallback}
              </span>
              <span className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-camel-800 px-5 py-2.5 text-sm font-semibold text-camel-50 transition group-hover:bg-camel-700">
                {t.home.tiktokView} <ArrowUpRight size={15} />
              </span>
            </span>
          </a>
          <button
            type="button"
            onClick={() => setAttempt((current) => current + 1)}
            className="mt-5 inline-flex min-h-11 items-center gap-1.5 rounded-full border border-dashed border-camel-400 bg-camel-50 px-4 py-2 text-[13px] font-medium text-camel-700 transition hover:bg-camel-100"
          >
            <RotateCcw size={13} /> {t.home.tiktokRetry}
          </button>
        </div>
      ) : (
        <div
          ref={containerRef}
          className="mt-8 flex justify-center rounded-[2rem] border border-camel-200 bg-camel-100/40 px-4 py-8 sm:px-8"
        >
          <blockquote
            className="tiktok-embed"
            cite={PROFILE_URL}
            data-unique-id="kaylee.beautystu"
            data-embed-type="creator"
            style={{ maxWidth: "780px", minWidth: "288px" }}
          >
            <section>
              <a
                target="_blank"
                rel="noreferrer"
                href={`${PROFILE_URL}?refer=creator_embed`}
              >
                @kaylee.beautystu
              </a>
            </section>
          </blockquote>
        </div>
      )}
    </section>
  );
}
