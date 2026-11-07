import { prisma } from "@/lib/db";
import { assertSameOrigin, clientIp, errorResponse, errors, json, noStoreHeaders, requireApiAdmin } from "@/lib/api";
import { audit } from "@/lib/admin";
import { testProvider } from "@aninusa/services";

export const runtime = "nodejs";

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    await assertSameOrigin(request);
    const admin = await requireApiAdmin();
    const { id } = await params;

    let providerKey = id;
    if (id !== "anikoto" && id !== "provider-anikoto") {
      const provider = await prisma.provider.findUnique({ where: { id }, select: { key: true } }).catch(() => null);
      if (provider) providerKey = provider.key;
    }

    let result: { ok: boolean; latencyMs: number; message: string };
    if (providerKey === "anikoto" || providerKey === "provider-anikoto") {
      const start = Date.now();
      const apiUrl = process.env.ANIKOTO_API_URL || "https://animasu-api-lilac.vercel.app/api";
      const res = await fetch(apiUrl, { signal: AbortSignal.timeout(5000) }).catch(() => null);
      const latencyMs = Date.now() - start;
      result = {
        ok: res?.ok ?? false,
        latencyMs,
        message: res?.ok ? `AniKoto API terhubung dan aktif (${latencyMs}ms)` : "AniKoto API gagal merespons",
      };
    } else if (providerKey === "animasu" || providerKey === "provider-animasu") {
      const start = Date.now();
      const res = await fetch("https://animasu-api-lilac.vercel.app/api/latest", {
        signal: AbortSignal.timeout(6000),
      }).catch(() => null);
      const latencyMs = Date.now() - start;
      result = {
        ok: res?.ok ?? false,
        latencyMs,
        message: res?.ok
          ? `Animasu Sub Indo API terhubung dan aktif (${latencyMs}ms)`
          : "Animasu Sub Indo API gagal merespons",
      };
    } else {
      result = await testProvider(providerKey);
    }

    await audit(admin.id, "provider.test", "Provider", providerKey, result, clientIp(request));

    return json({ providerKey, ...result }, { headers: noStoreHeaders() });
  } catch (error) {
    return errorResponse(error);
  }
}
