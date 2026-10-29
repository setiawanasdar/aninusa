import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, ChevronRight, Layers } from "lucide-react";
import { MANGA_GENRES } from "@/lib/manga";

export const metadata: Metadata = {
  title: "Genre Manga & Komik",
  description: "Jelajahi manga, manhwa, dan manhua berdasarkan genre favorit Anda di AniNusa.",
  alternates: { canonical: "/manga/genre" },
};

export default function MangaGenrePage() {
  return (
    <div className="container-page py-6 sm:py-8 space-y-6">
      <header className="space-y-2">
        <nav className="flex items-center gap-2 text-xs text-white/50" aria-label="Breadcrumb">
          <Link href="/manga" className="hover:text-accent transition-colors">
            Manga & Komik
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-white/80 font-medium">Genre</span>
        </nav>

        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white flex items-center gap-2.5">
          <Layers className="h-6 w-6 text-accent" aria-hidden="true" />
          <span>Genre Manga & Komik</span>
        </h1>
        <p className="text-sm text-white/60">
          Pilih genre favorit Anda untuk menemukan manga, manhwa, dan manhua pilihan.
        </p>
      </header>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {MANGA_GENRES.map((genre) => (
          <Link
            key={genre.slug}
            href={`/manga/genre/${genre.slug}`}
            className="group relative flex items-center justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-ink-850 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/40 hover:bg-ink-800 hover:shadow-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-accent transition-colors group-hover:border-accent/30 group-hover:bg-accent/10">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-sm font-semibold text-white/90 transition-colors group-hover:text-white">
                {genre.name}
              </span>
            </div>
            <ChevronRight className="h-4 w-4 text-white/30 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-accent" aria-hidden="true" />
          </Link>
        ))}
      </div>
    </div>
  );
}
