import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './App';
import { AppContainerProvider } from '@application/context/AppContainerContext';
import { ExamBankProvider } from '@application/context/ExamBankContext';
import { StaticBookRepository } from '@infrastructure/repositories/StaticBookRepository';
import { StaticLegalRepository } from '@infrastructure/repositories/StaticLegalRepository';
import { LocalStorageProgressRepository } from '@infrastructure/repositories/LocalStorageProgressRepository';
import { StaticExamBankRepository } from '@infrastructure/repositories/StaticExamBankRepository';
import '@presentation/styles/editorial.css';

/**
 * Composition Root (Dependency Injection).
 * To migrate from local static data to a Backend API / CMS / Supabase in the future,
 * swap only these concrete repository instances — Domain, Application, and UI stay untouched.
 */
const repositories = {
  bookRepository: new StaticBookRepository(),
  legalRepository: new StaticLegalRepository(),
  progressRepository: new LocalStorageProgressRepository(),
};

const examBankRepository = new StaticExamBankRepository();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AppContainerProvider repositories={repositories}>
      <ExamBankProvider repository={examBankRepository}>
        <App />
      </ExamBankProvider>
    </AppContainerProvider>
  </React.StrictMode>,
);
