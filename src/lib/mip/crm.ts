import { CLOSED_STATUSES, type MipOpportunityStatus } from './types';

export function firestoreDate(value: unknown): Date | null {
  if (!value) return null;
  if (value instanceof Date) return Number.isNaN(value.getTime()) ? null : value;
  if (typeof value === 'string' || typeof value === 'number') {
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? null : date;
  }
  if (typeof value === 'object' && value !== null && 'toDate' in value) {
    const maybe = value as { toDate?: () => Date };
    if (typeof maybe.toDate === 'function') {
      const date = maybe.toDate();
      return Number.isNaN(date.getTime()) ? null : date;
    }
  }
  if (typeof value === 'object' && value !== null && 'seconds' in value) {
    const seconds = (value as { seconds?: number }).seconds;
    if (typeof seconds === 'number') return new Date(seconds * 1000);
  }
  return null;
}

export function isClosedStatus(status?: string) {
  return CLOSED_STATUSES.includes(status as MipOpportunityStatus);
}

/** Sin contacto en 48 h, o con recordatorio vencido. */
export function isMipStale(row: { status?: string; createdAt?: unknown; recordatorioAt?: string }) {
  if (row.recordatorioAt) {
    const reminder = new Date(row.recordatorioAt);
    if (!Number.isNaN(reminder.getTime())) return reminder.getTime() <= Date.now();
  }
  if (isClosedStatus(row.status)) return false;
  const waiting = !row.status || row.status === 'nueva' || row.status === 'pendiente_contacto';
  if (!waiting) return false;
  const created = firestoreDate(row.createdAt);
  if (!created) return false;
  return Date.now() - created.getTime() > 48 * 60 * 60 * 1000;
}

export function whatsappDigits(phone: string) {
  const digits = phone.replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('54')) return digits;
  if (digits.startsWith('549')) return digits;
  if (digits.startsWith('0')) return `54${digits.replace(/^0+/, '')}`;
  return `54${digits}`;
}

export function formatFileSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
