"use client";

import React, { useState, useEffect } from "react";
import { PersonalInfo, EducationInfo, ExperienceInfo, ProjectInfo, ResumeData } from "@/lib/types";
import { Download, Award, Briefcase, GraduationCap, Heart, HelpCircle, Plus, Trash2, User, Wrench, RefreshCw, Layers, FileText, Camera, X } from "lucide-react";
import { Document, Page, Text, View, StyleSheet, pdf, Image } from "@react-pdf/renderer";

// Theme color configuration helper for PDF download
const getPdfTheme = (templateId: string) => {
  switch (templateId) {
    case "slate":
      return {
        primary: "#334155", // Slate 700 (Academic Slate)
        secondary: "#475569",
        accent: "#cbd5e1",
        fontFamily: "Helvetica",
        nameFont: "Helvetica-Bold",
        italicFont: "Helvetica-Oblique",
        titleBorderBottomWidth: 1,
        titleBorderBottomColor: "#cbd5e1",
        textAlign: "left" as const,
        headerBorderTopWidth: 4,
        headerBorderTopColor: "#334155",
        sectionColor: "#334155",
      };
    case "navy":
      return {
        primary: "#1e3b8b", // Navy Blue
        secondary: "#1d4ed8",
        accent: "#93c5fd",
        fontFamily: "Times-Roman",
        nameFont: "Times-Bold",
        italicFont: "Times-Italic",
        titleBorderBottomWidth: 1.5,
        titleBorderBottomColor: "#1e3b8b",
        textAlign: "center" as const,
        headerBorderTopWidth: 0,
        headerBorderTopColor: "transparent",
        sectionColor: "#1e3b8b",
      };
    case "charcoal":
      return {
        primary: "#1e293b", // Slate 800
        secondary: "#475569",
        accent: "#e2e8f0",
        fontFamily: "Helvetica",
        nameFont: "Helvetica-Bold",
        italicFont: "Helvetica-Oblique",
        titleBorderBottomWidth: 2,
        titleBorderBottomColor: "#1e293b",
        textAlign: "left" as const,
        headerBorderTopWidth: 0,
        headerBorderTopColor: "transparent",
        sectionColor: "#1e293b",
      };
    case "ochre":
      return {
        primary: "#7c2d12", // Warm Ochre
        secondary: "#9a3412",
        accent: "#fed7aa",
        fontFamily: "Times-Roman",
        nameFont: "Times-Bold",
        italicFont: "Times-Italic",
        titleBorderBottomWidth: 1,
        titleBorderBottomColor: "#ea580c",
        textAlign: "center" as const,
        headerBorderTopWidth: 0,
        headerBorderTopColor: "transparent",
        sectionColor: "#7c2d12",
      };
    case "classic":
    default:
      return {
        primary: "#0f172a", // Classic Slate (Modern Minimal)
        secondary: "#334155",
        accent: "#cbd5e1",
        fontFamily: "Helvetica",
        nameFont: "Helvetica-Bold",
        italicFont: "Helvetica-Oblique",
        titleBorderBottomWidth: 1,
        titleBorderBottomColor: "#cbd5e1",
        textAlign: "center" as const,
        headerBorderTopWidth: 0,
        headerBorderTopColor: "transparent",
        sectionColor: "#0f172a",
      };
  }
};

// React PDF Template for Resume
interface ResumePdfProps {
  data: ResumeData;
}

const ResumePdf = ({ data }: ResumePdfProps) => {
  const { personal, education, experience, projects, skills, languages, templateId } = data;
  const theme = getPdfTheme(templateId || "classic");

  const pdfStyles = StyleSheet.create({
    page: {
      padding: 40,
      fontSize: 9.5,
      fontFamily: theme.fontFamily,
      color: "#334155",
    },
    header: {
      textAlign: theme.textAlign,
      marginBottom: 12,
      borderTopWidth: theme.headerBorderTopWidth,
      borderTopColor: theme.headerBorderTopColor,
      borderTopStyle: "solid",
      paddingTop: theme.headerBorderTopWidth > 0 ? 8 : 0,
      alignItems: theme.textAlign === "center" ? "center" : "flex-start",
    },
    name: {
      fontSize: 18,
      fontWeight: "bold",
      fontFamily: theme.nameFont,
      color: theme.primary,
      letterSpacing: 0.5,
      textAlign: theme.textAlign,
    },
    contact: {
      fontSize: 8.5,
      color: "#64748b",
      marginTop: 4,
      fontFamily: theme.fontFamily,
      textAlign: theme.textAlign,
    },
    summarySection: {
      marginBottom: 10,
    },
    summaryText: {
      fontSize: 8.5,
      lineHeight: 1.4,
      fontFamily: theme.fontFamily,
      color: "#475569",
    },
    sectionTitle: {
      fontSize: 10.5,
      fontWeight: "bold",
      fontFamily: theme.nameFont,
      color: theme.sectionColor,
      borderBottomWidth: theme.titleBorderBottomWidth,
      borderBottomColor: theme.titleBorderBottomColor,
      borderBottomStyle: "solid",
      paddingBottom: 2.5,
      marginTop: 12,
      marginBottom: 6,
      textTransform: "uppercase",
    },
    eduRow: {
      marginBottom: 6,
    },
    rowHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
    },
    rowHeaderTextLeft: {
      fontSize: 9.2,
      fontWeight: "bold",
      fontFamily: theme.nameFont,
      color: "#0f172a",
    },
    rowHeaderTextRight: {
      fontSize: 8.5,
      fontFamily: theme.fontFamily,
      color: "#475569",
    },
    rowSubHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginTop: 1.5,
      marginBottom: 3,
    },
    rowSubHeaderLeft: {
      fontSize: 8.2,
      fontFamily: theme.fontFamily,
      color: "#475569",
    },
    rowSubHeaderRight: {
      fontSize: 8,
      fontFamily: theme.italicFont,
      color: theme.primary,
    },
    bulletList: {
      marginTop: 3,
      paddingLeft: 6,
      borderLeftWidth: 1.5,
      borderLeftColor: theme.accent,
      borderLeftStyle: "solid",
      marginLeft: 2,
    },
    bulletItem: {
      fontSize: 8,
      fontFamily: theme.fontFamily,
      lineHeight: 1.3,
      marginBottom: 1.5,
      color: "#475569",
    },
    skillsText: {
      fontSize: 8.5,
      fontFamily: theme.fontFamily,
      lineHeight: 1.4,
      color: "#475569",
    }
  });

  return (
    <Document>
      <Page size="A4" style={pdfStyles.page}>
        {/* Name & Contact */}
        <View style={[pdfStyles.header, personal.photoUrl ? { flexDirection: "row", justifyContent: "space-between", alignItems: "center" as any } : {}]}>
          <View style={personal.photoUrl ? { flex: 1, paddingRight: 15 } : {}}>
            <Text style={[pdfStyles.name, personal.photoUrl ? { textAlign: "left" } : {}]}>
              {personal.fullName || "Your Full Name"}
            </Text>
            <Text style={[pdfStyles.contact, personal.photoUrl ? { textAlign: "left" } : {}]}>
              {[personal.email, personal.phone, personal.location, personal.website].filter(Boolean).join("  |  ")}
            </Text>
          </View>
          {personal.photoUrl && (
            <Image
              src={personal.photoUrl}
              style={{
                width: 80,
                height: 80,
                borderRadius: 6,
                borderWidth: 1.5,
                borderColor: "#cbd5e1",
                objectFit: "cover",
              }}
            />
          )}
        </View>

        {/* Professional Summary */}
        {personal.summary && (
          <View style={pdfStyles.summarySection}>
            <Text style={pdfStyles.sectionTitle}>Professional Summary</Text>
            <Text style={pdfStyles.summaryText}>{personal.summary}</Text>
          </View>
        )}

        {/* Education */}
        {education.length > 0 && (
          <View style={{ marginBottom: 8 }}>
            <Text style={pdfStyles.sectionTitle}>Education</Text>
            {education.map((edu, idx) => (
              <View key={idx} style={pdfStyles.eduRow}>
                <View style={pdfStyles.rowHeader}>
                  <Text style={pdfStyles.rowHeaderTextLeft}>{edu.institution || "University Name"}</Text>
                  <Text style={pdfStyles.rowHeaderTextRight}>{edu.location || "Location"}</Text>
                </View>
                <View style={pdfStyles.rowSubHeader}>
                  <Text style={pdfStyles.rowSubHeaderLeft}>{edu.degree || "Degree"} in {edu.field || "Field"}</Text>
                  <Text style={pdfStyles.rowSubHeaderRight}>
                    {edu.startDate} - {edu.endDate} {edu.cgpa ? ` (CGPA: ${edu.cgpa})` : ""}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <View style={{ marginBottom: 8 }}>
            <Text style={pdfStyles.sectionTitle}>Work Experience</Text>
            {experience.map((exp, idx) => (
              <View key={idx} style={{ marginBottom: 6 }}>
                <View style={pdfStyles.rowHeader}>
                  <Text style={pdfStyles.rowHeaderTextLeft}>{exp.company || "Company"}</Text>
                  <Text style={pdfStyles.rowHeaderTextRight}>{exp.location || "Location"}</Text>
                </View>
                <View style={pdfStyles.rowSubHeader}>
                  <Text style={pdfStyles.rowSubHeaderLeft}>{exp.position || "Role"}</Text>
                  <Text style={pdfStyles.rowSubHeaderRight}>{exp.startDate} - {exp.endDate}</Text>
                </View>
                {exp.description && (
                  <View style={pdfStyles.bulletList}>
                    {exp.description.split("\n").filter(Boolean).map((bullet, bIdx) => (
                      <Text key={bIdx} style={pdfStyles.bulletItem}>
                        • {bullet.replace(/^[*\s•-]+/, "")}
                      </Text>
                    ))}
                  </View>
                )}
              </View>
            ))}
          </View>
        )}

        {/* Academic Projects */}
        {projects.length > 0 && (
          <View style={{ marginBottom: 8 }}>
            <Text style={pdfStyles.sectionTitle}>Academic Projects</Text>
            {projects.map((proj, idx) => (
              <View key={idx} style={{ marginBottom: 6 }}>
                <View style={pdfStyles.rowHeader}>
                  <Text style={pdfStyles.rowHeaderTextLeft}>{proj.title || "Project Title"}</Text>
                  {proj.link && <Text style={pdfStyles.rowSubHeaderRight}>{proj.link}</Text>}
                </View>
                {proj.description && (
                  <View style={pdfStyles.bulletList}>
                    {proj.description.split("\n").filter(Boolean).map((bullet, bIdx) => (
                      <Text key={bIdx} style={pdfStyles.bulletItem}>
                        • {bullet.replace(/^[*\s•-]+/, "")}
                      </Text>
                    ))}
                  </View>
                )}
              </View>
            ))}
          </View>
        )}

        {/* Technical Skills */}
        {skills.length > 0 && (
          <View style={{ marginBottom: 8 }}>
            <Text style={pdfStyles.sectionTitle}>Technical Skills</Text>
            <Text style={pdfStyles.skillsText}>{skills.join(", ")}</Text>
          </View>
        )}

        {/* Languages */}
        {languages.length > 0 && (
          <View style={{ marginBottom: 8 }}>
            <Text style={pdfStyles.sectionTitle}>Languages</Text>
            <Text style={pdfStyles.skillsText}>{languages.join(", ")}</Text>
          </View>
        )}
      </Page>
    </Document>
  );
};

// Theme configuration mapping for Live HTML Preview
const getLivePreviewThemeStyles = (templateId: string) => {
  switch (templateId) {
    case "slate":
      return {
        outerClass: "border-t-4 border-border-strong pt-4",
        nameClass: "font-sans font-bold text-xl text-ink tracking-tight text-left uppercase",
        contactClass: "text-[9px] text-body font-mono flex flex-wrap gap-x-2 gap-y-0.5 justify-start mt-1 pb-2 border-b border-border",
        h3Class: "font-sans font-bold text-[11px] uppercase tracking-wider text-ink mt-4 mb-2 pb-1 border-b border-border-strong flex items-center gap-1.5",
        subTitleClass: "text-ink font-bold font-sans",
        bulletClass: "border-l-2 border-border-strong pl-2 text-body leading-normal text-[9px] list-none",
        italicClass: "text-ink/80 font-mono text-[8.5px]",
      };
    case "navy":
      return {
        outerClass: "border-t-2 border-accent-dark pt-4 px-1",
        nameClass: "font-serif font-bold text-2xl text-ink tracking-tight text-center",
        contactClass: "text-[9px] text-body font-serif flex flex-wrap gap-x-3 gap-y-0.5 justify-center mt-1.5 pb-2.5 border-b-2 border-border border-double",
        h3Class: "font-serif font-bold text-xs uppercase tracking-widest text-ink mt-4 mb-2 pb-1 border-b border-border-strong flex items-center justify-center gap-1.5",
        subTitleClass: "text-ink font-bold font-serif",
        bulletClass: "border-l border-border pl-2 text-body leading-relaxed font-serif text-[9px]",
        italicClass: "text-accent-dark font-serif italic text-[8.5px]",
      };
    case "charcoal":
      return {
        outerClass: "border-2 border-accent-dark p-4 rounded-md",
        nameClass: "font-mono font-extrabold text-lg text-ink tracking-tighter text-left uppercase",
        contactClass: "text-[8.5px] text-body font-mono flex flex-wrap gap-x-2 gap-y-0.5 justify-start mt-1 pb-2 border-b-2 border-accent-dark",
        h3Class: "font-mono font-bold text-[11px] uppercase tracking-normal text-ink mt-4 mb-2 pb-0.5 border-b-2 border-accent-dark flex items-center gap-1",
        subTitleClass: "text-ink font-bold font-mono",
        bulletClass: "border-l-2 border-border-strong pl-2 text-ink font-mono leading-normal text-[9px]",
        italicClass: "text-body font-mono text-[8.5px]",
      };
    case "ochre":
      return {
        outerClass: "bg-amber-50/10 pt-4 px-1",
        nameClass: "font-serif font-medium text-2xl text-amber-900 tracking-wide text-center italic",
        contactClass: "text-[9px] text-amber-800/80 font-serif flex flex-wrap gap-x-3 gap-y-0.5 justify-center mt-1 pb-2 border-b border-amber-100",
        h3Class: "font-serif font-bold text-xs uppercase tracking-wider text-amber-800 mt-4 mb-2 pb-1 border-b border-amber-200/60 flex items-center justify-center gap-1.5",
        subTitleClass: "text-amber-950 font-semibold font-serif",
        bulletClass: "border-l border-amber-200 pl-2 text-body leading-relaxed font-serif text-[9px]",
        italicClass: "text-amber-800/70 font-serif italic text-[8.5px]",
      };
    case "classic":
    default:
      return {
        outerClass: "pt-2",
        nameClass: "font-sans font-extrabold text-xl text-ink tracking-tight text-center uppercase",
        contactClass: "text-[9px] text-body flex flex-wrap gap-x-2 gap-y-0.5 justify-center mt-1 pb-2 border-b border-border",
        h3Class: "font-sans font-extrabold text-xs uppercase tracking-wider text-ink mt-4 mb-2 pb-1 border-b border-border flex items-center gap-1.5",
        subTitleClass: "text-ink font-semibold",
        bulletClass: "border-l border-border-strong pl-2 text-body leading-normal text-[9px]",
        italicClass: "text-body font-mono text-[8.5px]",
      };
  }
};

export default function ResumeBuilder() {
  const [gpaFromCalculator, setGpaFromCalculator] = useState<string>("");
  useEffect(() => {
    if (typeof window !== "undefined") {
      const handoff = sessionStorage.getItem("studenttoolkit:gpaHandoff");
      if (handoff) {
        setGpaFromCalculator(handoff);
        sessionStorage.removeItem("studenttoolkit:gpaHandoff");
      }
    }
  }, []);
  const [activeStep, setActiveStep] = useState(1);
  const [selectedTemplate, setSelectedTemplate] = useState("classic");

  const [personal, setPersonal] = useState<PersonalInfo>({
    fullName: "Ali Ahmed",
    email: "ali.ahmed@example.com",
    phone: "+92 300 1234567",
    location: "Lahore, Pakistan",
    website: "github.com/aliahmed",
    summary: "Aspiring software engineering graduate with a solid foundation in software architecture, algorithms, and database designs. Seeking a junior development position to apply my academic learnings in React, Node.js, and Python."
  });

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert("Photo size should be less than 2MB.");
        return;
      }
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setPersonal((prev) => ({
            ...prev,
            photoUrl: event.target!.result as string
          }));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const removePhoto = () => {
    setPersonal((prev) => ({
      ...prev,
      photoUrl: undefined
    }));
  };

  const [education, setEducation] = useState<EducationInfo[]>([
    {
      institution: "NFC Institute of Engineering and Technology",
      degree: "Bachelor of Science",
      field: "Computer Science",
      startDate: "2022",
      endDate: "2026",
      cgpa: gpaFromCalculator || "3.30",
      location: "Multan, Pakistan"
    }
  ]);

  const [experience, setExperience] = useState<ExperienceInfo[]>([
    {
      company: "TechSolutions Pakistan",
      position: "Software Engineering Intern",
      startDate: "June 2025",
      endDate: "August 2025",
      location: "Lahore, Pakistan",
      description: "* Collaborated on building responsive web interfaces using React.\n* Integrated REST API endpoints with the frontend SPA application.\n* Wrote clean, optimized algorithms in JavaScript/Node.js."
    }
  ]);

  const [projects, setProjects] = useState<ProjectInfo[]>([
    {
      title: "StudentToolkit Academic Portal",
      description: "* Built a React-based multi-utility portal for university students.\n* Optimized PDF exports and DOCX generators.\n* Implemented local-first secure in-memory processing.",
      link: "github.com/aliahmed/student-toolkit"
    }
  ]);

  const [skills, setSkills] = useState<string[]>([
    "JavaScript", "TypeScript", "React", "Node.js", "Express", "Python", "SQL", "Git", "Tailwind CSS"
  ]);

  const [languages, setLanguages] = useState<string[]>([
    "English", "Urdu", "Punjabi"
  ]);

  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [isGeneratingDocx, setIsGeneratingDocx] = useState(false);

  // Sync CGPA when calculator value changes
  useEffect(() => {
    if (gpaFromCalculator) {
      setEducation((prev) =>
        prev.map((edu, idx) => (idx === 0 ? { ...edu, cgpa: gpaFromCalculator } : edu))
      );
    }
  }, [gpaFromCalculator]);

  // Handle URL Parameter parse
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const gpa = params.get("gpa");
    if (gpa) {
      setEducation((prev) =>
        prev.map((edu, idx) => (idx === 0 ? { ...edu, cgpa: gpa } : edu))
      );
    }
  }, []);

  const resumePayload: ResumeData = {
    personal,
    education,
    experience,
    projects,
    skills,
    languages,
    templateId: selectedTemplate
  };

  // Add Row Helpers
  const addEducation = () => {
    setEducation([...education, { institution: "", degree: "", field: "", startDate: "", endDate: "", cgpa: "", location: "" }]);
  };
  const addExperience = () => {
    setExperience([...experience, { company: "", position: "", startDate: "", endDate: "", location: "", description: "" }]);
  };
  const addProject = () => {
    setProjects([...projects, { title: "", description: "", link: "" }]);
  };

  // Remove Row Helpers
  const removeEducation = (index: number) => {
    setEducation(education.filter((_, i) => i !== index));
  };
  const removeExperience = (index: number) => {
    setExperience(experience.filter((_, i) => i !== index));
  };
  const removeProject = (index: number) => {
    setProjects(projects.filter((_, i) => i !== index));
  };

  // Client PDF Generation
  const downloadPdf = async () => {
    setIsGeneratingPdf(true);
    try {
      const doc = <ResumePdf data={resumePayload} />;
      const blob = await pdf(doc).toBlob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${personal.fullName.replace(/\s+/g, "_")}_Resume.pdf`;
      link.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("PDF Resume generator failed:", err);
      alert("Failed to compile Resume PDF. Please try again.");
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  // Server DOCX Generation
  const downloadDocx = async () => {
    setIsGeneratingDocx(true);
    try {
      const response = await fetch("/api/resume/generate-docx", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(resumePayload),
      });

      if (!response.ok) {
        throw new Error("Failed to compile Resume Word document.");
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${personal.fullName.replace(/\s+/g, "_")}_Resume.docx`;
      link.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Resume DOCX failed:", err);
      alert("Failed to export Word Resume. Please verify that the python-docx service is active.");
    } finally {
      setIsGeneratingDocx(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 font-sans" id="resume-builder-view">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">Fresh Graduate Resume Builder</h1>
        <p className="mt-2 text-body max-w-xl mx-auto text-sm sm:text-base">
          A dynamic, step-by-step resume wizard designed specifically for Pakistani university graduates. Stateless, secure, and outputs industry-standard layouts.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Step form Panel (6 Columns) */}
        <div className="lg:col-span-6 bg-white rounded-xl shadow-xs border border-border p-6 space-y-6">
          {/* Step Progress Bar */}
          <div className="flex justify-between items-center bg-mint rounded-lg p-3 text-xs font-semibold text-body">
            <button onClick={() => setActiveStep(1)} className={`px-2.5 py-1 rounded-md transition-colors ${activeStep === 1 ? "bg-accent-dark text-white" : "hover:bg-mint-deep"}`}>1. Info</button>
            <button onClick={() => setActiveStep(2)} className={`px-2.5 py-1 rounded-md transition-colors ${activeStep === 2 ? "bg-accent-dark text-white" : "hover:bg-mint-deep"}`}>2. Edu</button>
            <button onClick={() => setActiveStep(3)} className={`px-2.5 py-1 rounded-md transition-colors ${activeStep === 3 ? "bg-accent-dark text-white" : "hover:bg-mint-deep"}`}>3. Jobs</button>
            <button onClick={() => setActiveStep(4)} className={`px-2.5 py-1 rounded-md transition-colors ${activeStep === 4 ? "bg-accent-dark text-white" : "hover:bg-mint-deep"}`}>4. Projects</button>
            <button onClick={() => setActiveStep(5)} className={`px-2.5 py-1 rounded-md transition-colors ${activeStep === 5 ? "bg-accent-dark text-white" : "hover:bg-mint-deep"}`}>5. Skills</button>
          </div>

          {/* STEP 1: Personal Info */}
          {activeStep === 1 && (
            <div className="space-y-4" id="step-personal-info">
              <h2 className="font-bold text-ink text-base flex items-center gap-2 border-b border-border pb-2">
                <User className="h-5 w-5 text-accent" /> Personal Details
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-xs font-semibold text-body mb-2">Resume Profile Photo (Optional)</label>
                  <div className="flex items-center gap-4 bg-mint border border-dashed border-border-strong rounded-xl p-4 transition-all hover:bg-mint/80">
                    <div className="relative h-16 w-16 bg-mint-deep border border-border-strong rounded-lg overflow-hidden shrink-0 flex items-center justify-center group shadow-xs">
                      {personal.photoUrl ? (
                        <>
                          <img
                            src={personal.photoUrl}
                            alt="Profile"
                            className="h-full w-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                          <button
                            type="button"
                            onClick={removePhoto}
                            className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white cursor-pointer"
                          >
                            <X className="h-5 w-5" />
                          </button>
                        </>
                      ) : (
                        <Camera className="h-6 w-6 text-muted" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center">
                        <label className="cursor-pointer bg-white border border-border-strong px-3 py-1.5 rounded-lg text-xs font-bold text-ink hover:bg-mint transition-all shadow-xs">
                          Choose Photo
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handlePhotoUpload}
                            className="hidden"
                          />
                        </label>
                        {personal.photoUrl && (
                          <button
                            type="button"
                            onClick={removePhoto}
                            className="ml-2.5 text-xs text-rose-600 font-semibold hover:text-rose-800 cursor-pointer"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                      <p className="mt-1.5 text-[10px] text-muted">
                        PNG, JPG or JPEG. Max size 2MB. In-memory volatile parsing.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="col-span-2">
                  <label className="block text-xs font-medium text-body mb-1">Full Name</label>
                  <input
                    type="text"
                    value={personal.fullName}
                    onChange={(e) => setPersonal({ ...personal, fullName: e.target.value })}
                    className="w-full rounded-lg border border-border-strong px-3 py-1.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-body mb-1">Email</label>
                  <input
                    type="email"
                    value={personal.email}
                    onChange={(e) => setPersonal({ ...personal, email: e.target.value })}
                    className="w-full rounded-lg border border-border-strong px-3 py-1.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-body mb-1">Phone Number</label>
                  <input
                    type="text"
                    value={personal.phone}
                    onChange={(e) => setPersonal({ ...personal, phone: e.target.value })}
                    className="w-full rounded-lg border border-border-strong px-3 py-1.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-body mb-1">Location (e.g. Islamabad)</label>
                  <input
                    type="text"
                    value={personal.location}
                    onChange={(e) => setPersonal({ ...personal, location: e.target.value })}
                    className="w-full rounded-lg border border-border-strong px-3 py-1.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-body mb-1">GitHub / LinkedIn URL</label>
                  <input
                    type="text"
                    value={personal.website}
                    onChange={(e) => setPersonal({ ...personal, website: e.target.value })}
                    className="w-full rounded-lg border border-border-strong px-3 py-1.5 text-sm"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-medium text-body mb-1">Professional Summary / Objective</label>
                  <textarea
                    rows={4}
                    value={personal.summary}
                    onChange={(e) => setPersonal({ ...personal, summary: e.target.value })}
                    className="w-full rounded-lg border border-border-strong px-3 py-1.5 text-sm"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Education */}
          {activeStep === 2 && (
            <div className="space-y-4" id="step-education-info">
              <div className="flex justify-between items-center border-b border-border pb-2">
                <h2 className="font-bold text-ink text-base flex items-center gap-2">
                  <GraduationCap className="h-5 w-5 text-accent" /> Education History
                </h2>
                <button
                  onClick={addEducation}
                  className="text-xs text-accent-dark font-bold hover:text-accent-dark flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="h-4 w-4" /> Add Degree
                </button>
              </div>

              {education.map((edu, index) => (
                <div key={index} className="bg-mint/50 rounded-xl p-4 border border-border space-y-3 relative">
                  {education.length > 1 && (
                    <button
                      onClick={() => removeEducation(index)}
                      className="absolute top-4 right-4 text-rose-500 hover:text-rose-700 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="col-span-2">
                      <label className="block text-xs font-medium text-body mb-1">Institution Name</label>
                      <input
                        type="text"
                        value={edu.institution}
                        placeholder="e.g. NFC Institute of Engineering"
                        onChange={(e) => setEducation(education.map((item, i) => i === index ? { ...item, institution: e.target.value } : item))}
                        className="w-full rounded-lg border border-border-strong bg-white px-3 py-1.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-body mb-1">Degree</label>
                      <input
                        type="text"
                        value={edu.degree}
                        placeholder="e.g. BS"
                        onChange={(e) => setEducation(education.map((item, i) => i === index ? { ...item, degree: e.target.value } : item))}
                        className="w-full rounded-lg border border-border-strong bg-white px-3 py-1.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-body mb-1">Field of Study</label>
                      <input
                        type="text"
                        value={edu.field}
                        placeholder="e.g. Computer Science"
                        onChange={(e) => setEducation(education.map((item, i) => i === index ? { ...item, field: e.target.value } : item))}
                        className="w-full rounded-lg border border-border-strong bg-white px-3 py-1.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-body mb-1">Start Year</label>
                      <input
                        type="text"
                        value={edu.startDate}
                        placeholder="e.g. 2022"
                        onChange={(e) => setEducation(education.map((item, i) => i === index ? { ...item, startDate: e.target.value } : item))}
                        className="w-full rounded-lg border border-border-strong bg-white px-3 py-1.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-body mb-1">End Year (or Expected)</label>
                      <input
                        type="text"
                        value={edu.endDate}
                        placeholder="e.g. 2026"
                        onChange={(e) => setEducation(education.map((item, i) => i === index ? { ...item, endDate: e.target.value } : item))}
                        className="w-full rounded-lg border border-border-strong bg-white px-3 py-1.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-body mb-1">CGPA</label>
                      <input
                        type="text"
                        value={edu.cgpa}
                        placeholder="e.g. 3.45"
                        onChange={(e) => setEducation(education.map((item, i) => i === index ? { ...item, cgpa: e.target.value } : item))}
                        className="w-full rounded-lg border border-border-strong bg-white px-3 py-1.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-body mb-1">City / Location</label>
                      <input
                        type="text"
                        value={edu.location}
                        placeholder="e.g. Multan"
                        onChange={(e) => setEducation(education.map((item, i) => i === index ? { ...item, location: e.target.value } : item))}
                        className="w-full rounded-lg border border-border-strong bg-white px-3 py-1.5 text-sm"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* STEP 3: Work Experience */}
          {activeStep === 3 && (
            <div className="space-y-4" id="step-work-experience">
              <div className="flex justify-between items-center border-b border-border pb-2">
                <h2 className="font-bold text-ink text-base flex items-center gap-2">
                  <Briefcase className="h-5 w-5 text-accent" /> Work / Internship Experience
                </h2>
                <button
                  onClick={addExperience}
                  className="text-xs text-accent-dark font-bold hover:text-accent-dark flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="h-4 w-4" /> Add Experience
                </button>
              </div>

              {experience.length === 0 ? (
                <div className="text-center py-6 border border-dashed border-border-strong rounded-xl text-muted text-sm">
                  No work experience added. Skip if you are a completely fresh graduate!
                </div>
              ) : (
                experience.map((exp, index) => (
                  <div key={index} className="bg-mint/50 rounded-xl p-4 border border-border space-y-3 relative">
                    <button
                      onClick={() => removeExperience(index)}
                      className="absolute top-4 right-4 text-rose-500 hover:text-rose-700 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-medium text-body mb-1">Company Name</label>
                        <input
                          type="text"
                          value={exp.company}
                          onChange={(e) => setExperience(experience.map((item, i) => i === index ? { ...item, company: e.target.value } : item))}
                          className="w-full rounded-lg border border-border-strong bg-white px-3 py-1.5 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-body mb-1">Position / Role</label>
                        <input
                          type="text"
                          value={exp.position}
                          onChange={(e) => setExperience(experience.map((item, i) => i === index ? { ...item, position: e.target.value } : item))}
                          className="w-full rounded-lg border border-border-strong bg-white px-3 py-1.5 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-body mb-1">Start Date (e.g. June 2025)</label>
                        <input
                          type="text"
                          value={exp.startDate}
                          onChange={(e) => setExperience(experience.map((item, i) => i === index ? { ...item, startDate: e.target.value } : item))}
                          className="w-full rounded-lg border border-border-strong bg-white px-3 py-1.5 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-body mb-1">End Date (or Present)</label>
                        <input
                          type="text"
                          value={exp.endDate}
                          onChange={(e) => setExperience(experience.map((item, i) => i === index ? { ...item, endDate: e.target.value } : item))}
                          className="w-full rounded-lg border border-border-strong bg-white px-3 py-1.5 text-sm"
                        />
                      </div>
                      <div className="col-span-2">
                        <label className="block text-xs font-medium text-body mb-1">City / Location</label>
                        <input
                          type="text"
                          value={exp.location}
                          onChange={(e) => setExperience(experience.map((item, i) => i === index ? { ...item, location: e.target.value } : item))}
                          className="w-full rounded-lg border border-border-strong bg-white px-3 py-1.5 text-sm"
                        />
                      </div>
                      <div className="col-span-2">
                        <label className="block text-xs font-medium text-body mb-1">Description (one bullet point per line)</label>
                        <textarea
                          rows={3}
                          value={exp.description}
                          onChange={(e) => setExperience(experience.map((item, i) => i === index ? { ...item, description: e.target.value } : item))}
                          className="w-full rounded-lg border border-border-strong bg-white px-3 py-1.5 text-sm"
                        />
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* STEP 4: Academic Projects */}
          {activeStep === 4 && (
            <div className="space-y-4" id="step-academic-projects">
              <div className="flex justify-between items-center border-b border-border pb-2">
                <h2 className="font-bold text-ink text-base flex items-center gap-2">
                  <Layers className="h-5 w-5 text-accent" /> Academic & FYP Projects
                </h2>
                <button
                  onClick={addProject}
                  className="text-xs text-accent-dark font-bold hover:text-accent-dark flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="h-4 w-4" /> Add Project
                </button>
              </div>

              {projects.length === 0 ? (
                <div className="text-center py-6 border border-dashed border-border-strong rounded-xl text-muted text-sm">
                  Add projects to showcase your practical skills as a student. Highly recommended!
                </div>
              ) : (
                projects.map((proj, index) => (
                  <div key={index} className="bg-mint/50 rounded-xl p-4 border border-border space-y-3 relative">
                    <button
                      onClick={() => removeProject(index)}
                      className="absolute top-4 right-4 text-rose-500 hover:text-rose-700 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-medium text-body mb-1">Project Title</label>
                        <input
                          type="text"
                          value={proj.title}
                          onChange={(e) => setProjects(projects.map((item, i) => i === index ? { ...item, title: e.target.value } : item))}
                          className="w-full rounded-lg border border-border-strong bg-white px-3 py-1.5 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-body mb-1">Project URL / GitHub Link (Optional)</label>
                        <input
                          type="text"
                          value={proj.link || ""}
                          onChange={(e) => setProjects(projects.map((item, i) => i === index ? { ...item, link: e.target.value } : item))}
                          className="w-full rounded-lg border border-border-strong bg-white px-3 py-1.5 text-sm"
                        />
                      </div>
                      <div className="col-span-2">
                        <label className="block text-xs font-medium text-body mb-1">Key Details (one bullet point per line)</label>
                        <textarea
                          rows={3}
                          value={proj.description}
                          onChange={(e) => setProjects(projects.map((item, i) => i === index ? { ...item, description: e.target.value } : item))}
                          className="w-full rounded-lg border border-border-strong bg-white px-3 py-1.5 text-sm"
                        />
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* STEP 5: Skills & Languages */}
          {activeStep === 5 && (
            <div className="space-y-4" id="step-skills-info">
              <h2 className="font-bold text-ink text-base flex items-center gap-2 border-b border-border pb-2">
                <Wrench className="h-5 w-5 text-accent" /> Skills & Languages
              </h2>
              <div>
                <label className="block text-xs font-medium text-body mb-1">Technical Skills (comma separated)</label>
                <input
                  type="text"
                  placeholder="React, Python, SQL, Git"
                  value={skills.join(", ")}
                  onChange={(e) => setSkills(e.target.value.split(",").map((s) => s.trim()).filter(Boolean))}
                  className="w-full rounded-lg border border-border-strong px-3 py-1.5 text-sm text-ink"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-body mb-1">Languages (comma separated)</label>
                <input
                  type="text"
                  placeholder="English, Urdu"
                  value={languages.join(", ")}
                  onChange={(e) => setLanguages(e.target.value.split(",").map((l) => l.trim()).filter(Boolean))}
                  className="w-full rounded-lg border border-border-strong px-3 py-1.5 text-sm text-ink"
                />
              </div>

              <div className="pt-4 border-t border-border">
                <div className="flex flex-col gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-body uppercase tracking-wider mb-2">
                      Resume Layout Theme Selector
                    </label>
                    <div className="relative">
                      <select
                        value={selectedTemplate}
                        onChange={(e) => setSelectedTemplate(e.target.value)}
                        className="w-full bg-white border border-border-strong rounded-xl px-3.5 py-2.5 text-sm font-semibold text-ink shadow-xs focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent cursor-pointer appearance-none"
                      >
                        <option value="classic">Modern Minimal (Standard Elegant)</option>
                        <option value="navy">Executive Blue (Professional Corporate)</option>
                        <option value="slate">Academic Slate (Sleek Distinguished)</option>
                        <option value="charcoal">Compact Tech (High-Density Industrial)</option>
                        <option value="ochre">Classic Serif (Traditional Editorial)</option>
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-body">
                        <Layers className="h-4 w-4" />
                      </div>
                    </div>
                  </div>

                  <div className="bg-mint border border-border rounded-xl p-3.5 mt-1.5 space-y-2">
                    <div className="flex items-center gap-2">
                      <div className={`h-2.5 w-2.5 rounded-full ${
                        selectedTemplate === "classic" ? "bg-accent-dark" :
                        selectedTemplate === "navy" ? "bg-accent-dark" :
                        selectedTemplate === "slate" ? "bg-accent-dark/70" :
                        selectedTemplate === "charcoal" ? "bg-accent-dark" : "bg-amber-700"
                      }`} />
                      <span className="text-xs font-bold text-ink">
                        {selectedTemplate === "classic" && "Modern Minimal Style"}
                        {selectedTemplate === "navy" && "Executive Blue Style"}
                        {selectedTemplate === "slate" && "Academic Slate Style"}
                        {selectedTemplate === "charcoal" && "Compact Tech Style"}
                        {selectedTemplate === "ochre" && "Classic Serif Style"}
                      </span>
                    </div>
                    <p className="text-[11px] text-body leading-relaxed">
                      {selectedTemplate === "classic" && "Features crisp geometric sans-serif layouts, elegant centered margins, and plenty of visual breathing room. Excellent choice for most corporate positions."}
                      {selectedTemplate === "navy" && "Traditional corporate presentation highlighting credentials with a deep regal blue top bar and double bordered serif typography. Ideal for engineering managers and senior executives."}
                      {selectedTemplate === "slate" && "A sleek, side-accented layout rendered in modern Slate gray. Perfect for research scholars, teaching assistants, and university projects."}
                      {selectedTemplate === "charcoal" && "A compact, high-density industrial layout utilizing monospaced metadata and tight lines to fit maximum content on a single page. Perfect for developers, IT experts, and system admins."}
                      {selectedTemplate === "ochre" && "An editorial-grade layout presenting academic objectives with rich warm ochre golden rules and Georgia/Times serif. Best for humanities, writers, and designers."}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Stepper controls */}
          <div className="flex justify-between pt-4 border-t border-border">
            <button
              onClick={() => setActiveStep(Math.max(1, activeStep - 1))}
              disabled={activeStep === 1}
              className="px-4 py-2 text-sm font-semibold rounded-lg bg-mint-deep hover:bg-mint-deep text-ink disabled:opacity-40 transition-colors cursor-pointer"
            >
              Back
            </button>

            {activeStep < 5 ? (
              <button
                onClick={() => setActiveStep(activeStep + 1)}
                className="px-4 py-2 text-sm font-semibold rounded-lg bg-accent-dark hover:opacity-90 text-white transition-colors cursor-pointer"
              >
                Next Step
              </button>
            ) : (
              <div className="flex gap-2">
                <button
                  onClick={downloadPdf}
                  disabled={isGeneratingPdf}
                  className="inline-flex items-center justify-center space-x-1 bg-accent-dark hover:opacity-90 disabled:bg-accent-dark/50 text-white rounded-lg px-3 py-2 text-xs font-bold transition-colors cursor-pointer"
                  id="resume-pdf-btn"
                >
                  {isGeneratingPdf ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
                  <span>Save PDF</span>
                </button>

                <button
                  onClick={downloadDocx}
                  disabled={isGeneratingDocx}
                  className="inline-flex items-center justify-center space-x-1 bg-accent-dark hover:bg-accent-dark disabled:bg-accent-dark/50 text-white rounded-lg px-3 py-2 text-xs font-bold transition-colors cursor-pointer"
                  id="resume-docx-btn"
                >
                  {isGeneratingDocx ? <RefreshCw className="h-4 w-4 animate-spin" /> : <FileText className="h-4 w-4" />}
                  <span>Save Word</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Live visual layout Canvas (6 Columns) */}
        <div className="lg:col-span-6 bg-mint-deep rounded-2xl p-5 border border-border-strong h-full flex flex-col justify-between shadow-xs">
          <div className="flex justify-between items-center mb-4">
            <span className="text-xs font-bold text-body uppercase tracking-wider">
              Live Resume Preview
            </span>
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-bold text-muted uppercase">Style:</span>
              <select
                value={selectedTemplate}
                onChange={(e) => setSelectedTemplate(e.target.value)}
                className="bg-white border border-border-strong rounded-lg px-2 py-1 text-[11px] font-semibold text-ink shadow-2xs focus:outline-none focus:ring-1 focus:ring-accent/20 cursor-pointer"
              >
                <option value="classic">Modern Minimal</option>
                <option value="navy">Executive Blue</option>
                <option value="slate">Academic Slate</option>
                <option value="charcoal">Compact Tech</option>
                <option value="ochre">Classic Serif</option>
              </select>
            </div>
          </div>

          {/* Interactive CSS Resume Canvas */}
          <div
            className="bg-white border border-border-strong rounded-lg shadow-md p-6 mx-auto aspect-[1/1.414] w-full max-w-[440px] overflow-hidden text-ink"
            style={{ fontSize: "10px" }}
            id="resume-live-preview"
          >
            {/* Theme Border / Layout */}
            <div className={getLivePreviewThemeStyles(selectedTemplate).outerClass}>
              {/* Contact Info Header */}
              <div className="mb-4 pb-3 border-b border-border grid grid-cols-12 gap-3 items-center">
                <div className="col-span-9 flex flex-col justify-center min-w-0 text-left">
                  <h2 className={`${getLivePreviewThemeStyles(selectedTemplate).nameClass} !text-left`}>
                    {personal.fullName || "Your Full Name"}
                  </h2>
                  <div className={`${getLivePreviewThemeStyles(selectedTemplate).contactClass} !justify-start !border-b-0 !pb-0 !mt-1.5`}>
                    {personal.email && <span className="whitespace-nowrap">{personal.email}</span>}
                    {personal.phone && <span className="whitespace-nowrap"> • {personal.phone}</span>}
                    {personal.location && <span className="whitespace-nowrap"> • {personal.location}</span>}
                    {personal.website && <span className="whitespace-nowrap"> • {personal.website}</span>}
                  </div>
                </div>
                <div className="col-span-3 flex justify-end shrink-0">
                  {personal.photoUrl ? (
                    <img
                      src={personal.photoUrl}
                      alt={personal.fullName}
                      className="h-24 w-24 object-cover border-2 border-border-strong shrink-0 rounded-lg shadow-sm"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="h-24 w-24 border border-dashed border-border-strong bg-mint/50 shrink-0 rounded-lg flex flex-col items-center justify-center text-muted gap-1.5 shadow-xs">
                      <Camera className="h-5 w-5 text-muted" />
                      <span className="text-[7.5px] font-bold uppercase tracking-wider text-muted">Photo</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Summary */}
              {personal.summary && (
                <div className="mb-4">
                  <h3 className={getLivePreviewThemeStyles(selectedTemplate).h3Class}>
                    Professional Summary
                  </h3>
                  <p className="text-[9.5px] text-body leading-normal">
                    {personal.summary}
                  </p>
                </div>
              )}

              {/* Education */}
              {education.length > 0 && (
                <div className="mb-4">
                  <h3 className={getLivePreviewThemeStyles(selectedTemplate).h3Class}>
                    Education
                  </h3>
                  {education.map((edu, idx) => (
                    <div key={idx} className="mb-2">
                      <div className="flex justify-between font-bold text-ink text-[10px]">
                        <span className={getLivePreviewThemeStyles(selectedTemplate).subTitleClass}>{edu.institution || "University Name"}</span>
                        <span>{edu.location || "Location"}</span>
                      </div>
                      <div className="flex justify-between text-body text-[9px] italic">
                        <span>{edu.degree || "BS"} in {edu.field || "Computer Science"}</span>
                        <span className={getLivePreviewThemeStyles(selectedTemplate).italicClass}>{edu.startDate} - {edu.endDate} {edu.cgpa && `(CGPA: ${edu.cgpa})`}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Experience */}
              {experience.length > 0 && (
                <div className="mb-4">
                  <h3 className={getLivePreviewThemeStyles(selectedTemplate).h3Class}>
                    Work Experience
                  </h3>
                  {experience.map((exp, idx) => (
                    <div key={idx} className="mb-2">
                      <div className="flex justify-between font-bold text-ink text-[10px]">
                        <span className={getLivePreviewThemeStyles(selectedTemplate).subTitleClass}>{exp.company || "Company"}</span>
                        <span>{exp.location || "Location"}</span>
                      </div>
                      <div className="flex justify-between text-body text-[9px] italic mb-1">
                        <span>{exp.position || "Role"}</span>
                        <span className={getLivePreviewThemeStyles(selectedTemplate).italicClass}>{exp.startDate} - {exp.endDate}</span>
                      </div>
                      <p className={`whitespace-pre-line ${getLivePreviewThemeStyles(selectedTemplate).bulletClass}`}>
                        {exp.description}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Academic Projects */}
              {projects.length > 0 && (
                <div className="mb-4">
                  <h3 className={getLivePreviewThemeStyles(selectedTemplate).h3Class}>
                    Academic Projects
                  </h3>
                  {projects.map((proj, idx) => (
                    <div key={idx} className="mb-2">
                      <div className="flex justify-between font-bold text-ink text-[10px]">
                        <span className={getLivePreviewThemeStyles(selectedTemplate).subTitleClass}>{proj.title || "Project Title"}</span>
                        {proj.link && <span className="text-[8px] font-mono font-normal text-muted">{proj.link}</span>}
                      </div>
                      <p className={`whitespace-pre-line mt-1 ${getLivePreviewThemeStyles(selectedTemplate).bulletClass}`}>
                        {proj.description}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Skills */}
              {skills.length > 0 && (
                <div className="mb-2">
                  <h3 className={getLivePreviewThemeStyles(selectedTemplate).h3Class}>
                    Technical Skills
                  </h3>
                  <p className="text-[9.5px] text-body">
                    {skills.join(", ")}
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="mt-4 flex items-start gap-2 bg-mint border border-border rounded-lg p-3 text-xs text-body">
            <HelpCircle className="h-4 w-4 text-muted shrink-0 mt-0.5" />
            <p>
              Your personal data is managed strictly in-memory during editing, matching our zero-data retention security standard.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
