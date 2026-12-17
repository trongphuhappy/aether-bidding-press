import type { Book } from '@domain/entities/Book';
import { BOOK_01_FOUNDATION } from './book01Foundation';
import { BOOK_02_PLANNING_METHODS } from './book02PlanningMethods';
import { BOOK_03_EPROCUREMENT } from './book03EProcurement';
import { BOOK_04_EVALUATION_FINANCE } from './book04EvaluationFinance';
import { BOOK_05_CONTRACTS_SITUATIONS } from './book05ContractsSituations';
import { BOOK_06_SPECIALIZED_DIGITAL } from './book06SpecializedDigital';

/**
 * Modular Book Registry.
 * To add Volume 07 (e.g., PPP / Investor Selection), create a new book file and append it here.
 * All UI views (3D Bookshelf, Marquee, Site Menu, Exam Center, Search) discover it automatically.
 */
export const BOOKS_CATALOG: Book[] = [
  BOOK_01_FOUNDATION,
  BOOK_02_PLANNING_METHODS,
  BOOK_03_EPROCUREMENT,
  BOOK_04_EVALUATION_FINANCE,
  BOOK_05_CONTRACTS_SITUATIONS,
  BOOK_06_SPECIALIZED_DIGITAL,
];
