import React from 'react';
import type { DiagramVariant } from '@domain/entities/Book';

interface SchematicDiagramProps {
  variant: DiagramVariant;
}

/**
 * Crisp editorial SVG diagrams tailored to each Vietnamese procurement volume.
 * Guarantees razor-sharp Vietnamese legal figures and process flows at any zoom level.
 */
export const SchematicDiagram: React.FC<SchematicDiagramProps> = ({ variant }) => {
  switch (variant) {
    case 'legal-hierarchy':
      return (
        <svg viewBox="0 0 640 280" className="w-full h-auto" role="img" aria-label="Sơ đồ kiểm tra sở hữu chéo và tầng pháp lý">
          <rect width="640" height="280" rx="6" fill="#F8F6F0" />
          <text x="24" y="30" fontSize="11" fontFamily="JetBrains Mono, monospace" fill="#55524B">
            [ SƠ ĐỒ KIỂM TRA BẢO ĐẢM CẠNH TRANH — ĐIỀU 6 LUẬT ĐẤU THẦU ]
          </text>

          {/* Chủ đầu tư A */}
          <rect x="230" y="50" width="180" height="48" rx="4" fill="#1F2417" />
          <text x="320" y="71" textAnchor="middle" fontSize="12" fontWeight="600" fill="#F5EFE4">
            CHỦ ĐẦU TƯ A
          </text>
          <text x="320" y="88" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#C9D3A5">
            Gói xây lắp 18,5 tỷ
          </text>

          {/* Lines A -> B and A -> C */}
          <line x1="270" y1="98" x2="155" y2="156" stroke="#B91C1C" strokeWidth="2.2" strokeDasharray="5 4" />
          <line x1="370" y1="98" x2="485" y2="156" stroke="#0F766E" strokeWidth="2.2" />

          {/* Labels on edges */}
          <rect x="148" y="112" width="98" height="22" rx="11" fill="#FEE2E2" stroke="#B91C1C" />
          <text x="197" y="127" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#991B1B">
            35% &gt; 30% ✕
          </text>

          <rect x="394" y="112" width="98" height="22" rx="11" fill="#CCFBF1" stroke="#0F766E" />
          <text x="443" y="127" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#115E59">
            15% ≤ 30% ✓
          </text>

          {/* Nhà thầu B */}
          <rect x="44" y="160" width="215" height="66" rx="4" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.5" />
          <text x="151" y="183" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#991B1B">
            NHÀ THẦU B (LOẠI)
          </text>
          <text x="151" y="201" textAnchor="middle" fontSize="10.5" fill="#7F1D1D">
            Không độc lập với CĐT A
          </text>
          <text x="151" y="216" textAnchor="middle" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fill="#991B1B">
            PHẢI RÚT KHÔNG DỰ THẦU
          </text>

          {/* Nhà thầu C */}
          <rect x="381" y="160" width="215" height="66" rx="4" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
          <text x="488" y="183" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#065F46">
            NHÀ THẦU C (HỢP LỆ)
          </text>
          <text x="488" y="201" textAnchor="middle" fontSize="10.5" fill="#064E3B">
            Độc lập với CĐT A (15%)
          </text>
          <text x="488" y="216" textAnchor="middle" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fill="#047857">
            ĐƯỢC DỰ THẦU KHI B RÚT
          </text>

          {/* Horizontal line B <-> C */}
          <line x1="259" y1="193" x2="381" y2="193" stroke="#D97706" strokeWidth="1.8" strokeDasharray="4 3" />
          <rect x="275" y="181" width="90" height="22" rx="11" fill="#FEF3C7" stroke="#D97706" />
          <text x="320" y="196" textAnchor="middle" fontSize="10" fontWeight="600" fill="#92400E">
            25% &gt; 20% !
          </text>

          <text x="320" y="256" textAnchor="middle" fontSize="10.5" fill="#4B4842">
            Ngưỡng độc lập: ≤ 30% vốn với Chủ đầu tư · ≤ 20% vốn giữa các Nhà thầu cùng dự một gói thầu
          </text>
        </svg>
      );

    case 'direct-contract-thresholds':
      return (
        <svg viewBox="0 0 640 280" className="w-full h-auto" role="img" aria-label="Biểu đồ hạn mức chỉ định thầu Nghị định 214/2025">
          <rect width="640" height="280" rx="6" fill="#F8F6F0" />
          <text x="24" y="30" fontSize="11" fontFamily="JetBrains Mono, monospace" fill="#55524B">
            [ HẠN MỨC CHỈ ĐỊNH THẦU (KHOẢN 4 ĐIỀU 78 NĐ 214/2025/NĐ-CP) &amp; CHÀO HÀNG ]
          </text>

          {[
            { label: 'Dự toán mua sắm (không lập dự án)', max: '≤ 500 triệu', w: 96, color: '#2E5A68', sample: 'Gói A: 420tr ✓' },
            { label: 'Dịch vụ tư vấn thuộc dự án đầu tư', max: '≤ 800 triệu', w: 145, color: '#5D4C7A', sample: 'Gói B: 750tr ✓' },
            { label: 'Xây lắp, Hàng hóa, Phi TV thuộc dự án', max: '≤ 2,0 tỷ', w: 260, color: '#B47B2B', sample: 'Trần CĐT dự án' },
            { label: 'Chào hàng cạnh tranh (Hàng hóa/XL đơn giản)', max: '≤ 5,0 tỷ', w: 460, color: '#1F5C4E', sample: 'Gói C: 3,8 tỷ ✓' },
          ].map((row, i) => {
            const y = 58 + i * 52;
            return (
              <g key={row.label}>
                <text x="24" y={y} fontSize="11.5" fontWeight="500" fill="#1C1B19">
                  {row.label}
                </text>
                <rect x="24" y={y + 8} width="592" height="24" rx="3" fill="#E9E5DB" />
                <rect x="24" y={y + 8} width={row.w} height="24" rx="3" fill={row.color} />
                <text x={32 + row.w} y={y + 24} fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="#1C1B19">
                  {row.max} ({row.sample})
                </text>
              </g>
            );
          })}
        </svg>
      );

    case 'eprocurement-flow':
      return (
        <svg viewBox="0 0 640 280" className="w-full h-auto" role="img" aria-label="So sánh Quy trình 01 và Quy trình 02 qua mạng">
          <rect width="640" height="280" rx="6" fill="#F8F6F0" />
          <text x="24" y="30" fontSize="11" fontFamily="JetBrains Mono, monospace" fill="#55524B">
            [ QUY TRÌNH 02 RÚT GỌN — THÔNG TƯ 79/2025/TT-BTC (8 NHÀ THẦU DỰ THẦU) ]
          </text>

          {/* Step 1 */}
          <rect x="24" y="58" width="150" height="82" rx="4" fill="#2F3626" />
          <text x="99" y="82" textAnchor="middle" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fill="#F4C95D">
            01 · MỞ THẦU
          </text>
          <text x="99" y="102" textAnchor="middle" fontSize="11.5" fill="#FFFFFF">
            Hệ thống xếp giá
          </text>
          <text x="99" y="121" textAnchor="middle" fontSize="10.5" fill="#D4DEC4">
            A: 13,4 tỷ · B: 13,8 tỷ
          </text>

          <line x1="174" y1="99" x2="214" y2="99" stroke="#1C1B19" strokeWidth="1.6" />
          <polygon points="214,94 224,99 214,104" fill="#1C1B19" />

          {/* Step 2 */}
          <rect x="224" y="58" width="180" height="82" rx="4" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.4" />
          <text x="314" y="80" textAnchor="middle" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fill="#991B1B">
            02 · CHẤM HẠNG 1 (A)
          </text>
          <text x="314" y="100" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#7F1D1D">
            BLDT chỉ 90 ngày ✕
          </text>
          <text x="314" y="120" textAnchor="middle" fontSize="10" fill="#991B1B">
            Thiếu +30 ngày → Loại A
          </text>

          <line x1="404" y1="99" x2="444" y2="99" stroke="#1C1B19" strokeWidth="1.6" />
          <polygon points="444,94 454,99 444,104" fill="#1C1B19" />

          {/* Step 3 */}
          <rect x="454" y="58" width="162" height="82" rx="4" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
          <text x="535" y="80" textAnchor="middle" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fill="#065F46">
            03 · CHẤM HẠNG 2 (B)
          </text>
          <text x="535" y="100" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#064E3B">
            Hợp lệ + NL + KT ✓
          </text>
          <text x="535" y="120" textAnchor="middle" fontSize="10" fill="#047857">
            CHỐT B TRÚNG THẦU
          </text>

          {/* Bottom skipped bar */}
          <rect x="24" y="172" width="592" height="76" rx="4" fill="#EDEAE0" stroke="#1C1B19" strokeOpacity="0.2" strokeDasharray="4 4" />
          <text x="320" y="200" textAnchor="middle" fontSize="12" fontWeight="600" fill="#1C1B19">
            6 NHÀ THẦU CÒN LẠI (HẠNG 3 → HẠNG 8): KHÔNG CẦN ĐÁNH GIÁ CHI TIẾT
          </text>
          <text x="320" y="222" textAnchor="middle" fontSize="11" fill="#4B4842">
            Chỉ kiểm tra nhân sự chủ chốt &amp; thiết bị chủ yếu ở nhà thầu xếp hạng 1 đạt chuẩn — tiết kiệm ~75% thời gian chấm thầu!
          </text>
        </svg>
      );

    case 'evaluation-scoring':
      return (
        <svg viewBox="0 0 640 280" className="w-full h-auto" role="img" aria-label="Biểu đồ chấm điểm kết hợp 40% kỹ thuật và 60% giá">
          <rect width="640" height="280" rx="6" fill="#F8F6F0" />
          <text x="24" y="30" fontSize="11" fontFamily="JetBrains Mono, monospace" fill="#55524B">
            [ MÔ PHỎNG ĐIỂM TỔNG HỢP: 40% KỸ THUẬT + 60% GIÁ (GÓI 12 TỶ) ]
          </text>

          {/* Alpha Bar */}
          <text x="24" y="74" fontSize="12.5" fontWeight="600" fill="#1C1B19">
            Nhà thầu Alpha · Giá 10,8 tỷ (KT: 76 | Giá: 100)
          </text>
          <rect x="24" y="86" width="540" height="36" rx="4" fill="#E6E2D8" />
          <rect x="24" y="86" width="164" height="36" rx="4" fill="#3B5B82" />
          <rect x="188" y="86" width="324" height="36" rx="0" fill="#94A8BF" />
          <text x="106" y="109" textAnchor="middle" fontSize="11" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace">
            KT: 30,40
          </text>
          <text x="350" y="109" textAnchor="middle" fontSize="11" fill="#101827" fontFamily="JetBrains Mono, monospace">
            Giá: 60,00
          </text>
          <text x="574" y="109" fontSize="13" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#1C1B19">
            90,40
          </text>

          {/* Beta Bar */}
          <text x="24" y="160" fontSize="12.5" fontWeight="600" fill="#065F46">
            Nhà thầu Beta · Giá 11,2 tỷ (KT: 94 | Giá: 96,43) ★ HẠNG 1
          </text>
          <rect x="24" y="172" width="540" height="36" rx="4" fill="#E6E2D8" />
          <rect x="24" y="172" width="203" height="36" rx="4" fill="#0F766E" />
          <rect x="227" y="172" width="312" height="36" rx="0" fill="#5EEAD4" />
          <text x="125" y="195" textAnchor="middle" fontSize="11" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace">
            KT: 37,60
          </text>
          <text x="383" y="195" textAnchor="middle" fontSize="11" fill="#064E3B" fontFamily="JetBrains Mono, monospace">
            Giá: 57,86
          </text>
          <text x="574" y="195" fontSize="13" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#065F46">
            95,46
          </text>

          <text x="24" y="246" fontSize="11" fill="#4B4842">
            Kết luận: Beta chào cao hơn 400tr (+3,7%) nhưng thắng thuyết phục +5,06 điểm tổng hợp nhờ chất lượng kỹ thuật vượt trội.
          </text>
        </svg>
      );

    case 'over-budget-handling':
      return (
        <svg viewBox="0 0 640 280" className="w-full h-auto" role="img" aria-label="Cây quyết định xử lý tình huống vượt giá gói thầu">
          <rect width="640" height="280" rx="6" fill="#F8F6F0" />
          <text x="24" y="30" fontSize="11" fontFamily="JetBrains Mono, monospace" fill="#55524B">
            [ CÂY QUYẾT ĐỊNH KHI CẢ 3 NHÀ THẦU VƯỢT GIÁ GÓI THẦU 20 TỶ ]
          </text>

          <rect x="195" y="48" width="250" height="46" rx="4" fill="#2A231E" />
          <text x="320" y="68" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#F5E8CE">
            TẤT CẢ E-HSDT VƯỢT 20,0 TỶ
          </text>
          <text x="320" y="85" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#D5B98C">
            X: 20,6 tỷ · Y: 21,1 tỷ · Z: 21,8 tỷ
          </text>

          {/* 3 branches */}
          <line x1="250" y1="94" x2="112" y2="148" stroke="#0F766E" strokeWidth="2.2" />
          <line x1="320" y1="94" x2="320" y2="148" stroke="#6B6256" strokeWidth="1.5" strokeDasharray="4 3" />
          <line x1="390" y1="94" x2="528" y2="148" stroke="#B91C1C" strokeWidth="1.5" strokeDasharray="4 3" />

          {/* Option A (Chosen) */}
          <rect x="22" y="152" width="182" height="104" rx="4" fill="#ECFDF5" stroke="#059669" strokeWidth="1.8" />
          <text x="113" y="174" textAnchor="middle" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="700" fill="#065F46">
            ★ PHƯƠNG ÁN CHỌN
          </text>
          <text x="113" y="196" textAnchor="middle" fontSize="12" fontWeight="600" fill="#064E3B">
            Mời X, Y, Z chào lại giá
          </text>
          <text x="113" y="216" textAnchor="middle" fontSize="10.5" fill="#047857">
            X hạ còn 19,82 tỷ ≤ 20 tỷ
          </text>
          <text x="113" y="238" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#065F46">
            TIẾT KIỆM 45–60 NGÀY
          </text>

          {/* Option B */}
          <rect x="229" y="152" width="182" height="104" rx="4" fill="#F3EFE6" stroke="#8C7E6B" />
          <text x="320" y="174" textAnchor="middle" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fill="#554E44">
            PHƯƠNG ÁN B
          </text>
          <text x="320" y="196" textAnchor="middle" fontSize="12" fontWeight="600" fill="#241F1B">
            Điều chỉnh giá gói thầu
          </text>
          <text x="320" y="216" textAnchor="middle" fontSize="10.5" fill="#554E44">
            Chỉ dùng khi dự toán
          </text>
          <text x="320" y="234" textAnchor="middle" fontSize="10.5" fill="#554E44">
            lập trước bị lỗi thời
          </text>

          {/* Option C */}
          <rect x="436" y="152" width="182" height="104" rx="4" fill="#FEF2F2" stroke="#DC2626" strokeOpacity="0.6" />
          <text x="527" y="174" textAnchor="middle" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fill="#991B1B">
            GIẢI PHÁP CUỐI
          </text>
          <text x="527" y="196" textAnchor="middle" fontSize="12" fontWeight="600" fill="#7F1D1D">
            Hủy thầu (Điều 17)
          </text>
          <text x="527" y="216" textAnchor="middle" fontSize="10.5" fill="#991B1B">
            Tốn thêm 45–60 ngày
          </text>
          <text x="527" y="234" textAnchor="middle" fontSize="10.5" fill="#991B1B">
            chỉ dùng khi chào lại trượt
          </text>
        </svg>
      );

    case 'digital-tech-ranking':
      return (
        <svg viewBox="0 0 640 280" className="w-full h-auto" role="img" aria-label="Sơ đồ xếp hạng kỹ thuật trước Luật 60/2026 và máy đặt y tế TT 79/2025">
          <rect width="640" height="280" rx="6" fill="#F8F6F0" />
          <text x="24" y="30" fontSize="11" fontFamily="JetBrains Mono, monospace" fill="#55524B">
            [ HAI MŨI NHỌN ĐẤU THẦU CÔNG NGHỆ &amp; Y TẾ (2025 — 2027) ]
          </text>

          {/* Track 1: IT Tech Ranking First */}
          <rect x="24" y="52" width="592" height="92" rx="5" fill="#E6F5F1" stroke="#0F766E" />
          <text x="40" y="74" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="700" fill="#0F766E">
            LUỒNG 01 · PHẦN MỀM EMR 24 TỶ (LUẬT 60/2026/QH16 — HIỆU LỰC 01/03/2027)
          </text>
          <rect x="40" y="88" width="165" height="42" rx="3" fill="#14332E" />
          <text x="122" y="113" textAnchor="middle" fontSize="11" fill="#A8F0D6">
            1. Chấm &amp; Xếp hạng KT
          </text>
          <text x="220" y="113" fontSize="14" fill="#0F766E">→</text>
          <rect x="238" y="88" width="176" height="42" rx="3" fill="#14332E" />
          <text x="326" y="113" textAnchor="middle" fontSize="11" fill="#A8F0D6">
            2. Mở tài chính Hạng 1
          </text>
          <text x="428" y="113" fontSize="14" fill="#0F766E">→</text>
          <rect x="446" y="88" width="154" height="42" rx="3" fill="#059669" />
          <text x="523" y="113" textAnchor="middle" fontSize="11" fontWeight="600" fill="#FFFFFF">
            3. Thương thảo &amp; SLA
          </text>

          {/* Track 2: Medical Machine Placement */}
          <rect x="24" y="162" width="592" height="92" rx="5" fill="#EEF4FA" stroke="#2563EB" strokeOpacity="0.55" />
          <text x="40" y="184" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="700" fill="#1E40AF">
            LUỒNG 02 · HÓA CHẤT MÁY ĐẶT 18 TỶ (THÔNG TƯ 79/2025/TT-BTC — ĐANG HIỆU LỰC)
          </text>
          <rect x="40" y="198" width="175" height="42" rx="3" fill="#1E3A8A" />
          <text x="127" y="223" textAnchor="middle" fontSize="11" fill="#DBEAFE">
            Mẫu E-HSMT Dịch vụ KT
          </text>
          <text x="228" y="223" fontSize="14" fill="#1E40AF">→</text>
          <rect x="246" y="198" width="175" height="42" rx="3" fill="#1E3A8A" />
          <text x="333" y="223" textAnchor="middle" fontSize="11" fill="#DBEAFE">
            Kèm quyền đặt máy 24T
          </text>
          <text x="434" y="223" fontSize="14" fill="#1E40AF">→</text>
          <rect x="452" y="198" width="148" height="42" rx="3" fill="#2563EB" />
          <text x="526" y="223" textAnchor="middle" fontSize="11" fontWeight="600" fill="#FFFFFF">
            Trả theo số Test thực
          </text>
        </svg>
      );
  }
};
