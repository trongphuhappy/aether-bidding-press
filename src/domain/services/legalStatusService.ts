import type { LegalValidityStatus } from '../entities/Book';
import type { LegalUpdate } from '../entities/LegalUpdate';

export function getLegalStatusLabel(status: LegalValidityStatus): string {
  switch (status) {
    case 'active':
      return 'ĐANG HIỆU LỰC';
    case 'upcoming':
      return 'SẮP HIỆU LỰC';
    case 'amended':
      return 'ĐÃ SỬA ĐỔI / HỢP NHẤT';
    case 'superseded':
      return 'ĐÃ THAY THẾ';
  }
}

export function daysUntilEffectiveDate(
  effectiveDateIso: string,
  referenceDate: Date = new Date(),
): number {
  const target = new Date(effectiveDateIso);
  const diffMs = target.getTime() - referenceDate.getTime();
  return Math.ceil(diffMs / (1000 * 60 * 60 * 24));
}

export function sortUpdatesChronologically(
  updates: LegalUpdate[],
  direction: 'asc' | 'desc' = 'desc',
): LegalUpdate[] {
  return [...updates].sort((a, b) => {
    const timeA = new Date(a.effectiveDate).getTime();
    const timeB = new Date(b.effectiveDate).getTime();
    return direction === 'desc' ? timeB - timeA : timeA - timeB;
  });
}

export function filterUpdates(
  updates: LegalUpdate[],
  filter: { status?: LegalValidityStatus | 'all'; type?: LegalUpdate['documentType'] | 'all' },
): LegalUpdate[] {
  return updates.filter((u) => {
    const statusMatch = !filter.status || filter.status === 'all' || u.status === filter.status;
    const typeMatch = !filter.type || filter.type === 'all' || u.documentType === filter.type;
    return statusMatch && typeMatch;
  });
}
