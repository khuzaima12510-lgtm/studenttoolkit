import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/rateLimiter";
import { analyzeDocxFormatting } from "@/lib/docx/analyzeFormatting";

export const runtime = "nodejs";

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

export async function POST(req: NextRequest) {
  const rate = checkRateLimit(req, 15, 60_000);
  if (!rate.ok) {
    return NextResponse.json(
      { error: `Too many requests. Please try again in ${rate.retryAfterSeconds} seconds.` },
      { status: 429 }
    );
  }

  let formData: FormData;
  try {
    formData = await req.formData();
  } catch {
    return NextResponse.json({ error: "Invalid form submission." }, { status: 400 });
  }

  const file = formData.get("file");
  if (!file || !(file instanceof File)) {
    return NextResponse.json({ error: "No file was uploaded." }, { status: 400 });
  }

  if (!file.name.toLowerCase().endsWith(".docx")) {
    return NextResponse.json({ error: "Only Word (.docx) files are supported." }, { status: 400 });
  }

  if (file.size > MAX_FILE_SIZE) {
    return NextResponse.json({ error: "File exceeds the 10MB size limit." }, { status: 400 });
  }

  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  // Basic magic-byte check: .docx is a zip archive, must start with "PK"
  if (buffer.length < 2 || buffer[0] !== 0x50 || buffer[1] !== 0x4b) {
    return NextResponse.json({ error: "File does not appear to be a valid .docx document." }, { status: 400 });
  }

  const expectedFont = (formData.get("expectedFont") as string) || "Times New Roman";
  const expectedMargin = parseFloat((formData.get("expectedMargin") as string) || "1.0");

  try {
    const result = await analyzeDocxFormatting(buffer, expectedFont, expectedMargin);
    return NextResponse.json(result);
  } catch (err) {
    console.error("Assignment checker error:", err);
    return NextResponse.json(
      { error: "Failed to analyze document formatting. Make sure it is a valid .docx file." },
      { status: 500 }
    );
  }
}
