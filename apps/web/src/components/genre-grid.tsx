import Link from "next/link";
import type { GenreDto } from "@aninusa/types";

export function GenreGrid({ genres }: { genres: GenreDto[] }) {
  if (!genres.length) return null;

  return (
    <section className="space-y-3" aria-labelledby="genre-collections-heading">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 id="genre-collections-heading" className="text-lg font-bold tracking-tight text-white sm:text-xl">
            Koleksi genre
          </h2>
          <p className="mt-0.5 text-xs text-white/45">Temukan anime sesuai selera Anda</p>
        </div>
        <Link href="/genre" className="text-xs font-semibold text-white/55 hover:text-accent">
          Semua genre
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
        {genres.slice(0, 12).map((genre) => (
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
    </section>
  );
}
