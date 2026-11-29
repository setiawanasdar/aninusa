import type { Metadata } from "next";
import Link from "next/link";
import { listGenres } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Genre anime",
  description: "Jelajahi anime berdasarkan genre: action, adventure, comedy, fantasy, romance, dan lainnya.",
  alternates: { canonical: "/genre" },
};

export const revalidate = 600;

export default async function GenreIndexPage() {
  const genres = await listGenres();

  return (
    <div className="container-page space-y-6 py-8">
      <header className="space-y-1">
        <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">Genre anime</h1>
        <p className="text-sm text-white/50">Pilih genre untuk menemukan judul berikutnya.</p>
      </header>

      {genres.length === 0 ? (
        <div className="surface px-6 py-14 text-center text-sm text-white/50">
          Belum ada genre. Jalankan sinkronisasi katalog terlebih dahulu.
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {genres.map((genre) => (
            <Link
              key={genre.id}
              href={`/genre/${genre.slug}`}
              className="group flex items-center justify-between rounded-xl border border-white/[0.08] bg-ink-900 px-4 py-3.5 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/40 hover:bg-ink-850 hover:shadow-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span className="text-sm font-semibold text-white/85 group-hover:text-white transition-colors">{genre.name}</span>
              {genre.animeCount !== undefined && (
                <span className="text-xs tabular-nums text-white/55">{genre.animeCount}</span>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
