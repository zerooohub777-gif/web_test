export type ContactSubmissionStatus = 'new' | 'accepted' | 'rejected';

export interface ContactSubmission {
  id: string;
  createdAt: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
  status: ContactSubmissionStatus;
}

const STORAGE_KEY = 'line_contact_submissions_v1';

function safeParse(json: string | null): unknown {
  if (!json) return null;
  try {
    return JSON.parse(json);
  } catch {
    return null;
  }
}

export function getSubmissions(): ContactSubmission[] {
  const raw = safeParse(localStorage.getItem(STORAGE_KEY));
  if (!Array.isArray(raw)) return [];

  return raw.filter((x): x is ContactSubmission => {
    if (!x || typeof x !== 'object') return false;
    const r = x as Record<string, unknown>;
    return (
      typeof r.id === 'string' &&
      typeof r.createdAt === 'string' &&
      typeof r.firstName === 'string' &&
      typeof r.lastName === 'string' &&
      typeof r.email === 'string' &&
      typeof r.phone === 'string' &&
      typeof r.message === 'string' &&
      (r.status === 'new' || r.status === 'accepted' || r.status === 'rejected')
    );
  });
}

export function saveSubmissions(items: ContactSubmission[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

export function addSubmission(
  input: Omit<ContactSubmission, 'id' | 'createdAt' | 'status'>
): ContactSubmission {
  const next: ContactSubmission = {
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    createdAt: new Date().toISOString(),
    status: 'new',
    ...input,
  };

  const items = getSubmissions();
  items.unshift(next);
  saveSubmissions(items);
  return next;
}

export function updateSubmissionStatus(id: string, status: ContactSubmissionStatus) {
  const items = getSubmissions();
  const idx = items.findIndex((s) => s.id === id);
  if (idx === -1) return;
  items[idx] = { ...items[idx], status };
  saveSubmissions(items);
}

export function deleteSubmission(id: string) {
  const items = getSubmissions();
  const filtered = items.filter((s) => s.id !== id);
  saveSubmissions(filtered);
}

export function clearSubmissions() {
  localStorage.removeItem(STORAGE_KEY);
}
