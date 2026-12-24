"use client";
import { useState } from "react";
import { parseResume, type ResumeLine } from "@/lib/resume";

const INK = "#17181a";
const SOFT = "#55595f";
const MARGIN = 48;

type LineStyle = {
  size: number;
  leading: number;
  bold?: boolean;
  color?: string;
  before?: number;
  after?: number;
  indent?: number;
  rule?: boolean;
};

const STYLES: Record<ResumeLine["kind"], LineStyle> = {
  name: { size: 20, leading: 24, bold: true },
  contact: { size: 9, leading: 12, color: SOFT, after: 8, rule: true },
  heading: { size: 9.5, leading: 12, bold: true, before: 10, after: 6, rule: true },
  role: { size: 10, leading: 14, bold: true, before: 4 },
  bullet: { size: 9.5, leading: 13, indent: 10 },
  text: { size: 9.5, leading: 13 },
};

async function downloadPdf(resumeText: string) {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageBottom = doc.internal.pageSize.getHeight() - MARGIN;
  let y = MARGIN;

  for (const { kind, text } of parseResume(resumeText)) {
    const { size, leading, bold, color = INK, before = 0, after = 0, indent = 0, rule } = STYLES[kind];
    doc.setFont("helvetica", bold ? "bold" : "normal");
    doc.setFontSize(size);
    doc.setTextColor(color);

    const lines: string[] = doc.splitTextToSize(text, pageWidth - MARGIN * 2 - indent);
    // A heading or job title also needs room for the line that follows it.
    const needed = lines.length * leading + (kind === "heading" || kind === "role" ? 28 : 0);
    y += before;
    if (y + needed > pageBottom) {
      doc.addPage();
      y = MARGIN;
    }

    if (kind === "bullet") doc.text("-", MARGIN + 2, y);
    for (const line of lines) {
      doc.text(line, MARGIN + indent, y);
      y += leading;
    }
    if (rule) {
      doc.setDrawColor(kind === "contact" ? INK : "#cfd2d6");
      doc.setLineWidth(kind === "contact" ? 1 : 0.5);
      doc.line(MARGIN, y - leading + 5, pageWidth - MARGIN, y - leading + 5);
    }
    y += after;
  }

  doc.save("resume.pdf");
}

export default function ResumeDownloadButton({ resumeText }: { resumeText: string }) {
  const [failed, setFailed] = useState(false);

  const handleClick = async () => {
    setFailed(false);
    try {
      await downloadPdf(resumeText);
    } catch (error) {
      console.error("PDF export failed:", error);
      setFailed(true);
    }
  };

  return (
    <button type="button" onClick={handleClick} className="button">
      {failed ? "Export failed. Try again" : "Export PDF"}
    </button>
  );
}
