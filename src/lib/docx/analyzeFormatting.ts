import JSZip from "jszip";
import { XMLParser } from "fast-xml-parser";

export interface FormattingAnalysis {
  word_count: number;
  paragraph_count: number;
  character_count: number;
  table_count: number;
  fonts_used: string[];
  font_sizes_used: number[];
  margins: { top: number; bottom: number; left: number; right: number };
  compliance_checklist: {
    font: { passed: boolean; message: string };
    margins: { passed: boolean; message: string };
    word_count: { passed: boolean; message: string };
  };
  overall_score: number;
}

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: "@_",
  preserveOrder: false,
});

function asArray<T>(val: T | T[] | undefined): T[] {
  if (val === undefined) return [];
  return Array.isArray(val) ? val : [val];
}

/** Extracts visible text + font/size usage from a <w:p> paragraph node. */
function walkParagraph(
  p: Record<string, unknown>,
  fontsUsed: Set<string>,
  fontSizesUsed: Set<number>
): { text: string } {
  let text = "";

  // Paragraph style font, if declared (w:pPr > w:rPr > w:rFonts)
  const pPr = p["w:pPr"] as Record<string, unknown> | undefined;
  const pStyleFonts = pPr?.["w:rPr"] as Record<string, unknown> | undefined;
  const pStyleFontName = (pStyleFonts?.["w:rFonts"] as Record<string, unknown> | undefined)?.["@_w:ascii"] as
    | string
    | undefined;
  if (pStyleFontName) fontsUsed.add(pStyleFontName);

  const runs = asArray(p["w:r"] as unknown);
  for (const run of runs) {
    const r = run as Record<string, unknown>;
    const textNodes = asArray(r["w:t"] as unknown);
    for (const t of textNodes) {
      if (typeof t === "string") text += t;
      else if (t && typeof t === "object" && "#text" in (t as Record<string, unknown>)) {
        text += String((t as Record<string, unknown>)["#text"] ?? "");
      }
    }

    const rPr = r["w:rPr"] as Record<string, unknown> | undefined;
    const rFonts = rPr?.["w:rFonts"] as Record<string, unknown> | undefined;
    const fontName = (rFonts?.["@_w:ascii"] as string | undefined) || (rFonts?.["@_w:hAnsi"] as string | undefined);
    if (fontName) {
      fontsUsed.add(fontName);
    } else if (pStyleFontName) {
      fontsUsed.add(pStyleFontName);
    }

    const sz = rPr?.["w:sz"] as Record<string, unknown> | undefined;
    const szVal = sz?.["@_w:val"] as string | undefined;
    if (szVal) {
      const pts = parseInt(szVal, 10) / 2; // half-points -> points
      if (!Number.isNaN(pts)) fontSizesUsed.add(Math.round(pts * 10) / 10);
    }
  }

  return { text };
}

/** Direct port of src/python/docx_check_formatting.py, reading raw OOXML via JSZip. */
export async function analyzeDocxFormatting(
  fileBuffer: Buffer,
  expectedFont = "Times New Roman",
  expectedMarginInch = 1.0
): Promise<FormattingAnalysis> {
  const zip = await JSZip.loadAsync(fileBuffer);
  const documentXmlFile = zip.file("word/document.xml");
  if (!documentXmlFile) {
    throw new Error("Not a valid .docx file (missing word/document.xml).");
  }
  const documentXml = await documentXmlFile.async("string");
  const parsed = parser.parse(documentXml);

  const body = parsed?.["w:document"]?.["w:body"] ?? {};

  let wordCount = 0;
  let characterCount = 0;
  const fontsUsed = new Set<string>();
  const fontSizesUsed = new Set<number>();

  const paragraphs = asArray(body["w:p"] as unknown) as Record<string, unknown>[];
  for (const p of paragraphs) {
    const { text } = walkParagraph(p, fontsUsed, fontSizesUsed);
    const words = text.trim().split(/\s+/).filter(Boolean);
    wordCount += words.length;
    characterCount += text.length;
  }

  const tables = asArray(body["w:tbl"] as unknown) as Record<string, unknown>[];
  const tableCount = tables.length;
  for (const tbl of tables) {
    const rows = asArray(tbl["w:tr"] as unknown) as Record<string, unknown>[];
    for (const row of rows) {
      const cells = asArray(row["w:tc"] as unknown) as Record<string, unknown>[];
      for (const cell of cells) {
        const cellParagraphs = asArray(cell["w:p"] as unknown) as Record<string, unknown>[];
        for (const p of cellParagraphs) {
          const { text } = walkParagraph(p, fontsUsed, fontSizesUsed);
          const words = text.trim().split(/\s+/).filter(Boolean);
          wordCount += words.length;
          characterCount += text.length;
        }
      }
    }
  }

  let fontsList = Array.from(fontsUsed).filter(Boolean);
  if (fontsList.length === 0) fontsList = ["Times New Roman"];
  const fontSizesList = Array.from(fontSizesUsed).sort((a, b) => a - b).slice(0, 10);

  // Margins from the first section (w:sectPr > w:pgMar), values in twips (1/1440 inch)
  const sectPr =
    (body["w:sectPr"] as Record<string, unknown> | undefined) ??
    (paragraphs.length > 0
      ? ((paragraphs[paragraphs.length - 1]["w:pPr"] as Record<string, unknown> | undefined)?.[
          "w:sectPr"
        ] as Record<string, unknown> | undefined)
      : undefined);

  const pgMar = sectPr?.["w:pgMar"] as Record<string, unknown> | undefined;
  const twipToInch = (twip: string | undefined) => (twip ? Math.round((parseInt(twip, 10) / 1440) * 100) / 100 : 1.0);

  const margins = {
    top: twipToInch(pgMar?.["@_w:top"] as string | undefined),
    bottom: twipToInch(pgMar?.["@_w:bottom"] as string | undefined),
    left: twipToInch(pgMar?.["@_w:left"] as string | undefined),
    right: twipToInch(pgMar?.["@_w:right"] as string | undefined),
  };
  const actualMarginInch = margins.left;

  const fontCompliance = fontsList.some((f) => f.toLowerCase().includes(expectedFont.toLowerCase()));
  const marginCompliance = Math.abs(actualMarginInch - expectedMarginInch) < 0.15;

  const complianceChecklist = {
    font: {
      passed: fontCompliance,
      message: `Expected ${expectedFont}. Found font(s): ${fontsList.join(", ")}.`,
    },
    margins: {
      passed: marginCompliance,
      message: `Expected ${expectedMarginInch} inch margins. Found left margin: ${actualMarginInch} inches.`,
    },
    word_count: {
      passed: true,
      message: `Total word count: ${wordCount} words.`,
    },
  };

  let overallScore = 100;
  if (!fontCompliance) overallScore -= 40;
  if (!marginCompliance) overallScore -= 30;

  return {
    word_count: wordCount,
    paragraph_count: paragraphs.length,
    character_count: characterCount,
    table_count: tableCount,
    fonts_used: fontsList,
    font_sizes_used: fontSizesList,
    margins,
    compliance_checklist: complianceChecklist,
    overall_score: Math.max(0, overallScore),
  };
}
