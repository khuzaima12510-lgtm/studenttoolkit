import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/rateLimiter";
import { generateResumeDocx, type ResumeData } from "@/lib/docx/generateResume";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  const rate = checkRateLimit(req, 20, 60_000);
  if (!rate.ok) {
    return NextResponse.json(
      { error: `Too many requests. Please try again in ${rate.retryAfterSeconds} seconds.` },
      { status: 429 }
    );
  }

  let data: ResumeData;
  try {
    data = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (!data || typeof data !== "object" || Object.keys(data).length === 0) {
    return NextResponse.json({ error: "No CV data provided." }, { status: 400 });
  }

  try {
    const docxBuffer = await generateResumeDocx(data);
    const fullName = data.personal?.fullName || "resume";
    const safeFilename = fullName.trim().replace(/[^a-zA-Z0-9_-]/g, "_") + "_Resume";

    return new NextResponse(new Uint8Array(docxBuffer), {
      status: 200,
      headers: {
        "Content-Disposition": `attachment; filename="${safeFilename}.docx"`,
        "Content-Type": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      },
    });
  } catch (err) {
    console.error("Resume generation error:", err);
    return NextResponse.json({ error: "Failed to generate resume Word document." }, { status: 500 });
  }
}
