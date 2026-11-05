"use client";

import { useState } from "react";
import { ArrowUpRight, Music2 } from "lucide-react";

const PROFILE_URL = "https://www.tiktok.com/@kaylee.beautystu";
const THUMBS = [
  "/images/lashes/anime-douyin.jpg",
  "/images/lashes/fox-eyes.jpg",
  "/images/lashes/ulzang.jpg",
];

type FeaturedVideo = {
  src: string;
  poster?: string;
  width: number;
  height: number;
};

export default function TikTokEmbed({
  t,
  video,
}: {
  t: any;
  video?: FeaturedVideo;
}) {
  const [failedSource, setFailedSource] = useState<string | null>(null);
  const hasVideo = Boolean(video?.src.trim());
  const showVideo = hasVideo && failedSource !== video?.src;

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

      <div className="mt-8 flex flex-col items-center gap-6 rounded-[2rem] border border-camel-200 bg-camel-50/60 p-5 text-center sm:flex-row sm:gap-8 sm:p-7 sm:text-left">
        {showVideo && video ? (
          <div
            className="w-full max-w-xs shrink-0 overflow-hidden rounded-2xl border border-camel-200 bg-camel-950"
            style={{ aspectRatio: `${video.width} / ${video.height}` }}
          >
            <video
              key={video.src}
              src={video.src}
              poster={video.poster || THUMBS[0]}
              controls
              playsInline
              preload="none"
              aria-label={t.home.tiktokVideoLabel}
              className="block h-full w-full object-contain"
              onError={() => setFailedSource(video.src)}
            >
              {t.home.tiktokFallback}
            </video>
          </div>
        ) : (
          <div className="grid w-full max-w-xs shrink-0 grid-cols-3 gap-1.5 rounded-2xl border border-camel-200 bg-camel-50 p-1.5">
            {THUMBS.map((src) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={src}
                src={src}
                alt="Kaylee Beauty Studio"
                className="aspect-[3/5] w-full rounded-lg object-cover"
                loading="lazy"
              />
            ))}
          </div>
        )}

        <div className="w-full min-w-0 sm:flex-1">
          <a
            href={PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-camel-800 px-4 py-2 text-xs font-bold tracking-wide text-camel-50 transition hover:bg-camel-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-camel-600"
          >
            <Music2 size={13} aria-hidden="true" /> @kaylee.beautystu
          </a>
          <p className="mt-4 max-w-md text-base font-semibold leading-7 text-camel-900 sm:text-lg">
            {t.home.tiktokFallback}
          </p>
          {hasVideo && failedSource === video?.src && (
            <p role="status" className="mt-3 text-sm leading-6 text-camel-700/75">
              {t.home.tiktokVideoUnavailable}
            </p>
          )}
          <a
            href={PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-camel-800 px-5 py-2.5 text-sm font-semibold text-camel-50 transition hover:bg-camel-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-camel-600"
          >
            {t.home.tiktokView} <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
