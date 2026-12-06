import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

/**
 * Quick check that production can read CMS data from MongoDB.
 * Visit /api/cms-health on your deployed site after setting DATABASE_URL.
 */
export async function GET() {
  const hasDatabaseUrl = Boolean(process.env.DATABASE_URL);

  if (!hasDatabaseUrl) {
    return NextResponse.json(
      {
        ok: false,
        hasDatabaseUrl: false,
        message:
          "DATABASE_URL is not set on this deployment. Add it in Vercel → Settings → Environment Variables (Production), then redeploy.",
      },
      { status: 503 }
    );
  }

  try {
    const [contentCount, sample] = await Promise.all([
      prisma.siteContent.count(),
      prisma.siteContent.findFirst({
        where: { key: "about.heading" },
        select: { key: true, value: true },
      }),
    ]);

    return NextResponse.json({
      ok: true,
      hasDatabaseUrl: true,
      siteContentRows: contentCount,
      sampleKey: sample?.key ?? null,
      samplePreview: sample?.value?.slice(0, 80) ?? null,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json(
      {
        ok: false,
        hasDatabaseUrl: true,
        message:
          "DATABASE_URL is set but MongoDB connection failed. Check Atlas network access (allow 0.0.0.0/0) and that the URL matches the dashboard.",
        error: message,
      },
      { status: 503 }
    );
  }
}
