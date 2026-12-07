export const PROJECT_CATEGORIES = [
  "Kampus",
  "Eksperimen",
  "Lomba",
  "Fork",
] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export const CERTIFICATE_CATEGORIES = [
  "Lomba",
  "Sertifikasi",
  "Penghargaan",
] as const;

export type CertificateCategory = (typeof CERTIFICATE_CATEGORIES)[number];

export function isProjectCategory(value: string): value is ProjectCategory {
  return (PROJECT_CATEGORIES as readonly string[]).includes(value);
}

export function isCertificateCategory(
  value: string
): value is CertificateCategory {
  return (CERTIFICATE_CATEGORIES as readonly string[]).includes(value);
}
