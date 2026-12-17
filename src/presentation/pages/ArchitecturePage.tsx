import React from 'react';
import { Layers, Database, Cpu, Puzzle, ArrowRight, ShieldCheck } from 'lucide-react';
import { EditorialChrome } from '../components/chrome/EditorialChrome';

export const ArchitecturePage: React.FC = () => {
  return (
    <EditorialChrome currentBookTitle="Kiến trúc Clean Architecture" currentBookVolume="SYSTEM">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 space-y-14">
        <header className="sp-rule-solid pt-4 space-y-3">
          <p className="sp-bracket opacity-80">
            [ KIẾN TRÚC HỆ THỐNG CLEAN ARCHITECTURE · MODULAR &amp; EXTENSIBLE ]
          </p>
          <h1 className="font-editorial text-[40px] sm:text-[52px] leading-[1.04]">
            Thiết Kế Sạch — Sẵn Sàng Mở Rộng Tương Lai
          </h1>
          <p className="font-body text-[15.5px] leading-[1.7] max-w-3xl opacity-88">
            Hệ thống Đấu Thầu Press được tổ chức nghiêm ngặt theo mô hình 4 tầng Clean Architecture
            (Domain → Application → Infrastructure → Presentation) nhằm tách biệt hoàn toàn tri thức
            nghiệp vụ, dữ liệu luật pháp và giao diện hiển thị.
          </p>
        </header>

        {/* 4-Layer Visual Stack */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              icon: ShieldCheck,
              layer: 'TẦNG 01 · DOMAIN',
              path: 'src/domain/',
              title: 'Thực thể & Quy tắc cốt lõi',
              desc: 'Không phụ thuộc React hay bất kỳ thư viện ngoài nào. Chứa TypeScript Entities (Book, Chapter, LegalUpdate, QuizQuestion), Repository Interfaces và Pure Domain Services (chấm điểm, tra cứu tiếng Việt, tính mốc hiệu lực luật).',
            },
            {
              icon: Cpu,
              layer: 'TẦNG 02 · APPLICATION',
              path: 'src/application/',
              title: 'DI Container & Use Cases',
              desc: 'AppContainerContext tiêm (inject) các repository thông qua interface. Quản lý trạng thái tiến độ học tập, chế độ nền (Foil/Paper/Nocturne) và Lăng kính pháp lý (Luật 2026 vs 01/03/2027).',
            },
            {
              icon: Database,
              layer: 'TẦNG 03 · INFRASTRUCTURE',
              path: 'src/infrastructure/',
              title: 'Adapters & Kho Tri Thức',
              desc: 'Hiện triển khai StaticBookRepository, StaticLegalRepository & LocalStorageProgressRepository. Khi nâng cấp lên Backend REST API / GraphQL / Supabase, chỉ cần thêm adapter mới mà KHÔNG sửa tầng UI hay Domain.',
            },
            {
              icon: Layers,
              layer: 'TẦNG 04 · PRESENTATION',
              path: 'src/presentation/',
              title: 'Giao diện Stripe Press UI',
              desc: 'Gồm Design System, Interactive3DBook, SpreadReaderModal, SpineBookshelf3D, SchematicDiagram SVG, QuizEngine và 6 trang chức năng độc lập dễ bảo trì.',
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.layer}
                className="p-6 rounded-[8px] border border-[var(--sp-border-strong)] bg-[var(--sp-card-bg)] flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="sp-bracket opacity-75">{card.layer}</span>
                    <Icon className="w-4 h-4 opacity-75" />
                  </div>
                  <h2 className="font-editorial text-[26px] leading-tight">{card.title}</h2>
                  <p className="font-body text-[13.5px] leading-[1.65] opacity-85">{card.desc}</p>
                </div>
                <p className="font-tech text-[11px] pt-3 border-t border-dotted border-[var(--sp-border-strong)] opacity-80">
                  {card.path}
                </p>
              </div>
            );
          })}
        </section>

        {/* Extensibility Blueprint */}
        <section className="sp-rule-solid pt-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 space-y-4">
            <p className="sp-bracket opacity-80">[ HƯỚNG DẪN MỞ RỘNG NHANH TRONG 3 PHÚT ]</p>
            <h2 className="font-editorial text-[34px] leading-tight">
              Thêm Tập sách mới hoặc kết nối Backend/CMS không phá vỡ mã nguồn
            </h2>
            <div className="divide-y divide-dotted divide-[var(--sp-border-strong)] border-y border-dotted border-[var(--sp-border-strong)] font-body text-[14px]">
              <div className="py-4 space-y-1">
                <p className="font-tech text-[11px] font-semibold uppercase">
                  01 · THÊM TẬP SÁCH MỚI (VD: TẬP 07 ĐẤU THẦU PPP)
                </p>
                <p className="opacity-85">
                  Tạo tệp <code>src/infrastructure/data/books/book07Ppp.ts</code> tuân theo
                  interface <code>Book</code> và đăng ký vào mảng <code>BOOKS_CATALOG</code> tại{' '}
                  <code>books/index.ts</code>. Tủ sách 3D, Marquee, Tìm kiếm và Trung tâm bài tập
                  tự động nhận diện ngay lập tức!
                </p>
              </div>
              <div className="py-4 space-y-1">
                <p className="font-tech text-[11px] font-semibold uppercase">
                  02 · CẬP NHẬT VĂN BẢN LUẬT MỚI (2027+)
                </p>
                <p className="opacity-85">
                  Thêm một bản ghi vào <code>legalUpdates.ts</code> (hoặc đẩy từ Headless CMS / API)
                  — Radar Pháp lý tự động sắp xếp thời gian, đếm ngược hiệu lực và liên kết tới các
                  tập sách liên quan.
                </p>
              </div>
              <div className="py-4 space-y-1">
                <p className="font-tech text-[11px] font-semibold uppercase">
                  03 · CHUYỂN SANG BACKEND &amp; ĐĂNG NHẬP NGƯỜI DÙNG
                </p>
                <p className="opacity-85">
                  Viết <code>ApiBookRepository</code> &amp; <code>ApiProgressRepository</code> triển
                  khai đúng <code>IBookRepository</code> / <code>IProgressRepository</code> và thay
                  1 dòng duy nhất tại <code>src/main.tsx</code>.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <p className="sp-bracket opacity-80">[ LỘ TRÌNH PHÁT TRIỂN CHỨC NĂNG VỀ SAU ]</p>
            <div className="p-6 rounded-[8px] border border-[var(--sp-border-strong)] bg-[var(--sp-card-bg)] space-y-4">
              {[
                {
                  phase: 'GIAI ĐOẠN 2',
                  title: 'Tích hợp CMS Pháp luật & Webhook tự động đồng bộ',
                  detail:
                    'Kết nối PostgreSQL/Supabase + Admin CMS để chuyên gia pháp chế xuất bản chương mới, đính kèm PDF mẫu E-HSMT và đẩy thông báo cập nhật qua email.',
                },
                {
                  phase: 'GIAI ĐOẠN 3',
                  title: 'Phòng thi thử Chứng chỉ Hành nghề Đấu thầu có bấm giờ',
                  detail:
                    'Mở rộng QuizEngine thêm chế độ thi thật 60 phút / 70 câu, trộn ngân hàng câu hỏi ngẫu nhiên và xuất chứng nhận hoàn thành PDF.',
                },
                {
                  phase: 'GIAI ĐOẠN 4',
                  title: 'Trợ lý AI Tra cứu & Soát lỗi E-HSMT theo Luật 60/2026',
                  detail:
                    'Tích hợp RAG trên kho văn bản hợp nhất để giải đáp tình huống đấu thầu kèm dẫn chiếu chính xác Điều/Khoản và kiểm tra dấu hiệu hạn chế cạnh tranh.',
                },
              ].map((road) => (
                <div
                  key={road.phase}
                  className="p-4 rounded-[6px] border border-[var(--sp-border)] bg-black/4 dark:bg-white/4 space-y-1.5"
                >
                  <div className="flex items-center gap-2 font-tech text-[10.5px] uppercase font-semibold">
                    <Puzzle className="w-3.5 h-3.5" />
                    <span>{road.phase}</span>
                    <ArrowRight className="w-3 h-3 opacity-50" />
                    <span>{road.title}</span>
                  </div>
                  <p className="font-body text-[13.5px] leading-[1.6] opacity-85">{road.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </EditorialChrome>
  );
};
