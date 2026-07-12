import { Document, Packer, Paragraph, TextRun, AlignmentType, convertInchesToTwip } from "docx";

export interface CoverPageData {
  universityName?: string;
  departmentName?: string;
  assignmentTitle?: string;
  font?: string;
  margin?: number | string;
  studentName?: string;
  rollNumber?: string;
  registrationNumber?: string;
  session?: string;
  classSection?: string;
  section?: string;
  instructorName?: string;
  courseName?: string;
  courseTitle?: string;
  subjectName?: string;
  submissionDate?: string;
}

const FIELD_LABELS: Array<[keyof CoverPageData, string]> = [
  ["studentName", "Name"],
  ["rollNumber", "Roll Number"],
  ["registrationNumber", "Reg Number"],
  ["session", "Session"],
  ["classSection", "Class / Section"],
  ["section", "Section"],
];

/** Direct port of src/python/docx_generate_cover_page.py using the Node `docx` package. */
export async function generateCoverPageDocx(data: CoverPageData): Promise<Buffer> {
  const font = data.font || "Times New Roman";
  const marginInches = parseFloat(String(data.margin ?? 1.0)) || 1.0;
  const marginTwip = convertInchesToTwip(marginInches);

  const children: Paragraph[] = [];

  children.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [
        new TextRun({
          text: (data.universityName || "UNIVERSITY NAME").toUpperCase(),
          bold: true,
          size: 32, // 16pt
          font,
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [
        new TextRun({
          text: data.departmentName || "Department of Computer Science",
          italics: true,
          size: 24, // 12pt
          font,
        }),
      ],
    })
  );

  for (let i = 0; i < 3; i++) children.push(new Paragraph({}));

  children.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [new TextRun({ text: "ASSIGNMENT / PROJECT REPORT ON", size: 20, font })],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [
        new TextRun({
          text: (data.assignmentTitle || "Assignment Title").toUpperCase(),
          bold: true,
          size: 40, // 20pt
          font,
        }),
      ],
    })
  );

  for (let i = 0; i < 4; i++) children.push(new Paragraph({}));

  children.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [new TextRun({ text: "SUBMITTED BY:", bold: true, size: 22, font })],
    })
  );

  for (const [key, label] of FIELD_LABELS) {
    const value = data[key];
    if (value) {
      children.push(
        new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [new TextRun({ text: `${label}: ${value}`, size: 24, font })],
        })
      );
    }
  }

  children.push(new Paragraph({}));

  children.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [new TextRun({ text: "SUBMITTED TO:", bold: true, size: 22, font })],
    })
  );

  if (data.instructorName) {
    children.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: `Instructor: ${data.instructorName}`, size: 24, font })],
      })
    );
  }

  const courseVal = data.courseName || data.courseTitle || data.subjectName;
  if (courseVal) {
    children.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: `Course: ${courseVal}`, size: 24, font })],
      })
    );
  }

  for (let i = 0; i < 2; i++) children.push(new Paragraph({}));

  if (data.submissionDate) {
    children.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: `Date of Submission: ${data.submissionDate}`, size: 22, font })],
      })
    );
  }

  const doc = new Document({
    styles: {
      default: {
        document: {
          run: { font, size: 24 },
        },
      },
    },
    sections: [
      {
        properties: {
          page: {
            margin: {
              top: marginTwip,
              bottom: marginTwip,
              left: marginTwip,
              right: marginTwip,
            },
          },
        },
        children,
      },
    ],
  });

  return Packer.toBuffer(doc);
}
