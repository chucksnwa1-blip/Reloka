export const MAX_UPLOAD_FILE_BYTES = 5 * 1024 * 1024; // 5 MB

export const ALLOWED_UPLOAD_EXTENSIONS = ['.pdf', '.jpg', '.jpeg', '.png'] as const;

export const ALLOWED_UPLOAD_MIME_TYPES = [
  'application/pdf',
  'image/jpeg',
  'image/jpg',
  'image/png'
] as const;

export function validateUploadFile(file: {
  name: string;
  type?: string;
  size: number;
}): { ok: boolean; error?: string } {
  const lowerName = (file.name || '').trim().toLowerCase();
  const hasAllowedExt = ALLOWED_UPLOAD_EXTENSIONS.some((ext) => lowerName.endsWith(ext));

  if (!hasAllowedExt) {
    return {
      ok: false,
      error: 'Only PDF, JPG, JPEG, and PNG files are allowed.'
    };
  }

  const mime = (file.type || '').trim().toLowerCase();
  if (mime && !(ALLOWED_UPLOAD_MIME_TYPES as readonly string[]).includes(mime)) {
    return {
      ok: false,
      error: 'Only PDF, JPG, JPEG, and PNG files are allowed.'
    };
  }

  if (file.size > MAX_UPLOAD_FILE_BYTES) {
    return {
      ok: false,
      error: 'File is too large. Please pick a file under 5 MB.'
    };
  }

  return { ok: true };
}
