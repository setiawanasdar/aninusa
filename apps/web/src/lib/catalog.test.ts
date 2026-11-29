import { beforeEach, describe, expect, it, vi } from "vitest";
import { cache } from "./cache";
import { listAnime, listGenres } from "./catalog";

const mockFetch = vi.fn();
globalThis.fetch = mockFetch;

describe("Catalog Service (/browse, /season, /genre)", () => {
  beforeEach(async () => {
    vi.clearAllMocks();
    await cache().deletePrefix("catalog:");
  });

  describe("listGenres", () => {
    it("includes ecchi, erotica, and hentai alongside standard genres", async () => {
      const genres = await listGenres();
      const slugs = genres.map((g) => g.slug);
      expect(slugs).toContain("action");
      expect(slugs).toContain("ecchi");
      expect(slugs).toContain("erotica");
      expect(slugs).toContain("hentai");
    });
  });

  describe("listAnime routing accuracy", () => {
    it("routes /genre/ecchi directly to /genre/ecchi?page=1", async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          success: true,
          results: {
            totalPages: 23,
            data: [
              {
                slug: "high-school-dxd-born-xyz/ep-1",
                title: "High School DxD BorN",
                poster: "https://cdn.anipixcdn.co/dxd.jpg",
                rating: "7.47",
              },
            ],
          },
        }),
      });

      const res = await listAnime({ genre: "ecchi", page: 1, perPage: 24 });
      expect(mockFetch).toHaveBeenCalledWith(
        expect.stringContaining("/genre/ecchi?page=1"),
        expect.anything(),
      );
      expect(res.items).toHaveLength(1);
      expect(res.items[0]?.slug).toBe("high-school-dxd-born-xyz");
      expect(res.totalPages).toBeGreaterThan(1);
    });

    it("routes type-only filter to /type/movie and preserves MOVIE type on cards", async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          success: true,
          results: {
            totalPages: 47,
            data: [
              {
                slug: "conan-movie-xyz/ep-1",
                title: "Detective Conan Movie",
                poster: "https://cdn.anipixcdn.co/conan.jpg",
                type: "",
                rating: "8.1",
              },
            ],
          },
        }),
      });

      const res = await listAnime({ type: "MOVIE", page: 1, perPage: 24 });
      expect(mockFetch).toHaveBeenCalledWith(
        expect.stringContaining("/type/movie?page=1"),
        expect.anything(),
      );
      expect(res.items[0]?.type).toBe("MOVIE");
    });

    it("routes status-only filter to /status/ongoing and preserves ONGOING status", async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          success: true,
          results: {
            totalPages: 9,
            data: [
              {
                slug: "airing-show-123/ep-1",
                title: "Airing Show",
                poster: "https://cdn.anipixcdn.co/air.jpg",
                type: "TV",
                rating: "7.9",
              },
            ],
          },
        }),
      });

      const res = await listAnime({ status: "ONGOING", page: 1, perPage: 24 });
      expect(mockFetch).toHaveBeenCalledWith(
        expect.stringContaining("/status/ongoing?page=1"),
        expect.anything(),
      );
      expect(res.items[0]?.status).toBe("ONGOING");
    });

    it("uses spaced status values and never sends broken type= param on combined /filter", async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          success: true,
          results: {
            totalPages: 5,
            data: [
              {
                slug: "tv-action-1",
                title: "TV Action",
                type: "TV",
                rating: "8.2",
              },
              {
                slug: "ona-action-1",
                title: "ONA Action",
                type: "ONA",
                rating: "7.5",
              },
            ],
          },
        }),
      });
      // Page 2 follow-up since filtered < perPage
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          success: true,
          results: { totalPages: 5, data: [] },
        }),
      });

      const res = await listAnime({
        genre: "action",
        status: "ONGOING",
        type: "TV",
        page: 1,
        perPage: 24,
      });

      const calledUrl = String(mockFetch.mock.calls[0]?.[0] ?? "");
      expect(calledUrl).toContain("/filter?");
      expect(calledUrl).toContain("status=Currently+Airing");
      expect(calledUrl).not.toContain("type=");
      expect(res.items).toHaveLength(1);
      expect(res.items[0]?.title).toBe("TV Action");
    });

    it("resolves /season accurately without returning mismatched seasons", async () => {
      // 1. First page check for year 2026 (totalPages = 10)
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          success: true,
          results: { totalPages: 10, data: [] },
        }),
      });
      // 2. WINTER jumps to page 10 & page 9
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          success: true,
          results: {
            totalPages: 10,
            data: [
              { slug: "winter-anime-1", title: "Winter Anime", type: "TV", rating: "8.5" },
              { slug: "spring-anime-1", title: "Spring Anime", type: "TV", rating: "7.2" },
            ],
          },
        }),
      });
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          success: true,
          results: { totalPages: 10, data: [] },
        }),
      });
      // 3. Info calls for each candidate
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          success: true,
          results: {
            slug: "winter-anime-1",
            title: "Winter Anime",
            premiered: "WINTER 2026",
            status: "Finished Airing",
            type: "TV",
            malScore: "8.5",
            genres: ["Action"],
          },
        }),
      });
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          success: true,
          results: {
            slug: "spring-anime-1",
            title: "Spring Anime",
            premiered: "SPRING 2026",
            status: "Finished Airing",
            type: "TV",
            malScore: "7.2",
            genres: ["Comedy"],
          },
        }),
      });

      const res = await listAnime({ year: 2026, season: "WINTER", page: 1, perPage: 18 });
      expect(res.items).toHaveLength(1);
      expect(res.items[0]?.title).toBe("Winter Anime");
      expect(res.items[0]?.season).toBe("WINTER");
      expect(res.items[0]?.year).toBe(2026);
    });

    it("routes sort=newest to real release years instead of /new-release archive uploads", async () => {
      const currentYear = new Date().getFullYear();
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          success: true,
          results: {
            totalPages: 13,
            data: [
              { slug: "fresh-anime-1", title: "Fresh 2026 Anime", type: "TV", rating: "8.1" },
            ],
          },
        }),
      });

      const res = await listAnime({ sort: "newest", page: 1, perPage: 24 });
      const calledUrl = String(mockFetch.mock.calls[0]?.[0] ?? "");
      expect(calledUrl).toContain(`/filter?page=1&year=${currentYear}`);
      expect(calledUrl).not.toContain("/new-release");
      expect(res.items[0]?.title).toBe("Fresh 2026 Anime");
      expect(res.items[0]?.year).toBe(currentYear);
    });

    it("never stamps year 2026 onto old anime when combining year=2026 with DIRECT_GENRE_SLUGS", async () => {
      mockFetch
        .mockResolvedValueOnce({
          ok: true,
          json: async () => ({
            success: true,
            results: {
              totalPages: 2,
              data: [
                { slug: "real-2026-ecchi", title: "Real 2026 Ecchi", type: "TV", rating: "7.2" },
                { slug: "old-2015-ecchi", title: "Old 2015 Ecchi", type: "TV", rating: "7.5" },
              ],
            },
          }),
        })
        .mockResolvedValueOnce({
          ok: true,
          json: async () => ({
            success: true,
            results: {
              slug: "real-2026-ecchi",
              title: "Real 2026 Ecchi",
              premiered: "FALL 2026",
              status: "Currently Airing",
              type: "TV",
              malScore: "7.2",
              genres: ["Comedy", "Ecchi"],
            },
          }),
        })
        .mockResolvedValueOnce({
          ok: true,
          json: async () => ({
            success: true,
            results: {
              slug: "old-2015-ecchi",
              title: "Old 2015 Ecchi",
              premiered: "SPRING 2015",
              status: "Finished Airing",
              type: "TV",
              malScore: "7.5",
              genres: ["Action", "Ecchi"],
            },
          }),
        });

      const res = await listAnime({ genre: "ecchi", year: 2026, page: 1, perPage: 24 });
      expect(res.items).toHaveLength(1);
      expect(res.items[0]?.title).toBe("Real 2026 Ecchi");
      expect(res.items[0]?.year).toBe(2026);
    });
  });
});
