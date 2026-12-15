import { NextResponse } from "next/server";
import { fetchInstagramGallery } from "@/lib/instagram";

export const dynamic = "force-dynamic";

export async function GET() {
  const feed = await fetchInstagramGallery();

  return NextResponse.json(feed, {
    status: 200,
    headers: {
      "Cache-Control": "no-store",
    },
  });
}
