import Link from "next/link";

export function MangaFooter() {
  return (
    <footer className="mt-16 border-t border-white/[0.08] bg-ink-950">
      <div className="container-page grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-3">
          <Link href="/manga" className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent font-display text-[15px] font-black text-white">
              A
            </span>
            <span className="font-display text-[17px] font-extrabold tracking-tight text-white">
              Ani<span className="text-accent">Nusa</span>{" "}
              <span className="rounded border border-accent/30 bg-accent/15 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-accent">
                Manga
              </span>
            </span>
          </Link>
          <p className="max-w-xs text-xs leading-relaxed text-white/55">
            Baca ribuan manga, manhwa, dan manhua dengan terjemahan Bahasa Indonesia.
            Update chapter tercepat dan gambar kualitas tinggi.
          </p>
        </div>

        <div>
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-white/50">Jelajahi</h2>
          <ul className="space-y-2 text-sm text-white/65">
            <li><Link href="/manga" className="hover:text-white transition-colors">Semua komik</Link></li>
            <li><Link href="/manga?tab=popular" className="hover:text-white transition-colors">Populer</Link></li>
            <li><Link href="/manga?tab=latest" className="hover:text-white transition-colors">Update terbaru</Link></li>
            <li><Link href="/manga/genre" className="hover:text-white transition-colors">Genre</Link></li>
            <li><Link href="/manga/search" className="hover:text-white transition-colors">Pencarian</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-white/50">Tipe Komik</h2>
          <ul className="space-y-2 text-sm text-white/65">
            <li><Link href="/manga?tab=manga" className="hover:text-white transition-colors">Manga (Jepang)</Link></li>
            <li><Link href="/manga?tab=manhwa" className="hover:text-white transition-colors">Manhwa (Korea)</Link></li>
            <li><Link href="/manga?tab=manhua" className="hover:text-white transition-colors">Manhua (China)</Link></li>
            <li><Link href="/" className="hover:text-white transition-colors">Tonton Anime</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-white/50">Legalitas</h2>
          <p className="text-xs leading-relaxed text-white/55">
            AniNusa hanya menampilkan konten yang sah dan berlisensi. Metadata komik dapat berasal dari
            sumber API pihak ketiga. Tidak ada pembatasan akses yang dilewati.
          </p>
        </div>
      </div>

      <div className="border-t border-white/[0.08] py-5">
        <div className="container-page flex flex-col items-start justify-between gap-2 text-[11px] text-white/45 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} AniNusa Manga. Platform baca komik untuk Indonesia.</p>
          <p>Konten terjemahan Bahasa Indonesia.</p>
        </div>
      </div>
    </footer>
  );
}
