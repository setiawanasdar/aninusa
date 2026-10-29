"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BookOpen,
  Bookmark,
  Clock,
  Flame,
  History,
  Layers,
  LayoutDashboard,
  LogOut,
  Search,
  User as UserIcon,
  X,
} from "lucide-react";
import type { UserDto } from "@aninusa/types";
import { ModeSwitcher } from "@/components/mode-switcher";
import { MangaSearchBox } from "./manga-search-box";

interface MangaHeaderProps {
  user?: Pick<UserDto, "id" | "username" | "role" | "avatar"> | null;
}

export function MangaHeader({ user }: MangaHeaderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileSearchOpen(false);
    setUserMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setUserMenuOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, []);

  const logout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setUserMenuOpen(false);
    router.refresh();
    router.push("/manga");
  };

  const navLinks = [
    { href: "/manga", label: "Beranda", icon: BookOpen },
    { href: "/manga?tab=popular", label: "Populer", icon: Flame },
    { href: "/manga?tab=latest", label: "Terbaru", icon: History },
    { href: "/manga/genre", label: "Genre", icon: Layers },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-ink-950/95 backdrop-blur-md">
      <div className="container-page flex h-16 items-center gap-2 sm:gap-5 w-full">
        {/* Brand Logo */}
        <Link
          href="/manga"
          className="flex shrink-0 items-center gap-1.5 sm:gap-2"
          aria-label="AniNusa Manga beranda"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-tr from-accent to-red-500 text-white shadow-md shadow-accent/20">
            <BookOpen className="h-3.5 w-3.5" />
          </span>
          <span className="text-[16px] sm:text-[17px] font-extrabold tracking-tight text-white">
            Ani<span className="text-accent">Nusa</span>{" "}
            <span className="hidden sm:inline-block text-[10px] font-bold uppercase tracking-wider text-accent border border-accent/30 bg-accent/15 px-1.5 py-0.5 rounded">
              Manga
            </span>
          </span>
        </Link>

        {/* Mode Switcher */}
        <ModeSwitcher />

        {/* Navigation Items */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Manga navigasi">
          {navLinks.map((item) => {
            const active =
              item.href === "/manga"
                ? pathname === "/manga"
                : pathname.startsWith(item.href.split("?")[0]) && item.href.includes("?")
                  ? false
                  : pathname === item.href.split("?")[0];
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-white/[0.08] text-white"
                    : "text-white/60 hover:bg-white/[0.05] hover:text-white"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Desktop Manga Live Search Box */}
        <div className="ml-auto hidden w-full max-w-xs lg:block">
          <MangaSearchBox compact />
        </div>

        {/* Header Right Actions */}
        <div className="ml-auto flex shrink-0 items-center gap-1 sm:gap-1.5 lg:ml-2">
          {/* Mobile Search Button */}
          <button
            type="button"
            onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
            className="rounded-lg p-2 text-white/70 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent lg:hidden"
            aria-label="Cari komik"
          >
            {mobileSearchOpen ? <X className="h-5 w-5" /> : <Search className="h-5 w-5" />}
          </button>

          {user && (user.role === "ADMIN" || user.role === "MODERATOR") && (
            <Link
              href="/admin/manga"
              className="hidden items-center gap-1.5 rounded-lg border border-accent/40 bg-accent/15 px-3 py-1.5 text-xs font-semibold text-accent hover:bg-accent/25 sm:flex"
            >
              <LayoutDashboard className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Admin Manga</span>
            </Link>
          )}

          {user ? (
            <div ref={menuRef} className="relative">
              <button
                type="button"
                onClick={() => setUserMenuOpen((open) => !open)}
                className="flex items-center gap-1.5 rounded-lg p-1 sm:p-1.5 sm:pr-2 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                aria-haspopup="menu"
                aria-expanded={userMenuOpen}
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent/20 text-xs font-bold uppercase text-accent">
                  {user.username.slice(0, 1)}
                </span>
                <span className="hidden max-w-[8rem] truncate text-sm font-medium text-white/85 sm:block">
                  {user.username}
                </span>
              </button>

              {userMenuOpen && (
                <div
                  role="menu"
                  className="absolute right-0 top-[calc(100%+0.5rem)] w-56 overflow-hidden rounded-xl border border-white/10 bg-ink-850 py-1 shadow-2xl z-50"
                >
                  <Link
                    href="/profile"
                    role="menuitem"
                    className="flex items-center gap-2.5 px-3 py-2.5 text-sm text-white/80 hover:bg-white/[0.06] hover:text-white"
                  >
                    <UserIcon className="h-4 w-4" aria-hidden="true" /> Profil saya
                  </Link>
                  <Link
                    href="/profile#manga-favorites"
                    role="menuitem"
                    className="flex items-center gap-2.5 px-3 py-2.5 text-sm text-white/80 hover:bg-white/[0.06] hover:text-white"
                  >
                    <Bookmark className="h-4 w-4" aria-hidden="true" /> Favorit Komik
                  </Link>
                  <Link
                    href="/profile#manga-history"
                    role="menuitem"
                    className="flex items-center gap-2.5 px-3 py-2.5 text-sm text-white/80 hover:bg-white/[0.06] hover:text-white"
                  >
                    <Clock className="h-4 w-4" aria-hidden="true" /> Riwayat Baca
                  </Link>
                  {(user.role === "ADMIN" || user.role === "MODERATOR") && (
                    <Link
                      href="/admin/manga"
                      role="menuitem"
                      className="flex items-center gap-2.5 px-3 py-2.5 text-sm text-white/80 hover:bg-white/[0.06] hover:text-white"
                    >
                      <LayoutDashboard className="h-4 w-4" aria-hidden="true" /> Admin
                    </Link>
                  )}
                  <button
                    type="button"
                    role="menuitem"
                    onClick={logout}
                    className="flex w-full items-center gap-2.5 border-t border-white/10 px-3 py-2.5 text-left text-sm text-white/70 hover:bg-white/[0.06] hover:text-white"
                  >
                    <LogOut className="h-4 w-4" aria-hidden="true" /> Keluar
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="hidden items-center gap-1 sm:flex">
              <Link href="/login" className="btn-ghost px-3 py-2 text-[13px]">
                Masuk
              </Link>
              <Link href="/register" className="btn-primary px-3.5 py-2 text-[13px]">
                Daftar
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Live Search Dropdown */}
      {mobileSearchOpen && (
        <div className="border-t border-white/[0.08] p-3 lg:hidden bg-ink-900">
          <MangaSearchBox
            autoFocus
            compact
            onSelect={() => setMobileSearchOpen(false)}
          />
        </div>
      )}
    </header>
  );
}
