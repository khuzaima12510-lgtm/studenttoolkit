import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/rateLimiter";
import { generateCoverPageDocx, type CoverPageData } from "@/lib/docx/generateCoverPage";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  const rate = checkRateLimit(req, 20, 60_000);
  if (!rate.ok) {
    return NextResponse.json(
      { error: `Too many requests. Please try again in ${rate.retryAfterSeconds} seconds.` },
      { status: 429 }
    );
  }

  let data: CoverPageData;
  try {
    data = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (!data || typeof data !== "object" || Object.keys(data).length === 0) {
    return NextResponse.json({ error: "No configuration data provided." }, { status: 400 });
  }

  try {
    const docxBuffer = await generateCoverPageDocx(data);
    const rawFilename = data.assignmentTitle || "cover-page";
    const safeFilename = rawFilename.trim().replace(/[^a-zA-Z0-9_-]/g, "_");

    return new NextResponse(new Uint8Array(docxBuffer), {
      status: 200,
      headers: {
        "Content-Disposition": `attachment; filename="${safeFilename}.docx"`,
        "Content-Type": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      },
    });
  } catch (err) {
    console.error("Cover page generation error:", err);
    return NextResponse.json({ error: "Failed to generate cover page Word document." }, { status: 500 });
  }
}
