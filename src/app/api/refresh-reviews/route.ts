import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

import { PAGES, REGION_PAGES } from "@/config/pages";
import { fetchLiveReviews } from "@/lib/google-reviews";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

const WARM_BATCH_SIZE = 5;

/**
 * Nightly Vercel Cron job (see vercel.json). Static pages otherwise only pick up
 * a new Google review count when someone visits them after 24h, so rarely
 * visited pages kept showing old numbers. This route:
 * 1. checks that the Places API answers — if not, nothing is invalidated and
 *    every page keeps its last good version,
 * 2. invalidates the cached reviews and every page that uses them,
 * 3. requests every page once so all of them are re-rendered with the same
 *    fresh count before the first real visitor arrives.
 */
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let total: number;
  try {
    ({ total } = await fetchLiveReviews());
  } catch (err) {
    console.error(err instanceof Error ? err.message : err);
    return NextResponse.json({ ok: false, error: "Places API unavailable" }, { status: 502 });
  }

  revalidateTag("google-reviews");

  const origin = new URL(request.url).origin;
  const paths = [...new Set([...PAGES, ...REGION_PAGES].map((p) => p.path))];
  const warm = (path: string) =>
    fetch(`${origin}${path}`, { cache: "no-store" })
      .then((res) => res.ok)
      .catch(() => false);

  // First page alone, so it refills the reviews cache before the others read it.
  const results = [await warm(paths[0])];
  for (let i = 1; i < paths.length; i += WARM_BATCH_SIZE) {
    results.push(...(await Promise.all(paths.slice(i, i + WARM_BATCH_SIZE).map(warm))));
  }
  const failed = paths.filter((_, i) => !results[i]);

  return NextResponse.json({ ok: true, total, warmed: paths.length - failed.length, failed });
}
