import type { Book } from '@domain/entities/Book';

export const BOOK_01_FOUNDATION: Book = {
  id: 'book-01',
  slug: 'khung-phap-ly-va-nguyen-tac-dau-thau',
  volumeNumber: 'TẬP 01',
  shortTitle: 'Khung Pháp Lý Đấu Thầu',
  title: 'Khung Pháp Lý & Nguyên Tắc Đấu Thầu',
  subtitle: 'Từ Luật 22/2023/QH15 đến cuộc cải cách Luật Đấu thầu 60/2026/QH16',
  editionBadge: 'Ấn bản Cập nhật 12/2026',
  editorByline: '+ Biên soạn theo Luật 22/2023 · Luật 90/2025 · Luật 60/2026 +',
  plateImageUrl: '/images/plate-01-foundation.jpg',
  description: [
    'Đấu thầu không chỉ là thủ tục hành chính mua sắm — đó là cơ chế phân bổ nguồn lực công minh bạch, cạnh tranh và hiệu quả nhất của nền kinh tế. Tuy nhiên, hệ thống pháp luật đấu thầu Việt Nam giai đoạn 2024–2027 đang trải qua những thay đổi mang tính lịch sử: từ Luật Đấu thầu 22/2023/QH15, các đạo luật sửa đổi năm 2024–2025 cho đến Luật Đấu thầu số 60/2026/QH16 vừa được Quốc hội khóa XVI thông qua ngày 21/11/2026.',
    'Tập 01 đóng vai trò bản đồ tư duy nền tảng giúp người mới bắt đầu cũng như cán bộ quản lý dự án nắm trọn cấu trúc pháp quy: khi nào bắt buộc đấu thầu, khi nào được tự chủ mua sắm, tư cách hợp lệ của nhà thầu, quy tắc bảo đảm cạnh tranh và ranh giới đỏ của 9 nhóm hành vi bị cấm.',
  ],
  aboutScope:
    'Phù hợp cho chuyên viên mua sắm mới vào nghề, ban quản lý dự án, giám đốc doanh nghiệp tham dự thầu lần đầu và cán bộ pháp chế cần hệ thống hóa lộ trình chuyển tiếp pháp luật 2026–2027.',
  theme: {
    surfaceBg: '#E2E9F0',
    surfaceFg: '#1C1B19',
    foilStops: ['#E2E9F0', '#F5DFD3', '#E4E3F4', '#CFF3EA'],
    coverBg: '#EED9CC',
    coverInk: '#1F2417',
    coverAccent: '#566434',
    spineBg: '#EAD5C8',
    spineInk: '#1F2417',
    motif: 'mountains',
  },
  legalCitations: [
    {
      code: '22/2023/QH15',
      title: 'Luật Đấu thầu (Hợp nhất sửa đổi bởi Luật 57/2024 & 90/2025)',
      article: 'Điều 1–20',
      effectiveDate: '01/01/2024',
      status: 'active',
    },
    {
      code: '214/2025/NĐ-CP',
      title: 'Nghị định quy định chi tiết thi hành Luật Đấu thầu về lựa chọn nhà thầu',
      article: 'Chương I–II',
      effectiveDate: '04/08/2025',
      status: 'active',
    },
    {
      code: '60/2026/QH16',
      title: 'Luật Đấu thầu mới (8 chương, 59 điều)',
      article: 'Toàn văn',
      effectiveDate: '01/03/2027',
      status: 'upcoming',
    },
  ],
  chapters: [
    {
      id: 'b1-c1',
      number: '01',
      title: 'Bản đồ văn bản pháp luật đấu thầu Việt Nam (2023–2027)',
      subtitle: 'Hiểu đúng thứ bậc Luật — Nghị định — Thông tư để không áp dụng nhầm văn bản hết hiệu lực',
      readingMinutes: 8,
      summary:
        'Hệ thống hóa đầy đủ 3 tầng văn bản đang điều chỉnh hoạt động đấu thầu tại thời điểm cuối năm 2026 và mốc chuyển tiếp 01/03/2027 của Luật Đấu thầu số 60/2026/QH16.',
      keyTakeaways: [
        'Tầng 1 (Luật hiện hành đến 28/02/2027): Luật Đấu thầu 22/2023/QH15 đã được sửa đổi bởi Luật 57/2024/QH15 và Luật 90/2025/QH15.',
        'Tầng 2 (Nghị định thi hành): Nghị định 214/2025/NĐ-CP thay thế Nghị định 24/2024/NĐ-CP từ 04/08/2025.',
        'Tầng 3 (Thông tư nghiệp vụ): Thông tư 79/2025/TT-BTC của Bộ Tài chính thay thế Thông tư 22/2024/TT-BKHĐT, áp dụng trên muasamcong.mof.gov.vn.',
        'Cột mốc tương lai gần: Luật Đấu thầu 60/2026/QH16 (thông qua 21/11/2026) chính thức thay thế Luật 2023 từ ngày 01/03/2027.',
      ],
      sections: [
        {
          heading: '1. Nguyên tắc tra cứu đúng thời điểm triển khai gói thầu',
          body: 'Một lỗi rất phổ biến của người mới làm thầu là trích dẫn mẫu hồ sơ hoặc hạn mức cũ (như Luật 43/2013 hoặc Nghị định 24/2024 đã hết hiệu lực). Khi thẩm định một gói thầu, bạn phải xác định ngay thời điểm phê duyệt kế hoạch lựa chọn nhà thầu và phát hành E-HSMT để đối chiếu chính xác văn bản đang có hiệu lực.',
          bulletPoints: [
            'Gói thầu triển khai năm 2026: Áp dụng Văn bản hợp nhất Luật 22/2023 (đã sửa đổi 2024–2025) + Nghị định 214/2025/NĐ-CP + Thông tư 79/2025/TT-BTC.',
            'Gói thầu triển khai từ 01/03/2027 trở đi: Áp dụng Luật Đấu thầu 60/2026/QH16 và hệ thống Nghị định, Thông tư đồng bộ mới.',
            'Riêng mua sắm của trạm y tế cấp xã theo Khoản 4 Điều 35 Luật 60/2026/QH16 có hiệu lực từ 01/07/2027.',
          ],
          callout: {
            label: 'CĂN CỨ PHÁP LÝ',
            content:
              'Từ năm 2025, chức năng quản lý nhà nước về đấu thầu thuộc Bộ Tài chính — Hệ thống mạng đấu thầu quốc gia vận hành tại tên miền muasamcong.mof.gov.vn theo Thông tư 79/2025/TT-BTC.',
            tone: 'law',
          },
        },
        {
          heading: '2. Phạm vi điều chỉnh & Quyền tự chủ mua sắm mở rộng',
          body: 'Pháp luật đấu thầu tập trung điều chỉnh các gói thầu sử dụng ngân sách nhà nước, vốn đầu tư công và dự án của cơ quan nhà nước, đơn vị sự nghiệp công lập. Điểm đột phá xuyên suốt từ Luật 90/2025 đến Luật 60/2026 là thu hẹp dần phạm vi bắt buộc để trao quyền tự chủ cho doanh nghiệp nhà nước và đơn vị sự nghiệp tự chủ tài chính.',
          bulletPoints: [
            'Doanh nghiệp nhà nước và đơn vị sự nghiệp tự chủ chi thường xuyên/đầu tư được trao không gian tự quyết định quy trình mua sắm bảo đảm công khai, minh bạch, hiệu quả kinh tế.',
            'Chủ đầu tư là trung tâm chịu trách nhiệm xuyên suốt (Luật 60/2026 chuẩn hóa thuật ngữ từ "bên mời thầu" sang "chủ đầu tư").',
          ],
        },
      ],
      legalCitations: [
        {
          code: '60/2026/QH16',
          title: 'Luật Đấu thầu mới (8 chương, 59 điều)',
          article: 'Điều 1, Điều 2, Điều 58–59',
          effectiveDate: '01/03/2027',
          status: 'upcoming',
        },
      ],
      legalDiffs: [
        {
          topic: 'Cấu trúc & Phạm vi bắt buộc áp dụng Luật',
          previousRule: 'Luật 22/2023/QH15 (10 chương, 96 điều) điều chỉnh rộng cả nhiều hoạt động mua sắm của doanh nghiệp nhà nước và đơn vị sự nghiệp.',
          currentRule: 'Luật 90/2025/QH15 & NĐ 214/2025/NĐ-CP mở rộng phân cấp, rút gọn thủ tục phê duyệt cho chủ đầu tư.',
          upcoming2027Rule: 'Luật 60/2026/QH16 tinh gọn còn 8 chương, 59 điều; thu hẹp phạm vi bắt buộc, mở rộng tối đa quyền tự chủ mua sắm cho DNNN và đơn vị sự nghiệp công lập tự chủ.',
          legalBasis: 'Luật 22/2023/QH15 → Luật 60/2026/QH16',
          practicalImpact: 'Giảm thủ tục hình thức cho đơn vị tự chủ, rút ngắn thời gian mua sắm thiết bị/công nghệ.',
        },
      ],
    },
    {
      id: 'b1-c2',
      number: '02',
      title: 'Tư cách hợp lệ & Bảo đảm cạnh tranh trong đấu thầu',
      subtitle: 'Điều kiện tiên quyết để hồ sơ dự thầu không bị loại ngay từ vòng kiểm tra hợp lệ',
      readingMinutes: 10,
      summary:
        'Phân tích 8 điều kiện tư cách hợp lệ của nhà thầu là tổ chức (Điều 5) và các ranh giới độc lập về pháp lý – tài chính giữa nhà thầu với chủ đầu tư, tư vấn lập hồ sơ (Điều 6).',
      keyTakeaways: [
        'Nhà thầu phải có tên trên Hệ thống mạng đấu thầu quốc gia trước khi phê duyệt kết quả lựa chọn nhà thầu.',
        'Hạch toán tài chính độc lập, không đang trong quá trình giải thể/phá sản, không bị cấm tham dự thầu.',
        'Nguyên tắc vàng về độc lập: Nhà thầu tham dự thầu phải độc lập về pháp lý và tài chính với chủ đầu tư và đơn vị tư vấn lập E-HSMT, đánh giá E-HSDT.',
        'Sở hữu chéo trên 30% vốn điều lệ giữa nhà thầu dự thầu và chủ đầu tư (hoặc trên 20% với nhà thầu khác cùng tham dự một gói thầu) sẽ vi phạm bảo đảm cạnh tranh.',
      ],
      sections: [
        {
          heading: '1. Kiểm tra nhanh 6 dấu hiệu tư cách hợp lệ (Checklist trước khi nộp thầu)',
          body: 'Rất nhiều doanh nghiệp chuẩn bị kỹ thuật và giá rất tốt nhưng vẫn bị loại oan vì quên duy trì trạng thái tài khoản trên Hệ thống mạng đấu thầu quốc gia hoặc sơ suất về tư cách pháp nhân.',
          bulletPoints: [
            'Có đăng ký thành lập, hoạt động do cơ quan có thẩm quyền cấp (hoặc đăng ký hợp lệ tại nước nơi nhà thầu hoạt động).',
            'Hạch toán tài chính độc lập (chi nhánh hạch toán phụ thuộc không được tự đứng tên dự thầu độc lập).',
            'Không đang trong thời gian bị cấm tham dự thầu theo quyết định có hiệu lực.',
            'Đã đăng ký và được phê duyệt trên Hệ thống mạng đấu thầu quốc gia (muasamcong.mof.gov.vn).',
            'Bảo đảm cạnh tranh theo quy định (không có quan hệ sở hữu vốn vượt ngưỡng cho phép với chủ đầu tư hoặc đối thủ cùng gói thầu).',
          ],
          callout: {
            label: 'CẢNH BÁO THỰC CHIẾN',
            content:
              'Không nộp phí duy trì tên trên Hệ thống mạng đấu thầu quốc gia đúng hạn khiến tài khoản bị tạm ngừng — đây là lỗi kỹ thuật khiến nhiều nhà thầu mất tư cách hợp lệ ngay sát giờ đóng thầu!',
            tone: 'warning',
          },
        },
      ],
      legalCitations: [
        {
          code: '22/2023/QH15',
          title: 'Luật Đấu thầu',
          article: 'Điều 5 & Điều 6',
          effectiveDate: '01/01/2024',
          status: 'active',
        },
      ],
    },
    {
      id: 'b1-c3',
      number: '03',
      title: '9 Nhóm Hành Vi Bị Cấm & Cơ Chế Giám Sát AI',
      subtitle: 'Hiểu rõ ranh giới pháp lý để bảo vệ doanh nghiệp khỏi lệnh cấm thầu 3–5 năm và rủi ro hình sự',
      readingMinutes: 9,
      summary:
        'Làm rõ các hành vi thông thầu, gian lận, cản trở, cài cắm tiêu chí hạn chế cạnh tranh, chuyển nhượng thầu trái phép và bước tiến giám sát bằng AI trên Hệ thống mạng đấu thầu quốc gia.',
      keyTakeaways: [
        'Thông thầu (dàn xếp giá, rút thầu có thỏa thuận, làm "quân xanh – quân đỏ") có thể bị cấm thầu từ 3 đến 5 năm và truy cứu trách nhiệm hình sự (Điều 222 Bộ luật Hình sự).',
        'Gian lận bao gồm cố ý cung cấp thông tin, hợp đồng tương tự, bằng cấp nhân sự không trung thực.',
        'Cài cắm điều kiện bất hợp lý trong E-HSMT nhằm ưu ái một nhà thầu cụ thể thuộc hành vi không bảo đảm công bằng, minh bạch.',
        'Luật 60/2026/QH16 đẩy mạnh ứng dụng AI phân tích dữ liệu lớn trên hệ thống để cảnh báo sớm dấu hiệu thông thầu và bất thường giá.',
      ],
      sections: [
        {
          heading: '1. Bốn hành vi bị cấm dễ mắc nhất trong thực tế',
          body: 'Trong thực tiễn thanh tra đấu thầu tại Việt Nam, 80% sai phạm rơi vào bốn nhóm hành vi sau đây:',
          bulletPoints: [
            'Gian lận hồ sơ năng lực: Kê khai nhân sự đang làm việc trùng thời gian ở dự án khác hoặc chỉnh sửa hóa đơn/biên bản nghiệm thu hợp đồng tương tự.',
            'Thông thầu: Hai công ty cùng một nhóm lợi ích nộp E-HSDT từ cùng địa chỉ IP, trùng siêu dữ liệu (metadata) file Word/Excel hoặc thỏa thuận bỏ giá cao hơn để đối tác thắng.',
            'Hạn chế cạnh tranh khi lập E-HSMT: Đưa yêu cầu giấy phép bán hàng của nhà sản xuất cho hàng hóa thông dụng hoặc yêu cầu khoảng cách địa lý vô lý.',
            'Chuyển nhượng thầu (bán thầu): Nhà thầu trúng thầu chuyển giao khối lượng vượt quá mức cho phép cho đơn vị khác ngoài danh sách nhà thầu phụ đã kê khai.',
          ],
          callout: {
            label: 'MẸO QUẢN TRỊ RỦI RO',
            content:
              'Theo Nghị định 214/2025/NĐ-CP, ngoài chế tài cấm thầu, nhà thầu bị ghi nhận vi phạm uy tín còn phải nộp bảo đảm dự thầu gấp 03 lần mức thông thường trong vòng 02 năm!',
            tone: 'tip',
          },
        },
      ],
      legalCitations: [
        {
          code: '22/2023/QH15',
          title: 'Luật Đấu thầu',
          article: 'Điều 16 (Các hành vi bị cấm)',
          effectiveDate: '01/01/2024',
          status: 'active',
        },
        {
          code: '60/2026/QH16',
          title: 'Luật Đấu thầu 2026',
          article: 'Ứng dụng AI giám sát & CSDL quốc gia về giá',
          effectiveDate: '01/03/2027',
          status: 'upcoming',
        },
      ],
    },
  ],
  caseStudies: [
    {
      id: 'cs-b1-01',
      code: 'VÍ DỤ 01 · BẢO ĐẢM CẠNH TRANH',
      title: 'Kiểm tra sở hữu chéo khi Công ty Mẹ và Công ty Con cùng quan tâm một gói thầu',
      category: 'Tư cách hợp lệ & Độc lập pháp lý',
      packageValue: '18,5 tỷ VNĐ (Xây lắp hạ tầng)',
      procurementMethod: 'Đấu thầu rộng rãi qua mạng',
      scenario:
        'Tổng Công ty A (chủ đầu tư) tổ chức đấu thầu rộng rãi gói xây lắp trạm biến áp. Công ty Cổ phần B muốn tham dự thầu. Biết rằng Tổng Công ty A đang nắm giữ 35% cổ phần tại Công ty Cổ phần B. Đồng thời, Công ty C (cũng tham dự gói thầu này) có Tổng Công ty A nắm 15% cổ phần và Công ty B nắm 25% cổ phần tại Công ty C.',
      imageUrl: '/images/case-01-bidding-desk.jpg',
      imageCaption: 'Minh họa rà soát hồ sơ pháp lý & ma trận sở hữu vốn trước khi phát hành E-HSDT.',
      diagramVariant: 'legal-hierarchy',
      steps: [
        {
          stepNumber: 'BƯỚC 01',
          label: 'Kiểm tra quan hệ giữa Nhà thầu B và Chủ đầu tư A',
          detail:
            'So sánh tỷ lệ sở hữu vốn của Chủ đầu tư A tại Nhà thầu B với ngưỡng trần 30% theo quy định bảo đảm cạnh tranh.',
          formulaOrMetric: '35% > 30% → VI PHẠM ĐỘC LẬP',
        },
        {
          stepNumber: 'BƯỚC 02',
          label: 'Kiểm tra quan hệ giữa Nhà thầu C và Chủ đầu tư A',
          detail:
            'Chủ đầu tư A chỉ nắm 15% cổ phần tại Nhà thầu C (≤ 30%), do đó quan hệ A–C không vi phạm độc lập với chủ đầu tư.',
          formulaOrMetric: '15% ≤ 30% → HỢP LỆ VỚI CĐT',
        },
        {
          stepNumber: 'BƯỚC 03',
          label: 'Kiểm tra sở hữu chéo giữa Nhà thầu B và Nhà thầu C',
          detail:
            'Hai nhà thầu cùng tham dự một gói thầu không được sở hữu trên 20% vốn của nhau. Công ty B nắm 25% tại C → nếu cả B và C cùng nộp thầu sẽ vi phạm!',
          formulaOrMetric: '25% > 20% → CHỈ C ĐƯỢC DỰ THẦU (B RÚT)',
        },
      ],
      outcome:
        'Công ty B không đủ điều kiện bảo đảm cạnh tranh (do Chủ đầu tư A nắm 35% > 30%) nên phải rút không tham dự. Công ty C (A nắm 15% ≤ 30%) hoàn toàn hợp lệ tham dự độc lập khi B không dự thầu.',
      commonMistake:
        'Nhiều doanh nghiệp chỉ kiểm tra tỷ lệ vốn với Chủ đầu tư mà quên kiểm tra sở hữu chéo (> 20%) giữa các nhà thầu trong cùng hệ sinh thái cùng nộp E-HSDT.',
      legalBasis: 'Điều 6 Luật Đấu thầu 22/2023/QH15 & Điều 2 Nghị định 214/2025/NĐ-CP',
    },
  ],
  videos: [
    {
      id: 'vid-b1-01',
      title: 'Tổng quan Luật Đấu thầu mới nhất & Những điểm thay đổi cốt lõi 2025–2027',
      channel: 'LuatVietnam · Kênh Pháp Lý Chính Thống',
      duration: '18:40',
      topicTag: 'Khung pháp lý',
      description:
        'Video phân tích trực quan hệ thống văn bản Luật Đấu thầu, Nghị định hướng dẫn thi hành và những lưu ý quan trọng cho doanh nghiệp và chủ đầu tư.',
      keyTakeaways: [
        'Sơ đồ hóa mối quan hệ giữa Luật Đấu thầu, Nghị định hướng dẫn và Thông tư của Bộ Tài chính.',
        'Phân biệt nhanh các nhóm đối tượng bắt buộc đấu thầu và nhóm được tự chủ mua sắm.',
        'Điểm mặt 9 hành vi bị cấm và chế tài cấm thầu thực tế.',
      ],
      url: 'https://www.youtube.com/results?search_query=Lu%E1%BA%ADt+%C4%90%E1%BA%A5u+th%E1%BA%A7u+m%E1%BB%9Bi+nh%E1%BA%A5t+%C4%91i%E1%BB%83m+m%E1%BB%9Bi+Vi%E1%BB%87t+Nam',
      portalUrl: 'https://muasamcong.mof.gov.vn',
      portalLabel: 'Hệ thống mạng đấu thầu quốc gia',
    },
    {
      id: 'vid-b1-02',
      title: 'Hướng dẫn đăng ký tài khoản & kiểm tra tư cách hợp lệ trên muasamcong',
      channel: 'Hệ thống mạng đấu thầu quốc gia (Official)',
      duration: '14:25',
      topicTag: 'Thực hành hệ thống',
      description:
        'Kênh chính thức hướng dẫn từng thao tác đăng ký tư cách nhà thầu, gắn chữ ký số và duy trì trạng thái hợp lệ trên Cổng Mua sắm công.',
      keyTakeaways: [
        'Cách đăng ký tài khoản Nhà thầu và phê duyệt trực tuyến.',
        'Cài đặt Agent chữ ký số và kiểm tra trạng thái hoạt động hợp lệ.',
        'Cách tra cứu danh sách nhà thầu vi phạm / bị cấm tham dự thầu.',
      ],
      url: 'https://www.youtube.com/@hethongmangauthauquocgia3550',
      portalUrl: 'https://muasamcong.mof.gov.vn',
      portalLabel: 'Truy cập muasamcong.mof.gov.vn',
    },
  ],
  quizQuestions: [
    {
      id: 'q-b1-1',
      bookId: 'book-01',
      chapterNumber: '01',
      difficulty: 'basic',
      question: 'Luật Đấu thầu số 60/2026/QH16 (được Quốc hội khóa XVI thông qua ngày 21/11/2026) chính thức có hiệu lực thi hành chung từ ngày nào?',
      options: [
        'Ngày 01/01/2027',
        'Ngày 01/03/2027',
        'Ngày 01/07/2027',
        'Ngày 01/01/2028',
      ],
      correctIndex: 1,
      explanation:
        'Luật Đấu thầu số 60/2026/QH16 gồm 8 chương, 59 điều có hiệu lực chung từ ngày 01/03/2027 (riêng Khoản 4 Điều 35 liên quan đến mua sắm của trạm y tế cấp xã có hiệu lực từ ngày 01/07/2027).',
      legalCitation: 'Luật Đấu thầu số 60/2026/QH16',
    },
    {
      id: 'q-b1-2',
      bookId: 'book-01',
      chapterNumber: '01',
      difficulty: 'basic',
      question: 'Tại thời điểm cuối năm 2026, Thông tư nào của Bộ Tài chính đang hướng dẫn trực tiếp về đấu thầu qua mạng và mẫu E-HSMT, E-HSDT?',
      options: [
        'Thông tư 08/2022/TT-BKHĐT',
        'Thông tư 06/2024/TT-BKHĐT',
        'Thông tư 79/2025/TT-BTC',
        'Thông tư 15/2019/TT-BYT',
      ],
      correctIndex: 2,
      explanation:
        'Thông tư số 79/2025/TT-BTC (ban hành ngày 04/08/2025 bởi Bộ Tài chính) đã thay thế Thông tư 22/2024/TT-BKHĐT, quy định hệ thống mẫu E-HSMT, E-HSDT và đăng tải thông tin trên muasamcong.mof.gov.vn.',
      legalCitation: 'Thông tư 79/2025/TT-BTC',
    },
    {
      id: 'q-b1-3',
      bookId: 'book-01',
      chapterNumber: '02',
      difficulty: 'intermediate',
      scenarioContext: 'Chủ đầu tư X nắm giữ 32% vốn điều lệ tại Công ty Y. Công ty Y muốn nộp E-HSDT gói xây lắp do Chủ đầu tư X tổ chức.',
      question: 'Nhận định nào sau đây là ĐÚNG về tư cách bảo đảm cạnh tranh của Công ty Y?',
      options: [
        'Hợp lệ vì Chủ đầu tư X nắm dưới 50% vốn nên không có quyền chi phối.',
        'Không hợp lệ vì nhà thầu và chủ đầu tư không được có cổ phần hoặc vốn góp trên 30% của nhau.',
        'Hợp lệ nếu Công ty Y liên danh với một nhà thầu độc lập khác.',
        'Hợp lệ nếu được Chủ đầu tư X ký văn bản cam kết công bằng.',
      ],
      correctIndex: 1,
      explanation:
        'Theo quy định bảo đảm cạnh tranh (Điều 6 Luật Đấu thầu), nhà thầu tham dự thầu phải độc lập về pháp lý và tài chính với chủ đầu tư — không được có cổ phần/vốn góp trên 30% của nhau (32% > 30% là vi phạm).',
      legalCitation: 'Điều 6 Luật Đấu thầu 22/2023/QH15',
    },
    {
      id: 'q-b1-4',
      bookId: 'book-01',
      chapterNumber: '02',
      difficulty: 'intermediate',
      question: 'Chi nhánh hạch toán phụ thuộc của một doanh nghiệp có được tự đứng tên độc lập tham dự thầu hay không?',
      options: [
        'Được phép nếu Giám đốc chi nhánh có giấy ủy quyền của Tổng Giám đốc.',
        'Không được phép, vì một trong các điều kiện tư cách hợp lệ bắt buộc là phải hạch toán tài chính độc lập.',
        'Được phép đối với gói thầu dưới 500 triệu đồng.',
        'Được phép nếu chi nhánh có mã số thuế riêng.',
      ],
      correctIndex: 1,
      explanation:
        'Theo Điều 5 Luật Đấu thầu, nhà thầu là tổ chức phải hạch toán tài chính độc lập. Chi nhánh hạch toán phụ thuộc không đáp ứng điều kiện này; công ty mẹ phải đứng tên dự thầu (và có thể ủy quyền người ký theo đúng pháp luật).',
      legalCitation: 'Khoản 1 Điều 5 Luật Đấu thầu 22/2023/QH15',
    },
    {
      id: 'q-b1-5',
      bookId: 'book-01',
      chapterNumber: '03',
      difficulty: 'advanced',
      question: 'Điểm cải cách công nghệ nổi bật nào được bổ sung trong Luật Đấu thầu 60/2026/QH16 nhằm phòng ngừa hành vi thông thầu, gian lận?',
      options: [
        'Quay lại nộp hồ sơ giấy có niêm phong sáp đối với gói thầu trên 20 tỷ.',
        'Ứng dụng AI cảnh báo sớm gian lận, thông thầu kết hợp Cơ sở dữ liệu quốc gia về giá và lịch sử thực hiện hợp đồng.',
        'Bãi bỏ hoàn toàn quy định về bảo đảm dự thầu cho mọi gói thầu.',
        'Chỉ cho phép tối đa 3 nhà thầu tham dự mỗi gói thầu rộng rãi.',
      ],
      correctIndex: 1,
      explanation:
        'Luật Đấu thầu 60/2026/QH16 đẩy mạnh chuyển đổi số toàn diện bằng cách ứng dụng trí tuệ nhân tạo (AI) giám sát, cảnh báo sớm hành vi gian lận/thông thầu và xây dựng CSDL tập trung quốc gia về giá, chất lượng hàng hóa và lịch sử hợp đồng.',
      legalCitation: 'Luật Đấu thầu 60/2026/QH16',
    },
  ],
  endorsements: [
    {
      role: 'CHUYÊN GIA PHÁP CHẾ ĐẤU THẦU',
      source: 'GÓC NHÌN THỰC HÀNH',
      quote:
        'Nắm vững tầng pháp lý và ranh giới bảo đảm cạnh tranh ngay từ đầu giúp doanh nghiệp loại bỏ 70% nguy cơ bị loại oan về tính hợp lệ trước khi tổ chuyên gia mở đến phần giá.',
      highlightTag: 'ĐIỀU 5 & ĐIỀU 6',
    },
    {
      role: 'QUẢN LÝ DỰ ÁN ĐẦU TƯ CÔNG',
      source: 'CHUYỂN TIẾP 2026 → 2027',
      quote:
        'Việc đặt song song Luật 22/2023, Nghị định 214/2025 và Luật 60/2026 giúp chủ đầu tư chủ động chuẩn bị lộ trình chuyển tiếp ngày 01/03/2027 mà không bị gián đoạn kế hoạch giải ngân.',
      highlightTag: 'LUẬT 60/2026/QH16',
    },
  ],
  colophon: {
    edition: 'Tập 01 · Ấn bản Điện tử Chuẩn hóa v2.6',
    lastLegalSync: '17/12/2026 (Đồng bộ Luật 60/2026/QH16)',
    pageCount: 142,
    wordCount: '38.400 từ + 1 sơ đồ pháp lý',
    difficulty: 'Cơ bản → Trung cấp',
    legalBasisList: [
      'Luật Đấu thầu số 22/2023/QH15 (Văn bản hợp nhất)',
      'Luật số 57/2024/QH15 & Luật số 90/2025/QH15',
      'Nghị định số 214/2025/NĐ-CP ngày 04/08/2025',
      'Thông tư số 79/2025/TT-BTC của Bộ Tài chính',
      'Luật Đấu thầu số 60/2026/QH16 (hiệu lực 01/03/2027)',
    ],
    learningModules: [
      '3 chương lý thuyết hệ thống kèm bảng đối chiếu Luật cũ – mới',
      '1 tình huống sở hữu chéo có sơ đồ minh họa trực quan',
      '2 video hướng dẫn thực tế + liên kết muasamcong.mof.gov.vn',
      '5 câu hỏi trắc nghiệm chấm điểm & giải thích điều khoản',
    ],
    changelog: [
      '12/2026: Bổ sung mốc hiệu lực 01/03/2027 và 5 điểm mới của Luật Đấu thầu 60/2026/QH16.',
      '08/2025: Cập nhật Nghị định 214/2025/NĐ-CP và Thông tư 79/2025/TT-BTC.',
      '07/2025: Đồng bộ sửa đổi phân cấp từ Luật 90/2025/QH15.',
    ],
    galleryLabels: ['Bìa & Cán gáy 3D', 'Sơ đồ thứ bậc luật', 'Minh họa tình huống', 'Checklist hợp lệ'],
  },
};
