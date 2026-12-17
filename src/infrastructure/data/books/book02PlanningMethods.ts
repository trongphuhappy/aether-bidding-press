import type { Book } from '@domain/entities/Book';

export const BOOK_02_PLANNING_METHODS: Book = {
  id: 'book-02',
  slug: 'ke-hoach-va-hinh-thuc-lua-chon-nha-thau',
  volumeNumber: 'TẬP 02',
  shortTitle: 'Kế Hoạch & Hình Thức LCNT',
  title: 'Kế Hoạch & Hình Thức Lựa Chọn Nhà Thầu',
  subtitle: 'Lập KHLCNT chuẩn xác, chọn đúng 9 hình thức và nắm vững hạn mức chỉ định thầu NĐ 214/2025',
  editionBadge: 'Cập nhật NĐ 214/2025/NĐ-CP',
  editorByline: '+ Biên soạn theo Luật Đấu thầu · Khoản 4 Điều 78 NĐ 214/2025 +',
  plateImageUrl: '/images/plate-02-methods.jpg',
  description: [
    'Mọi gói thầu thành công đều bắt đầu từ một Kế hoạch lựa chọn nhà thầu (KHLCNT) được phân chia khoa học. Chọn sai hình thức đấu thầu hoặc chia nhỏ gói thầu để lách hạn mức chỉ định thầu là một trong những sai phạm nghiêm trọng nhất trong thanh tra đầu tư công.',
    'Tập 02 giải mã trực quan toàn bộ 9 hình thức lựa chọn nhà thầu, 4 phương thức đấu thầu (1 giai đoạn 1 túi, 1 giai đoạn 2 túi, 2 giai đoạn 1 túi, 2 giai đoạn 2 túi) cùng bảng hạn mức chỉ định thầu mới nhất theo Nghị định 214/2025/NĐ-CP (500 triệu – 800 triệu – 2 tỷ đồng).',
  ],
  aboutScope:
    'Thiết yếu cho chủ đầu tư, tổ thẩm định kế hoạch lựa chọn nhà thầu, phòng kế hoạch – đầu tư và các nhà thầu muốn hiểu "luật chơi" của từng hình thức chào hàng, chỉ định thầu hay đấu thầu rộng rãi.',
  theme: {
    surfaceBg: '#292432',
    surfaceFg: '#F3EAD4',
    foilStops: ['#292432', '#352B3D', '#2D343F', '#233238'],
    coverBg: '#253944',
    coverInk: '#E3C784',
    coverAccent: '#D9A84E',
    spineBg: '#1F2F38',
    spineInk: '#E3C784',
    motif: 'marbled',
    isDarkDefault: true,
  },
  legalCitations: [
    {
      code: '214/2025/NĐ-CP',
      title: 'Nghị định quy định chi tiết Luật Đấu thầu về lựa chọn nhà thầu',
      article: 'Khoản 4 Điều 78 (Hạn mức chỉ định thầu)',
      effectiveDate: '04/08/2025',
      status: 'active',
    },
    {
      code: '22/2023/QH15',
      title: 'Luật Đấu thầu (Hợp nhất 2025)',
      article: 'Điều 20–39 (Hình thức, Phương thức & KHLCNT)',
      effectiveDate: '01/01/2024',
      status: 'active',
    },
    {
      code: '79/2025/TT-BTC',
      title: 'Thông tư hướng dẫn mẫu KHLCNT & đăng tải thông tin',
      article: 'Phụ lục mẫu KHLCNT',
      effectiveDate: '04/08/2025',
      status: 'active',
    },
  ],
  chapters: [
    {
      id: 'b2-c1',
      number: '01',
      title: 'Lập Kế hoạch tổng thể & Kế hoạch lựa chọn nhà thầu (KHLCNT)',
      subtitle: '7 nội dung bắt buộc trong một gói thầu và nguyên tắc chia gói thầu không vi phạm luật',
      readingMinutes: 9,
      summary:
        'Hướng dẫn cấu trúc chuẩn của KHLCNT theo Thông tư 79/2025/TT-BTC, cách xác định giá gói thầu sát thị trường và phân biệt khi nào lập Kế hoạch tổng thể LCNT.',
      keyTakeaways: [
        'Mỗi gói thầu trong KHLCNT gồm 9 thông tin cốt lõi: Tên gói thầu, Giá gói thầu, Nguồn vốn, Hình thức LCNT, Phương thức LCNT, Thời gian tổ chức LCNT, Loại hợp đồng, Thời gian thực hiện gói thầu và Tùy chọn mua thêm (nếu có).',
        'Nghiêm cấm hành vi chia nhỏ dự án, dự toán mua sắm thành nhiều gói thầu trái quy định nhằm áp dụng chỉ định thầu hoặc hạn chế sự tham gia của nhà thầu.',
        'Luật 57/2024/QH15 cho phép thực hiện trước một số công việc chuẩn bị (lập, thẩm định E-HSMT) trước khi phê duyệt dự án để rút ngắn tiến độ.',
      ],
      sections: [
        {
          heading: '1. Nguyên tắc phân chia gói thầu hợp lý',
          body: 'Việc phân chia dự án thành các gói thầu phải căn cứ theo tính chất kỹ thuật, trình tự thực hiện, tính đồng bộ của dự án và quy mô hợp lý. Quy mô gói thầu không được quá nhỏ (gây chia cắt, nghi ngờ lách hạn mức chỉ định thầu) và cũng không được gộp quá lớn một cách phi lý (làm giảm số lượng nhà thầu đủ năng lực cạnh tranh).',
          bulletPoints: [
            'Giá gói thầu phải được tính đúng, tính đủ toàn bộ chi phí (kể cả dự phòng, thuế, phí, lệ phí) và cập nhật trong vòng 28 ngày trước ngày mở thầu nếu cần.',
            'Tùy chọn mua thêm cho phép chủ đầu tư mua thêm tối đa 30% khối lượng tương ứng của gói thầu mà không phải tổ chức đấu thầu lại nếu đã ghi rõ trong KHLCNT.',
          ],
          callout: {
            label: 'MẸO LẬP KẾ HOẠCH',
            content:
              'Sử dụng "Tùy chọn mua thêm" (tối đa 30% khối lượng) rất hiệu quả với gói thầu mua sắm hàng hóa tiêu hao, vật tư định kỳ khi nhu cầu thực tế có thể tăng trong năm.',
            tone: 'tip',
          },
        },
      ],
      legalCitations: [
        {
          code: '22/2023/QH15',
          title: 'Luật Đấu thầu',
          article: 'Điều 36–39',
          effectiveDate: '01/01/2024',
          status: 'active',
        },
      ],
    },
    {
      id: 'b2-c2',
      number: '02',
      title: '9 Hình thức LCNT & Hạn mức Chỉ định thầu theo NĐ 214/2025/NĐ-CP',
      subtitle: 'Hiểu đúng điều kiện kép của Chỉ định thầu: Đủ điều kiện Điều 23 + Nằm trong hạn mức',
      readingMinutes: 12,
      summary:
        'Phân loại rõ 9 hình thức lựa chọn nhà thầu và đặc biệt làm rõ 3 ngưỡng hạn mức chỉ định thầu mới nhất tại Khoản 4 Điều 78 Nghị định 214/2025/NĐ-CP.',
      keyTakeaways: [
        'Đấu thầu rộng rãi là hình thức ưu tiên mặc định — không hạn chế số lượng nhà thầu tham dự.',
        'Hạn mức chỉ định thầu (Khoản 4 Điều 78 NĐ 214/2025/NĐ-CP): ≤ 500 triệu (dự toán mua sắm không hình thành dự án); ≤ 800 triệu (tư vấn thuộc dự án); ≤ 2 tỷ (phi tư vấn, hàng hóa, xây lắp, hỗn hợp thuộc dự án).',
        'Cảnh báo quan trọng: Hạn mức giá chỉ là điều kiện cần — gói thầu đồng thời phải thuộc các trường hợp được phép chỉ định thầu tại Điều 23 Luật Đấu thầu.',
        'Chào hàng cạnh tranh áp dụng cho gói thầu hàng hóa thông dụng, dịch vụ phi tư vấn, xây lắp đơn giản có thiết kế bản vẽ thi công được duyệt (hạn mức ≤ 5 tỷ đồng).',
      ],
      sections: [
        {
          heading: '1. So sánh 4 hình thức phổ biến nhất trên thị trường',
          body: 'Hơn 90% gói thầu hàng ngày tại Việt Nam sử dụng một trong bốn hình thức sau:',
          bulletPoints: [
            'Đấu thầu rộng rãi: Không giới hạn số nhà thầu, minh bạch nhất, bắt buộc qua mạng theo lộ trình Thông tư 79/2025/TT-BTC.',
            'Chào hàng cạnh tranh: Quy trình nhanh gọn hơn đấu thầu rộng rãi, dành cho gói hàng hóa sẵn có trên thị trường, xây lắp đơn giản (≤ 5 tỷ).',
            'Chỉ định thầu (thông thường / rút gọn): Áp dụng cho gói thầu cấp bách, bí mật nhà nước, khắc phục thiên tai hoặc trong hạn mức 500tr / 800tr / 2 tỷ theo Khoản 4 Điều 78 NĐ 214/2025.',
            'Mua sắm trực tiếp & Chào giá trực tuyến: Cho phép mua lại hàng hóa tương tự trong thời hạn quy định hoặc đấu giá ngược trực tuyến trên muasamcong.mof.gov.vn.',
          ],
          callout: {
            label: 'ĐIỂM MỚI NĐ 214/2025/NĐ-CP',
            content:
              'Hạn mức chỉ định thầu đã được nâng mạnh so với Nghị định 24/2024 trước đây (từ 100tr/300tr/500tr/1 tỷ lên mốc mới: ≤ 500 triệu dự toán mua sắm, ≤ 800 triệu tư vấn dự án và ≤ 2 tỷ xây lắp/hàng hóa/phi tư vấn thuộc dự án).',
            tone: 'law',
          },
        },
      ],
      legalCitations: [
        {
          code: '214/2025/NĐ-CP',
          title: 'Nghị định 214/2025/NĐ-CP',
          article: 'Khoản 4 Điều 78',
          effectiveDate: '04/08/2025',
          status: 'active',
        },
      ],
      legalDiffs: [
        {
          topic: 'Hạn mức giá gói thầu áp dụng Chỉ định thầu',
          previousRule: 'NĐ 24/2024/NĐ-CP cũ: Dự toán mua sắm ≤ 100–300 triệu; Tư vấn dự án ≤ 500 triệu; Xây lắp/Hàng hóa dự án ≤ 1 tỷ.',
          currentRule: 'Khoản 4 Điều 78 NĐ 214/2025/NĐ-CP: Dự toán mua sắm không hình thành dự án ≤ 500 triệu; Tư vấn dự án ≤ 800 triệu; Phi tư vấn/Hàng hóa/Xây lắp/Hỗn hợp thuộc dự án ≤ 2 tỷ.',
          upcoming2027Rule: 'Luật 60/2026/QH16 tinh chỉnh danh mục hình thức LCNT (bổ sung linh hoạt cơ chế đặt hàng và trao Chính phủ điều chỉnh hạn mức kịp thời).',
          legalBasis: 'Khoản 4 Điều 78 NĐ 214/2025/NĐ-CP',
          practicalImpact: 'Giảm mạnh gánh nặng thủ tục đấu thầu phức tạp cho các gói mua sắm quy mô nhỏ và vừa.',
        },
      ],
    },
    {
      id: 'b2-c3',
      number: '03',
      title: '4 Phương thức lựa chọn nhà thầu (1 túi vs. 2 túi hồ sơ)',
      subtitle: 'Khi nào mở giá ngay cùng lúc và khi nào bắt buộc tách riêng túi kỹ thuật – túi tài chính',
      readingMinutes: 8,
      summary:
        'Hiểu bản chất phương thức 1 giai đoạn 1 túi hồ sơ, 1 giai đoạn 2 túi hồ sơ và phương thức 2 giai đoạn cho các siêu dự án công nghệ phức tạp.',
      keyTakeaways: [
        '1 giai đoạn 1 túi hồ sơ: Nhà thầu nộp 1 bộ hồ sơ chung (cả kỹ thuật & giá); mở thầu 1 lần duy nhất — phổ biến nhất cho xây lắp, hàng hóa, phi tư vấn.',
        '1 giai đoạn 2 túi hồ sơ: Bắt buộc với đấu thầu rộng rãi/hạn chế gói dịch vụ tư vấn, hoặc gói hàng hóa/xây lắp đòi hỏi kỹ thuật cao; mở và chấm túi kỹ thuật trước, chỉ nhà thầu đạt kỹ thuật mới được mở túi tài chính.',
        '2 giai đoạn (1 túi / 2 túi): Áp dụng cho gói thầu quy mô lớn, phức tạp mà chủ đầu tư chưa xác định chính xác toàn bộ yêu cầu kỹ thuật ngay từ đầu.',
      ],
      sections: [
        {
          heading: '1. Vì sao gói thầu tư vấn dùng 1 giai đoạn 2 túi hồ sơ?',
          body: 'Với dịch vụ tư vấn (như tư vấn thiết kế cầu dây văng, tư vấn chuyển đổi số chiến lược), nếu tổ chuyên gia nhìn thấy giá dự thầu rẻ ngay từ đầu có thể bị thiên lệch tâm lý khi chấm điểm sáng tạo kỹ thuật. Tách 2 túi hồ sơ bảo đảm chỉ những phương án kỹ thuật vượt ngưỡng chất lượng mới bước vào vòng so sánh giá.',
          callout: {
            label: 'GỢI NHỚ NHANH',
            content:
              'Hàng hóa thông dụng / Xây lắp tiêu chuẩn → 1GĐ-1T. Dịch vụ tư vấn / Kỹ thuật cao → 1GĐ-2T. Chưa chốt được giải pháp kỹ thuật ban đầu → 2 giai đoạn.',
            tone: 'tip',
          },
        },
      ],
      legalCitations: [
        {
          code: '22/2023/QH15',
          title: 'Luật Đấu thầu',
          article: 'Điều 30–33',
          effectiveDate: '01/01/2024',
          status: 'active',
        },
      ],
    },
  ],
  caseStudies: [
    {
      id: 'cs-b2-01',
      code: 'VÍ DỤ 02 · HẠN MỨC CHỈ ĐỊNH THẦU',
      title: 'Phân loại hình thức lựa chọn nhà thầu cho 3 gói thầu tại một Ban Quản lý Dự án',
      category: 'Áp dụng Khoản 4 Điều 78 NĐ 214/2025/NĐ-CP',
      packageValue: '420 triệu · 750 triệu · 3,8 tỷ VNĐ',
      procurementMethod: 'Chỉ định thầu rút gọn vs. Chào hàng cạnh tranh',
      scenario:
        'Ban QLDA Đầu tư Xây dựng tỉnh K triển khai 3 gói thầu trong Quý IV/2026: (A) Gói mua máy in & thiết bị văn phòng từ dự toán chi thường xuyên (không hình thành dự án) giá 420 triệu; (B) Gói tư vấn thẩm tra thiết kế thuộc dự án trường học giá 750 triệu; (C) Gói xây lắp hàng rào và sân trường đơn giản có bản vẽ thi công được duyệt giá 3,8 tỷ.',
      imageUrl: '/images/plate-02-methods.jpg',
      imageCaption: 'So sánh trực quan 3 ngưỡng hạn mức chỉ định thầu và chào hàng cạnh tranh.',
      diagramVariant: 'direct-contract-thresholds',
      steps: [
        {
          stepNumber: 'GÓI A',
          label: 'Mua thiết bị văn phòng 420 triệu (Dự toán mua sắm)',
          detail:
            'Thuộc dự toán mua sắm không hình thành dự án. So sánh với hạn mức trần 500 triệu tại Khoản 4 Điều 78 NĐ 214/2025/NĐ-CP.',
          formulaOrMetric: '420tr ≤ 500tr → ĐỦ HẠN MỨC CHỈ ĐỊNH THẦU',
        },
        {
          stepNumber: 'GÓI B',
          label: 'Tư vấn thẩm tra 750 triệu (Thuộc dự án đầu tư)',
          detail:
            'Thuộc nhóm dịch vụ tư vấn trong dự án đầu tư. So sánh với hạn mức trần 800 triệu theo NĐ 214/2025/NĐ-CP.',
          formulaOrMetric: '750tr ≤ 800tr → ĐỦ HẠN MỨC CHỈ ĐỊNH THẦU',
        },
        {
          stepNumber: 'GÓI C',
          label: 'Xây lắp sân trường 3,8 tỷ (Thuộc dự án đầu tư)',
          detail:
            'Vượt hạn mức chỉ định thầu xây lắp (2 tỷ), nhưng nằm trong ngưỡng ≤ 5 tỷ và có thiết kế bản vẽ thi công được duyệt.',
          formulaOrMetric: '2 tỷ < 3,8 tỷ ≤ 5 tỷ → CHÀO HÀNG CẠNH TRANH (1GĐ-1T)',
        },
      ],
      outcome:
        'Gói A và Gói B đáp ứng hạn mức chỉ định thầu (nếu thỏa điều kiện Điều 23). Gói C KHÔNG được chia đôi thành 2 gói 1,9 tỷ để chỉ định thầu mà phải áp dụng Chào hàng cạnh tranh hoặc Đấu thầu rộng rãi qua mạng (1 giai đoạn 1 túi hồ sơ).',
      commonMistake:
        'Tự ý tách Gói C (3,8 tỷ) thành Gói C1 (1,9 tỷ làm sân) và Gói C2 (1,9 tỷ làm hàng rào) để né đấu thầu — đây là hành vi chia nhỏ gói thầu bị nghiêm cấm tại Điều 16!',
      legalBasis: 'Điều 16, Điều 23, Điều 24 Luật Đấu thầu & Khoản 4 Điều 78 Nghị định 214/2025/NĐ-CP',
    },
  ],
  videos: [
    {
      id: 'vid-b2-01',
      title: 'Hướng dẫn lập và đăng tải Kế hoạch lựa chọn nhà thầu (KHLCNT) trên Hệ thống mới',
      channel: 'Hệ thống mạng đấu thầu quốc gia (Official)',
      duration: '16:15',
      topicTag: 'KHLCNT',
      description:
        'Thao tác thực tế nhập liệu từng trường thông tin KHLCNT, phê duyệt và công khai trên muasamcong.mof.gov.vn theo mẫu Thông tư mới.',
      keyTakeaways: [
        'Cách nhập nguồn vốn, thời gian tổ chức LCNT và tùy chọn mua thêm.',
        'Quy tắc thời hạn đăng tải KHLCNT trong vòng 05 ngày làm việc kể từ ngày phê duyệt.',
        'Cách điều chỉnh KHLCNT khi thay đổi giá gói thầu hoặc hình thức LCNT.',
      ],
      url: 'https://www.youtube.com/results?search_query=h%C6%B0%E1%BB%9Bng+d%E1%BA%ABn+%C4%91%C4%83ng+t%E1%BA%A3i+k%E1%BA%BF+ho%E1%BA%A1ch+l%E1%BB%B1a+ch%E1%BB%8Dn+nh%C3%A0+th%E1%BA%A7u+muasamcong',
      portalUrl: 'https://muasamcong.mof.gov.vn',
      portalLabel: 'Cổng đăng tải KHLCNT',
    },
    {
      id: 'vid-b2-02',
      title: 'Phân biệt Chỉ định thầu, Chào hàng cạnh tranh & Hạn mức mới theo NĐ 214/2025',
      channel: 'DauThau.info · Chuyên sâu nghiệp vụ',
      duration: '22:10',
      topicTag: 'Hình thức LCNT',
      description:
        'Giải đáp các câu hỏi thực tế về hạn mức chỉ định thầu mới và cách lựa chọn hình thức đấu thầu tiết kiệm thời gian mà vẫn tuyệt đối đúng luật.',
      keyTakeaways: [
        'So sánh trực diện hạn mức NĐ 24/2024 cũ và NĐ 214/2025/NĐ-CP mới.',
        'Điều kiện áp dụng quy trình chỉ định thầu rút gọn.',
        'Ranh giới hợp pháp giữa tách gói kỹ thuật và hành vi chia nhỏ gói thầu.',
      ],
      url: 'https://www.youtube.com/@DauThauinfo',
    },
  ],
  quizQuestions: [
    {
      id: 'q-b2-1',
      bookId: 'book-02',
      chapterNumber: '02',
      difficulty: 'basic',
      question: 'Theo Khoản 4 Điều 78 Nghị định 214/2025/NĐ-CP, hạn mức chỉ định thầu đối với gói thầu thuộc dự toán mua sắm không hình thành dự án là bao nhiêu?',
      options: [
        'Không quá 100 triệu đồng',
        'Không quá 300 triệu đồng',
        'Không quá 500 triệu đồng',
        'Không quá 1 tỷ đồng',
      ],
      correctIndex: 2,
      explanation:
        'Khoản 4 Điều 78 Nghị định 214/2025/NĐ-CP quy định hạn mức chỉ định thầu đối với gói thầu thuộc dự toán mua sắm không hình thành dự án là không quá 500 triệu đồng.',
      legalCitation: 'Khoản 4 Điều 78 NĐ 214/2025/NĐ-CP',
    },
    {
      id: 'q-b2-2',
      bookId: 'book-02',
      chapterNumber: '02',
      difficulty: 'basic',
      question: 'Hạn mức chỉ định thầu đối với gói thầu xây lắp, mua sắm hàng hóa thuộc dự án đầu tư theo Nghị định 214/2025/NĐ-CP là bao nhiêu?',
      options: [
        'Không quá 800 triệu đồng',
        'Không quá 1 tỷ đồng',
        'Không quá 2 tỷ đồng',
        'Không quá 5 tỷ đồng',
      ],
      correctIndex: 2,
      explanation:
        'Theo Khoản 4 Điều 78 Nghị định 214/2025/NĐ-CP: Gói thầu dịch vụ tư vấn thuộc dự án ≤ 800 triệu; gói thầu phi tư vấn, hàng hóa, xây lắp, hỗn hợp thuộc dự án ≤ 2 tỷ đồng.',
      legalCitation: 'Khoản 4 Điều 78 NĐ 214/2025/NĐ-CP',
    },
    {
      id: 'q-b2-3',
      bookId: 'book-02',
      chapterNumber: '02',
      difficulty: 'intermediate',
      scenarioContext: 'Một gói thầu tư vấn khảo sát thuộc dự án đầu tư có giá 780 triệu đồng.',
      question: 'Kết luận nào dưới đây là CHÍNH XÁC nhất?',
      options: [
        'Mặc nhiên được chỉ định thầu chỉ cần giá ≤ 800 triệu đồng, không cần điều kiện gì khác.',
        'Đáp ứng điều kiện về hạn mức (≤ 800 triệu), nhưng vẫn phải đáp ứng các điều kiện áp dụng chỉ định thầu theo Điều 23 Luật Đấu thầu.',
        'Bắt buộc phải đấu thầu rộng rãi vì gói tư vấn không bao giờ được chỉ định thầu.',
        'Phải áp dụng chào hàng cạnh tranh.',
      ],
      correctIndex: 1,
      explanation:
        'Nằm trong hạn mức (≤ 800 triệu với tư vấn dự án) mới là điều kiện về giá trị; chủ đầu tư vẫn phải bảo đảm gói thầu thuộc các trường hợp được phép chỉ định thầu theo Điều 23 Luật Đấu thầu và tuân thủ quy trình phê duyệt KHLCNT.',
      legalCitation: 'Điều 23 Luật Đấu thầu & Khoản 4 Điều 78 NĐ 214/2025/NĐ-CP',
    },
    {
      id: 'q-b2-4',
      bookId: 'book-02',
      chapterNumber: '03',
      difficulty: 'intermediate',
      question: 'Phương thức "Một giai đoạn hai túi hồ sơ" thường được áp dụng cho loại gói thầu nào sau đây?',
      options: [
        'Đấu thầu rộng rãi gói thầu cung cấp dịch vụ tư vấn.',
        'Gói thầu chỉ định thầu rút gọn dưới 500 triệu.',
        'Gói thầu chào hàng cạnh tranh mua văn phòng phẩm.',
        'Gói thầu tự thực hiện.',
      ],
      correctIndex: 0,
      explanation:
        'Đấu thầu rộng rãi, đấu thầu hạn chế đối với gói thầu cung cấp dịch vụ tư vấn áp dụng phương thức 1 giai đoạn 2 túi hồ sơ nhằm đánh giá độc lập chất lượng kỹ thuật trước khi mở đề xuất tài chính.',
      legalCitation: 'Điều 31 Luật Đấu thầu 22/2023/QH15',
    },
    {
      id: 'q-b2-5',
      bookId: 'book-02',
      chapterNumber: '01',
      difficulty: 'advanced',
      question: 'Khối lượng tối đa được phép áp dụng "Tùy chọn mua thêm" trong kế hoạch lựa chọn nhà thầu là bao nhiêu phần trăm khối lượng tương ứng của gói thầu?',
      options: ['Tối đa 10%', 'Tối đa 20%', 'Tối đa 30%', 'Tối đa 50%'],
      correctIndex: 2,
      explanation:
        'Tùy chọn mua thêm cho phép chủ đầu tư mua thêm khối lượng hàng hóa, dịch vụ tương tự không vượt quá 30% khối lượng tương ứng trong hợp đồng ban đầu nếu đã được phê duyệt trong KHLCNT.',
      legalCitation: 'Điều 39 Luật Đấu thầu 22/2023/QH15',
    },
  ],
  endorsements: [
    {
      role: 'TRƯỞNG PHÒNG KẾ HOẠCH ĐẦU TƯ',
      source: 'KINH NGHIỆM THẨM ĐỊNH',
      quote:
        'Bảng đối chiếu hạn mức 500 triệu – 800 triệu – 2 tỷ theo Nghị định 214/2025 cùng nguyên tắc không chia nhỏ gói thầu là kim chỉ nam mọi cán bộ kế hoạch cần đặt trên bàn làm việc.',
      highlightTag: 'KHOẢN 4 ĐIỀU 78',
    },
    {
      role: 'TƯ VẤN QUẢN LÝ DỰ ÁN',
      source: 'CHIẾN LƯỢC PHÂN GÓI',
      quote:
        'Phân biệt sắc nét giữa 1 giai đoạn 1 túi và 1 giai đoạn 2 túi giúp chủ đầu tư bảo vệ chất lượng tư vấn và tránh cảnh chọn phải phương án rẻ nhưng kém khả thi.',
      highlightTag: 'PHƯƠNG THỨC LCNT',
    },
  ],
  colophon: {
    edition: 'Tập 02 · Ấn bản Chuyên đề Kế hoạch & Hình thức',
    lastLegalSync: '17/12/2026 (Đồng bộ NĐ 214/2025/NĐ-CP)',
    pageCount: 168,
    wordCount: '44.200 từ + Biểu đồ hạn mức',
    difficulty: 'Cơ bản → Chuyên sâu',
    legalBasisList: [
      'Luật Đấu thầu 22/2023/QH15 (Điều 20–39)',
      'Nghị định 214/2025/NĐ-CP (Khoản 4 Điều 78)',
      'Thông tư 79/2025/TT-BTC (Mẫu lập KHLCNT)',
      'Luật Đấu thầu 60/2026/QH16 (Lộ trình hình thức mới)',
    ],
    learningModules: [
      '3 chương giải mã KHLCNT, 9 hình thức và 4 phương thức LCNT',
      '1 tình huống phân loại 3 gói thầu thực tế có biểu đồ hạn mức',
      '2 video hướng dẫn trực tiếp trên Hệ thống mạng đấu thầu',
      '5 câu hỏi trắc nghiệm chuyên sâu kèm giải thích điều khoản',
    ],
    changelog: [
      '08/2025: Cập nhật đầy đủ 3 mốc hạn mức chỉ định thầu mới (500tr/800tr/2 tỷ) theo NĐ 214/2025.',
      '01/2025: Cập nhật cơ chế làm trước một số bước chuẩn bị thầu theo Luật 57/2024.',
    ],
    galleryLabels: ['Bìa cẩm thạch 3D', 'Biểu đồ hạn mức NĐ 214', 'Ma trận 4 phương thức', 'Tình huống phân gói'],
  },
};
