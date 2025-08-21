import { extractTextFromFile as extractTextFromFileArabic } from './extract-text.arabic';

export async function extractTextFromFile({ file, config }: { file: File; config?: { tesseract?: { languages?: string[] } } }) {
  // Use the Arabic OCR implementation instead of placeholder
  return await extractTextFromFileArabic({ file, config });
}


