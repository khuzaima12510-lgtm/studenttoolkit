"use client";

import React, { useState } from "react";
import { UNIVERSITIES } from "@/data/universities";
import { Download, FileText, Layout, RefreshCw, Sparkles, AlertCircle } from "lucide-react";
import { Document, Page, Text, View, StyleSheet, pdf } from "@react-pdf/renderer";

// Set up react-pdf styles for Cover Page
const pdfStyles = StyleSheet.create({
  page: {
    padding: 50,
    fontFamily: "Times-Roman", // Default academic font
    alignItems: "center",
    justifyContent: "space-between",
  },
  headerGroup: {
    alignItems: "center",
    width: "100%",
    marginTop: 30,
  },
  university: {
    fontSize: 18,
    textAlign: "center",
    fontWeight: "bold",
  },
  department: {
    fontSize: 12,
    textAlign: "center",
    marginTop: 6,
  },
  titleContainer: {
    alignItems: "center",
    width: "100%",
    marginVertical: 100,
  },
  titleLabel: {
    fontSize: 10,
    color: "#64748b",
    letterSpacing: 1,
    marginBottom: 8,
  },
  title: {
    fontSize: 22,
    textAlign: "center",
    fontWeight: "bold",
    lineHeight: 1.3,
  },
  detailsContainer: {
    alignItems: "center",
    width: "100%",
    marginBottom: 50,
  },
  subSectionLabel: {
    fontSize: 11,
    fontWeight: "bold",
    marginVertical: 6,
  },
  detailText: {
    fontSize: 12,
    marginVertical: 3,
    textAlign: "center",
  },
  dateText: {
    fontSize: 11,
    marginTop: 30,
  }
});

// React PDF Template for Cover Page
interface CoverPagePdfProps {
  universityName: string;
  departmentName: string;
  data: Record<string, string>;
}

const CoverPagePdf = ({ universityName, departmentName, data }: CoverPagePdfProps) => (
  <Document>
    <Page size="A4" style={pdfStyles.page}>
      <View style={pdfStyles.headerGroup}>
        <Text style={pdfStyles.university}>{universityName.toUpperCase()}</Text>
        <Text style={pdfStyles.department}>{departmentName}</Text>
      </View>

      <View style={pdfStyles.titleContainer}>
        <Text style={pdfStyles.titleLabel}>A REPORT / ASSIGNMENT ON</Text>
        <Text style={pdfStyles.title}>{(data.assignmentTitle || "ASSIGNMENT TITLE").toUpperCase()}</Text>
      </View>

      <View style={pdfStyles.detailsContainer}>
        <Text style={pdfStyles.subSectionLabel}>SUBMITTED BY:</Text>
        {data.studentName && <Text style={pdfStyles.detailText}>Name: {data.studentName}</Text>}
        {data.rollNumber && <Text style={pdfStyles.detailText}>Roll Number: {data.rollNumber}</Text>}
        {data.registrationNumber && <Text style={pdfStyles.detailText}>Registration Number: {data.registrationNumber}</Text>}
        {data.session && <Text style={pdfStyles.detailText}>Session: {data.session}</Text>}
        {data.classSection && <Text style={pdfStyles.detailText}>Class Section: {data.classSection}</Text>}
        {data.section && <Text style={pdfStyles.detailText}>Section: {data.section}</Text>}

        <Text style={[pdfStyles.subSectionLabel, { marginTop: 25 }]}>SUBMITTED TO:</Text>
        {data.instructorName && <Text style={pdfStyles.detailText}>Instructor: {data.instructorName}</Text>}
        {(data.courseName || data.courseTitle || data.subjectName) && (
          <Text style={pdfStyles.detailText}>
            Course: {data.courseName || data.courseTitle || data.subjectName}
          </Text>
        )}

        {data.submissionDate && <Text style={pdfStyles.dateText}>Date of Submission: {data.submissionDate}</Text>}
      </View>
    </Page>
  </Document>
);

export default function CoverPageGenerator() {
  const [selectedUnivId, setSelectedUnivId] = useState(UNIVERSITIES[0].id);
  const [selectedDept, setSelectedDept] = useState(UNIVERSITIES[0].departments[0]);
  
  // Custom font and styling overrides
  const [fontChoice, setFontChoice] = useState("Times New Roman");
  const [marginChoice, setMarginChoice] = useState("1.0");

  const selectedUniv = UNIVERSITIES.find((u) => u.id === selectedUnivId) || UNIVERSITIES[0];

  // Store form state dynamically
  const [formData, setFormData] = useState<Record<string, string>>({
    assignmentTitle: "An Analysis of Modern Software Architectures",
    studentName: "Muhammad Ali",
    rollNumber: "CS-2022-45",
    registrationNumber: "NFC-IET-2022-CS-45",
    session: "2022 - 2026",
    classSection: "Section A",
    section: "A",
    instructorName: "Dr. Kamran Malik",
    courseName: "Software Architecture",
    courseTitle: "Software Architecture",
    subjectName: "Software Architecture",
    submissionDate: "2026-07-15"
  });

  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [isGeneratingDocx, setIsGeneratingDocx] = useState(false);

  const handleUnivChange = (univId: string) => {
    setSelectedUnivId(univId);
    const univ = UNIVERSITIES.find((u) => u.id === univId) || UNIVERSITIES[0];
    setSelectedDept(univ.departments[0]);
    setFontChoice(univ.coverPageTemplate.layoutConfig.font);
    setMarginChoice(univ.coverPageTemplate.layoutConfig.margins.split(" ")[0]);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const getFieldLabel = (field: string): string => {
    const labels: Record<string, string> = {
      studentName: "Student Name",
      rollNumber: "Roll / Reg Number",
      registrationNumber: "University Registration Number",
      session: "Academic Session (e.g., 2022-2026)",
      classSection: "Class Section (e.g. BSCS-6A)",
      section: "Section",
      instructorName: "Instructor / Professor Name",
      subjectName: "Subject Name",
      courseName: "Course Name",
      courseTitle: "Course Title / Subject",
      assignmentTitle: "Assignment / Report Title",
      submissionDate: "Submission Date"
    };
    return labels[field] || field;
  };

  // 1. Client-Side PDF Generation
  const downloadPdf = async () => {
    setIsGeneratingPdf(true);
    try {
      const doc = <CoverPagePdf universityName={selectedUniv.name} departmentName={selectedDept} data={formData} />;
      const blob = await pdf(doc).toBlob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${formData.studentName.replace(/\s+/g, "_")}_CoverPage.pdf`;
      link.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("PDF generator failed:", err);
      alert("Failed to export PDF cover sheet. Please try again.");
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  // 2. Server-Side DOCX Generation
  const downloadDocx = async () => {
    setIsGeneratingDocx(true);
    try {
      const payload = {
        ...formData,
        universityName: selectedUniv.name,
        departmentName: selectedDept,
        font: fontChoice,
        margin: marginChoice
      };

      const response = await fetch("/api/cover-page/generate-docx", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Failed to compile Word document.");
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${formData.assignmentTitle.replace(/\s+/g, "_")}_CoverPage.docx`;
      link.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("DOCX generator failed:", err);
      alert("Failed to export Word Cover Page. Please make sure the Python DOCX module is active.");
    } finally {
      setIsGeneratingDocx(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 font-sans" id="cover-page-generator-view">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">Assignment Cover Page Generator</h1>
        <p className="mt-2 text-body max-w-xl mx-auto text-sm sm:text-base">
          Instantly generate elegant and compliant university cover sheets. Fully customized according to NFC-IET, NUST, FAST-NU, COMSATS, or PU rules.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Dynamic Form Panel (5 Columns) */}
        <div className="lg:col-span-5 bg-white rounded-xl shadow-xs border border-border p-5 space-y-5">
          <div className="border-b border-border pb-3">
            <h2 className="font-bold text-ink text-base flex items-center gap-1.5">
              <Layout className="h-5 w-5 text-accent" /> Cover Details
            </h2>
          </div>

          {/* University Selector */}
          <div>
            <label className="block text-xs font-semibold text-body uppercase tracking-wider mb-2">
              University Template
            </label>
            <select
              value={selectedUnivId}
              onChange={(e) => handleUnivChange(e.target.value)}
              className="w-full rounded-lg border border-border-strong bg-mint px-3 py-2 text-sm text-ink focus:border-accent focus:outline-hidden"
              id="cover-univ-select"
            >
              {UNIVERSITIES.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name}
                </option>
              ))}
            </select>
          </div>

          {/* Department Selector */}
          <div>
            <label className="block text-xs font-semibold text-body uppercase tracking-wider mb-2">
              Department / Faculty
            </label>
            <select
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
              className="w-full rounded-lg border border-border-strong bg-mint px-3 py-2 text-sm text-ink focus:border-accent focus:outline-hidden"
              id="cover-dept-select"
            >
              {selectedUniv.departments.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>

          {/* Style Modifiers */}
          <div className="grid grid-cols-2 gap-3 bg-mint rounded-lg p-3">
            <div>
              <label className="block text-[10px] font-semibold text-body uppercase tracking-wider mb-1">
                Layout Font
              </label>
              <select
                value={fontChoice}
                onChange={(e) => setFontChoice(e.target.value)}
                className="w-full rounded-md border border-border-strong bg-white px-2 py-1 text-xs text-ink focus:outline-hidden"
              >
                <option value="Times New Roman">Times New Roman</option>
                <option value="Arial">Arial</option>
                <option value="Calibri">Calibri</option>
                <option value="Helvetica">Helvetica</option>
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-semibold text-body uppercase tracking-wider mb-1">
                Margin (inches)
              </label>
              <select
                value={marginChoice}
                onChange={(e) => setMarginChoice(e.target.value)}
                className="w-full rounded-md border border-border-strong bg-white px-2 py-1 text-xs text-ink focus:outline-hidden"
              >
                <option value="0.75">0.75 in (Narrow)</option>
                <option value="1.0">1.0 in (Standard)</option>
                <option value="1.25">1.25 in (Wide)</option>
              </select>
            </div>
          </div>

          {/* Dynamic Inputs depending on Template */}
          <div className="space-y-4 border-t border-border pt-4">
            <h3 className="text-xs font-semibold text-muted uppercase tracking-wider">Required Student Fields</h3>
            
            {selectedUniv.coverPageTemplate.fields.map((field) => (
              <div key={field}>
                <label className="block text-xs font-medium text-body mb-1" htmlFor={`cover-field-${field}`}>
                  {getFieldLabel(field)}
                </label>
                {field === "submissionDate" ? (
                  <input
                    type="date"
                    value={formData[field] || ""}
                    onChange={(e) => handleInputChange(field, e.target.value)}
                    className="w-full rounded-lg border border-border-strong bg-white px-3 py-1.5 text-sm text-ink focus:border-accent focus:outline-hidden"
                    id={`cover-field-${field}`}
                  />
                ) : (
                  <input
                    type="text"
                    placeholder={`Enter ${getFieldLabel(field).toLowerCase()}`}
                    value={formData[field] || ""}
                    onChange={(e) => handleInputChange(field, e.target.value)}
                    className="w-full rounded-lg border border-border-strong bg-white px-3 py-1.5 text-sm text-ink focus:border-accent focus:outline-hidden"
                    id={`cover-field-${field}`}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Export Controls */}
          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-border">
            <button
              onClick={downloadPdf}
              disabled={isGeneratingPdf}
              className="inline-flex items-center justify-center space-x-1.5 bg-accent-dark hover:opacity-90 disabled:bg-accent-dark/50 text-white rounded-lg px-4 py-2.5 text-xs font-bold transition-colors cursor-pointer"
              id="cover-pdf-btn"
            >
              {isGeneratingPdf ? (
                <>
                  <RefreshCw className="h-4 w-4 animate-spin" />
                  <span>PDF...</span>
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" />
                  <span>Download PDF</span>
                </>
              )}
            </button>

            <button
              onClick={downloadDocx}
              disabled={isGeneratingDocx}
              className="inline-flex items-center justify-center space-x-1.5 bg-accent-dark hover:bg-accent-dark disabled:bg-accent-dark/50 text-white rounded-lg px-4 py-2.5 text-xs font-bold transition-colors cursor-pointer"
              id="cover-docx-btn"
            >
              {isGeneratingDocx ? (
                <>
                  <RefreshCw className="h-4 w-4 animate-spin" />
                  <span>DOCX...</span>
                </>
              ) : (
                <>
                  <FileText className="h-4 w-4" />
                  <span>Download DOCX</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Preview Pane (7 Columns) */}
        <div className="lg:col-span-7 bg-mint-deep rounded-2xl p-6 border border-border-strong/50 h-full flex flex-col justify-between shadow-xs">
          <div className="flex justify-between items-center mb-4">
            <span className="text-xs font-bold text-body uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="h-3.5 w-3.5 text-amber-500 animate-pulse" /> Live Sheet Preview
            </span>
            <span className="text-[10px] text-muted font-mono">
              A4 Format ({fontChoice})
            </span>
          </div>

          {/* Interactive CSS Canvas */}
          <div
            className="bg-white border border-border-strong rounded-xl shadow-lg p-10 flex flex-col justify-between text-center mx-auto aspect-[1/1.414] w-full max-w-[480px] overflow-hidden"
            style={{
              fontFamily: fontChoice === "Times New Roman" ? "'Times New Roman', Times, serif" : fontChoice,
              padding: `${parseFloat(marginChoice) * 35}px`
            }}
            id="cover-page-live-preview"
          >
            {/* Header Block */}
            <div className="space-y-2">
              <h4 className="font-extrabold text-base sm:text-lg text-ink uppercase tracking-wide leading-tight">
                {selectedUniv.name}
              </h4>
              <p className="text-xs sm:text-sm text-body italic">
                {selectedDept}
              </p>
            </div>

            {/* Assignment Title */}
            <div className="my-10 space-y-1">
              <span className="text-[10px] tracking-widest text-muted uppercase font-bold">
                ASSIGNMENT / PROJECT REPORT
              </span>
              <h2 className="font-bold text-lg sm:text-2xl text-ink tracking-tight leading-snug uppercase px-2">
                {formData.assignmentTitle || "Your Assignment Title"}
              </h2>
            </div>

            {/* Fields Grid */}
            <div className="space-y-6">
              {/* Submitted By */}
              <div>
                <span className="block text-[10px] tracking-wider text-muted font-bold uppercase mb-1">
                  SUBMITTED BY:
                </span>
                <div className="space-y-0.5 text-xs sm:text-sm text-ink">
                  {formData.studentName && <p><strong>Name:</strong> {formData.studentName}</p>}
                  {selectedUniv.coverPageTemplate.fields.includes("rollNumber") && formData.rollNumber && (
                    <p><strong>Roll No:</strong> {formData.rollNumber}</p>
                  )}
                  {selectedUniv.coverPageTemplate.fields.includes("registrationNumber") && formData.registrationNumber && (
                    <p><strong>Reg No:</strong> {formData.registrationNumber}</p>
                  )}
                  {formData.session && <p><strong>Session:</strong> {formData.session}</p>}
                </div>
              </div>

              {/* Submitted To */}
              <div>
                <span className="block text-[10px] tracking-wider text-muted font-bold uppercase mb-1">
                  SUBMITTED TO:
                </span>
                <div className="space-y-0.5 text-xs sm:text-sm text-ink">
                  {formData.instructorName && <p><strong>Instructor:</strong> {formData.instructorName}</p>}
                  {(formData.courseName || formData.courseTitle || formData.subjectName) && (
                    <p><strong>Course:</strong> {formData.courseName || formData.courseTitle || formData.subjectName}</p>
                  )}
                </div>
              </div>

              {/* Date */}
              {formData.submissionDate && (
                <div className="text-[11px] text-body mt-2">
                  Date of Submission: {formData.submissionDate}
                </div>
              )}
            </div>
          </div>

          <div className="mt-4 flex items-start gap-2 bg-mint border border-border rounded-lg p-3 text-xs text-body">
            <AlertCircle className="h-4 w-4 text-muted shrink-0 mt-0.5" />
            <p>
              Verify details on the preview pane before printing. Standard spacing is adjusted automatically for academic standards.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
