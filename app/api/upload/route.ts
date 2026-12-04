import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";
import { NextRequest, NextResponse } from "next/server";
import { clientIp, tooMany } from "@/lib/ratelimit";

/** Signs client-side uploads of example photos for the cake builder. Images only, up to 8 MB. */
export async function POST(req: NextRequest) {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return NextResponse.json({ error: "no_storage" }, { status: 503 });
  const body = (await req.json()) as HandleUploadBody;
  if (body.type === "blob.generate-client-token" && tooMany(`up:${clientIp(req.headers)}`, 12, 10 * 60_000)) return NextResponse.json({ error: "rate" }, { status: 429 });
  try {
    const json = await handleUpload({
      body, request: req,
      onBeforeGenerateToken: async (pathname) => {
        if (!pathname.startsWith("encargos/")) throw new Error("path");
        return { allowedContentTypes: ["image/jpeg", "image/png", "image/webp", "image/heic"], maximumSizeInBytes: 8 * 1024 * 1024, addRandomSuffix: true };
      },
      onUploadCompleted: async () => {},
    });
    return NextResponse.json(json);
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 400 });
  }
}

/** Lets the builder know whether on-site photo upload is available. */
export async function GET() {
  return NextResponse.json({ ok: !!process.env.BLOB_READ_WRITE_TOKEN });
}
