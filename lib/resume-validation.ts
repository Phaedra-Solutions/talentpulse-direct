export const MAX_RESUME_SIZE_MB = 10;
export const MAX_RESUME_SIZE_BYTES = MAX_RESUME_SIZE_MB * 1024 * 1024; // 10 MB

export const ALLOWED_RESUME_EXTENSIONS = ['.pdf', '.doc', '.docx'] as const;

export const ALLOWED_RESUME_MIME_TYPES = new Set<string>([
  'application/pdf',
  'application/x-pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
]);

const GENERIC_BINARY_MIME_TYPES = new Set<string>([
  '',
  'application/octet-stream',
  'binary/octet-stream',
]);

export function formatFileSizeMb(bytes: number): string {
  return (bytes / (1024 * 1024)).toFixed(2);
}

export function getResumeExtension(filename?: string | null): string {
  const clean = (filename || '').trim().toLowerCase();
  const lastDot = clean.lastIndexOf('.');
  if (lastDot <= 0) return '';
  return clean.slice(lastDot);
}

export function validateResumeFileClient(file: {
  name: string;
  size: number;
  type?: string;
}): { valid: boolean; error?: string } {
  const fileName = file.name || 'selected file';
  const ext = getResumeExtension(fileName);
  const mime = (file.type || '').trim().toLowerCase().split(';')[0];

  if (!ALLOWED_RESUME_EXTENSIONS.includes(ext as (typeof ALLOWED_RESUME_EXTENSIONS)[number])) {
    return {
      valid: false,
      error: `Unsupported file format for "${fileName}". Only PDF (.pdf), Word (.doc), and Word (.docx) files are accepted.`,
    };
  }

  if (!GENERIC_BINARY_MIME_TYPES.has(mime) && !ALLOWED_RESUME_MIME_TYPES.has(mime)) {
    return {
      valid: false,
      error: `Invalid file type (${mime}) for "${fileName}". Please upload a genuine PDF, DOC, or DOCX resume.`,
    };
  }

  if (file.size <= 0) {
    return {
      valid: false,
      error: `Selected file "${fileName}" is empty (0 bytes). Please upload a valid non-empty resume.`,
    };
  }

  if (file.size > MAX_RESUME_SIZE_BYTES) {
    return {
      valid: false,
      error: `File "${fileName}" is ${formatFileSizeMb(file.size)} MB, which exceeds the maximum ${MAX_RESUME_SIZE_MB} MB limit. Please upload a smaller PDF, DOC, or DOCX file.`,
    };
  }

  return { valid: true };
}

export function parseResumeDataUriMeta(dataUri: string): {
  mimeType: string;
  base64: string;
  byteSize: number;
} | null {
  const commaIdx = dataUri.indexOf(',');
  if (commaIdx === -1) return null;

  const header = dataUri.slice(0, commaIdx).trim();
  if (!header.toLowerCase().startsWith('data:') || !header.toLowerCase().includes(';base64')) {
    return null;
  }

  const mimeMatch = header.match(/^data:([^;]*);/i);
  const mimeType = (mimeMatch?.[1] || '').trim().toLowerCase();
  const cleanB64 = dataUri.slice(commaIdx + 1).replace(/\s/g, '');

  if (!cleanB64 || !/^[A-Za-z0-9+/=]+$/.test(cleanB64)) {
    return null;
  }

  const padding = cleanB64.endsWith('==') ? 2 : cleanB64.endsWith('=') ? 1 : 0;
  const byteSize = Math.floor((cleanB64.length * 3) / 4) - padding;

  return {
    mimeType,
    base64: cleanB64,
    byteSize,
  };
}

export function validateResumePayloadValue(
  value?: string | null,
  filename?: string | null
): { valid: boolean; error?: string } {
  const trimmed = (value || '').trim();
  if (!trimmed) {
    return {
      valid: false,
      error: `Mandatory: Please upload your Resume/CV (PDF, DOC, or DOCX, max ${MAX_RESUME_SIZE_MB}MB).`,
    };
  }

  if (trimmed.startsWith('data:')) {
    const meta = parseResumeDataUriMeta(trimmed);
    if (!meta) {
      return {
        valid: false,
        error: 'Invalid resume file payload. Please upload a valid PDF, DOC, or DOCX file (max 10MB).',
      };
    }

    const ext = getResumeExtension(filename);
    const hasValidExt = ALLOWED_RESUME_EXTENSIONS.includes(
      ext as (typeof ALLOWED_RESUME_EXTENSIONS)[number]
    );
    const isMimeAllowed =
      ALLOWED_RESUME_MIME_TYPES.has(meta.mimeType) ||
      (GENERIC_BINARY_MIME_TYPES.has(meta.mimeType) && hasValidExt);

    if (!isMimeAllowed) {
      return {
        valid: false,
        error: 'Unsupported resume format. Only PDF (.pdf), DOC (.doc), and DOCX (.docx) files are accepted.',
      };
    }

    if (meta.byteSize <= 0) {
      return {
        valid: false,
        error: 'Uploaded resume file is empty (0 bytes). Please upload a valid resume.',
      };
    }

    if (meta.byteSize > MAX_RESUME_SIZE_BYTES) {
      return {
        valid: false,
        error: `Resume file (${formatFileSizeMb(meta.byteSize)} MB) exceeds the ${MAX_RESUME_SIZE_MB} MB limit. Please upload a smaller file.`,
      };
    }

    return { valid: true };
  }

  // Allow persisted object storage keys or HTTPS URLs (e.g. DigitalOcean Spaces key)
  if (
    trimmed.startsWith('Talent Pulse/') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://')
  ) {
    return { valid: true };
  }

  return {
    valid: false,
    error: `Mandatory: Please upload a valid Resume/CV file (PDF, DOC, or DOCX, max ${MAX_RESUME_SIZE_MB}MB).`,
  };
}

export function validateDecodedResumeBuffer(
  buffer: Uint8Array,
  mimeType: string,
  filename?: string | null
): { valid: boolean; resolvedMimeType: string; error?: string } {
  if (!buffer || buffer.length <= 0) {
    return {
      valid: false,
      resolvedMimeType: mimeType,
      error: 'Uploaded resume file is empty (0 bytes). Please upload a valid PDF, DOC, or DOCX file.',
    };
  }

  if (buffer.length > MAX_RESUME_SIZE_BYTES) {
    return {
      valid: false,
      resolvedMimeType: mimeType,
      error: `Resume file (${formatFileSizeMb(buffer.length)} MB) exceeds the maximum ${MAX_RESUME_SIZE_MB} MB size limit.`,
    };
  }

  const ext = getResumeExtension(filename);
  const cleanMime = (mimeType || '').trim().toLowerCase().split(';')[0];

  const isPdfSignature =
    buffer.length >= 4 &&
    buffer[0] === 0x25 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x44 &&
    buffer[3] === 0x46; // %PDF

  const isZipSignature =
    buffer.length >= 2 && buffer[0] === 0x50 && buffer[1] === 0x4b; // PK (.docx)

  const isOle2Signature =
    buffer.length >= 4 &&
    buffer[0] === 0xd0 &&
    buffer[1] === 0xcf &&
    buffer[2] === 0x11 &&
    buffer[3] === 0xe0; // OLE2 (.doc)

  const isRtfSignature =
    buffer.length >= 5 &&
    buffer[0] === 0x7b &&
    buffer[1] === 0x5c &&
    buffer[2] === 0x72 &&
    buffer[3] === 0x74 &&
    buffer[4] === 0x66; // {\rtf

  const hasValidExt = ALLOWED_RESUME_EXTENSIONS.includes(
    ext as (typeof ALLOWED_RESUME_EXTENSIONS)[number]
  );

  if (
    !ALLOWED_RESUME_MIME_TYPES.has(cleanMime) &&
    !(GENERIC_BINARY_MIME_TYPES.has(cleanMime) && hasValidExt)
  ) {
    return {
      valid: false,
      resolvedMimeType: cleanMime,
      error: 'Unsupported resume format. Only PDF (.pdf), DOC (.doc), and DOCX (.docx) files are allowed.',
    };
  }

  if (cleanMime === 'application/pdf' || cleanMime === 'application/x-pdf' || ext === '.pdf') {
    if (!isPdfSignature) {
      return {
        valid: false,
        resolvedMimeType: 'application/pdf',
        error: 'The uploaded file does not appear to be a valid PDF document. Please upload a valid PDF, DOC, or DOCX resume.',
      };
    }
    return { valid: true, resolvedMimeType: 'application/pdf' };
  }

  if (
    cleanMime === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
    ext === '.docx'
  ) {
    if (!isZipSignature) {
      return {
        valid: false,
        resolvedMimeType:
          'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        error: 'The uploaded file does not appear to be a valid DOCX document. Please upload a valid PDF, DOC, or DOCX resume.',
      };
    }
    return {
      valid: true,
      resolvedMimeType:
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    };
  }

  if (cleanMime === 'application/msword' || ext === '.doc') {
    if (!isOle2Signature && !isRtfSignature && !isZipSignature) {
      return {
        valid: false,
        resolvedMimeType: 'application/msword',
        error: 'The uploaded file does not appear to be a valid DOC document. Please upload a valid PDF, DOC, or DOCX resume.',
      };
    }
    return { valid: true, resolvedMimeType: 'application/msword' };
  }

  return {
    valid: false,
    resolvedMimeType: cleanMime,
    error: 'Unsupported resume format. Only PDF (.pdf), DOC (.doc), and DOCX (.docx) files are accepted.',
  };
}
