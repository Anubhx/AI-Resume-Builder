"use client";

export default function ResumeDownloadButton({ resumeText }: { resumeText: string }) {
  const handleDownload = async () => {
    const { jsPDF } = await import("jspdf");
    const doc = new jsPDF({ unit: "pt", format: "a4" });

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 48;
    const maxWidth = pageWidth - margin * 2;
    let y = 48;

    const lines = resumeText.split("\n");

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line || line === "---") continue;

      if (i === 0) {
        doc.setFont("helvetica", "bold");
        doc.setFontSize(20);
        doc.setTextColor(26, 26, 26);
        doc.text(line, margin, y);
        y += 26;
        continue;
      }

      if (i === 1) {
        doc.setFont("helvetica", "normal");
        doc.setFontSize(9);
        doc.setTextColor(107, 114, 128);
        doc.text(line, margin, y);
        doc.setDrawColor(79, 70, 229);
        doc.setLineWidth(1.5);
        doc.line(margin, y + 5, pageWidth - margin, y + 5);
        y += 18;
        continue;
      }

      if (line.match(/^(PROFESSIONAL SUMMARY|EXPERIENCE|EDUCATION|SKILLS)/i)) {
        y += 10;
        doc.setFont("helvetica", "bold");
        doc.setFontSize(9);
        doc.setTextColor(79, 70, 229);
        doc.text(line.toUpperCase(), margin, y);
        doc.setDrawColor(229, 231, 235);
        doc.setLineWidth(0.5);
        doc.line(margin, y + 4, pageWidth - margin, y + 4);
        y += 14;
        continue;
      }

      if (line.startsWith("•") || line.startsWith("-")) {
        doc.setFont("helvetica", "normal");
        doc.setFontSize(9.5);
        doc.setTextColor(55, 65, 81);
        const bulletText = "  -  " + line.replace(/^[•\-]\s*/, "");
        const wrapped = doc.splitTextToSize(bulletText, maxWidth - 12);
        if (y + wrapped.length * 13 > pageHeight - 48) { doc.addPage(); y = 48; }
        doc.text(wrapped, margin + 8, y);
        y += wrapped.length * 13;
        continue;
      }

      if (line.includes("—") || line.includes("|")) {
        doc.setFont("helvetica", "bold");
        doc.setFontSize(10);
        doc.setTextColor(17, 24, 39);
        const wrapped = doc.splitTextToSize(line, maxWidth);
        if (y + wrapped.length * 14 > pageHeight - 48) { doc.addPage(); y = 48; }
        doc.text(wrapped, margin, y);
        y += wrapped.length * 14;
        continue;
      }

      doc.setFont("helvetica", "normal");
      doc.setFontSize(9.5);
      doc.setTextColor(75, 85, 99);
      const wrapped = doc.splitTextToSize(line, maxWidth);
      if (y + wrapped.length * 13 > pageHeight - 48) { doc.addPage(); y = 48; }
      doc.text(wrapped, margin, y);
      y += wrapped.length * 13;
    }

    doc.save("resume.pdf");
  };

  return (
    <button
      onClick={handleDownload}
      className="px-5 py-2 text-sm rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition flex items-center gap-2"
    >
      ⬇ Export PDF
    </button>
  );
}