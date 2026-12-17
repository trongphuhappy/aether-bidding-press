import React from 'react';
import { useAppContainer } from '@application/context/AppContainerContext';
import { EditorialChrome } from '../components/chrome/EditorialChrome';
import { LegalTimelineRadar } from '../components/legal/LegalTimelineRadar';

export const LegalUpdatesPage: React.FC = () => {
  const { legalUpdates, books } = useAppContainer();

  return (
    <EditorialChrome currentBookTitle="Cập nhật Pháp luật 2023–2027" currentBookVolume="PHÁP QUY">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 space-y-12">
        <header className="sp-rule-solid pt-4 space-y-3">
          <p className="sp-bracket opacity-80">
            [ TRUNG TÂM ĐỒNG BỘ VĂN BẢN QUY PHẠM PHÁP LUẬT CHXHCN VIỆT NAM ]
          </p>
          <h1 className="font-editorial text-[40px] sm:text-[52px] leading-[1.04]">
            Lộ Trình Cập Nhật Luật Đấu Thầu (2023 — 2027)
          </h1>
          <p className="font-body text-[15.5px] leading-[1.7] max-w-3xl opacity-88">
            Theo dõi chính xác hiệu lực từng đạo luật, nghị định của Chính phủ và thông tư của Bộ
            Tài chính để luôn áp dụng đúng căn cứ pháp lý tại thời điểm lập kế hoạch và phát hành
            E-HSMT.
          </p>
        </header>

        <LegalTimelineRadar updates={legalUpdates} books={books} />
      </div>
    </EditorialChrome>
  );
};
