import type { Book } from '../entities/Book';

export interface SearchHit {
  type: 'book' | 'chapter' | 'case-study' | 'law';
  bookSlug: string;
  bookVolume: string;
  title: string;
  snippet: string;
  anchor?: string;
}

export function normalizeVietnamese(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .trim();
}

export function searchKnowledgeBase(books: Book[], rawQuery: string): SearchHit[] {
  const query = normalizeVietnamese(rawQuery);
  if (!query) return [];

  const hits: SearchHit[] = [];

  for (const book of books) {
    const bookHaystack = normalizeVietnamese(
      `${book.title} ${book.subtitle} ${book.description.join(' ')} ${book.legalCitations.map((c) => `${c.code} ${c.title}`).join(' ')}`,
    );

    if (bookHaystack.includes(query)) {
      hits.push({
        type: 'book',
        bookSlug: book.slug,
        bookVolume: book.volumeNumber,
        title: `${book.volumeNumber}: ${book.title}`,
        snippet: book.subtitle,
      });
    }

    for (const chapter of book.chapters) {
      const chHaystack = normalizeVietnamese(
        `${chapter.title} ${chapter.summary} ${chapter.keyTakeaways.join(' ')} ${chapter.sections.map((s) => `${s.heading} ${s.body}`).join(' ')}`,
      );
      if (chHaystack.includes(query)) {
        hits.push({
          type: 'chapter',
          bookSlug: book.slug,
          bookVolume: book.volumeNumber,
          title: `Chương ${chapter.number}: ${chapter.title}`,
          snippet: chapter.summary,
          anchor: `chapter-${chapter.id}`,
        });
      }
    }

    for (const cs of book.caseStudies) {
      const csHaystack = normalizeVietnamese(
        `${cs.title} ${cs.scenario} ${cs.outcome} ${cs.legalBasis}`,
      );
      if (csHaystack.includes(query)) {
        hits.push({
          type: 'case-study',
          bookSlug: book.slug,
          bookVolume: book.volumeNumber,
          title: `Ví dụ: ${cs.title}`,
          snippet: cs.outcome,
          anchor: `case-${cs.id}`,
        });
      }
    }
  }

  return hits.slice(0, 14);
}
