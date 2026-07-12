"use client";

import React, { useState, useRef } from "react";
import { Upload, FileText, CheckCircle2, XCircle, AlertTriangle, RefreshCw, BarChart2, HelpCircle } from "lucide-react";

interface ComplianceItem {
  passed: boolean;
  message: string;
}

interface AnalysisResults {
  word_count: number;
  paragraph_count: number;
  character_count: number;
  table_count: number;
  fonts_used: string[];
  font_sizes_used: number[];
  margins: {
    top: number;
    bottom: number;
    left: number;
    right: number;
  };
  compliance_checklist: {
    font: ComplianceItem;
    margins: ComplianceItem;
    word_count: ComplianceItem;
  };
  overall_score: number;
}

export default function AssignmentChecker() {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [expectedFont, setExpectedFont] = useState("Times New Roman");
  const [expectedMargin, setExpectedMargin] = useState("1.0");
  
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState<AnalysisResults | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  const validateAndSetFile = (uploadedFile: File) => {
    setErrorMsg("");
    setResults(null);

    // Check extension
    const ext = uploadedFile.name.split(".").pop()?.toLowerCase();
    if (ext !== "docx") {
      setErrorMsg("Only Word (.docx) documents are supported.");
      return;
    }

    // Check size - 10MB
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (uploadedFile.size > maxSize) {
      setErrorMsg("File size exceeds the 10MB limit. Please upload a smaller file.");
      return;
    }

    setFile(uploadedFile);
  };

  const clearFile = () => {
    setFile(null);
    setResults(null);
    setErrorMsg("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const analyzeDocument = async () => {
    if (!file) return;

    setIsAnalyzing(true);
    setErrorMsg("");
    
    const formData = new FormData();
    formData.append("file", file);
    formData.append("expectedFont", expectedFont);
    formData.append("expectedMargin", expectedMargin);

    try {
      const response = await fetch("/api/assignment-checker/analyze", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errJson = await response.json().catch(() => ({}));
        throw new Error(errJson.error || "Failed to analyze document.");
      }

      const data = await response.json();
      setResults(data);
    } catch (err: any) {
      console.error("Analysis failed:", err);
      setErrorMsg(err.message || "An unexpected error occurred during document parsing.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getScoreColorClass = (score: number) => {
    if (score >= 80) return "bg-emerald-500 text-emerald-100";
    if (score >= 50) return "bg-amber-500 text-amber-100";
    return "bg-rose-500 text-rose-100";
  };

  const getScoreBorderColorClass = (score: number) => {
    if (score >= 80) return "border-emerald-500 text-emerald-600";
    if (score >= 50) return "border-amber-500 text-amber-600";
    return "border-rose-500 text-rose-600";
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 font-sans" id="assignment-checker-view">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">Thesis & Assignment Format Checker</h1>
        <p className="mt-2 text-body max-w-xl mx-auto text-sm sm:text-base">
          Upload your .docx file to run an instant structural check. Verify fonts, section margins, and word counts before submitting.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Drag/Drop & Selector Block (5 Columns) */}
        <div className="lg:col-span-5 bg-white rounded-xl shadow-xs border border-border p-5 space-y-5">
          <h2 className="font-bold text-ink text-base flex items-center gap-1.5 border-b border-border pb-3">
            <BarChart2 className="h-5 w-5 text-accent" /> Expected Standards
          </h2>

          {/* Standard Selectors */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-body uppercase tracking-wider mb-2">
                Target Font
              </label>
              <select
                value={expectedFont}
                onChange={(e) => setExpectedFont(e.target.value)}
                className="w-full rounded-lg border border-border-strong bg-mint px-3 py-1.5 text-sm text-ink focus:outline-hidden"
              >
                <option value="Times New Roman">Times New Roman</option>
                <option value="Arial">Arial</option>
                <option value="Calibri">Calibri</option>
                <option value="Helvetica">Helvetica</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-body uppercase tracking-wider mb-2">
                Target Margin
              </label>
              <select
                value={expectedMargin}
                onChange={(e) => setExpectedMargin(e.target.value)}
                className="w-full rounded-lg border border-border-strong bg-mint px-3 py-1.5 text-sm text-ink focus:outline-hidden"
              >
                <option value="0.75">0.75 inch (Narrow)</option>
                <option value="1.0">1.0 inch (Standard)</option>
                <option value="1.25">1.25 inch (Wide)</option>
              </select>
            </div>
          </div>

          {/* Drag & Drop Area */}
          <div
            onDragEnter={handleDrag}
            onDragOver={handleDrag}
            onDragLeave={handleDrag}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-xl p-6 text-center transition-all cursor-pointer relative flex flex-col items-center justify-center min-h-[220px] ${
              dragActive ? "border-accent bg-mint/20" : "border-border-strong hover:border-border-strong bg-mint/50"
            }`}
            onClick={() => fileInputRef.current?.click()}
            id="checker-drop-zone"
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept=".docx"
              className="hidden"
            />

            {!file ? (
              <>
                <div className="bg-white p-3 rounded-full shadow-xs mb-3 border border-border">
                  <Upload className="h-6 w-6 text-accent" />
                </div>
                <p className="text-sm font-semibold text-ink">
                  Drag and drop your .docx file here
                </p>
                <p className="text-xs text-muted mt-1">
                  or click to browse your computer
                </p>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium bg-mint-deep text-body mt-4">
                  Max file size: 10MB
                </span>
              </>
            ) : (
              <div className="space-y-4 w-full">
                <div className="flex items-center justify-center space-x-2 text-accent-dark bg-mint/50 rounded-lg p-3 max-w-xs mx-auto border border-border">
                  <FileText className="h-5 w-5 text-accent shrink-0" />
                  <span className="text-sm font-semibold truncate text-ink">
                    {file.name}
                  </span>
                </div>
                <div className="text-xs text-muted">
                  {(file.size / (1024 * 1024)).toFixed(2)} MB • Word Document
                </div>
                
                <div className="flex justify-center space-x-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      clearFile();
                    }}
                    className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-mint-deep text-body hover:bg-mint-deep transition-colors"
                  >
                    Clear File
                  </button>
                </div>
              </div>
            )}
          </div>

          {errorMsg && (
            <div className="flex items-start space-x-2 p-3 bg-rose-50 border border-rose-200 rounded-lg text-rose-700 text-xs">
              <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-rose-600" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Analyze CTA */}
          <button
            onClick={analyzeDocument}
            disabled={!file || isAnalyzing}
            className="w-full inline-flex items-center justify-center space-x-2 bg-accent-dark hover:opacity-90 disabled:bg-mint-deep disabled:text-muted text-white rounded-lg px-4 py-2.5 text-sm font-bold transition-colors cursor-pointer shadow-xs"
            id="trigger-analysis-btn"
          >
            {isAnalyzing ? (
              <>
                <RefreshCw className="h-4 w-4 animate-spin" />
                <span>Running Parsing Checklist...</span>
              </>
            ) : (
              <>
                <FileText className="h-4 w-4" />
                <span>Run Style Check</span>
              </>
            )}
          </button>
        </div>

        {/* Right Output Results Checklist Panel (7 Columns) */}
        <div className="lg:col-span-7 bg-mint-deep rounded-2xl p-6 border border-border-strong/50 min-h-[460px] flex flex-col justify-between">
          {!results ? (
            <div className="my-auto text-center py-12 space-y-2">
              <FileText className="h-10 w-10 text-muted mx-auto" />
              <h3 className="font-semibold text-ink">No report generated</h3>
              <p className="text-xs text-muted max-w-xs mx-auto">
                Upload a document and click "Run Style Check" to view font matches, layout metrics, and word-count compliance checks.
              </p>
            </div>
          ) : (
            <div className="space-y-6" id="checker-results-panel">
              {/* Header with Score */}
              <div className="flex flex-col sm:flex-row justify-between items-center bg-white p-4 rounded-xl border border-border-strong/50 shadow-xs">
                <div>
                  <h3 className="font-bold text-ink text-lg">Document Compliance Report</h3>
                  <p className="text-xs text-body">Processed fully in-memory</p>
                </div>

                <div className="text-center mt-3 sm:mt-0">
                  <div className={`text-3xl font-extrabold h-16 w-16 rounded-full border-4 flex items-center justify-center ${getScoreBorderColorClass(results.overall_score)}`}>
                    {results.overall_score}
                  </div>
                  <span className="block text-[10px] font-bold text-body mt-1 uppercase tracking-wider">
                    COMPLIANCE SCORE
                  </span>
                </div>
              </div>

              {/* Statistics Overview */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-white rounded-xl p-3 border border-border-strong/40 text-center">
                  <span className="block text-muted text-[10px] uppercase font-bold tracking-wider">Word Count</span>
                  <span className="block font-bold text-ink text-lg mt-1">{results.word_count}</span>
                </div>
                <div className="bg-white rounded-xl p-3 border border-border-strong/40 text-center">
                  <span className="block text-muted text-[10px] uppercase font-bold tracking-wider">Paragraphs</span>
                  <span className="block font-bold text-ink text-lg mt-1">{results.paragraph_count}</span>
                </div>
                <div className="bg-white rounded-xl p-3 border border-border-strong/40 text-center">
                  <span className="block text-muted text-[10px] uppercase font-bold tracking-wider">Characters</span>
                  <span className="block font-bold text-ink text-sm mt-2">{results.character_count}</span>
                </div>
                <div className="bg-white rounded-xl p-3 border border-border-strong/40 text-center">
                  <span className="block text-muted text-[10px] uppercase font-bold tracking-wider">Tables Found</span>
                  <span className="block font-bold text-ink text-lg mt-1">{results.table_count}</span>
                </div>
              </div>

              {/* Compliance Checklist */}
              <div className="bg-white rounded-xl border border-border-strong/40 p-4 space-y-4">
                <h4 className="text-xs font-bold text-body uppercase tracking-wider">Verification Steps</h4>

                {/* Font Verification */}
                <div className="flex items-start justify-between border-b border-border pb-3 last:border-b-0 last:pb-0">
                  <div className="space-y-1 pr-2">
                    <span className="block text-xs font-bold text-ink">Typography Check</span>
                    <p className="text-xs text-body leading-relaxed">
                      {results.compliance_checklist.font.message}
                    </p>
                  </div>
                  <div className="shrink-0 mt-0.5">
                    {results.compliance_checklist.font.passed ? (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 gap-1">
                        <CheckCircle2 className="h-3.5 w-3.5" /> PASSED
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 text-rose-800 gap-1">
                        <XCircle className="h-3.5 w-3.5" /> REJECTED
                      </span>
                    )}
                  </div>
                </div>

                {/* Margins Verification */}
                <div className="flex items-start justify-between border-b border-border pb-3 last:border-b-0 last:pb-0">
                  <div className="space-y-1 pr-2">
                    <span className="block text-xs font-bold text-ink">Section Margins Check</span>
                    <p className="text-xs text-body leading-relaxed">
                      {results.compliance_checklist.margins.message}
                    </p>
                  </div>
                  <div className="shrink-0 mt-0.5">
                    {results.compliance_checklist.margins.passed ? (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 gap-1">
                        <CheckCircle2 className="h-3.5 w-3.5" /> PASSED
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 text-rose-800 gap-1">
                        <XCircle className="h-3.5 w-3.5" /> REJECTED
                      </span>
                    )}
                  </div>
                </div>

                {/* Word Count */}
                <div className="flex items-start justify-between">
                  <div className="space-y-1 pr-2">
                    <span className="block text-xs font-bold text-ink">Volume Check</span>
                    <p className="text-xs text-body leading-relaxed">
                      {results.compliance_checklist.word_count.message}
                    </p>
                  </div>
                  <div className="shrink-0 mt-0.5">
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 gap-1">
                      <CheckCircle2 className="h-3.5 w-3.5" /> CAPTURED
                    </span>
                  </div>
                </div>
              </div>

              {/* Extra Document Details */}
              <div className="bg-mint rounded-lg p-3 text-xs text-body font-mono space-y-1">
                <div><strong>Detected Font Sizes:</strong> {results.font_sizes_used.join("pt, ")}pt</div>
                <div><strong>Actual Margins (Inches):</strong> Top: {results.margins.top}", Bottom: {results.margins.bottom}", Left: {results.margins.left}", Right: {results.margins.right}"</div>
              </div>
            </div>
          )}

          <div className="mt-4 flex items-start gap-2 bg-mint border border-border rounded-lg p-3 text-xs text-body">
            <HelpCircle className="h-4 w-4 text-muted shrink-0 mt-0.5" />
            <p>
              Security Policy: Files are parsed purely in virtual RAM buffer streams. Uploaded documents are deleted instantly. Zero data retention.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
