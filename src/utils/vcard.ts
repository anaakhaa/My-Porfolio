import { PersonalInfo } from '../data/portfolioData';

export const PUBLIC_CONTACT_EMAIL_SECONDARY = 'contact02anakha@gmail.com';
export const PUBLIC_PORTFOLIO_FALLBACK_URL =
  'https://ais-pre-5zz2zdwiecyx3h6rm5bwq6-1013468386222.asia-east1.run.app';
export const HOSTED_VCF_PATH = '/anakha-r.vcf';

const escapeVCardText = (value: string): string =>
  value
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,');

const extractBroadRegion = (location: string): string => {
  const cleaned = location.replace(/\(.*?\)/g, '').trim();
  return cleaned || 'India';
};

export const getPublicPortfolioUrl = (): string => {
  if (typeof window === 'undefined') return PUBLIC_PORTFOLIO_FALLBACK_URL;
  const origin = window.location.origin;
  if (origin.startsWith('http://') || origin.startsWith('https://')) {
    return origin;
  }
  return PUBLIC_PORTFOLIO_FALLBACK_URL;
};

export const getHostedVCardUrl = (): string =>
  `${getPublicPortfolioUrl().replace(/\/$/, '')}${HOSTED_VCF_PATH}`;

/**
 * Generates an RFC-compatible vCard 3.0 string using strictly public
 * professional contact details (no personal home street address or DOB).
 */
export const buildVCardPayload = (
  info: PersonalInfo,
  options?: { compact?: boolean }
): string => {
  const name = info.name.trim() || 'Anakha R.';
  const parts = name.split(/\s+/);
  const firstName = parts[0] || 'Anakha';
  const lastName = parts.slice(1).join(' ') || 'R.';

  const primaryEmail = info.email.trim() || 'anakharejaniremesh227@gmail.com';
  const includeSecondaryEmail =
    primaryEmail.toLowerCase() !== PUBLIC_CONTACT_EMAIL_SECONDARY.toLowerCase();

  const broadRegion = extractBroadRegion(info.location);
  const portfolioUrl = getPublicPortfolioUrl();

  const lines: string[] = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${escapeVCardText(lastName)};${escapeVCardText(firstName)};;;`,
    `FN:${escapeVCardText(name)}`,
    `TITLE:${escapeVCardText(info.title)}`,
    `EMAIL;TYPE=INTERNET,WORK,PREF:${primaryEmail}`,
  ];

  if (includeSecondaryEmail) {
    lines.push(`EMAIL;TYPE=INTERNET,WORK:${PUBLIC_CONTACT_EMAIL_SECONDARY}`);
  }

  if (info.phone.trim()) {
    lines.push(`TEL;TYPE=CELL,VOICE:${info.phone.trim()}`);
  }

  if (!options?.compact) {
    lines.push(`ADR;TYPE=WORK:;;;;${escapeVCardText(broadRegion)};;`);
    lines.push(`URL;TYPE=Portfolio:${portfolioUrl}`);
  }

  if (info.linkedin.trim()) {
    lines.push(`URL;TYPE=LinkedIn:${info.linkedin.trim()}`);
  }

  if (info.github.trim()) {
    lines.push(`URL;TYPE=GitHub:${info.github.trim()}`);
  }

  if (!options?.compact) {
    lines.push(
      `NOTE:${escapeVCardText(
        `${info.title} | Open to Remote & Global Relocation`
      )}`
    );
  }

  lines.push('END:VCARD');
  return `${lines.join('\r\n')}\r\n`;
};

export const downloadVCard = (info: PersonalInfo): void => {
  if (typeof document === 'undefined') return;
  const vcardContent = buildVCardPayload(info);
  const blob = new Blob([vcardContent], { type: 'text/vcard;charset=utf-8' });
  const url = URL.createObjectURL(blob);

  const safeFileBase = (info.name || 'Anakha_R')
    .replace(/[^a-zA-Z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');

  const link = document.createElement('a');
  link.href = url;
  link.download = `${safeFileBase || 'Anakha_R'}_Contact.vcf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
};
