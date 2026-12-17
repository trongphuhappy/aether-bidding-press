import type { ILegalRepository } from '@domain/repositories';
import type { LegalUpdate } from '@domain/entities/LegalUpdate';
import { LEGAL_UPDATES_DATA } from '../data/legalUpdates';

export class StaticLegalRepository implements ILegalRepository {
  async getAllUpdates(): Promise<LegalUpdate[]> {
    return LEGAL_UPDATES_DATA;
  }

  async getUpdatesForBook(slug: string): Promise<LegalUpdate[]> {
    return LEGAL_UPDATES_DATA.filter((item) => item.relatedBookSlugs.includes(slug));
  }
}
