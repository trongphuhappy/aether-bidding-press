import type { LegalValidityStatus } from './Book';

export interface LegalUpdate {
  id: string;
  documentNumber: string;
  shortName: string;
  fullTitle: string;
  documentType: 'Luật' | 'Nghị định' | 'Thông tư';
  issuingAuthority: string;
  issuedDate: string;
  effectiveDate: string;
  status: LegalValidityStatus;
  summary: string;
  keyChanges: string[];
  replacesOrAmends?: string;
  relatedBookSlugs: string[];
  officialReferenceUrl: string;
}
