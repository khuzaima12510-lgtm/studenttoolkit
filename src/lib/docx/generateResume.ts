import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  ImageRun,
  Table,
  TableRow,
  TableCell,
  WidthType,
  AlignmentType,
  BorderStyle,
  convertInchesToTwip,
} from "docx";

interface PersonalInfo {
  fullName?: string;
  email?: string;
  phone?: string;
  location?: string;
  website?: string;
  summary?: string;
  photoUrl?: string;
}
interface EducationInfo {
  institution?: string;
  location?: string;
  degree?: string;
  field?: string;
  startDate?: string;
  endDate?: string;
  cgpa?: string;
}
interface ExperienceInfo {
  company?: string;
  location?: string;
  position?: string;
  startDate?: string;
  endDate?: string;
  description?: string;
}
interface ProjectInfo {
  title?: string;
  link?: string;
  description?: string;
}
export interface ResumeData {
  templateId?: string;
  personal?: PersonalInfo;
  education?: EducationInfo[];
  experience?: ExperienceInfo[];
  projects?: ProjectInfo[];
  skills?: string[];
  languages?: string[];
}

const MARGIN = convertInchesToTwip(0.75);

function bulletLines(desc: string | undefined): Paragraph[] {
  if (!desc) return [];
  return desc
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .map(
      (line) =>
        new Paragraph({
          bullet: { level: 0 },
          spacing: { after: 40 },
          children: [new TextRun({ text: line.replace(/^[*\-•]\s*/, "") })],
        })
    );
}

/** Direct port of src/python/docx_generate_resume.py using the Node `docx` package. */
export async function generateResumeDocx(data: ResumeData): Promise<Buffer> {
  const templateId = data.templateId || "classic";
  const font = ["navy", "ochre"].includes(templateId)
    ? "Georgia"
    : templateId === "charcoal"
      ? "Calibri"
      : "Arial";
  const isCentered = ["classic", "navy", "ochre"].includes(templateId);
  const align = isCentered ? AlignmentType.CENTER : AlignmentType.LEFT;

  const personal = data.personal || {};
  const contactStr = [personal.email, personal.phone, personal.location, personal.website]
    .filter(Boolean)
    .join("  |  ");

  const children: (Paragraph | Table)[] = [];

  const hasPhoto = !!(personal.photoUrl && personal.photoUrl.startsWith("data:image/"));

  if (hasPhoto) {
    try {
      const [, encoded] = personal.photoUrl!.split(",", 2);
      const imageBuffer = Buffer.from(encoded, "base64");

      const leftCellChildren = [
        new Paragraph({
          spacing: { before: 0, after: 40 },
          children: [
            new TextRun({ text: (personal.fullName || "Your Name").toUpperCase(), bold: true, size: 36, font }),
          ],
        }),
        new Paragraph({
          spacing: { before: 0, after: 80 },
          children: [new TextRun({ text: contactStr, size: 18, font })],
        }),
      ];

      const table = new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        borders: {
          top: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
          bottom: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
          left: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
          right: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
          insideHorizontal: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
          insideVertical: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
        },
        rows: [
          new TableRow({
            children: [
              new TableCell({
                width: { size: 77, type: WidthType.PERCENTAGE },
                children: leftCellChildren,
              }),
              new TableCell({
                width: { size: 23, type: WidthType.PERCENTAGE },
                children: [
                  new Paragraph({
                    alignment: AlignmentType.RIGHT,
                    children: [
                      new ImageRun({
                        type: "png",
                        data: imageBuffer,
                        transformation: { width: 86, height: 86 },
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      });
      children.push(table);
    } catch {
      // If photo decoding fails, silently fall back to text-only header.
      children.push(
        new Paragraph({
          alignment: align,
          spacing: { after: 40 },
          children: [
            new TextRun({ text: (personal.fullName || "Your Name").toUpperCase(), bold: true, size: 36, font }),
          ],
        }),
        new Paragraph({
          alignment: align,
          spacing: { after: 80 },
          children: [new TextRun({ text: contactStr, size: 18, font })],
        })
      );
    }
  } else {
    children.push(
      new Paragraph({
        alignment: align,
        spacing: { after: 40 },
        children: [
          new TextRun({ text: (personal.fullName || "Your Name").toUpperCase(), bold: true, size: 36, font }),
        ],
      }),
      new Paragraph({
        alignment: align,
        spacing: { after: 80 },
        children: [new TextRun({ text: contactStr, size: 18, font })],
      })
    );
  }

  if (personal.summary) {
    children.push(
      new Paragraph({
        alignment: align,
        children: [new TextRun({ text: "PROFESSIONAL SUMMARY", bold: true, size: 21, font })],
      }),
      new Paragraph({
        spacing: { after: 160 },
        children: [new TextRun({ text: personal.summary, font })],
      })
    );
  }

  const addSectionHeader = (title: string) => {
    const lineChar = templateId !== "charcoal" ? "―" : "═";
    const lineStr = lineChar.repeat(isCentered ? 60 : 30);
    children.push(
      new Paragraph({
        alignment: align,
        spacing: { before: 240, after: 60 },
        children: [new TextRun({ text: title.toUpperCase(), bold: true, size: 21, font })],
      }),
      new Paragraph({
        alignment: align,
        spacing: { after: 80 },
        children: [new TextRun({ text: lineStr, size: 12, font })],
      })
    );
  };

  if (data.education?.length) {
    addSectionHeader("EDUCATION");
    for (const edu of data.education) {
      const instRuns = [new TextRun({ text: edu.institution || "University", bold: true, font })];
      if (edu.location) instRuns.push(new TextRun({ text: `, ${edu.location}`, font }));
      children.push(new Paragraph({ spacing: { after: 40 }, children: instRuns }));

      const dateStr = edu.startDate || edu.endDate ? `  |  ${edu.startDate || ""} - ${edu.endDate || "Present"}` : "";
      const cgpaStr = edu.cgpa ? `  |  CGPA: ${edu.cgpa}` : "";
      children.push(
        new Paragraph({
          spacing: { after: 80 },
          children: [
            new TextRun({ text: `${edu.degree || "Degree"} (${edu.field || "Field"})`, italics: true, font }),
            new TextRun({ text: `${dateStr}${cgpaStr}`, font }),
          ],
        })
      );
    }
  }

  if (data.experience?.length) {
    addSectionHeader("WORK EXPERIENCE");
    for (const exp of data.experience) {
      const companyRuns = [new TextRun({ text: exp.company || "Company", bold: true, font })];
      if (exp.location) companyRuns.push(new TextRun({ text: `, ${exp.location}`, font }));
      children.push(new Paragraph({ spacing: { after: 40 }, children: companyRuns }));

      children.push(
        new Paragraph({
          spacing: { after: 80 },
          children: [
            new TextRun({ text: exp.position || "Role", italics: true, font }),
            new TextRun({ text: `  |  ${exp.startDate || ""} - ${exp.endDate || "Present"}`, font }),
          ],
        })
      );
      children.push(...bulletLines(exp.description));
    }
  }

  if (data.projects?.length) {
    addSectionHeader("ACADEMIC PROJECTS");
    for (const proj of data.projects) {
      const projRuns = [new TextRun({ text: proj.title || "Project Title", bold: true, font })];
      if (proj.link) projRuns.push(new TextRun({ text: ` (${proj.link})`, font }));
      children.push(new Paragraph({ spacing: { after: 40 }, children: projRuns }));
      children.push(...bulletLines(proj.description));
    }
  }

  if (data.skills?.length) {
    addSectionHeader("TECHNICAL SKILLS");
    children.push(
      new Paragraph({ spacing: { after: 120 }, children: [new TextRun({ text: data.skills.join(", "), font })] })
    );
  }

  if (data.languages?.length) {
    addSectionHeader("LANGUAGES");
    children.push(
      new Paragraph({ spacing: { after: 120 }, children: [new TextRun({ text: data.languages.join(", "), font })] })
    );
  }

  const doc = new Document({
    styles: {
      default: {
        document: { run: { font, size: 20 } },
      },
    },
    sections: [
      {
        properties: {
          page: { margin: { top: MARGIN, bottom: MARGIN, left: MARGIN, right: MARGIN } },
        },
        children,
      },
    ],
  });

  return Packer.toBuffer(doc);
}
