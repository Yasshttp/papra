import type { Logger } from '@crowlog/logger';
import { createLogger } from '../shared/logger/logger';
import { getStreamSha256Hash } from '../shared/streams/stream-hash';

export async function getFileHash({ fileStream }: { fileStream: ReadableStream<Uint8Array> }) {
  const { hash } = await getStreamSha256Hash({ stream: fileStream });

  return { hash };
}

export async function extractDocumentText({
  file,
  ocrLanguages = ['ara', 'eng'],
  logger = createLogger({ namespace: 'documents:services' }),
}: {
  file: File;
  ocrLanguages?: string[];
  logger?: Logger;
}) {
  try {
    // For now, return empty text content
    // In a real implementation, you would integrate with an OCR service
    // that supports Arabic text extraction (e.g., Tesseract.js, Google Vision API, etc.)
    logger.info({ fileName: file.name, ocrLanguages }, 'Text extraction requested for Arabic document');
    
    return {
      text: '',
      extractorName: 'waraqstation-ocr',
    };
  } catch (error) {
    logger.error({ error, fileName: file.name }, 'Error while extracting text from Arabic document');
    
    return {
      text: '',
      extractorName: 'waraqstation-ocr',
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}
