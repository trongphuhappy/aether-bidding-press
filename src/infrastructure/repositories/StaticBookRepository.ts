import type { Book, QuizQuestion } from '@domain/entities/Book';
import type { IBookRepository } from '@domain/repositories';
import { BOOKS_CATALOG } from '../data/books';

/**
 * Concrete static adapter implementing IBookRepository.
 * Can be replaced with an ApiBookRepository (REST/GraphQL/Supabase) without touching domain or UI layers.
 */
export class StaticBookRepository implements IBookRepository {
  async getAllBooks(): Promise<Book[]> {
    return BOOKS_CATALOG;
  }

  async getBookBySlug(slug: string): Promise<Book | null> {
    return BOOKS_CATALOG.find((book) => book.slug === slug) ?? null;
  }

  async getAllQuizQuestions(): Promise<QuizQuestion[]> {
    return BOOKS_CATALOG.flatMap((book) => book.quizQuestions);
  }
}
