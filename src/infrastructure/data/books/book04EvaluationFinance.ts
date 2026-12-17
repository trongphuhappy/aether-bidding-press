import type { Book } from '@domain/entities/Book';

export const BOOK_04_EVALUATION_FINANCE: Book = {
  id: 'book-04',
  slug: 'danh-gia-ehsdt-gia-va-ky-thuat',
  volumeNumber: 'TẬP 04',
  shortTitle: 'Chấm Thầu, Giá & Bảo Đảm',
  title: 'Đánh Giá E-HSDT, Giá & Xếp Hạng Kỹ Thuật',
  subtitle: '4 phương pháp chấm thầu, bảo đảm dự thầu NĐ 214/2025 và cơ chế xếp hạng kỹ thuật trước 2027',
  editionBadge: 'Cập nhật NĐ 214/2025 · Luật 60/2026',
  editorByline: '+ Biên soạn theo Điều 14, Điều 58 Luật Đấu thầu · NĐ 214/2025 +',
  plateImageUrl: '/images/plate-04-evaluation.jpg',
  description: [
    'Chấm thầu không đơn thuần là chọn nhà thầu chào giá thấp nhất. Chọn rẻ nhưng kém chất lượng sẽ khiến công trình chậm tiến độ, thiết bị nhanh hỏng và đội vốn gấp nhiều lần trong quá trình vận hành. Vì thế, pháp luật đấu thầu Việt Nam xây dựng hệ thống 4 phương pháp đánh giá từ Giá thấp nhất, Giá đánh giá (tính cả chi phí vòng đời) đến Kết hợp kỹ thuật – giá và đột phá Xếp hạng kỹ thuật trước trong Luật 60/2026/QH16.',
    'Tập 04 giải thích bằng những ví dụ tính toán cực kỳ dễ hiểu mọi công thức: tính điểm tổng hợp, tính ưu đãi hàng hóa sản xuất trong nước (7,5% – 10%), cùng toàn bộ quy định siết chặt về bảo đảm dự thầu (1%–3%, hiệu lực +30 ngày, hoàn trả 14 ngày và chế tài gấp 3 lần khi vi phạm uy tín).',
  ],
  aboutScope:
    'Dành cho tổ chuyên gia đánh giá E-HSDT, bộ phận dự toán – chào giá của nhà thầu, cán bộ tài chính kế toán lập thư bảo lãnh ngân hàng và cấp quản lý phê duyệt kết quả.',
  theme: {
    surfaceBg: '#DDE5EE',
    surfaceFg: '#161D29',
    foilStops: ['#DDE5EE', '#E4E2F3', '#D9EEF0', '#E8E3DC'],
    coverBg: '#121A2A',
    coverInk: '#DCE3EC',
    coverAccent: '#7FA9D6',
    spineBg: '#0D1422',
    spineInk: '#DCE3EC',
    motif: 'bridge',
  },
  legalCitations: [
    {
      code: '22/2023/QH15',
      title: 'Luật Đấu thầu',
      article: 'Điều 10 (Ưu đãi), Điều 14 (Bảo đảm dự thầu), Điều 58 (Phương pháp đánh giá)',
      effectiveDate: '01/01/2024',
      status: 'active',
    },
    {
      code: '214/2025/NĐ-CP',
      title: 'Nghị định 214/2025/NĐ-CP',
      article: 'Quy định bảo đảm dự thầu gấp 3 lần khi vi phạm uy tín',
      effectiveDate: '04/08/2025',
      status: 'active',
    },
    {
      code: '60/2026/QH16',
      title: 'Luật Đấu thầu 2026',
      article: 'Phương pháp xếp hạng kỹ thuật trước cho gói công nghệ phức tạp',
      effectiveDate: '01/03/2027',
      status: 'upcoming',
    },
  ],
  chapters: [
    {
      id: 'b4-c1',
      number: '01',
      title: '4 Phương pháp đánh giá E-HSDT & Đột phá Xếp hạng kỹ thuật trước',
      subtitle: 'Hiểu sâu bản chất từng công thức chấm điểm để lập chiến lược giá tối ưu',
      readingMinutes: 11,
      summary:
        'So sánh chi tiết 4 phương pháp đánh giá: Giá thấp nhất, Giá đánh giá (vòng đời), Kết hợp kỹ thuật & giá (tỷ trọng kỹ thuật lên đến 60% theo TT 79/2025) và Xếp hạng kỹ thuật trước theo Luật 60/2026/QH16.',
      keyTakeaways: [
        'Giá thấp nhất: Dùng cho gói thầu đơn giản, tiêu chuẩn kỹ thuật đồng nhất — ai đạt kỹ thuật và giá thấp nhất sẽ thắng.',
        'Giá đánh giá: Quy đổi các yếu tố chi phí vận hành, bảo dưỡng, điện năng, tiến độ về cùng một mặt bằng giá để chọn nhà thầu có tổng chi phí sở hữu thấp nhất.',
        'Kết hợp kỹ thuật & giá: Cho điểm kỹ thuật (K%) và điểm giá (G%), trong đó Thông tư 79/2025/TT-BTC cho phép nâng K tối đa lên 60% với gói thầu đặc thù.',
        'Luật 60/2026/QH16 (hiệu lực 01/03/2027): Cho phép xếp hạng nhà thầu theo điểm kỹ thuật trước khi mở đề xuất tài chính để thương thảo với gói thầu công nghệ/phần mềm/dữ liệu lớn phức tạp.',
      ],
      sections: [
        {
          heading: '1. Công thức Điểm tổng hợp trong Phương pháp Kết hợp Kỹ thuật & Giá',
          body: 'Để tránh tình trạng hàng kém chất lượng thắng thầu chỉ vì rẻ hơn 2%, công thức kết hợp kỹ thuật và giá cân bằng giữa chất lượng giải pháp và chi phí:',
          bulletPoints: [
            'Điểm giá = (Giá thấp nhất / Giá của nhà thầu đang xét) × 100.',
            'Điểm tổng hợp = (K% × Điểm kỹ thuật) + (G% × Điểm giá), với K% + G% = 100%.',
            'Ví dụ với gói thiết bị kỹ thuật cao (K = 40%, G = 60%): Một nhà thầu chào giá cao hơn đối thủ 5% nhưng vượt trội 15 điểm kỹ thuật vẫn hoàn toàn có thể xếp hạng nhất!',
          ],
          callout: {
            label: 'ĐỘT PHÁ LUẬT 60/2026/QH16',
            content:
              'Từ 01/03/2027, các gói thầu công nghệ phức tạp (phần mềm lõi, hệ thống dữ liệu lớn) được phép xếp hạng theo điểm kỹ thuật trước rồi mới mở tài chính của nhà thầu xếp hạng 1 để thương thảo — chấm dứt nghịch lý "công nghệ đỉnh nhưng trượt vì đắt hơn vài phần trăm".',
            tone: 'law',
          },
        },
      ],
      legalCitations: [
        {
          code: '79/2025/TT-BTC',
          title: 'Thông tư 79/2025/TT-BTC',
          article: 'Tỷ trọng điểm kỹ thuật tối đa 60%',
          effectiveDate: '04/08/2025',
          status: 'active',
        },
        {
          code: '60/2026/QH16',
          title: 'Luật Đấu thầu 2026',
          article: 'Xếp hạng kỹ thuật trước',
          effectiveDate: '01/03/2027',
          status: 'upcoming',
        },
      ],
      legalDiffs: [
        {
          topic: 'Đánh giá gói thầu công nghệ, phần mềm phức tạp',
          previousRule: 'Luật 22/2023/QH15: Chủ yếu áp dụng giá thấp nhất hoặc kết hợp kỹ thuật – giá (vẫn dễ bị chi phối bởi giá chào thấp).',
          currentRule: 'Thông tư 79/2025/TT-BTC: Cho phép nâng tỷ trọng điểm kỹ thuật lên tới 60% đối với gói thầu đặc thù.',
          upcoming2027Rule: 'Luật 60/2026/QH16: Cho phép xếp hạng nhà thầu theo điểm kỹ thuật trước khi mở hồ sơ đề xuất tài chính để thương thảo hợp đồng.',
          legalBasis: 'TT 79/2025/TT-BTC & Luật 60/2026/QH16',
          practicalImpact: 'Khuyến khích doanh nghiệp công nghệ đầu tư chiều sâu giải pháp thay vì đua phá giá.',
        },
      ],
    },
    {
      id: 'b4-c2',
      number: '02',
      title: 'Bảo đảm dự thầu & Chế tài uy tín gấp 3 lần (NĐ 214/2025/NĐ-CP)',
      subtitle: 'Mọi con số bắt buộc phải thuộc lòng: 1%–3%, +30 ngày, 14 ngày hoàn trả và gấp 3 lần',
      readingMinutes: 9,
      summary:
        'Toàn bộ quy định về mức bảo đảm dự thầu, 3 hình thức hợp pháp, thời hạn hiệu lực, hoàn trả và các trường hợp bị tịch thu bảo đảm dự thầu.',
      keyTakeaways: [
        'Mức thông thường: 1% đến 3% giá gói thầu (miễn bảo đảm dự thầu với dịch vụ tư vấn, chỉ định thầu, tự thực hiện, mua sắm trực tiếp).',
        'Hình thức hợp pháp: Đặt cọc, Thư bảo lãnh của tổ chức tín dụng/chi nhánh ngân hàng nước ngoài, hoặc Giấy chứng nhận bảo hiểm bảo lãnh của doanh nghiệp bảo hiểm phi nhân thọ.',
        'Hiệu lực bảo đảm dự thầu = Thời hạn hiệu lực của E-HSDT + 30 ngày tính từ ngày đóng thầu.',
        'Hoàn trả cho nhà thầu không trúng thầu: Tối đa 14 ngày kể từ ngày phê duyệt kết quả LCNT.',
        'Siết chặt uy tín theo NĐ 214/2025/NĐ-CP: Nhà thầu vi phạm uy tín phải nộp bảo đảm dự thầu gấp 03 lần mức thông thường trong thời hạn 02 năm!',
      ],
      sections: [
        {
          heading: '1. Khi nào nhà thầu bị tịch thu (không được hoàn trả) bảo đảm dự thầu?',
          body: 'Bảo đảm dự thầu là cam kết tài chính nghiêm túc. Nhà thầu sẽ mất toàn bộ khoản tiền bảo đảm nếu rơi vào một trong các tình huống sau:',
          bulletPoints: [
            'Rút E-HSDT sau thời điểm đóng thầu trong khi hồ sơ vẫn còn hiệu lực.',
            'Vi phạm hành vi bị cấm (Điều 16) dẫn đến hủy thầu hoặc không ký kết hợp đồng.',
            'Không thực hiện biện pháp bảo đảm thực hiện hợp đồng đúng hạn sau khi trúng thầu.',
            'Từ chối hoàn thiện, ký kết hợp đồng hoặc không tiến hành thương thảo không có lý do chính đáng.',
          ],
          callout: {
            label: 'CẢNH BÁO TÀI CHÍNH NĐ 214/2025',
            content:
              'Nếu doanh nghiệp bị ghi nhận vi phạm uy tín (như bỏ không ký hợp đồng sau khi trúng thầu), trong suốt 24 tháng tiếp theo, mỗi lần tham dự gói thầu 100 tỷ thay vì bảo lãnh 2 tỷ, doanh nghiệp sẽ phải ký quỹ/bảo lãnh tới 6 tỷ đồng (gấp 3 lần)!',
            tone: 'warning',
          },
        },
      ],
      legalCitations: [
        {
          code: '22/2023/QH15',
          title: 'Luật Đấu thầu',
          article: 'Điều 14 (Bảo đảm dự thầu)',
          effectiveDate: '01/01/2024',
          status: 'active',
        },
        {
          code: '214/2025/NĐ-CP',
          title: 'Nghị định 214/2025/NĐ-CP',
          article: 'Chế tài bảo đảm dự thầu gấp 3 lần',
          effectiveDate: '04/08/2025',
          status: 'active',
        },
      ],
    },
    {
      id: 'b4-c3',
      number: '03',
      title: 'Ưu đãi trong lựa chọn nhà thầu (Hàng Việt & Doanh nghiệp nhỏ)',
      subtitle: 'Tận dụng đòn bẩy hợp pháp 7,5% – 10% khi so sánh, xếp hạng E-HSDT',
      readingMinutes: 8,
      summary:
        'Hiểu cách cộng/trừ hệ số ưu đãi cho hàng hóa có tỷ lệ chi phí sản xuất trong nước ≥ 25% hoặc ≥ 50%, sản phẩm đổi mới sáng tạo và doanh nghiệp nhỏ/siêu nhỏ, doanh nghiệp sử dụng nhiều lao động nữ/thương binh.',
      keyTakeaways: [
        'Hàng hóa xuất xứ Việt Nam có chi phí sản xuất trong nước từ 25% đến dưới 50%: hưởng mức ưu đãi 7,5%.',
        'Hàng hóa xuất xứ Việt Nam có chi phí sản xuất trong nước từ 50% trở lên: hưởng mức ưu đãi lên đến 10% (hoặc tới 10% với sản phẩm đổi mới sáng tạo).',
        'Doanh nghiệp cấp nhỏ và siêu nhỏ tham dự gói thầu xây lắp giá không quá 5 tỷ đồng được dành riêng cơ hội cạnh tranh theo luật định.',
      ],
      sections: [
        {
          heading: '1. Nguyên tắc tính ưu đãi: Chỉ dùng để xếp hạng, không làm tăng giá ký hợp đồng',
          body: 'Nhiều người lầm tưởng ưu đãi 7,5% nghĩa là nhà thầu được trả thêm 7,5% tiền. Thực tế hoàn toàn khác: ưu đãi chỉ được dùng làm hệ số cộng vào giá của đối thủ không hưởng ưu đãi (hoặc cộng điểm) để XẾP HẠNG so sánh. Khi trúng thầu, giá ký hợp đồng vẫn là giá chào thực tế của nhà thầu!',
          callout: {
            label: 'MẸO CHO NHÀ SẢN XUẤT VIỆT NAM',
            content:
              'Chủ động kê khai chính xác bảng tính tỷ lệ chi phí sản xuất trong nước (≥ 25% hoặc ≥ 50%) trong E-HSDT để kích hoạt lợi thế cạnh tranh 7,5%–10% hoàn toàn hợp pháp trước hàng nhập khẩu.',
            tone: 'tip',
          },
        },
      ],
      legalCitations: [
        {
          code: '22/2023/QH15',
          title: 'Luật Đấu thầu',
          article: 'Điều 10 (Ưu đãi trong LCNT)',
          effectiveDate: '01/01/2024',
          status: 'active',
        },
      ],
    },
  ],
  caseStudies: [
    {
      id: 'cs-b4-01',
      code: 'VÍ DỤ 04 · CHẤM ĐIỂM KẾT HỢP 40/60',
      title: 'Vì sao Nhà thầu chào cao hơn 400 triệu vẫn thắng thuyết phục nhờ Điểm kỹ thuật?',
      category: 'Phương pháp kết hợp kỹ thuật & giá',
      packageValue: '12,0 tỷ VNĐ (Hệ thống thiết bị giám sát giao thông thông minh)',
      procurementMethod: 'Đấu thầu rộng rãi qua mạng (Kết hợp KT 40% — Giá 60%)',
      scenario:
        'Hai nhà thầu đều vượt qua bước hợp lệ và điểm kỹ thuật tối thiểu (70/100): Nhà thầu Alpha chào giá 10,8 tỷ đồng, đạt 76/100 điểm kỹ thuật. Nhà thầu Beta chào giá 11,2 tỷ đồng (cao hơn 400 triệu), nhưng giải pháp kỹ thuật xuất sắc đạt 94/100 điểm kỹ thuật. Hãy tính điểm tổng hợp để xác định nhà thầu xếp hạng 1!',
      imageUrl: '/images/plate-04-evaluation.jpg',
      imageCaption: 'So sánh điểm kỹ thuật, điểm giá và điểm tổng hợp giữa Nhà thầu Alpha và Beta.',
      diagramVariant: 'evaluation-scoring',
      steps: [
        {
          stepNumber: 'BƯỚC 01',
          label: 'Tính Điểm giá cho cả hai nhà thầu (Giá thấp nhất = 10,8 tỷ)',
          detail:
            'Nhà thầu Alpha có giá thấp nhất nên Điểm giá = (10,8 / 10,8) × 100 = 100 điểm. Nhà thầu Beta có Điểm giá = (10,8 / 11,2) × 100 = 96,43 điểm.',
          formulaOrMetric: 'ĐG(Alpha) = 100,00 · ĐG(Beta) = 96,43',
        },
        {
          stepNumber: 'BƯỚC 02',
          label: 'Tính Điểm tổng hợp (40% Kỹ thuật + 60% Giá)',
          detail:
            'Alpha: (40% × 76) + (60% × 100) = 30,40 + 60,00 = 90,40 điểm. Beta: (40% × 94) + (60% × 96,43) = 37,60 + 57,86 = 95,46 điểm.',
          formulaOrMetric: 'BETA 95,46 > ALPHA 90,40 (+5,06 ĐIỂM)',
        },
        {
          stepNumber: 'BƯỚC 03',
          label: 'Kiểm tra Bảo đảm dự thầu (2% giá gói thầu = 240 triệu)',
          detail:
            'E-HSDT hiệu lực 90 ngày → Thư bảo lãnh ngân hàng của Beta bắt buộc có giá trị ≥ 240 triệu và hiệu lực ≥ 120 ngày (90 + 30 ngày). Sau khi Beta trúng thầu, chủ đầu tư hoàn trả bảo đảm dự thầu cho Alpha trong tối đa 14 ngày.',
          formulaOrMetric: 'BETA XẾP HẠNG 1 · HOÀN TRẢ ALPHA ≤ 14 NGÀY',
        },
      ],
      outcome:
        'Nhà thầu Beta thắng thầu thuyết phục với 95,46 điểm tổng hợp dù giá cao hơn 3,7%, giúp chủ đầu tư nhận được hệ thống công nghệ bền bỉ và chính xác vượt trội.',
      commonMistake:
        'Nhiều nhà thầu công nghệ cố cắt giảm chất lượng thiết bị để hạ giá 3–4% trong khi phương pháp chấm là Kết hợp Kỹ thuật – Giá, khiến điểm kỹ thuật tụt mạnh và thua ngược!',
      legalBasis: 'Điều 14, Điều 58 Luật Đấu thầu & Thông tư 79/2025/TT-BTC',
    },
  ],
  videos: [
    {
      id: 'vid-b4-01',
      title: 'Hướng dẫn lập và kiểm tra Bảo lãnh dự thầu điện tử & Chế tài uy tín NĐ 214/2025',
      channel: 'DauThau.info · Tài chính & Bảo lãnh',
      duration: '15:50',
      topicTag: 'Bảo đảm dự thầu',
      description:
        'Chi tiết cách lấy bảo lãnh dự thầu qua ngân hàng số, kiểm tra đúng số ngày hiệu lực (+30 ngày) và phòng tránh bị ghi nhận vi phạm uy tín.',
      keyTakeaways: [
        'Cách tính nhanh giá trị 1%–3% và mốc cộng 30 ngày hiệu lực không bao giờ sai.',
        'Phân biệt thư bảo lãnh ngân hàng và chứng nhận bảo hiểm bảo lãnh phi nhân thọ.',
        'Những lỗi tuyệt đối tránh để không dính chế tài gấp 3 lần bảo đảm dự thầu.',
      ],
      url: 'https://www.youtube.com/results?search_query=b%E1%BA%A3o+%C4%91%E1%BA%A3m+d%E1%BB%B1+th%E1%BA%A7u+%C4%91i%E1%BB%87n+t%E1%BB%AD+lu%E1%BA%ADt+%C4%91%E1%BA%A5u+th%E1%BA%A7u',
    },
    {
      id: 'vid-b4-02',
      title: 'Thực hành chấm điểm E-HSDT theo Phương pháp Kết hợp Kỹ thuật – Giá & Giá đánh giá',
      channel: 'Chuyên gia Đào tạo Đấu thầu Việt Nam',
      duration: '27:20',
      topicTag: 'Phương pháp đánh giá',
      description:
        'Minh họa trực tiếp bảng tính Excel chấm điểm kỹ thuật, điểm giá, quy đổi chi phí vòng đời và cách cộng hệ số ưu đãi hàng sản xuất trong nước.',
      keyTakeaways: [
        'Công thức tính điểm giá, điểm tổng hợp và xử lý trường hợp điểm ngang nhau.',
        'Cách áp dụng ưu đãi 7,5% và 10% cho hàng hóa Việt Nam.',
        'Lộ trình áp dụng Xếp hạng kỹ thuật trước từ Luật Đấu thầu 60/2026/QH16.',
      ],
      url: 'https://www.youtube.com/results?search_query=ph%C6%B0%C6%A1ng+ph%C3%A1p+%C4%91%C3%A1nh+gi%C3%A1+HSDT+k%E1%BA%BFt+h%E1%BB%A3p+k%E1%BB%B9+thu%E1%BA%ADt+v%C3%A0+gi%C3%A1',
    },
  ],
  quizQuestions: [
    {
      id: 'q-b4-1',
      bookId: 'book-04',
      chapterNumber: '02',
      difficulty: 'basic',
      question: 'Mức giá trị bảo đảm dự thầu thông thường đối với gói thầu xây lắp, mua sắm hàng hóa là bao nhiêu phần trăm giá gói thầu?',
      options: ['0,5% đến 1%', '1% đến 3%', '3% đến 5%', '5% đến 10%'],
      correctIndex: 1,
      explanation:
        'Theo Khoản 4 Điều 14 Luật Đấu thầu, mức bảo đảm dự thầu thông thường từ 1% đến 3% giá gói thầu căn cứ quy mô và tính chất gói thầu.',
      legalCitation: 'Khoản 4 Điều 14 Luật Đấu thầu',
    },
    {
      id: 'q-b4-2',
      bookId: 'book-04',
      chapterNumber: '02',
      difficulty: 'basic',
      scenarioContext: 'E-HSMT quy định thời gian có hiệu lực của E-HSDT là 90 ngày kể từ ngày có thời điểm đóng thầu.',
      question: 'Thời gian có hiệu lực tối thiểu của Thư bảo lãnh dự thầu phải là bao nhiêu ngày?',
      options: ['90 ngày', '105 ngày', '120 ngày', '150 ngày'],
      correctIndex: 2,
      explanation:
        'Thời gian có hiệu lực của bảo đảm dự thầu được quy định bằng thời gian có hiệu lực của hồ sơ dự thầu cộng thêm 30 ngày (90 + 30 = 120 ngày).',
      legalCitation: 'Điều 14 Luật Đấu thầu',
    },
    {
      id: 'q-b4-3',
      bookId: 'book-04',
      chapterNumber: '02',
      difficulty: 'intermediate',
      question: 'Theo Nghị định 214/2025/NĐ-CP, nhà thầu bị ghi nhận vi phạm uy tín trong đấu thầu khi tham dự các gói thầu khác trong thời hạn 02 năm sẽ phải nộp bảo đảm dự thầu ở mức nào?',
      options: [
        'Bằng mức thông thường nhưng phải nộp bằng tiền mặt.',
        'Gấp 02 lần mức yêu cầu đối với nhà thầu khác.',
        'Gấp 03 lần mức yêu cầu thông thường đối với nhà thầu khác.',
        'Bị miễn hoàn toàn do đang trong diện giám sát.',
      ],
      correctIndex: 2,
      explanation:
        'Nghị định 214/2025/NĐ-CP siết chặt kỷ luật uy tín: nhà thầu có hành vi vi phạm uy tín trong thời hạn 02 năm kể từ lần vi phạm cuối cùng phải thực hiện bảo đảm dự thầu với giá trị gấp 03 lần mức thông thường.',
      legalCitation: 'Nghị định 214/2025/NĐ-CP',
    },
    {
      id: 'q-b4-4',
      bookId: 'book-04',
      chapterNumber: '02',
      difficulty: 'basic',
      question: 'Trong thời hạn tối đa bao nhiêu ngày kể từ ngày kết quả lựa chọn nhà thầu được phê duyệt, chủ đầu tư phải hoàn trả/giải tỏa bảo đảm dự thầu cho nhà thầu KHÔNG trúng thầu?',
      options: ['05 ngày', '10 ngày', '14 ngày', '30 ngày'],
      correctIndex: 2,
      explanation:
        'Chủ đầu tư/bên mời thầu phải hoàn trả hoặc giải tỏa bảo đảm dự thầu cho nhà thầu không trúng thầu trong thời hạn tối đa 14 ngày kể từ ngày phê duyệt kết quả lựa chọn nhà thầu.',
      legalCitation: 'Điều 14 Luật Đấu thầu & NĐ 214/2025/NĐ-CP',
    },
    {
      id: 'q-b4-5',
      bookId: 'book-04',
      chapterNumber: '01',
      difficulty: 'advanced',
      question: 'Loại gói thầu nào dưới đây được MIỄN thực hiện biện pháp bảo đảm dự thầu?',
      options: [
        'Đấu thầu rộng rãi gói thầu xây lắp 20 tỷ.',
        'Chào hàng cạnh tranh gói thầu mua sắm hàng hóa 4 tỷ.',
        'Gói thầu dịch vụ tư vấn và gói thầu áp dụng hình thức chỉ định thầu.',
        'Đấu thầu hạn chế gói thầu hỗn hợp EPC.',
      ],
      correctIndex: 2,
      explanation:
        'Pháp luật đấu thầu quy định miễn bảo đảm dự thầu đối với gói thầu dịch vụ tư vấn, hình thức chỉ định thầu, tự thực hiện và mua sắm trực tiếp.',
      legalCitation: 'Khoản 2 Điều 14 Luật Đấu thầu',
    },
  ],
  endorsements: [
    {
      role: 'GIÁM ĐỐC TÀI CHÍNH NHÀ THẦU',
      source: 'QUẢN TRỊ BẢO LÃNH',
      quote:
        'Hiểu đúng quy định gấp 3 lần bảo đảm dự thầu của Nghị định 214/2025 giúp ban giám đốc tuyệt đối nghiêm túc khi bỏ giá — giữ gìn uy tín doanh nghiệp quý hơn bất kỳ gói thầu đơn lẻ nào.',
      highlightTag: 'UY TÍN NHÀ THẦU',
    },
    {
      role: 'KIẾN TRÚC SƯ GIẢI PHÁP CNTT',
      source: 'CHUYỂN DỊCH CHẤT LƯỢNG',
      quote:
        'Cơ chế tỷ trọng kỹ thuật 60% và xếp hạng kỹ thuật trước trong Luật 60/2026 mở ra sân chơi công bằng cho các doanh nghiệp đầu tư R&D thực chất.',
      highlightTag: 'XẾP HẠNG KỸ THUẬT',
    },
  ],
  colophon: {
    edition: 'Tập 04 · Ấn bản Chấm thầu & Tài chính v2.6',
    lastLegalSync: '17/12/2026 (Đồng bộ NĐ 214/2025 & Luật 60/2026)',
    pageCount: 176,
    wordCount: '46.500 từ + Mô phỏng chấm điểm 40/60',
    difficulty: 'Trung cấp → Nâng cao',
    legalBasisList: [
      'Luật Đấu thầu 22/2023/QH15 (Điều 10, 14, 58)',
      'Nghị định 214/2025/NĐ-CP (Bảo đảm dự thầu & uy tín)',
      'Thông tư 79/2025/TT-BTC (Tỷ trọng kỹ thuật 60%)',
      'Luật Đấu thầu 60/2026/QH16 (Xếp hạng kỹ thuật trước)',
    ],
    learningModules: [
      '3 chương chuyên sâu về phương pháp chấm thầu, bảo đảm & ưu đãi',
      '1 bài toán minh họa chấm điểm kết hợp 40/60 có biểu đồ trực quan',
      '2 video hướng dẫn bảo lãnh điện tử và thực hành bảng tính chấm thầu',
      '5 câu hỏi kiểm tra định lượng có giải thích điều luật cụ thể',
    ],
    changelog: [
      '12/2026: Bổ sung cơ chế Xếp hạng kỹ thuật trước của Luật 60/2026/QH16.',
      '08/2025: Cập nhật chế tài bảo đảm dự thầu gấp 3 lần từ Nghị định 214/2025/NĐ-CP.',
    ],
    galleryLabels: ['Bìa cầu dây văng 3D', 'Biểu đồ chấm 40/60', 'Sơ đồ bảo đảm dự thầu', 'Ma trận ưu đãi'],
  },
};
