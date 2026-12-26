export const MAX_DOCUMENT_FILE_SIZE_BYTES = 10 * 1024 * 1024;

const ALLOWED_DOCUMENT_MIME_TYPES = new Set([
  'application/pdf',
  'image/jpeg',
  'image/png',
]);

export function getDocumentFileError(file: Pick<Blob, 'size' | 'type'>): string | null {
  if (!ALLOWED_DOCUMENT_MIME_TYPES.has(file.type)) {
    return 'Choose a PDF, PNG, or JPEG document.';
  }

  if (file.size === 0) {
    return 'The selected document is empty.';
  }

  if (file.size > MAX_DOCUMENT_FILE_SIZE_BYTES) {
    return 'Documents must be 10 MB or smaller.';
  }

  return null;
}
