import { NextResponse } from "next/server";
import { assertSameOrigin, enforceRateLimit, errorResponse, errors } from "@/lib/api";
import { translateVttFromUrl, translateVttText } from "@/lib/subtitle-translator";

export const runtime = "nodejs";
export const maxDuration = 60;

const MAX_VTT_LENGTH = 500_000;
const LANG_PATTERN = /^[a-z]{2,3}(?:-[a-z]{2})?$/i;

function allowedHosts(): string[] {
  return (process.env.SUBTITLE_HOST_ALLOWLIST ?? "")
    .split(",")
    .map((host) => host.trim().toLowerCase())
    .filter(Boolean);
}

function isPrivateHost(hostname: string): boolean {
  const host = hostname.toLowerCase().replace(/^\[|\]$/g, "");
  if (
    host === "localhost" ||
    host === "0.0.0.0" ||
    host === "::" ||
    host === "::1" ||
    host.endsWith(".local") ||
    host.endsWith(".internal") ||
    host.startsWith("::ffff:") ||
    host.startsWith("fc") ||
    host.startsWith("fd") ||
    host.startsWith("fe80:")
  ) {
    return true;
  }
  // Reject integer/hex/octal obfuscated IPv4 literals (e.g., 2130706433, 0x7f000001)
  if (/^(?:0x[0-9a-f]+|\d+)$/i.test(host)) return true;
  if (/^127\.|^10\.|^192\.168\.|^169\.254\.|^0\./.test(host)) return true;
  return /^172\.(1[6-9]|2\d|3[0-1])\./.test(host);
}

export async function GET(request: Request) {
  try {
    await enforceRateLimit(request, "public");

    const { searchParams } = new URL(request.url);
    const url = searchParams.get("url");
    const lang = searchParams.get("lang") || "id";

    if (!url) {
      throw errors.badRequest("Parameter url wajib diisi");
    }

    if (!LANG_PATTERN.test(lang)) {
      throw errors.badRequest("Kode bahasa tidak valid");
    }

    let parsed: URL;
    try {
      parsed = new URL(url);
    } catch {
      throw errors.badRequest("URL subtitle tidak valid");
    }

    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      throw errors.badRequest("Hanya URL http(s) yang didukung");
    }

    if (isPrivateHost(parsed.hostname)) {
      throw errors.forbidden("Host internal/privat tidak diizinkan");
    }

    const allowlist = allowedHosts();
    if (!allowlist.includes(parsed.hostname.toLowerCase())) {
      throw errors.forbidden(
        "Host subtitle tidak ada dalam SUBTITLE_HOST_ALLOWLIST. Tambahkan host resmi provider terlebih dahulu.",
      );
    }

    const translatedVtt = await translateVttFromUrl(parsed.toString(), lang);

    return new NextResponse(translatedVtt, {
      status: 200,
      headers: {
        "Content-Type": "text/vtt; charset=utf-8",
        "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function POST(request: Request) {
  try {
    await assertSameOrigin(request);
    await enforceRateLimit(request, "public");

    const body = await request.json().catch(() => null);
    const vtt = body?.vtt;
    const lang = typeof body?.lang === "string" ? body.lang : "id";

    if (!vtt || typeof vtt !== "string") {
      throw errors.badRequest("Field vtt wajib diisi dengan format string WEBVTT");
    }

    if (vtt.length > MAX_VTT_LENGTH) {
      throw errors.badRequest("Ukuran subtitle melebihi batas maksimum");
    }

    if (!LANG_PATTERN.test(lang)) {
      throw errors.badRequest("Kode bahasa tidak valid");
    }

    const translated = await translateVttText(vtt, lang);

    return new NextResponse(translated, {
      status: 200,
      headers: {
        "Content-Type": "text/vtt; charset=utf-8",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    return errorResponse(error);
  }
}
