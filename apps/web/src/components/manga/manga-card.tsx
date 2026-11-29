"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { BookOpen, Flame } from "lucide-react";
import type { MangaSummary } from "@aninusa/types";

interface MangaCardProps {
  manga: MangaSummary;
  priority?: boolean;
}

export function MangaCard({ manga, priority = false }: MangaCardProps) {
  const [imgError, setImgError] = useState(false);

  const typeLower = (manga.type || "manga").toLowerCase();
  const isManhwa = typeLower.includes("manhwa");
  const isManhua = typeLower.includes("manhua");

  const badgeStyle = isManhwa
    ? "bg-emerald-950/85 text-emerald-300 border-emerald-400/30"
    : isManhua
      ? "bg-amber-950/85 text-amber-300 border-amber-400/30"
      : "bg-slate-950/85 text-sky-300 border-sky-400/30";

  const chapterLabel = manga.latestChapter
    ? manga.latestChapter.title.replace(/Chapter\s*/i, "Ch. ")
    : null;

  return (
    <article className="group/manga relative flex flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-ink-900 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-card-hover">
      <Link
        href={`/manga/${manga.slug}`}
        className="relative block aspect-[2/3] w-full overflow-hidden bg-ink-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        aria-label={`Baca ${manga.title}`}
      >
        {manga.thumbnail && !imgError ? (
          <Image
            src={manga.thumbnail}
            alt={`Cover ${manga.title}`}
            fill
            sizes="(max-width: 640px) 48vw, (max-width: 1024px) 25vw, 16vw"
            priority={priority}
            unoptimized
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="object-cover transition-transform duration-500 group-hover/manga:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-ink-850 via-ink-900 to-ink-950 p-4 text-center">
            <BookOpen className="mb-2 h-9 w-9 text-white/20" aria-hidden="true" />
            <span className="line-clamp-2 text-xs font-semibold text-white/50">{manga.title}</span>
          </div>
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/20 opacity-90" />

        {/* Top-left: single clean identity badge (#rank or type) */}
        {manga.rank !== undefined ? (
          <span className="absolute left-2 top-2 inline-flex items-center gap-0.5 rounded-md bg-black/80 border border-amber-400/25 px-1.5 py-0.5 text-[11px] font-bold text-amber-300 backdrop-blur-md tabular-nums">
            <Flame className="h-3 w-3 fill-current" aria-hidden="true" />#{manga.rank}
          </span>
        ) : (
          <span
            className={`absolute left-2 top-2 rounded-md border px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider backdrop-blur-md ${badgeStyle}`}
          >
            {manga.type || "Manga"}
          </span>
        )}

        {/* Top-right: latest chapter badge matching AnimeCard's Ep badge */}
        {chapterLabel && (
          <span className="absolute right-2 top-2 rounded-md bg-accent px-2 py-0.5 text-[11px] font-bold text-white shadow-sm">
            {chapterLabel}
          </span>
        )}

        {/* Center Hover Action Icon */}
        <span className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover/manga:opacity-100">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent/95 text-white shadow-xl shadow-accent/30 transition-transform duration-300 group-hover/manga:scale-110">
            <BookOpen className="h-5 w-5" aria-hidden="true" />
          </span>
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-2.5 sm:p-3">
        <h3 className="line-clamp-2 text-xs sm:text-[13px] font-semibold leading-snug text-white/95 transition-colors group-hover/manga:text-accent">
          <Link href={`/manga/${manga.slug}`}>{manga.title}</Link>
        </h3>

        <div className="mt-1 flex items-center justify-between gap-2 text-[11px] text-white/55">
          <span className="truncate">
            {[manga.type || "Manga", manga.genre || manga.views].filter(Boolean).join(" · ")}
          </span>
          {manga.latestChapter && (
            <Link
              href={`/manga/read/${manga.latestChapter.chapterSlug}?comic=${manga.slug}`}
              className="shrink-0 font-semibold text-accent hover:underline"
              title={`Baca ${manga.latestChapter.title}`}
            >
              Baca
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}

export function MangaCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-ink-900">
      <div className="skeleton aspect-[2/3] w-full rounded-none" />
      <div className="space-y-2 p-3">
        <div className="skeleton h-3.5 w-full rounded" />
        <div className="skeleton h-2.5 w-2/3 rounded" />
      </div>
    </div>
  );
}
