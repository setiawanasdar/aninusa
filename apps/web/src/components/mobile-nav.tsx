"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Compass,
  History,
  Home,
  Tv,
  User as UserIcon,
} from "lucide-react";
import type { UserDto } from "@aninusa/types";

interface MobileNavProps {
  user: Pick<UserDto, "id" | "username" | "role" | "avatar"> | null;
}

export function MobileNav({ user }: MobileNavProps) {
  const pathname = usePathname();
  const isManga = pathname.startsWith("/manga");
  const isReader = pathname.startsWith("/manga/read");

  // Completely hidden during distraction-free reading
  if (isReader) return null;

  const animeLinks = [
    { href: "/", label: "Beranda", icon: Home, exact: true },
    { href: "/browse", label: "Jelajah", icon: Compass, exact: false },
    { href: "/manga", label: "Ke Manga", icon: BookOpen, isModeToggle: true },
    { href: user ? "/profile#history" : "/login", label: "Riwayat", icon: History, exact: false },
    { href: user ? "/profile" : "/login", label: user ? "Profil" : "Masuk", icon: UserIcon, exact: false },
  ];

  const mangaLinks = [
    { href: "/manga", label: "Beranda", icon: Home, exact: true },
    { href: "/manga/genre", label: "Genre", icon: Compass, exact: false },
    { href: "/", label: "Ke Anime", icon: Tv, isModeToggle: true },
    { href: user ? "/profile#manga-history" : "/login", label: "Riwayat", icon: History, exact: false },
    { href: user ? "/profile" : "/login", label: user ? "Profil" : "Masuk", icon: UserIcon, exact: false },
  ];

  const links = isManga ? mangaLinks : animeLinks;

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-white/[0.08] bg-ink-950/95 backdrop-blur-lg md:hidden safe-bottom"
      aria-label="Navigasi Bawah Seluler"
    >
      <div className="flex h-14 items-center justify-around px-2">
        {links.map((item) => {
          const Icon = item.icon;
          const isActive = item.exact
            ? pathname === item.href
            : item.isModeToggle
              ? false
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex flex-col items-center justify-center gap-0.5 px-3 py-1 text-center transition-colors ${
                item.isModeToggle
                  ? "text-accent font-semibold"
                  : isActive
                    ? "text-accent font-bold"
                    : "text-white/55 hover:text-white/90"
              }`}
            >
              <span
                className={`flex h-6 w-6 items-center justify-center rounded-lg transition-transform ${
                  isActive ? "scale-110 text-accent" : ""
                } ${item.isModeToggle ? "bg-accent/15 text-accent rounded-full p-1" : ""}`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-[10px] leading-tight tracking-tight">
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
