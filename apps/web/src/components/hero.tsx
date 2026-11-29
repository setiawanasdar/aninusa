"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Info, Play, Star } from "lucide-react";
import type { AnimeSummary } from "@aninusa/types";

interface HeroProps {
  anime: AnimeSummary[];
}

export function Hero({ anime }: HeroProps) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (anime.length <= 1 || paused) return;
    const timer = setInterval(() => {
      setActive((current) => (current + 1) % anime.length);
    }, 8_000);
    return () => clearInterval(timer);
  }, [anime.length, paused]);

  if (!anime.length) return null;
  const safeIndex = Math.min(active, anime.length - 1);
  const current = anime[safeIndex]!;

  const goPrev = () => setActive((idx) => (idx - 1 + anime.length) % anime.length);
  const goNext = () => setActive((idx) => (idx + 1) % anime.length);

  return (
    <section
      className="relative isolate min-h-[420px] overflow-hidden sm:min-h-[480px] lg:min-h-[540px]"
      aria-label="Anime unggulan"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null || anime.length <= 1) return;
        const delta = (e.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
        touchStartX.current = null;
        if (Math.abs(delta) > 48) {
          if (delta > 0) goPrev();
          else goNext();
        }
      }}
    >
      {anime.map((item, index) => (
        <div
          key={item.id}
          className={`absolute inset-0 transition-opacity duration-700 ${
            index === safeIndex ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden={index !== safeIndex}
        >
          {(() => {
            const raw = item.banner || item.poster;
            const valid = typeof raw === "string" && raw.startsWith("http") ? raw : null;
            return valid ? (
              <Image
                src={valid}
                alt=""
                fill
                priority={index === 0}
                sizes="100vw"
                className="object-cover object-[center_25%]"
                unoptimized={
                  !valid.includes("anipixcdn.co") &&
                  !valid.includes("anilist.co") &&
                  !valid.includes("myanimelist.net")
                }
              />
            ) : (
              <div className="h-full w-full bg-gradient-to-br from-ink-800 via-ink-850 to-ink-900" />
            );
          })()}
        </div>
      ))}

      <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/85 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/35 to-transparent" />

      <div className="container-page relative z-10 flex min-h-[420px] flex-col justify-end pb-8 pt-24 sm:min-h-[480px] lg:min-h-[540px] lg:pb-12">
        <div key={current.id} className="max-w-2xl animate-fade-up">
          <div className="mb-3 flex flex-wrap items-center gap-2 text-xs font-semibold">
            {current.score !== null && (
              <span className="inline-flex items-center gap-1 rounded-md border border-amber-400/25 bg-amber-400/15 px-2 py-0.5 text-amber-300 tabular-nums">
                <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <span>{current.score.toFixed(1)}</span>
              </span>
            )}
            <span className="rounded-md border border-white/10 bg-white/[0.06] px-2 py-0.5 text-white/80">
              {current.type}
            </span>
            {current.year && (
              <span className="rounded-md border border-white/10 bg-white/[0.06] px-2 py-0.5 text-white/80 tabular-nums">
                {current.year}
              </span>
            )}
            {current.latestEpisode !== null && (
              <span className="rounded-md border border-accent/30 bg-accent/15 px-2 py-0.5 font-bold text-accent">
                Episode {current.latestEpisode}
              </span>
            )}
          </div>

          <h1 className="text-balance text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            {current.title}
          </h1>
          {current.englishTitle && current.englishTitle !== current.title && (
            <p className="mt-1 text-sm text-white/55">{current.englishTitle}</p>
          )}

          <p className="mt-3 line-clamp-3 max-w-xl text-sm leading-relaxed text-white/75">
            {current.genres.length > 0 && (
              <span className="mr-2 font-medium text-white/90">{current.genres.slice(0, 3).join(" · ")}</span>
            )}
            {current.synopsis
              ? current.synopsis.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim()
              : "Sinopsis belum tersedia untuk judul ini."}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href={`/anime/${current.slug}/episode-1`}
              className="btn-primary px-6"
              aria-label={`Tonton ${current.title} episode 1`}
            >
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              Tonton Episode 1
            </Link>
            <Link href={`/anime/${current.slug}`} className="btn-secondary px-5">
              <Info className="h-4 w-4" aria-hidden="true" />
              Detail &amp; Episode
            </Link>
          </div>

          {anime.length > 1 && (
            <div className="mt-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-1" role="tablist" aria-label="Pilih anime unggulan">
                {anime.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={index === safeIndex}
                    aria-label={item.title}
                    onClick={() => setActive(index)}
                    className="group flex h-8 items-center justify-center px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
                  >
                    <span
                      className={`block h-1.5 rounded-full transition-all duration-300 ${
                        index === safeIndex
                          ? "w-8 bg-accent"
                          : "w-4 bg-white/30 group-hover:bg-white/55"
                      }`}
                    />
                  </button>
                ))}
              </div>

              <div className="hidden items-center gap-1.5 sm:flex">
                <button
                  type="button"
                  onClick={goPrev}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-black/40 text-white/75 backdrop-blur-sm transition-colors hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  aria-label="Slide sebelumnya"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-black/40 text-white/75 backdrop-blur-sm transition-colors hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  aria-label="Slide berikutnya"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
