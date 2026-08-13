import { PDFParse } from "pdf-parse";

export const extractPdfText = async (
  buffer: Buffer
): Promise<string> => {
  const parser = new PDFParse({
    data: new Uint8Array(buffer),
  });

  try {
    const result = await parser.getText();

    const text = result.text.trim();

    if (!text) {
      throw new Error(
        "Could not extract text from the resume PDF."
      );
    }

    return text;
  } finally {
    await parser.destroy();
  }
};