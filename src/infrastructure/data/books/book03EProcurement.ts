import type { Book } from '@domain/entities/Book';

export const BOOK_03_EPROCUREMENT: Book = {
  id: 'book-03',
  slug: 'lap-ehsmt-va-dau-thau-qua-mang',
  volumeNumber: 'TẬP 03',
  shortTitle: 'Đấu Thầu Qua Mạng & E-HSMT',
  title: 'Lập E-HSMT & Đấu Thầu Qua Mạng',
  subtitle: 'Thực chiến trọn quy trình trên muasamcong.mof.gov.vn theo Thông tư 79/2025/TT-BTC',
  editionBadge: 'Chuẩn Thông tư 79/2025/TT-BTC',
  editorByline: '+ Biên soạn theo Thông tư 79/2025/TT-BTC · Bộ Tài chính +',
  plateImageUrl: '/images/plate-03-eprocurement.jpg',
  description: [
    'Đấu thầu qua mạng hiện là phương thức chuẩn mực chiếm tỷ trọng áp đảo trên Hệ thống mạng đấu thầu quốc gia (muasamcong.mof.gov.vn). Thông tư 79/2025/TT-BTC do Bộ Tài chính ban hành ngày 04/08/2025 đã mang tới cuộc cải tiến lớn: tinh gọn đánh giá nhân sự và thiết bị chỉ với nhà thầu xếp hạng 1, chuẩn hóa Quy trình 02 và cho phép linh hoạt nêu nhãn hiệu vật tư đầu vào trong trường hợp đặc thù.',
    'Tập 03 hướng dẫn "cầm tay chỉ việc" cho cả hai phía: Chủ đầu tư biết cách lập E-HSMT sạch sẽ không gây hạn chế cạnh tranh; Nhà thầu biết cách đọc tiêu chuẩn webform, chuẩn bị hồ sơ năng lực điện tử, ký số và nộp E-HSDT không mắc 5 lỗi loại hồ sơ kinh điển.',
  ],
  aboutScope:
    'Sổ tay thao tác trực chiến cho kỹ sư dự thầu, tổ chuyên gia lập E-HSMT, nhân sự vận hành tài khoản trên muasamcong.mof.gov.vn.',
  theme: {
    surfaceBg: '#EAE8DF',
    surfaceFg: '#1E2218',
    foilStops: ['#EAE8DF', '#F3E7D4', '#E2ECE5', '#DDE5EA'],
    coverBg: '#2F3626',
    coverInk: '#F4C95D',
    coverAccent: '#D99B26',
    spineBg: '#252B1E',
    spineInk: '#F4C95D',
    motif: 'blueprint',
  },
  legalCitations: [
    {
      code: '79/2025/TT-BTC',
      title: 'Thông tư hướng dẫn cung cấp, đăng tải thông tin & mẫu E-HSMT, E-HSDT',
      article: 'Toàn văn & Phụ lục mẫu',
      effectiveDate: '04/08/2025',
      status: 'active',
    },
    {
      code: '214/2025/NĐ-CP',
      title: 'Nghị định quy định chi tiết Luật Đấu thầu về lựa chọn nhà thầu',
      article: 'Chương Đấu thầu qua mạng',
      effectiveDate: '04/08/2025',
      status: 'active',
    },
  ],
  chapters: [
    {
      id: 'b3-c1',
      number: '01',
      title: 'Lập E-HSMT chuẩn mực theo Thông tư 79/2025/TT-BTC',
      subtitle: 'Cân bằng giữa kiểm soát chất lượng kỹ thuật và tránh lỗi hạn chế cạnh tranh',
      readingMinutes: 10,
      summary:
        'Những điểm cải tiến quan trọng của Thông tư 79/2025/TT-BTC trong lập E-HSMT: quyền chủ động xác định hợp đồng tương tự, quy định nhãn hiệu vật tư đặc thù và tinh giản yêu cầu nhân sự/thiết bị.',
      keyTakeaways: [
        'Chủ đầu tư được trao quyền chủ động lựa chọn tiêu chuẩn đánh giá kinh nghiệm thực hiện hợp đồng tương tự sát thực tế gói thầu.',
        'Đối với gói thầu xây lắp, chỉ đánh giá chi tiết nhân sự chủ chốt và thiết bị thi công chủ yếu của nhà thầu xếp hạng thứ nhất.',
        'Được phép nêu cụ thể nhãn hiệu cho nguyên nhiên vật liệu, vật tư đầu vào trong trường hợp đặc thù để bảo đảm tương thích kỹ thuật.',
        'Nghiêm cấm các tiêu chí "đo ni đóng giày" (yêu cầu hợp đồng tương tự cùng địa phương, giấy phép bán hàng vô căn cứ...).',
      ],
      sections: [
        {
          heading: '1. Ba bước rà soát E-HSMT trước khi bấm nút phát hành',
          body: 'Một bản E-HSMT tốt giúp hạn chế tối đa yêu cầu làm rõ và kiến nghị kéo dài tiến độ gói thầu:',
          bulletPoints: [
            'Kiểm tra tính thống nhất giữa Webform trên hệ thống và file PDF đính kèm (nếu khác nhau, thông tin nhập trên Webform có giá trị ưu tiên).',
            'Rà soát tiêu chuẩn năng lực tài chính (doanh thu bình quân hằng năm thường = hệ số k × giá gói thầu / thời gian thực hiện theo năm).',
            'Kiểm tra thời gian chuẩn bị E-HSDT tối thiểu (tối thiểu 18 ngày với đấu thầu rộng rãi trong nước gói lớn, 09 ngày với gói nhỏ/chào hàng cạnh tranh theo luật định).',
          ],
          callout: {
            label: 'ĐIỂM MỚI THÔNG TƯ 79/2025/TT-BTC',
            content:
              'Việc chỉ đánh giá chi tiết nhân sự chủ chốt và thiết bị chủ yếu ở nhà thầu xếp hạng thứ nhất giúp giảm tới 60% khối lượng giấy tờ kê khai và rút ngắn đáng kể thời gian chấm thầu!',
            tone: 'law',
          },
        },
      ],
      legalCitations: [
        {
          code: '79/2025/TT-BTC',
          title: 'Thông tư 79/2025/TT-BTC',
          article: 'Quy định lập E-HSMT',
          effectiveDate: '04/08/2025',
          status: 'active',
        },
      ],
      legalDiffs: [
        {
          topic: 'Đánh giá nhân sự chủ chốt & thiết bị thi công chủ yếu (Xây lắp)',
          previousRule: 'Trước đây (TT 08/2022 – TT 22/2024): Mọi nhà thầu đều phải kê khai & tổ chuyên gia phải chấm chi tiết cho tất cả hồ sơ đạt hợp lệ.',
          currentRule: 'Thông tư 79/2025/TT-BTC: Tinh gọn chỉ yêu cầu đánh giá chi tiết nhân sự chủ chốt và thiết bị chủ yếu đối với nhà thầu xếp hạng thứ nhất.',
          legalBasis: 'Thông tư 79/2025/TT-BTC',
          practicalImpact: 'Tiết kiệm hàng tuần làm việc cho tổ chuyên gia và giảm chi phí chuẩn bị hồ sơ cho nhà thầu.',
        },
      ],
    },
    {
      id: 'b3-c2',
      number: '02',
      title: '5 Bước thực hành nộp E-HSDT an toàn trên muasamcong.mof.gov.vn',
      subtitle: 'Quy trình chuẩn tránh sự cố chữ ký số, nghẽn mạng giờ chót và sai lệch Webform',
      readingMinutes: 11,
      summary:
        'Hướng dẫn từng bước từ cài đặt Agent chữ ký số, kê khai Hồ sơ năng lực, lập bảng giá Webform, nộp bảo lãnh dự thầu điện tử đến ký số và kiểm tra biên nhận nộp thầu.',
      keyTakeaways: [
        'Luôn cập nhật sẵn Hồ sơ năng lực (nhân sự, thiết bị, báo cáo tài chính đồng bộ thuế điện tử, hợp đồng tương tự) trước ngày nộp thầu ít nhất 3 ngày.',
        'Đọc kỹ mục "Làm rõ & Sửa đổi E-HSMT" mỗi ngày — hệ thống tự động ràng buộc theo bản sửa đổi cuối cùng.',
        'Ký số và nộp E-HSDT sớm trước thời điểm đóng thầu tối thiểu 04–12 giờ để kịp xử lý nếu lỗi USB Token hoặc đường truyền.',
        'Chụp ảnh màn hình và lưu biên nhận mã nộp E-HSDT thành công ngay sau khi hoàn tất.',
      ],
      sections: [
        {
          heading: '1. Năm lỗi kinh điển khiến E-HSDT bị loại đáng tiếc',
          body: 'Thống kê từ hàng nghìn gói thầu điện tử cho thấy 5 lỗi hoàn toàn tránh được dưới đây gây ra phần lớn thất bại của nhà thầu:',
          bulletPoints: [
            'Quên đính kèm bản scan Thư bảo lãnh dự thầu hoặc điền sai tên gói thầu/hiệu lực bảo lãnh (thiếu "+ 30 ngày").',
            'Tỷ lệ giảm giá ghi trong file PDF nhưng không nhập vào ô Webform giảm giá của hệ thống (Webform mới có giá trị pháp lý tính giá).',
            'Để sót một dòng đơn giá để trống hoặc ghi số 0 không giải thích trong bảng tiên lượng chào giá.',
            'Hợp đồng liên danh thiếu chữ ký số của một thành viên liên danh trước thời điểm đóng thầu.',
            'Nộp sát 15 phút cuối cùng, bị hết phiên đăng nhập hoặc lỗi Agent ký số không kịp khắc phục.',
          ],
          callout: {
            label: 'NGUYÊN TẮC 12 GIỜ',
            content:
              'Nhà thầu chuyên nghiệp luôn chốt nộp nháp và hoàn tất ký số E-HSDT trước giờ đóng thầu tối thiểu 12 giờ. Bạn vẫn có quyền rút và nộp thay thế bất kỳ lúc nào trước thời điểm đóng thầu!',
            tone: 'tip',
          },
        },
      ],
      legalCitations: [
        {
          code: '79/2025/TT-BTC',
          title: 'Thông tư 79/2025/TT-BTC',
          article: 'Quy trình nộp & mở E-HSDT',
          effectiveDate: '04/08/2025',
          status: 'active',
        },
      ],
    },
    {
      id: 'b3-c3',
      number: '03',
      title: 'Quy trình 01 (Thông thường) vs. Quy trình 02 (Rút gọn)',
      subtitle: 'Tăng tốc đánh giá E-HSDT 1 giai đoạn 1 túi hồ sơ mà vẫn giữ trọn tính công bằng',
      readingMinutes: 8,
      summary:
        'So sánh cách vận hành hai quy trình đánh giá E-HSDT qua mạng theo Thông tư 79/2025/TT-BTC và điều kiện lựa chọn Quy trình 02.',
      keyTakeaways: [
        'Quy trình 01 (Thông thường): Kiểm tra hợp lệ → Năng lực kinh nghiệm → Kỹ thuật → Tài chính → Xếp hạng (đánh giá tuần tự tất cả nhà thầu qua từng vòng).',
        'Quy trình 02 (Rút gọn): Hệ thống xếp hạng sơ bộ theo giá dự thầu sau giảm giá; tổ chuyên gia chỉ kiểm tra tính hợp lệ, năng lực và kỹ thuật của nhà thầu xếp hạng thứ nhất — nếu đạt thì mời vào thương thảo/trúng thầu luôn!',
        'Nếu nhà thầu xếp hạng 1 không đạt ở Quy trình 02, tổ chuyên gia mới chuyển sang đánh giá nhà thầu xếp hạng thứ 2.',
      ],
      sections: [
        {
          heading: '1. Khi nào nên áp dụng Quy trình 02?',
          body: 'Quy trình 02 cực kỳ tối ưu với các gói thầu hàng hóa thông dụng hoặc xây lắp đơn giản áp dụng phương pháp giá thấp nhất và có nhiều nhà thầu tham dự (ví dụ 10–25 nhà thầu). Thay vì mất 30 ngày chấm toàn bộ 25 hồ sơ, tổ chuyên gia chỉ cần thẩm định kỹ hồ sơ giá thấp nhất hợp lệ.',
          callout: {
            label: 'LƯU Ý PHÁP LÝ',
            content:
              'Cả Quy trình 01 và Quy trình 02 đều bảo đảm công bằng tuyệt đối vì nhà thầu có giá cạnh tranh nhất vẫn phải vượt qua đầy đủ các tiêu chuẩn hợp lệ, năng lực và kỹ thuật mới được công nhận trúng thầu.',
            tone: 'law',
          },
        },
      ],
      legalCitations: [
        {
          code: '79/2025/TT-BTC',
          title: 'Thông tư 79/2025/TT-BTC',
          article: 'Quy trình đánh giá E-HSDT qua mạng',
          effectiveDate: '04/08/2025',
          status: 'active',
        },
      ],
    },
  ],
  caseStudies: [
    {
      id: 'cs-b3-01',
      code: 'VÍ DỤ 03 · QUY TRÌNH 02 QUA MẠNG',
      title: 'Chấm thầu siêu tốc gói xây lắp 15 tỷ có 8 nhà thầu nộp E-HSDT bằng Quy trình 02',
      category: 'Thực chiến Thông tư 79/2025/TT-BTC',
      packageValue: '15,0 tỷ VNĐ (Xây lắp giao thông nông thôn)',
      procurementMethod: 'Đấu thầu rộng rãi qua mạng (1GĐ-1T, Giá thấp nhất)',
      scenario:
        'Sau khi mở thầu qua mạng gói xây lắp 15 tỷ đồng, có 8 nhà thầu nộp E-HSDT. Hệ thống tự động tổng hợp bảng giá sau giảm giá: Nhà thầu A chào 13,4 tỷ (hạng 1), Nhà thầu B chào 13,8 tỷ (hạng 2), 6 nhà thầu còn lại từ 14,1 đến 14,9 tỷ. Tổ chuyên gia áp dụng Quy trình 02 theo Thông tư 79/2025/TT-BTC.',
      imageUrl: '/images/plate-03-eprocurement.jpg',
      imageCaption: 'Sơ đồ luồng chấm thầu rút gọn Quy trình 02 trên Hệ thống mạng đấu thầu quốc gia.',
      diagramVariant: 'eprocurement-flow',
      steps: [
        {
          stepNumber: 'BƯỚC 01',
          label: 'Mở thầu & Xếp hạng giá tự động',
          detail:
            'Hệ thống công khai Biên bản mở thầu điện tử ngay trong vòng 2 giờ sau đóng thầu, sắp xếp A (13,4 tỷ) ở hạng 1 và B (13,8 tỷ) ở hạng 2.',
          formulaOrMetric: 'HẠNG 1: NHÀ THẦU A (13,4 TỶ)',
        },
        {
          stepNumber: 'BƯỚC 02',
          label: 'Đánh giá riêng Nhà thầu A (Hạng 1)',
          detail:
            'Kiểm tra hợp lệ, năng lực tài chính, hợp đồng tương tự, nhân sự chủ chốt, thiết bị chủ yếu và kỹ thuật của A. Phát hiện bảo lãnh dự thầu của A chỉ có hiệu lực 90 ngày (thiếu 30 ngày so với yêu cầu 120 ngày) → A KHÔNG ĐẠT.',
          formulaOrMetric: 'A LOẠI → CHUYỂN SANG HẠNG 2 (B)',
        },
        {
          stepNumber: 'BƯỚC 03',
          label: 'Đánh giá Nhà thầu B (Hạng 2) & Chốt kết quả',
          detail:
            'Kiểm tra đầy đủ hồ sơ Nhà thầu B: hợp lệ, doanh thu đạt, hợp đồng tương tự đạt, nhân sự & thiết bị đạt, kỹ thuật đạt → Chốt trình duyệt kết quả cho B mà KHÔNG cần chấm 6 nhà thầu còn lại.',
          formulaOrMetric: 'B TRÚNG THẦU (TIẾT KIỆM 75% THỜI GIAN)',
        },
      ],
      outcome:
        'Tổ chuyên gia hoàn thành báo cáo đánh giá E-HSDT chỉ trong 5 ngày làm việc (thay vì 20 ngày), chọn đúng Nhà thầu B có giá thấp nhất hợp lệ và tiết kiệm 1,2 tỷ đồng cho ngân sách.',
      commonMistake:
        'Quên kiểm tra hiệu lực bảo lãnh dự thầu (+30 ngày) như Nhà thầu A — một sơ suất hành chính nhỏ nhưng đánh mất gói thầu 15 tỷ đồng dù có giá rẻ nhất!',
      legalBasis: 'Thông tư 79/2025/TT-BTC & Điều 14 Luật Đấu thầu',
    },
  ],
  videos: [
    {
      id: 'vid-b3-01',
      title: 'Hướng dẫn chi tiết 5 bước tham dự thầu & nộp E-HSDT trên muasamcong.mof.gov.vn',
      channel: 'Hệ thống mạng đấu thầu quốc gia (Official)',
      duration: '24:30',
      topicTag: 'Nộp E-HSDT',
      description:
        'Video cầm tay chỉ việc thao tác trực tiếp trên giao diện Hệ thống mạng đấu thầu quốc gia: tìm E-TBMT, điền Webform, đính kèm tài liệu và ký số nộp thầu.',
      keyTakeaways: [
        'Cách điền bảng tiên lượng, nhập tỷ lệ giảm giá đúng chuẩn Webform.',
        'Cách đính kèm bảo lãnh dự thầu điện tử và kiểm tra dung lượng tệp.',
        'Xử lý các thông báo lỗi Agent chữ ký số phổ biến.',
      ],
      url: 'https://www.youtube.com/results?search_query=h%C6%B0%E1%BB%9Bng+d%E1%BA%ABn+n%E1%BB%99p+E-HSDT+muasamcong+th%C3%B4ng+t%C6%B0+79+2025',
      portalUrl: 'https://muasamcong.mof.gov.vn',
      portalLabel: 'Mở Hệ thống Mua sắm công',
    },
    {
      id: 'vid-b3-02',
      title: 'Phân tích điểm mới Thông tư 79/2025/TT-BTC & Cách lập E-HSMT không bị kiến nghị',
      channel: 'DauThau.info · Webinar Thực chiến',
      duration: '31:15',
      topicTag: 'Thông tư 79/2025',
      description:
        'Phân tích sâu các mẫu E-HSMT mới của Bộ Tài chính, cách áp dụng Quy trình 02 rút gọn và tránh các tiêu chí hạn chế cạnh tranh.',
      keyTakeaways: [
        'Điểm mới về đánh giá nhân sự và thiết bị chỉ ở nhà thầu xếp hạng 1.',
        'Khi nào được phép nêu nhãn hiệu vật tư trong E-HSMT.',
        'Kinh nghiệm trả lời yêu cầu làm rõ E-HSMT đúng thời hạn luật định.',
      ],
      url: 'https://www.youtube.com/results?search_query=Th%C3%B4ng+t%C6%B0+79%2F2025%2FTT-BTC+%C4%91%E1%BA%A5u+th%E1%BA%A7u+qua+m%E1%BA%A1ng',
    },
  ],
  quizQuestions: [
    {
      id: 'q-b3-1',
      bookId: 'book-03',
      chapterNumber: '01',
      difficulty: 'basic',
      question: 'Theo Thông tư 79/2025/TT-BTC, đối với gói thầu xây lắp qua mạng, việc đánh giá chi tiết nhân sự chủ chốt và thiết bị thi công chủ yếu được tinh gọn theo hướng nào?',
      options: [
        'Bãi bỏ hoàn toàn yêu cầu nhân sự và thiết bị với mọi nhà thầu.',
        'Chỉ yêu cầu đánh giá chi tiết đối với nhà thầu xếp hạng thứ nhất.',
        'Bắt buộc tổ chuyên gia đánh giá chi tiết tất cả nhà thầu nộp hồ sơ.',
        'Chỉ đánh giá sau khi đã ký hợp đồng thi công.',
      ],
      correctIndex: 1,
      explanation:
        'Một trong những cải cách nổi bật của Thông tư 79/2025/TT-BTC là chỉ đánh giá chi tiết nhân sự chủ chốt và thiết bị chủ yếu đối với nhà thầu xếp hạng thứ nhất, tiết kiệm rất nhiều thời gian xét thầu.',
      legalCitation: 'Thông tư 79/2025/TT-BTC',
    },
    {
      id: 'q-b3-2',
      bookId: 'book-03',
      chapterNumber: '02',
      difficulty: 'intermediate',
      scenarioContext: 'Nhà thầu ghi giảm giá 5% trong file PDF thư giảm giá đính kèm nhưng quên nhập con số 5% vào biểu mẫu Webform trên Hệ thống mạng đấu thầu quốc gia.',
      question: 'Tỷ lệ giảm giá 5% đó có được hệ thống tự động tính khi mở thầu không?',
      options: [
        'Có, tổ chuyên gia phải tự mở file PDF ra đọc và tính lại bằng tay.',
        'Không, đối với đấu thầu qua mạng, thông tin kê khai tại Webform (tỷ lệ giảm giá nhập trực tiếp trên hệ thống) mới là cơ sở pháp lý chính thức.',
        'Có, nếu nhà thầu gửi email bổ sung trong vòng 24 giờ sau đóng thầu.',
        'Tùy thuộc vào quyết định của chủ đầu tư.',
      ],
      correctIndex: 1,
      explanation:
        'Trong đấu thầu qua mạng, tỷ lệ giảm giá phải được nhập trực tiếp trên Webform để hệ thống tự động tính toán và công khai tại Biên bản mở thầu; file PDF đính kèm không thay thế được Webform.',
      legalCitation: 'Thông tư 79/2025/TT-BTC',
    },
    {
      id: 'q-b3-3',
      bookId: 'book-03',
      chapterNumber: '03',
      difficulty: 'basic',
      question: 'Trong Quy trình 02 (đánh giá rút gọn qua mạng), nếu nhà thầu xếp hạng thứ nhất về giá KHÔNG đạt tiêu chuẩn kỹ thuật thì tổ chuyên gia phải làm gì?',
      options: [
        'Hủy thầu ngay lập tức để đấu thầu lại.',
        'Chuyển sang đánh giá tính hợp lệ, năng lực kinh nghiệm và kỹ thuật đối với nhà thầu xếp hạng thứ hai.',
        'Cho phép nhà thầu xếp hạng nhất sửa lại biện pháp kỹ thuật.',
        'Mở thầu lại từ đầu.',
      ],
      correctIndex: 1,
      explanation:
        'Theo Quy trình 02, tổ chuyên gia đánh giá lần lượt từ nhà thầu xếp hạng thứ nhất; nếu nhà thầu này không đạt mới chuyển sang đánh giá nhà thầu xếp hạng tiếp theo.',
      legalCitation: 'Thông tư 79/2025/TT-BTC',
    },
    {
      id: 'q-b3-4',
      bookId: 'book-03',
      chapterNumber: '01',
      difficulty: 'intermediate',
      question: 'Theo quy định mới tại Thông tư 79/2025/TT-BTC, tỷ trọng điểm kỹ thuật tối đa có thể nâng lên mức nào đối với một số gói thầu đặc thù?',
      options: ['Tối đa 30%', 'Tối đa 40%', 'Tối đa 60%', 'Tối đa 90%'],
      correctIndex: 2,
      explanation:
        'Thông tư 79/2025/TT-BTC cho phép nâng tỷ trọng điểm về kỹ thuật lên tới tối đa 60% đối với một số gói thầu đặc thù theo quy định của Luật Đấu thầu nhằm ưu tiên giải pháp, công nghệ chất lượng cao.',
      legalCitation: 'Thông tư 79/2025/TT-BTC',
    },
    {
      id: 'q-b3-5',
      bookId: 'book-03',
      chapterNumber: '02',
      difficulty: 'basic',
      question: 'Nhà thầu đã ký số và nộp E-HSDT thành công trước thời điểm đóng thầu 24 giờ, sau đó phát hiện cần điều chỉnh giá chào. Nhà thầu có được phép rút và nộp lại không?',
      options: [
        'Không, đã ký số nộp rồi thì khóa vĩnh viễn.',
        'Được phép rút và nộp E-HSDT thay thế bất kỳ lúc nào trước thời điểm đóng thầu.',
        'Chỉ được phép nếu có công văn xin phép Chủ đầu tư.',
        'Phải nộp phí rút hồ sơ bằng 1% giá gói thầu.',
      ],
      correctIndex: 1,
      explanation:
        'Trước thời điểm đóng thầu, nhà thầu hoàn toàn có quyền rút, sửa đổi và nộp lại E-HSDT trên Hệ thống mạng đấu thầu quốc gia mà không cần xin phép chủ đầu tư.',
      legalCitation: 'Thông tư 79/2025/TT-BTC',
    },
  ],
  endorsements: [
    {
      role: 'KỸ SƯ ĐẤU THẦU XÂY LẮP',
      source: 'KINH NGHIỆM NỘP THẦU',
      quote:
        'Checklist 5 lỗi loại hồ sơ điện tử và nguyên tắc nộp sớm 12 giờ giúp đội ngũ dự thầu của chúng tôi đạt tỷ lệ vượt vòng hợp lệ 100% trong suốt năm 2025–2026.',
      highlightTag: 'MUASAMCONG.MOF.GOV.VN',
    },
    {
      role: 'TỔ TRƯỞNG TỔ CHUYÊN GIA',
      source: 'HIỆU SUẤT XÉT THẦU',
      quote:
        'Áp dụng Quy trình 02 kết hợp tinh gọn đánh giá nhân sự – thiết bị theo Thông tư 79/2025 giúp rút ngắn hơn nửa thời gian lập báo cáo đánh giá E-HSDT.',
      highlightTag: 'QUY TRÌNH 02',
    },
  ],
  colophon: {
    edition: 'Tập 03 · Sổ tay Đấu thầu Qua mạng v2.6',
    lastLegalSync: '17/12/2026 (Chuẩn Thông tư 79/2025/TT-BTC)',
    pageCount: 184,
    wordCount: '49.800 từ + Sơ đồ Quy trình 02',
    difficulty: 'Thực hành → Chuyên sâu',
    legalBasisList: [
      'Thông tư số 79/2025/TT-BTC ngày 04/08/2025 của Bộ Tài chính',
      'Nghị định số 214/2025/NĐ-CP về lựa chọn nhà thầu',
      'Hướng dẫn kỹ thuật Hệ thống muasamcong.mof.gov.vn',
    ],
    learningModules: [
      '3 chương thực chiến lập E-HSMT, nộp E-HSDT & chấm Quy trình 02',
      '1 case study gói xây lắp 15 tỷ có sơ đồ luồng chấm rút gọn',
      '2 video thao tác màn hình thực tế trên muasamcong.mof.gov.vn',
      '5 câu hỏi kiểm tra thực chiến kèm giải thích chi tiết',
    ],
    changelog: [
      '08/2025: Cập nhật toàn bộ mẫu biểu và quy trình mới từ Thông tư 79/2025/TT-BTC.',
      '08/2025: Chuyển dẫn chiếu cổng thông tin chính thức sang muasamcong.mof.gov.vn.',
    ],
    galleryLabels: ['Bìa bản vẽ 3D', 'Luồng Quy trình 02', 'Checklist nộp E-HSDT', 'Mẫu E-HSMT 79/2025'],
  },
};
