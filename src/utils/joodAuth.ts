export type JoodLoginRole = 'employee' | 'family';

export interface JoodAuthSession {
  email: string;
  role: JoodLoginRole;
  fullName: string;
  memberId: string;
  verifiedVia: 'microsoft_authenticator' | 'family_pass';
  issuedAt: number;
  expiresAt: number;
  token: string;
}

const SESSION_STORAGE_KEY = 'jood_auth_session_v1';
export const ONE_YEAR_MS = 365 * 24 * 60 * 60 * 1000;

export function formatNameFromEmail(email: string): string {
  const localPart = email.split('@')[0]?.trim() || '';
  if (!localPart) return 'JOOD Member';
  const words = localPart
    .replace(/[._-]+/g, ' ')
    .replace(/\d+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (words.length === 0) return 'JOOD Member';
  return words
    .slice(0, 2)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(' ');
}

export function isValidQfCorporateEmail(email: string): boolean {
  const normalized = email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized)) return false;
  const domain = normalized.split('@')[1] ?? '';
  return (
    domain === 'qf.org.qa' ||
    domain.endsWith('.qf.org.qa') ||
    domain === 'hbku.edu.qa' ||
    domain === 'qnl.qa' ||
    domain === 'sidra.org'
  );
}

export function getValidJoodSession(): JoodAuthSession | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<JoodAuthSession>;
    if (
      !parsed ||
      typeof parsed.token !== 'string' ||
      typeof parsed.email !== 'string' ||
      (parsed.role !== 'employee' && parsed.role !== 'family') ||
      typeof parsed.expiresAt !== 'number'
    ) {
      window.localStorage.removeItem(SESSION_STORAGE_KEY);
      return null;
    }
    if (Date.now() >= parsed.expiresAt) {
      window.localStorage.removeItem(SESSION_STORAGE_KEY);
      return null;
    }
    return parsed as JoodAuthSession;
  } catch {
    return null;
  }
}

export function issueOneYearJoodSession(params: {
  email: string;
  role: JoodLoginRole;
  fullName?: string;
  memberId?: string;
  verifiedVia: 'microsoft_authenticator' | 'family_pass';
}): JoodAuthSession {
  const issuedAt = Date.now();
  const expiresAt = issuedAt + ONE_YEAR_MS;
  const randomPart =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().replace(/-/g, '')
      : `${Math.random().toString(36).slice(2)}${Date.now().toString(36)}`;

  const session: JoodAuthSession = {
    email: params.email.trim(),
    role: params.role,
    fullName: params.fullName?.trim() || formatNameFromEmail(params.email),
    memberId: params.memberId?.trim() || 'JD-204817',
    verifiedVia: params.verifiedVia,
    issuedAt,
    expiresAt,
    token: `jood_${params.role}_${randomPart}`,
  };

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
    } catch {
      // Ignore storage quota restrictions
    }
  }

  return session;
}

export function clearJoodSession(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(SESSION_STORAGE_KEY);
  } catch {
    // Ignore
  }
}
