# Kiến trúc Hệ thống — Đấu Thầu Press (Clean Architecture)

## 1. Triết lý thiết kế
**Đấu Thầu Press** kết hợp phong cách xuất bản biên tập cao cấp (lấy cảm hứng từ [Nomad Letters — Stripe Press](https://stripe.press/book/nomad-letters)) với kiến trúc phần mềm **Clean Architecture 4 tầng** giúp hệ thống:
- Tách biệt hoàn toàn tri thức nghiệp vụ đấu thầu, nguồn dữ liệu pháp luật và giao diện UI.
- Dễ dàng bổ sung Tập sách mới, cập nhật văn bản quy phạm pháp luật mới (Nghị định, Thông tư hướng dẫn Luật Đấu thầu 60/2026/QH16), hoặc gắn thêm Backend API / CMS / AI RAG về sau mà không phải viết lại giao diện.

## 2. Cấu trúc 4 tầng (`src/`)
```text
src/
├── domain/                       # Tầng 1: Enterprise Core (KHÔNG import React/DOM)
│   ├── entities/                 # Book, Chapter, LegalUpdate, QuizQuestion, ExamBank (340 câu), UserProgress
│   ├── repositories/             # Interfaces: IBookRepository, ILegalRepository, IProgressRepository, IExamBankRepository
│   └── services/                 # Pure logic: quizScoringService, examBankService (Quân Sư + tạo đề 340), legalStatusService, searchService
├── application/                  # Tầng 2: Orchestration & DI Container
│   └── context/                  # AppContainerContext & ExamBankContext (tiêm repositories, theme & legal lens)
├── infrastructure/               # Tầng 3: Adapters & Data Sources
│   ├── data/
│   │   ├── books/                # Mỗi tập sách là 1 file độc lập (book01..book06 + index.ts)
│   │   ├── exam340/              # Bộ 340 câu sát hạch + 10 chủ đề + 7 bảng bí kíp (lazy-loaded JSON chunk)
│   │   └── legalUpdates.ts       # Dòng thời gian pháp luật Việt Nam 2023–2027
│   └── repositories/             # StaticBookRepository, StaticLegalRepository, StaticExamBankRepository, LocalStorageProgressRepository
└── presentation/                 # Tầng 4: Stripe Press UI Layer
    ├── styles/                   # editorial.css (Foil/Paper/Nocturne, Typography, 3D Book & Page-Flip CSS)
    ├── components/
    │   ├── chrome/               # EditorialChrome (Header, Marquee, Site Menu Drawer, Footer)
    │   ├── book3d/               # Interactive3DBook & SpreadReaderModal (hiệu ứng lật trang 3D)
    │   ├── bookshelf/            # SpineBookshelf3D
    │   ├── exam/                 # Phân hệ Bài tập 340 câu: Overview, 7 Tips, Speed Study, 3D Flashcards, Practice, Timed Mock Exam, Quân Sư Drawer
    │   ├── learning/             # SchematicDiagram (SVG), CaseStudyShowcase, VideoGuideShelf, QuizEngine
    │   └── legal/                # LegalTimelineRadar
    └── pages/                    # HomeCatalogPage, BookDetailPage, LegalUpdatesPage, ExamCenterPage, MultimediaPage, ArchitecturePage
```

## 3. Quy tắc phụ thuộc (Dependency Rule)
`Presentation` → `Application` → `Domain` ← `Infrastructure`

## 4. Hướng dẫn mở rộng nhanh
### A. Thêm một quyển sách mới (Ví dụ: Tập 07 — Đấu thầu Lựa chọn Nhà đầu tư & PPP)
1. Tạo `src/infrastructure/data/books/book07Ppp.ts` xuất ra object kiểu `Book`.
2. Thêm vào mảng `BOOKS_CATALOG` tại `src/infrastructure/data/books/index.ts`.
3. Toàn bộ Tủ sách 3D, thanh Marquee, Menu Drawer, Tìm kiếm tiếng Việt và Trung tâm Bài tập tự động cập nhật.

### B. Kết nối Backend API / Headless CMS / Supabase
1. Tạo `ApiBookRepository` và `ApiProgressRepository` trong `src/infrastructure/repositories/` triển khai `IBookRepository` và `IProgressRepository`.
2. Thay đổi duy nhất tại Composition Root `src/main.tsx`.

## 5. Lệnh vận hành
```bash
npm install      # Cài đặt thư viện
npm run dev      # Khởi chạy môi trường phát triển Vite
npm test         # Chạy kiểm thử đơn vị tầng Domain (Vitest)
npm run build    # Kiểm tra kiểu TypeScript & đóng gói production
```
