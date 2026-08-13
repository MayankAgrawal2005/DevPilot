import PDFDocument from "pdfkit";


interface ResumeAnalysisData {
  resumeScore: number;
  profile: string;
  strengths: string[];
  weaknesses: string[];
  skills: string[];
  skillGaps: string[];
  recommendedSkills: string[];
  careerPaths: string[];
  suggestions: string[];
}


export const generateResumeAnalysisPDF = (
  resumeTitle: string,
  analysis: ResumeAnalysisData
): Promise<Buffer> => {
  return new Promise((resolve) => {
    const doc = new PDFDocument({
      margin: 50,
      size: "A4",
    });

    const buffers: Buffer[] = [];

    doc.on("data", (chunk) =>
      buffers.push(chunk)
    );

    doc.on("end", () => {
      resolve(Buffer.concat(buffers));
    });

    // Header
    doc
      .fontSize(22)
      .text("Resume Analysis Report", {
        align: "center",
      });

    doc.moveDown();

    doc
      .fontSize(14)
      .text(`Resume: ${resumeTitle}`);

    doc.text(
      `Generated: ${new Date().toLocaleDateString()}`
    );

    doc.moveDown();

    // ATS Score
    doc
      .fontSize(18)
      .text("ATS Resume Score");

    doc
      .fontSize(30)
      .fillColor("#16A34A")
      .text(`${analysis.resumeScore}/100`);

    doc.fillColor("black");

    doc.moveDown();

    // Helper
    const addList = (
      title: string,
      items: string[]
    ) => {
      doc
        .fontSize(16)
        .text(title);

      doc.moveDown(0.3);

      doc.fontSize(11);

      items.forEach((item) => {
        doc.text(`• ${item}`);
      });

      doc.moveDown();
    };

    // Profile
    doc
      .fontSize(16)
      .text("Profile");

    doc
      .fontSize(11)
      .text(analysis.profile);

    doc.moveDown();

    addList(
      "Strengths",
      analysis.strengths
    );

    addList(
      "Areas to Improve",
      analysis.weaknesses
    );

    addList(
      "Skills Detected",
      analysis.skills
    );

    addList(
      "Skill Gaps",
      analysis.skillGaps
    );

    addList(
      "Recommended Skills",
      analysis.recommendedSkills
    );

    addList(
      "Career Paths",
      analysis.careerPaths
    );

    addList(
      "Suggestions",
      analysis.suggestions
    );

    doc.end();
  });
};