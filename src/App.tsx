import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { HomeCatalogPage } from './presentation/pages/HomeCatalogPage';
import { BookDetailPage } from './presentation/pages/BookDetailPage';
import { LegalUpdatesPage } from './presentation/pages/LegalUpdatesPage';
import { ExamCenterPage } from './presentation/pages/ExamCenterPage';
import { MultimediaPage } from './presentation/pages/MultimediaPage';
import { ArchitecturePage } from './presentation/pages/ArchitecturePage';

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomeCatalogPage />} />
        <Route path="/book/:slug" element={<BookDetailPage />} />
        <Route path="/cap-nhat-luat" element={<LegalUpdatesPage />} />
        <Route path="/bai-tap" element={<ExamCenterPage />} />
        <Route path="/video-minh-hoa" element={<MultimediaPage />} />
        <Route path="/kien-truc" element={<ArchitecturePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
