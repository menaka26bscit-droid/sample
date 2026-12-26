import { describe, expect, it } from 'vitest';
import { getDocumentFileError, MAX_DOCUMENT_FILE_SIZE_BYTES } from './documents';

describe('getDocumentFileError', () => {
  it('accepts non-empty PDFs and images within the size limit', () => {
    expect(getDocumentFileError(new Blob(['pdf'], { type: 'application/pdf' }))).toBeNull();
    expect(getDocumentFileError(new Blob(['image'], { type: 'image/png' }))).toBeNull();
  });

  it('rejects unsupported, empty, and oversized files', () => {
    expect(getDocumentFileError(new Blob(['script'], { type: 'text/html' }))).toContain('PDF');
    expect(getDocumentFileError(new Blob([], { type: 'application/pdf' }))).toContain('empty');
    expect(
      getDocumentFileError({
        size: MAX_DOCUMENT_FILE_SIZE_BYTES + 1,
        type: 'application/pdf',
      })
    ).toContain('10 MB');
  });
});
