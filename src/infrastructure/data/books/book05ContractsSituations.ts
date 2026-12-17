import type { Book } from '@domain/entities/Book';

export const BOOK_05_CONTRACTS_SITUATIONS: Book = {
  id: 'book-05',
  slug: 'hop-dong-thanh-quyet-toan-va-xu-ly-tinh-huong',
  volumeNumber: 'TẬP 05',
  shortTitle: 'Hợp Đồng & Xử Lý Tình Huống',
  title: 'Hợp Đồng, Thanh Quyết Toán & Xử Lý Tình Huống',
  subtitle: 'Làm chủ 8 loại hợp đồng, bảo đảm thực hiện 2%–10% và xử lý khéo léo mọi tình huống phát sinh',
  editionBadge: 'Cập nhật NĐ 214/2025/NĐ-CP',
  editorByline: '+ Biên soạn theo Điều 64–70, Điều 88 Luật Đấu thầu · NĐ 214/2025 +',
  plateImageUrl: '/images/plate-05-contracts.jpg',
  description: [
    'Trúng thầu mới chỉ là vạch xuất phát. Rất nhiều tranh chấp pháp lý, xuất toán thanh tra và thua lỗ nặng nề xảy ra trong giai đoạn thương thảo, chọn sai loại hợp đồng hoặc lúng túng xử lý tình huống khi giá dự thầu đồng loạt vượt dự toán hay chỉ có duy nhất một nhà thầu tham gia.',
    'Tập 05 cung cấp bộ công cụ thực chiến hoàn chỉnh: ma trận 8 loại hợp đồng (từ trọn gói đến đơn giá điều chỉnh, theo kết quả đầu ra), quy trình bảo đảm thực hiện hợp đồng 2%–10%, lộ trình xử lý tình huống vượt giá gói thầu, hủy thầu và giải quyết kiến nghị đúng luật định.',
  ],
  aboutScope:
    'Tài liệu gối đầu giường cho giám đốc dự án, ban kiểm soát nội bộ, pháp chế hợp đồng, tổ xử lý tình huống và đội ngũ thanh quyết toán công trình.',
  theme: {
    surfaceBg: '#EFE9DF',
    surfaceFg: '#241F1B',
    foilStops: ['#EFE9DF', '#F4E2D2', '#E8E3EB', '#DFEAE5'],
    coverBg: '#6B6256',
    coverInk: '#EFE1C4',
    coverAccent: '#C9975B',
    spineBg: '#554E44',
    spineInk: '#EFE1C4',
    motif: 'colonnade',
  },
  legalCitations: [
    {
      code: '22/2023/QH15',
      title: 'Luật Đấu thầu',
      article: 'Điều 64 (8 loại hợp đồng), Điều 68 (Bảo đảm THHĐ), Điều 17 (Hủy thầu), Điều 88–92 (Tình huống & Kiến nghị)',
      effectiveDate: '01/01/2024',
      status: 'active',
    },
    {
      code: '214/2025/NĐ-CP',
      title: 'Nghị định 214/2025/NĐ-CP',
      article: 'Chương Xử lý tình huống trong đấu thầu',
      effectiveDate: '04/08/2025',
      status: 'active',
    },
  ],
  chapters: [
    {
      id: 'b5-c1',
      number: '01',
      title: '8 Loại Hợp Đồng Trong Đấu Thầu & Bảo Đảm Thực Hiện Hợp Đồng',
      subtitle: 'Chọn đúng loại hợp đồng để phòng ngừa trượt giá và tranh chấp khối lượng phát sinh',
      readingMinutes: 10,
      summary:
        'Phân loại 8 loại hợp đồng tại Điều 64 Luật Đấu thầu (trọn gói, đơn giá cố định, đơn giá điều chỉnh, theo thời gian, chi phí cộng phí, theo kết quả đầu ra, theo tỷ lệ phần trăm, hỗn hợp) và quy tắc bảo đảm thực hiện hợp đồng 2%–10%.',
      keyTakeaways: [
        'Hợp đồng trọn gói: Áp dụng khi xác định rõ khối lượng, yêu cầu kỹ thuật — giá hợp đồng không thay đổi trừ trường hợp bất khả kháng hoặc điều chỉnh phạm vi công việc.',
        'Hợp đồng theo đơn giá cố định / điều chỉnh: Phù hợp với gói thầu xây lắp thời gian dài, biến động giá vật liệu xây dựng (thép, xi măng, nhựa đường).',
        '4 loại hợp đồng hiện đại mở rộng từ Luật 2023: Theo chi phí cộng phí, Theo kết quả đầu ra, Theo tỷ lệ phần trăm và Hợp đồng hỗn hợp.',
        'Bảo đảm thực hiện hợp đồng: Giá trị từ 2% đến 10% giá hợp đồng, nộp trước thời điểm hợp đồng có hiệu lực (miễn với tư vấn và tự thực hiện).',
      ],
      sections: [
        {
          heading: '1. Khi nào chọn Hợp đồng theo kết quả đầu ra hoặc Hợp đồng hỗn hợp?',
          body: 'Các gói thầu dịch vụ công nghệ, vận hành hệ thống số hay bảo trì công trình hiện đại thường không thể đo đếm bằng từng viên gạch mà đo bằng cam kết chất lượng SLA (Service Level Agreement). Khi đó, Hợp đồng theo kết quả đầu ra cho phép thanh toán gắn trực tiếp với hiệu năng vận hành thực tế.',
          bulletPoints: [
            'Hợp đồng hỗn hợp cho phép trong cùng 1 gói thầu: phần thiết bị áp dụng trọn gói, phần xây lắp ngầm rủi ro địa chất áp dụng đơn giá cố định!',
            'Mức bảo đảm thực hiện hợp đồng cao (tới 10% hoặc cao hơn theo quy định gói rủi ro cao) giúp răn đe nhà thầu bỏ giá quá thấp rồi bỏ dở thi công.',
          ],
          callout: {
            label: 'NGUYÊN TẮC HỢP ĐỒNG',
            content:
              'Bảo đảm thực hiện hợp đồng phải có hiệu lực kéo dài cho đến khi nhà thầu hoàn thành đầy đủ nghĩa vụ bàn giao và chuyển sang nghĩa vụ bảo hành (nếu có).',
            tone: 'law',
          },
        },
      ],
      legalCitations: [
        {
          code: '22/2023/QH15',
          title: 'Luật Đấu thầu',
          article: 'Điều 64 & Điều 68',
          effectiveDate: '01/01/2024',
          status: 'active',
        },
      ],
    },
    {
      id: 'b5-c2',
      number: '02',
      title: 'Xử lý tình huống kinh điển: Vượt giá gói thầu & Chỉ có 1 nhà thầu',
      subtitle: 'Quyết định đúng thẩm quyền để giải cứu tiến độ gói thầu thay vì hủy thầu lãng phí',
      readingMinutes: 10,
      summary:
        'Hướng dẫn 3 phương án hợp pháp khi tất cả nhà thầu đáp ứng kỹ thuật đều có giá dự thầu vượt giá gói thầu, và cách xử lý khi đến giờ đóng thầu chỉ có dưới 3 nhà thầu tham gia.',
      keyTakeaways: [
        'Khi đến giờ đóng thầu có ít hơn 03 nhà thầu (kể cả chỉ có 01 nhà thầu): Chủ đầu tư KHÔNG bắt buộc hủy thầu — được chọn gia hạn thời điểm đóng thầu HOẶC mở thầu ngay để đánh giá!',
        'Khi giá dự thầu của tất cả nhà thầu vượt giá gói thầu: Chủ đầu tư có thể cho phép các nhà thầu chào lại giá (nếu giá gói thầu đã tính đúng đủ), hoặc rà soát điều chỉnh lại giá gói thầu nếu dự toán lạc hậu.',
        'Hủy thầu chỉ là biện pháp cuối cùng khi rơi đúng các trường hợp luật định tại Điều 17 (tất cả HSDT không đáp ứng, thay đổi mục tiêu đầu tư, có bằng chứng thông thầu/gian lận...).',
      ],
      sections: [
        {
          heading: '1. Ba phương án xử lý khi tất cả nhà thầu vượt giá gói thầu',
          body: 'Theo Nghị định 214/2025/NĐ-CP, chủ đầu tư linh hoạt lựa chọn một trong các giải pháp phù hợp nhất thay vì hủy thầu ngay lập tức:',
          bulletPoints: [
            'Phương án A (Chào lại giá): Mời các nhà thầu đã vượt qua bước kỹ thuật chào lại giá dự thầu qua mạng trong thời hạn quy định.',
            'Phương án B (Đồng thời rà soát giá gói thầu): Cho phép chào lại giá đồng thời rà soát lại giá gói thầu và nội dung E-HSMT nếu cần thiết.',
            'Phương án C (Điều chỉnh giá gói thầu): Nếu gói thầu cấp bách và giá dự thầu của nhà thầu xếp hạng 1 phù hợp mặt bằng thị trường (do dự toán lập trước bị thấp), trình điều chỉnh giá gói thầu để phê duyệt trúng thầu theo đúng quy định.',
          ],
          callout: {
            label: 'CẢNH BÁO HỦY THẦU TÙY TIỆN',
            content:
              'Hủy thầu không thuộc các trường hợp tại Điều 17 Luật Đấu thầu là vi phạm pháp luật — tổ chức, cá nhân ra quyết định hủy thầu sai phải bồi thường chi phí chuẩn bị dự thầu cho các nhà thầu!',
            tone: 'warning',
          },
        },
      ],
      legalCitations: [
        {
          code: '214/2025/NĐ-CP',
          title: 'Nghị định 214/2025/NĐ-CP',
          article: 'Xử lý tình huống trong đấu thầu',
          effectiveDate: '04/08/2025',
          status: 'active',
        },
      ],
    },
    {
      id: 'b5-c3',
      number: '03',
      title: 'Giải quyết kiến nghị trong đấu thầu (Quyền bảo vệ hợp pháp của Nhà thầu)',
      subtitle: 'Quy trình 2 bước, thời hạn 10 ngày và chi phí Hội đồng tư vấn giải quyết kiến nghị',
      readingMinutes: 8,
      summary:
        'Giúp nhà thầu biết cách thực hiện quyền kiến nghị văn minh, đúng thời hạn trên Hệ thống mạng đấu thầu quốc gia khi phát hiện E-HSMT hạn chế cạnh tranh hoặc kết quả chấm thầu thiếu khách quan.',
      keyTakeaways: [
        'Kiến nghị về E-HSMT: Phải gửi trực tiếp trên Hệ thống trước thời điểm đóng thầu.',
        'Kiến nghị về kết quả lựa chọn nhà thầu: Phải gửi trong vòng 10 ngày kể từ ngày kết quả LCNT được đăng tải trên Hệ thống.',
        'Bước 1: Gửi kiến nghị đến Chủ đầu tư (thời hạn giải quyết tối đa 07 ngày làm việc).',
        'Bước 2: Nếu không đồng ý với văn bản giải quyết hoặc quá hạn, gửi kiến nghị lên Người có thẩm quyền (thông qua Hội đồng tư vấn giải quyết kiến nghị) trong 05 ngày làm việc và nộp chi phí giải quyết kiến nghị theo quy định.',
      ],
      sections: [
        {
          heading: '1. Lưu ý để đơn kiến nghị được thụ lý hợp lệ',
          body: 'Rất nhiều nhà thầu mất quyền kiến nghị chỉ vì gửi chậm 1 ngày so với mốc 10 ngày sau khi công bố kết quả hoặc gửi đơn giấy ngoài hệ thống thay vì gửi qua chức năng Kiến nghị trên muasamcong.mof.gov.vn.',
          callout: {
            label: 'MỐC THỜI GIAN VÀNG',
            content:
              '10 ngày (gửi kiến nghị kết quả LCNT) → 07 ngày làm việc (Chủ đầu tư trả lời) → 05 ngày làm việc (gửi tiếp lên Người có thẩm quyền nếu chưa thỏa đáng).',
            tone: 'tip',
          },
        },
      ],
      legalCitations: [
        {
          code: '22/2023/QH15',
          title: 'Luật Đấu thầu',
          article: 'Điều 89–92 (Giải quyết kiến nghị)',
          effectiveDate: '01/01/2024',
          status: 'active',
        },
      ],
    },
  ],
  caseStudies: [
    {
      id: 'cs-b5-01',
      code: 'VÍ DỤ 05 · XỬ LÝ TÌNH HUỐNG VƯỢT GIÁ',
      title: 'Cả 3 nhà thầu đều chào vượt giá gói thầu 20 tỷ: Nên hủy thầu hay cho chào lại giá?',
      category: 'Xử lý tình huống thực tế (NĐ 214/2025)',
      packageValue: '20,0 tỷ VNĐ (Xây dựng Trạm Y tế & Hạ tầng)',
      procurementMethod: 'Đấu thầu rộng rãi qua mạng (1GĐ-1T)',
      scenario:
        'Gói thầu xây lắp có giá gói thầu được duyệt là 20,0 tỷ đồng. Cả 3 nhà thầu tham dự đều đạt yêu cầu hợp lệ, năng lực và kỹ thuật, nhưng giá dự thầu sau giảm giá lần lượt là: Nhà thầu X = 20,6 tỷ (+3%), Nhà thầu Y = 21,1 tỷ (+5,5%), Nhà thầu Z = 21,8 tỷ (+9%). Dự toán công trình vẫn sát định mức hiện hành và công trình cần khởi công gấp.',
      imageUrl: '/images/plate-05-contracts.jpg',
      imageCaption: 'Sơ đồ cây quyết định xử lý tình huống giá dự thầu vượt giá gói thầu.',
      diagramVariant: 'over-budget-handling',
      steps: [
        {
          stepNumber: 'BƯỚC 01',
          label: 'Kiểm tra nguyên nhân vượt giá gói thầu',
          detail:
            'Chủ đầu tư đối chiếu dự toán 20,0 tỷ với mặt bằng giá vật tư hiện tại: nhận thấy dự toán đã tính đúng, đủ; mức vượt của Nhà thầu X chỉ là +3% (600 triệu).',
          formulaOrMetric: 'MỨC VƯỢT THẤP (+3%) · DỰ TOÁN CHUẨN',
        },
        {
          stepNumber: 'BƯỚC 02',
          label: 'Không hủy thầu — Kích hoạt phương án Chào lại giá qua mạng',
          detail:
            'Chủ đầu tư gửi văn bản trên Hệ thống mời cả 3 nhà thầu đã đạt kỹ thuật (X, Y, Z) chào lại giá dự thầu trong thời hạn 05 ngày, nêu rõ giá chào lại không vượt giá gói thầu 20,0 tỷ.',
          formulaOrMetric: 'MỜI X, Y, Z CHÀO LẠI GIÁ ≤ 20,0 TỶ',
        },
        {
          stepNumber: 'BƯỚC 03',
          label: 'Mở kết quả chào lại giá & Ký hợp đồng đơn giá điều chỉnh',
          detail:
            'Nhà thầu X tối ưu biện pháp tổ chức thi công, chào lại 19,82 tỷ; Nhà thầu Y chào lại 19,95 tỷ. Nhà thầu X trúng thầu (tiết kiệm 180 triệu), nộp bảo đảm thực hiện hợp đồng 5% (991 triệu) và khởi công đúng tiến độ!',
          formulaOrMetric: 'X TRÚNG THẦU 19,82 TỶ · BẢO ĐẢM THHĐ 5%',
        },
      ],
      outcome:
        'Tránh được việc hủy thầu mất thêm 45–60 ngày đấu thầu lại, giữ nguyên chất lượng kỹ thuật và tiết kiệm 180 triệu dưới giá gói thầu được duyệt.',
      commonMistake:
        'Chỉ gọi riêng Nhà thầu X vào thương thảo giảm giá mà không mời Nhà thầu Y và Z cùng chào lại giá (trừ trường hợp luật định riêng) — dễ bị Y, Z kiến nghị về tính công bằng!',
      legalBasis: 'Điều 88 Luật Đấu thầu & Chương Xử lý tình huống Nghị định 214/2025/NĐ-CP',
    },
  ],
  videos: [
    {
      id: 'vid-b5-01',
      title: 'Phân biệt 8 loại hợp đồng đấu thầu & Cách điều chỉnh giá hợp đồng không bị xuất toán',
      channel: 'DauThau.info · Pháp chế Hợp đồng',
      duration: '20:45',
      topicTag: '8 Loại hợp đồng',
      description:
        'Hướng dẫn phân biệt cặn kẽ hợp đồng trọn gói, đơn giá cố định, đơn giá điều chỉnh và hợp đồng hỗn hợp trong quản trị thi công và thanh quyết toán.',
      keyTakeaways: [
        'Khi nào hợp đồng trọn gói được phép ký phụ lục phát sinh hợp pháp.',
        'Công thức điều chỉnh giá vật liệu xây dựng trong hợp đồng đơn giá điều chỉnh.',
        'Lưu ý về hoàn trả bảo đảm thực hiện hợp đồng và chuyển tiếp bảo hành.',
      ],
      url: 'https://www.youtube.com/results?search_query=8+lo%E1%BA%A1i+h%E1%BB%A3p+%C4%91%E1%BB%93ng+trong+lu%E1%BA%ADt+%C4%91%E1%BA%A5u+th%E1%BA%A7u+m%E1%BB%9Bi',
    },
    {
      id: 'vid-b5-02',
      title: 'Xử lý 10 tình huống đấu thầu phổ biến & Quy trình giải quyết kiến nghị trên Hệ thống',
      channel: 'Hệ thống mạng đấu thầu quốc gia & Chuyên gia',
      duration: '26:10',
      topicTag: 'Xử lý tình huống',
      description:
        'Tổng hợp cách xử lý tình huống khi chỉ có 1 nhà thầu, vượt giá gói thầu, phát hiện sai sót sau mở thầu và thao tác gửi/trả lời kiến nghị trực tuyến.',
      keyTakeaways: [
        'Thao tác gia hạn đóng thầu vs. mở thầu ngay khi có ít hơn 3 nhà thầu.',
        'Quy trình mời chào lại giá qua mạng bảo đảm minh bạch.',
        'Các bước gửi kiến nghị đúng thời hạn 10 ngày trên muasamcong.mof.gov.vn.',
      ],
      url: 'https://www.youtube.com/results?search_query=x%E1%BB%AD+l%C3%BD+t%C3%ACnh+hu%E1%BB%91ng+v%C6%B0%E1%BB%A3t+gi%C3%A1+g%C3%B3i+th%E1%BA%A7u+lu%E1%BA%ADt+%C4%91%E1%BA%A5u+th%E1%BA%A7u',
      portalUrl: 'https://muasamcong.mof.gov.vn',
      portalLabel: 'Cổng Kiến nghị Trực tuyến',
    },
  ],
  quizQuestions: [
    {
      id: 'q-b5-1',
      bookId: 'book-05',
      chapterNumber: '01',
      difficulty: 'basic',
      question: 'Luật Đấu thầu hiện hành quy định tổng cộng bao nhiêu loại hợp đồng với nhà thầu?',
      options: ['4 loại hợp đồng', '6 loại hợp đồng', '8 loại hợp đồng', '10 loại hợp đồng'],
      correctIndex: 2,
      explanation:
        'Điều 64 Luật Đấu thầu quy định 8 loại hợp đồng: trọn gói, theo đơn giá cố định, theo đơn giá điều chỉnh, theo thời gian, theo chi phí cộng phí, theo kết quả đầu ra, theo tỷ lệ phần trăm và hợp đồng hỗn hợp.',
      legalCitation: 'Điều 64 Luật Đấu thầu 22/2023/QH15',
    },
    {
      id: 'q-b5-2',
      bookId: 'book-05',
      chapterNumber: '01',
      difficulty: 'basic',
      question: 'Mức giá trị bảo đảm thực hiện hợp đồng thông thường được quy định trong khoảng nào theo giá hợp đồng?',
      options: ['1% đến 3%', '2% đến 10%', '5% đến 15%', '10% đến 20%'],
      correctIndex: 1,
      explanation:
        'Theo Điều 68 Luật Đấu thầu, giá trị bảo đảm thực hiện hợp đồng được quy định trong HSMT theo mức xác định từ 2% đến 10% giá hợp đồng (tùy quy mô và tính chất gói thầu).',
      legalCitation: 'Điều 68 Luật Đấu thầu',
    },
    {
      id: 'q-b5-3',
      bookId: 'book-05',
      chapterNumber: '02',
      difficulty: 'intermediate',
      scenarioContext: 'Đến thời điểm đóng thầu gói thầu đấu thầu rộng rãi qua mạng, chỉ có duy nhất 01 nhà thầu nộp E-HSDT.',
      question: 'Chủ đầu tư được phép xử lý tình huống này như thế nào?',
      options: [
        'Bắt buộc phải hủy thầu ngay vì không đủ tối thiểu 03 nhà thầu.',
        'Được lựa chọn gia hạn thời điểm đóng thầu để tăng thêm nhà thầu HOẶC cho phép mở thầu ngay để tiến hành đánh giá.',
        'Chuyển thẳng sang hình thức chỉ định thầu mà không cần mở E-HSDT.',
        'Phạt hành chính nhà thầu duy nhất vì nghi ngờ thông thầu.',
      ],
      correctIndex: 1,
      explanation:
        'Khi đến thời điểm đóng thầu có ít hơn 03 nhà thầu nộp hồ sơ (kể cả 01 nhà thầu), chủ đầu tư có quyền quyết định gia hạn đóng thầu hoặc mở thầu ngay để đánh giá theo quy định xử lý tình huống.',
      legalCitation: 'Nghị định 214/2025/NĐ-CP (Xử lý tình huống)',
    },
    {
      id: 'q-b5-4',
      bookId: 'book-05',
      chapterNumber: '03',
      difficulty: 'intermediate',
      question: 'Thời hạn để nhà thầu gửi đơn kiến nghị về kết quả lựa chọn nhà thầu là trong vòng bao nhiêu ngày kể từ ngày kết quả LCNT được đăng tải trên Hệ thống?',
      options: ['05 ngày', '07 ngày', '10 ngày', '15 ngày'],
      correctIndex: 2,
      explanation:
        'Nhà thầu phải gửi đơn kiến nghị về kết quả lựa chọn nhà thầu trong thời hạn 10 ngày kể từ ngày kết quả lựa chọn nhà thầu được đăng tải trên Hệ thống mạng đấu thầu quốc gia.',
      legalCitation: 'Điều 91 Luật Đấu thầu',
    },
    {
      id: 'q-b5-5',
      bookId: 'book-05',
      chapterNumber: '01',
      difficulty: 'advanced',
      question: 'Trong một dự án có cả phần cung cấp thiết bị rõ khối lượng lẫn phần thi công nền móng có địa chất phức tạp, chủ đầu tư nên lựa chọn loại hợp đồng nào cho linh hoạt nhất?',
      options: [
        'Bắt buộc dùng 100% Hợp đồng trọn gói.',
        'Hợp đồng hỗn hợp (kết hợp trọn gói cho phần thiết bị và đơn giá cố định/điều chỉnh cho phần nền móng).',
        'Hợp đồng theo tỷ lệ phần trăm.',
        'Không cần ký hợp đồng, chỉ dùng hóa đơn VAT.',
      ],
      correctIndex: 1,
      explanation:
        'Hợp đồng hỗn hợp là loại hợp đồng kết hợp nhiều loại hợp đồng khác nhau trong cùng một gói thầu, phân bổ rủi ro hợp lý nhất cho các hạng mục có đặc thù kỹ thuật khác nhau.',
      legalCitation: 'Khoản 8 Điều 64 Luật Đấu thầu',
    },
  ],
  endorsements: [
    {
      role: 'PHÓ GIÁM ĐỐC BAN QLDA',
      source: 'QUẢN TRỊ RỦI RO',
      quote:
        'Kịch bản xử lý tình huống vượt giá gói thầu bằng phương án chào lại giá minh bạch đã giúp chúng tôi giữ vững tiến độ 4 công trình trọng điểm mà không phải hủy thầu.',
      highlightTag: 'XỬ LÝ TÌNH HUỐNG',
    },
    {
      role: 'LUẬT SƯ TƯ VẤN HỢP ĐỒNG',
      source: 'TRANH CHẤP & KIẾN NGHỊ',
      quote:
        'Nắm rõ 8 loại hợp đồng và mốc thời hiệu kiến nghị 10 ngày là lá chắn pháp lý thiết yếu cho cả chủ đầu tư lẫn nhà thầu.',
      highlightTag: '8 LOẠI HỢP ĐỒNG',
    },
  ],
  colophon: {
    edition: 'Tập 05 · Ấn bản Hợp đồng & Tình huống v2.6',
    lastLegalSync: '17/12/2026 (Đồng bộ NĐ 214/2025/NĐ-CP)',
    pageCount: 162,
    wordCount: '42.900 từ + Cây quyết định xử lý tình huống',
    difficulty: 'Trung cấp → Chuyên sâu',
    legalBasisList: [
      'Luật Đấu thầu 22/2023/QH15 (Điều 17, 64–70, 88–92)',
      'Nghị định 214/2025/NĐ-CP (Xử lý tình huống & Giải quyết kiến nghị)',
      'Luật Đấu thầu 60/2026/QH16 (Làm rõ căn cứ hủy thầu)',
    ],
    learningModules: [
      '3 chương về 8 loại hợp đồng, xử lý tình huống và giải quyết kiến nghị',
      '1 tình huống vượt giá gói thầu 20 tỷ kèm cây quyết định xử lý',
      '2 video chuyên sâu hợp đồng và xử lý tình huống thực tế',
      '5 câu hỏi kiểm tra tình huống thực chiến có dẫn chiếu luật',
    ],
    changelog: [
      '12/2026: Bổ sung lưu ý chuẩn hóa căn cứ hủy thầu theo Luật 60/2026/QH16.',
      '08/2025: Đồng bộ quy trình xử lý tình huống từ Nghị định 214/2025/NĐ-CP.',
    ],
    galleryLabels: ['Bìa cột đá 3D', 'Cây quyết định vượt giá', 'Ma trận 8 hợp đồng', 'Lộ trình kiến nghị'],
  },
};
