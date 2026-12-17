import type { Book } from '@domain/entities/Book';

export const BOOK_06_SPECIALIZED_DIGITAL: Book = {
  id: 'book-06',
  slug: 'dau-thau-y-te-cntt-va-chuyen-doi-so',
  volumeNumber: 'TẬP 06',
  shortTitle: 'Y Tế, CNTT & AI 2027',
  title: 'Đấu Thầu Y Tế, CNTT & Chuyển Đổi Số 2027',
  subtitle: 'Mua sắm thuốc – thiết bị máy đặt/máy mượn, gói thầu phần mềm và kỷ nguyên giám sát AI',
  editionBadge: 'Tầm nhìn Luật 60/2026/QH16',
  editorByline: '+ Biên soạn theo TT 79/2025/TT-BTC · Luật Đấu thầu 60/2026/QH16 +',
  plateImageUrl: '/images/plate-06-digital.jpg',
  description: [
    'Y tế và Công nghệ Thông tin là hai lĩnh vực khó nhất, nhạy cảm nhất nhưng cũng chứng kiến những bước tháo gỡ mạnh mẽ nhất trong pháp luật đấu thầu Việt Nam giai đoạn 2025–2027. Từ mẫu E-HSMT riêng cho thiết bị y tế máy đặt – máy mượn trong Thông tư 79/2025/TT-BTC đến lộ trình tự chủ mua sắm của bệnh viện công lập và cơ chế xếp hạng kỹ thuật trước cho gói thầu phần mềm trong Luật 60/2026/QH16.',
    'Tập 06 đưa bạn đi trước thời cuộc: nắm trọn cơ chế mua sắm thuốc, hóa chất, vật tư xét nghiệm theo số lượng dịch vụ kỹ thuật, quy trình đặt hàng/đấu thầu phần mềm chuyển đổi số và chuẩn bị sẵn sàng cho kỷ nguyên Cơ sở dữ liệu quốc gia về giá & cảnh báo AI từ ngày 01/03/2027.',
  ],
  aboutScope:
    'Dành riêng cho ban giám đốc bệnh viện công lập, khoa dược – vật tư y tế, sở y tế, trung tâm chuyển đổi số, doanh nghiệp phần mềm và nhà cung cấp giải pháp công nghệ cao.',
  theme: {
    surfaceBg: '#DFF2EE',
    surfaceFg: '#102824',
    foilStops: ['#DFF2EE', '#E4F0FA', '#EEF3E4', '#DDE7E9'],
    coverBg: '#14332E',
    coverInk: '#A8F0D6',
    coverAccent: '#4ED4A4',
    spineBg: '#0E2622',
    spineInk: '#A8F0D6',
    motif: 'botanical',
  },
  legalCitations: [
    {
      code: '79/2025/TT-BTC',
      title: 'Thông tư 79/2025/TT-BTC',
      article: 'Mẫu E-HSMT gói thầu máy đặt, máy mượn & hóa chất xét nghiệm',
      effectiveDate: '04/08/2025',
      status: 'active',
    },
    {
      code: '60/2026/QH16',
      title: 'Luật Đấu thầu 2026',
      article: 'Xếp hạng kỹ thuật trước CNTT, AI giám sát & Khoản 4 Điều 35 (Trạm y tế xã)',
      effectiveDate: '01/03/2027',
      status: 'upcoming',
    },
    {
      code: '57/2024/QH15',
      title: 'Luật sửa đổi Luật Đấu thầu',
      article: 'Tự chủ mua sắm nhà thuốc bệnh viện công lập',
      effectiveDate: '15/01/2025',
      status: 'active',
    },
  ],
  chapters: [
    {
      id: 'b6-c1',
      number: '01',
      title: 'Đấu thầu Thuốc, Vật tư & Mô hình Máy đặt – Máy mượn trong Y tế',
      subtitle: 'Tháo gỡ hoàn toàn điểm nghẽn thiếu thuốc và hóa chất xét nghiệm tại bệnh viện công',
      readingMinutes: 11,
      summary:
        'Hệ thống hóa các cơ chế đặc thù cho ngành y tế: đấu thầu tập trung quốc gia, đàm phán giá thuốc, tự chủ mua sắm tại nhà thuốc bệnh viện, mẫu E-HSMT hóa chất theo số lượng dịch vụ kỹ thuật (máy đặt, máy mượn) và mốc hiệu lực 01/07/2027 đối với trạm y tế cấp xã.',
      keyTakeaways: [
        'Thông tư 79/2025/TT-BTC ban hành mẫu E-HSMT chuẩn cho gói thầu thiết bị y tế, hóa chất, vật tư xét nghiệm theo số lượng dịch vụ kỹ thuật (giải quyết dứt điểm vướng mắc máy đặt, máy mượn).',
        'Bệnh viện công lập được tự quyết định mua sắm thuốc bán lẻ tại nhà thuốc bệnh viện và nhiều hạng mục từ nguồn thu hợp pháp bảo đảm công khai, minh bạch.',
        'Đấu thầu tập trung quốc gia và đàm phán giá giúp giảm sâu chi phí thuốc biệt dược gốc và vật tư y tế thiết yếu.',
        'Mốc chuyển tiếp riêng tại Luật 60/2026/QH16: Khoản 4 Điều 35 về mua sắm của trạm y tế cấp xã chính thức có hiệu lực từ 01/07/2027.',
      ],
      sections: [
        {
          heading: '1. Hiểu đúng gói thầu hóa chất theo số lượng dịch vụ kỹ thuật (Máy đặt, Máy mượn)',
          body: 'Thay vì bệnh viện phải bỏ hàng chục tỷ mua đứt máy xét nghiệm rồi lại lo hết hóa chất tương thích, pháp luật cho phép nhà thầu trúng thầu cung cấp hóa chất, vật tư xét nghiệm chuyển giao quyền sử dụng máy (máy đặt/máy mượn) và thanh toán theo số lượng test/dịch vụ kỹ thuật thực tế theo mẫu E-HSMT của Thông tư 79/2025/TT-BTC.',
          callout: {
            label: 'LỘ TRÌNH Y TẾ 2027',
            content:
              'Các đơn vị y tế cơ sở cần lưu ý hai mốc hiệu lực của Luật 60/2026/QH16: 01/03/2027 (hiệu lực chung toàn Luật) và 01/07/2027 (Khoản 4 Điều 35 đối với mua sắm của trạm y tế cấp xã).',
            tone: 'law',
          },
        },
      ],
      legalCitations: [
        {
          code: '79/2025/TT-BTC',
          title: 'Thông tư 79/2025/TT-BTC',
          article: 'Mẫu E-HSMT hóa chất, vật tư xét nghiệm',
          effectiveDate: '04/08/2025',
          status: 'active',
        },
        {
          code: '60/2026/QH16',
          title: 'Luật Đấu thầu 2026',
          article: 'Khoản 4 Điều 35 (Hiệu lực 01/07/2027)',
          effectiveDate: '01/07/2027',
          status: 'upcoming',
        },
      ],
    },
    {
      id: 'b6-c2',
      number: '02',
      title: 'Đấu thầu CNTT, Phần mềm & Cơ chế Xếp hạng kỹ thuật trước 2027',
      subtitle: 'Giải bài toán định giá giải pháp số và chấm dứt "bẫy giá rẻ" trong dự án chuyển đổi số',
      readingMinutes: 10,
      summary:
        'Phân tích vì sao gói thầu phần mềm, AI, dữ liệu lớn thất bại dưới mô hình giá thấp nhất truyền thống và cách vận dụng tỷ trọng kỹ thuật 60% (TT 79/2025) kết hợp xếp hạng kỹ thuật trước (Luật 60/2026).',
      keyTakeaways: [
        'Khác với mua thép hay xi măng, hai hệ thống phần mềm cùng yêu cầu chức năng có thể chênh lệch gấp 5 lần về độ bảo mật, khả năng mở rộng và trải nghiệm người dùng.',
        'Hiện hành (2026): Tận dụng tỷ trọng điểm kỹ thuật tối đa 60% (TT 79/2025/TT-BTC) + đánh giá demo sản phẩm (POC) minh bạch.',
        'Từ 01/03/2027 (Luật 60/2026/QH16): Với gói thầu công nghệ đặc thù phức tạp, chủ đầu tư được xếp hạng theo điểm kỹ thuật trước, sau đó mở đề xuất tài chính của nhà thầu đứng đầu kỹ thuật để thương thảo hợp đồng!',
      ],
      sections: [
        {
          heading: '1. Thiết kế tiêu chuẩn kỹ thuật gói CNTT công bằng và đo lường được',
          body: 'Để tránh bị kiến nghị cài cắm tiêu chí kỹ thuật nhưng vẫn chọn được giải pháp công nghệ tốt:',
          bulletPoints: [
            'Tập trung đánh giá kiến trúc hệ thống (Clean Architecture, khả năng tích hợp API mở, tiêu chuẩn an toàn thông tin cấp độ 3+).',
            'Yêu cầu kịch bản thuyết trình/demo thực tế (Proof of Concept) có chấm điểm theo thang tiêu chí định lượng rõ ràng.',
            'Gắn tiêu chí bảo hành, chuyển giao mã nguồn và đào tạo vận hành vào hợp đồng theo kết quả đầu ra (SLA).',
          ],
          callout: {
            label: 'MẸO CHO CHỦ ĐẦU TƯ CNTT',
            content:
              'Kết hợp Hợp đồng theo kết quả đầu ra (Điều 64) với phương pháp Xếp hạng kỹ thuật trước (Luật 60/2026) là công thức vàng cho các dự án chuyển đổi số cấp bộ, tỉnh và bệnh viện thông minh.',
            tone: 'tip',
          },
        },
      ],
      legalCitations: [
        {
          code: '60/2026/QH16',
          title: 'Luật Đấu thầu 2026',
          article: 'Xếp hạng kỹ thuật trước cho gói công nghệ phức tạp',
          effectiveDate: '01/03/2027',
          status: 'upcoming',
        },
      ],
    },
    {
      id: 'b6-c3',
      number: '03',
      title: 'Kỷ nguyên AI giám sát & Cơ sở dữ liệu quốc gia về Giá và Lịch sử Nhà thầu',
      subtitle: 'Chuẩn bị năng lực dữ liệu và hồ sơ minh bạch cho hệ sinh thái đấu thầu số 2027',
      readingMinutes: 8,
      summary:
        'Cách hệ thống mạng đấu thầu quốc gia ứng dụng AI phân tích bất thường giá, phát hiện cụm thông thầu và chấm điểm lịch sử thực hiện hợp đồng của từng nhà thầu.',
      keyTakeaways: [
        'Cơ sở dữ liệu tập trung quốc gia về giá & chất lượng hàng hóa giúp chủ đầu tư lập giá gói thầu sát thực tế chỉ trong vài phút, ngăn ngừa thổi giá.',
        'Lịch sử thực hiện hợp đồng (đúng tiến độ, chất lượng nghiệm thu, vi phạm uy tín) trở thành "điểm tín dụng số" theo sát nhà thầu suốt nhiều năm.',
        'Thuật toán AI tự động đối chiếu đồ thị mạng lưới tham dự thầu để cảnh báo sớm nhóm nhà thầu có dấu hiệu dàn xếp, thông thầu.',
      ],
      sections: [
        {
          heading: '1. Doanh nghiệp cần chuẩn bị gì ngay từ cuối năm 2026?',
          body: 'Minh bạch dữ liệu và kỷ luật thực thi hợp đồng sẽ trở thành lợi thế cạnh tranh lớn nhất từ năm 2027 trở đi:',
          bulletPoints: [
            'Số hóa toàn bộ hợp đồng tương tự, biên bản nghiệm thu, hóa đơn điện tử và cập nhật chuẩn xác trên Hồ sơ năng lực.',
            'Quản trị chặt chẽ tiến độ và chất lượng thi công để tích lũy lịch sử hợp đồng hạng A trên Cơ sở dữ liệu quốc gia.',
            'Tuyệt đối tuân thủ liêm chính dự thầu: không dùng chung hạ tầng mạng/tệp tin với đối thủ để tránh cờ đỏ cảnh báo của hệ thống giám sát AI.',
          ],
          callout: {
            label: 'TẦM NHÌN 2027',
            content:
              'Trong kỷ nguyên Cơ sở dữ liệu quốc gia và AI giám sát, nhà thầu uy tín với năng lực thật và giải pháp công nghệ tốt sẽ chiến thắng dễ dàng hơn bao giờ hết.',
            tone: 'law',
          },
        },
      ],
      legalCitations: [
        {
          code: '60/2026/QH16',
          title: 'Luật Đấu thầu 2026',
          article: 'Chuyển đổi số, AI giám sát & CSDL quốc gia',
          effectiveDate: '01/03/2027',
          status: 'upcoming',
        },
      ],
    },
  ],
  caseStudies: [
    {
      id: 'cs-b6-01',
      code: 'VÍ DỤ 06 · CÔNG NGHỆ & Y TẾ SỐ 2027',
      title: 'Bệnh viện Đa khoa mua sắm Hệ thống Hồ sơ Bệnh án Điện tử (EMR) & Gói hóa chất xét nghiệm',
      category: 'Áp dụng TT 79/2025 & Cơ chế Xếp hạng kỹ thuật trước',
      packageValue: '24,0 tỷ VNĐ (Phần mềm EMR) & 18,0 tỷ VNĐ (Hóa chất máy đặt)',
      procurementMethod: 'Xếp hạng kỹ thuật trước (2027) & E-HSMT Máy đặt (TT 79/2025)',
      scenario:
        'Bệnh viện Đa khoa Tỉnh M triển khai đồng thời 2 gói thầu mũi nhọn đầu năm 2027: (1) Gói phần mềm Bệnh án điện tử tích hợp AI chẩn đoán hình ảnh trị giá 24 tỷ đòi hỏi độ ổn định 99,99% và bảo mật cấp độ 3; (2) Gói hóa chất xét nghiệm sinh hóa – miễn dịch trị giá 18 tỷ kèm yêu cầu nhà thầu đặt máy phân tích tự động trong 24 tháng.',
      imageUrl: '/images/case-02-health-digital.jpg',
      imageCaption: 'Minh họa mô hình tích hợp phòng xét nghiệm y tế hiện đại và hạ tầng máy chủ số.',
      diagramVariant: 'digital-tech-ranking',
      steps: [
        {
          stepNumber: 'GÓI 01 · EMR',
          label: 'Áp dụng Xếp hạng kỹ thuật trước theo Luật 60/2026/QH16',
          detail:
            'Tổ chuyên gia chấm độc lập 3 giải pháp phần mềm qua chấm điểm kiến trúc, bảo mật và demo POC: Hãng TechMed đạt 96/100 điểm (Hạng 1 kỹ thuật), hai hãng khác đạt 84 và 79 điểm.',
          formulaOrMetric: 'MỞ TÀI CHÍNH RIÊNG HẠNG 1 (TECHMED) ĐỂ THƯƠNG THẢO',
        },
        {
          stepNumber: 'GÓI 02 · Y TẾ',
          label: 'Dùng mẫu E-HSMT Hóa chất theo số lượng dịch vụ kỹ thuật (TT 79/2025)',
          detail:
            'Bệnh viện lập E-HSMT chuẩn Thông tư 79/2025/TT-BTC mời chào đơn giá trên từng test xét nghiệm hoàn chỉnh (đã bao gồm chi phí chuyển giao quyền sử dụng máy đặt, bảo trì và hiệu chuẩn).',
          formulaOrMetric: 'THANH TOÁN THEO SỐ TEST THỰC TẾ · MINH BẠCH',
        },
        {
          stepNumber: 'KIỂM SOÁT GIÁ',
          label: 'Đối chiếu CSDL quốc gia về giá & ký Hợp đồng kết quả đầu ra',
          detail:
            'Trước khi chốt thương thảo với TechMed, chủ đầu tư đối chiếu đơn giá bản quyền & chi phí triển khai trên CSDL quốc gia về giá, ký Hợp đồng theo kết quả đầu ra gắn SLA vận hành 99,99%.',
          formulaOrMetric: 'CHẤT LƯỢNG ĐỈNH + GIÁ HỢP LÝ + ĐÚNG LUẬT 2027',
        },
      ],
      outcome:
        'Bệnh viện sở hữu hệ thống EMR chất lượng hàng đầu mà không rơi vào bẫy phần mềm giá rẻ lỗi thời, đồng thời bảo đảm nguồn hóa chất xét nghiệm liên tục đúng quy chuẩn Thông tư 79/2025.',
      commonMistake:
        'Áp dụng phương pháp "giá thấp nhất" cho gói phần mềm bệnh viện phức tạp — dễ dẫn tới hệ thống treo nghẽn, không liên thông bảo hiểm y tế và phải đập đi xây lại.',
      legalBasis: 'Thông tư 79/2025/TT-BTC & Luật Đấu thầu 60/2026/QH16 (hiệu lực 01/03/2027)',
    },
  ],
  videos: [
    {
      id: 'vid-b6-01',
      title: 'Hướng dẫn đấu thầu thuốc, vật tư y tế & gói máy đặt – máy mượn theo quy định mới',
      channel: 'Báo Đấu thầu & Chuyên gia Y tế',
      duration: '23:15',
      topicTag: 'Đấu thầu Y tế',
      description:
        'Giải đáp toàn diện cách lập E-HSMT mua sắm hóa chất theo số lượng dịch vụ kỹ thuật và các điểm tháo gỡ cho bệnh viện công lập.',
      keyTakeaways: [
        'Cấu trúc mẫu E-HSMT thiết bị y tế, hóa chất theo Thông tư 79/2025/TT-BTC.',
        'Cách xác định giá gói thầu thiết bị y tế khi thị trường chỉ có 1–2 báo giá.',
        'Lưu ý lộ trình chuyển tiếp cho trạm y tế cấp xã (01/07/2027).',
      ],
      url: 'https://www.youtube.com/results?search_query=%C4%91%E1%BA%A5u+th%E1%BA%A7u+thu%E1%BB%91c+v%E1%BA%ADt+t%C6%B0+y+t%E1%BA%BF+m%C3%A1y+%C4%91%E1%BA%B7t+m%C3%A1y+m%C6%B0%E1%BB%A3n+m%E1%BB%9Bi+nh%E1%BA%A5t',
    },
    {
      id: 'vid-b6-02',
      title: 'Điểm đột phá của Luật Đấu thầu 60/2026/QH16 với gói thầu CNTT & Giám sát AI',
      channel: 'Pháp luật & Chuyển đổi số Việt Nam',
      duration: '19:30',
      topicTag: 'Luật 60/2026 & CNTT',
      description:
        'Phân tích sâu cơ chế xếp hạng kỹ thuật trước cho gói thầu công nghệ phức tạp và hệ sinh thái dữ liệu đấu thầu số.',
      keyTakeaways: [
        'Bản chất và điều kiện áp dụng xếp hạng kỹ thuật trước khi mở tài chính.',
        'Cách AI cảnh báo gian lận và cách doanh nghiệp giữ hồ sơ sạch dữ liệu.',
        'Chuẩn bị chuyển tiếp hệ thống quản trị mua sắm trước 01/03/2027.',
      ],
      url: 'https://www.youtube.com/results?search_query=Lu%E1%BA%ADt+%C4%90%E1%BA%A5u+th%E1%BA%A7u+2026+%C4%91i%E1%BB%83m+m%E1%BB%9Bi+c%C3%B4ng+ngh%E1%BB%87+th%C3%B4ng+tin',
      portalUrl: 'https://muasamcong.mof.gov.vn',
      portalLabel: 'Hệ thống Mua sắm công Quốc gia',
    },
  ],
  quizQuestions: [
    {
      id: 'q-b6-1',
      bookId: 'book-06',
      chapterNumber: '02',
      difficulty: 'basic',
      question: 'Theo Luật Đấu thầu 60/2026/QH16, phương pháp đánh giá đột phá nào được cho phép áp dụng với một số gói thầu công nghệ, phần mềm phức tạp?',
      options: [
        'Bốc thăm ngẫu nhiên giữa các nhà thầu đạt yêu cầu.',
        'Xếp hạng nhà thầu theo điểm kỹ thuật trước khi mở hồ sơ đề xuất tài chính để thương thảo hợp đồng.',
        'Chỉ xét giá thấp nhất bất kể chất lượng kỹ thuật.',
        'Giao trực tiếp cho nhà thầu có vốn điều lệ lớn nhất.',
      ],
      correctIndex: 1,
      explanation:
        'Luật Đấu thầu 60/2026/QH16 cho phép chủ đầu tư xếp hạng nhà thầu theo điểm kỹ thuật trước khi mở hồ sơ đề xuất tài chính để thương thảo đối với các gói thầu công nghệ đặc thù, phần mềm, dữ liệu lớn phức tạp.',
      legalCitation: 'Luật Đấu thầu 60/2026/QH16',
    },
    {
      id: 'q-b6-2',
      bookId: 'book-06',
      chapterNumber: '01',
      difficulty: 'intermediate',
      question: 'Quy định tại Khoản 4 Điều 35 Luật Đấu thầu 60/2026/QH16 liên quan đến hoạt động mua sắm của trạm y tế cấp xã chính thức có hiệu lực từ ngày nào?',
      options: ['Ngày 01/01/2027', 'Ngày 01/03/2027', 'Ngày 01/07/2027', 'Ngày 01/01/2028'],
      correctIndex: 2,
      explanation:
        'Trong khi hiệu lực chung của Luật Đấu thầu 60/2026/QH16 là từ 01/03/2027, riêng quy định tại Khoản 4 Điều 35 về mua sắm của trạm y tế cấp xã có lộ trình hiệu lực từ ngày 01/07/2027.',
      legalCitation: 'Luật Đấu thầu 60/2026/QH16',
    },
    {
      id: 'q-b6-3',
      bookId: 'book-06',
      chapterNumber: '01',
      difficulty: 'basic',
      question: 'Thông tư 79/2025/TT-BTC đã bổ sung mẫu E-HSMT riêng cho mô hình mua sắm y tế đặc thù nào sau đây?',
      options: [
        'Gói thầu thiết bị y tế, hóa chất, vật tư xét nghiệm theo số lượng dịch vụ kỹ thuật (máy đặt, máy mượn).',
        'Gói thầu xây dựng bệnh viện dã chiến ngoài nước.',
        'Gói thầu đấu giá đất bệnh viện tư nhân.',
        'Không có quy định nào về thiết bị y tế.',
      ],
      correctIndex: 0,
      explanation:
        'Thông tư 79/2025/TT-BTC quy định chi tiết mẫu E-HSMT cho gói thầu thiết bị y tế, hóa chất, vật tư xét nghiệm theo số lượng dịch vụ kỹ thuật (gói thầu máy đặt, máy mượn).',
      legalCitation: 'Thông tư 79/2025/TT-BTC',
    },
    {
      id: 'q-b6-4',
      bookId: 'book-06',
      chapterNumber: '03',
      difficulty: 'intermediate',
      question: 'Cơ sở dữ liệu tập trung quốc gia mới được xây dựng theo định hướng Luật Đấu thầu 60/2026/QH16 lưu trữ trọng tâm hai nhóm dữ liệu nào?',
      options: [
        'Chỉ lưu số điện thoại và địa chỉ trụ sở nhà thầu.',
        'Dữ liệu về giá, chất lượng hàng hóa và lịch sử thực hiện hợp đồng của nhà thầu.',
        'Chỉ lưu ảnh chụp lễ khởi công dự án.',
        'Dữ liệu bí mật kinh doanh nội bộ của từng doanh nghiệp.',
      ],
      correctIndex: 1,
      explanation:
        'Luật Đấu thầu 60/2026/QH16 định hướng xây dựng Cơ sở dữ liệu tập trung quốc gia về giá, chất lượng hàng hóa và lịch sử thực hiện hợp đồng của nhà thầu, kết hợp AI giám sát cảnh báo gian lận.',
      legalCitation: 'Luật Đấu thầu 60/2026/QH16',
    },
    {
      id: 'q-b6-5',
      bookId: 'book-06',
      chapterNumber: '02',
      difficulty: 'advanced',
      question: 'Để đo lường chất lượng vận hành (uptime 99,99%, thời gian phản hồi) trong hợp đồng cung cấp dịch vụ phần mềm chuyển đổi số, loại hợp đồng nào phù hợp nhất theo Điều 64 Luật Đấu thầu?',
      options: [
        'Hợp đồng theo tỷ lệ phần trăm',
        'Hợp đồng theo kết quả đầu ra',
        'Hợp đồng theo đơn giá điều chỉnh vật liệu xây dựng',
        'Hợp đồng chỉ định không cần nghiệm thu',
      ],
      correctIndex: 1,
      explanation:
        'Hợp đồng theo kết quả đầu ra gắn trực tiếp nghĩa vụ thanh toán với chất lượng, hiệu quả đầu ra đạt chuẩn SLA — cực kỳ thích hợp cho các gói thầu CNTT và chuyển đổi số.',
      legalCitation: 'Điều 64 Luật Đấu thầu',
    },
  ],
  endorsements: [
    {
      role: 'TRƯỞNG KHOA DƯỢC – VẬT TƯ Y TẾ',
      source: 'THỰC TIỄN BỆNH VIỆN',
      quote:
        'Mẫu E-HSMT hóa chất theo số lượng dịch vụ kỹ thuật của Thông tư 79/2025 đã cởi trói hoàn toàn cho bài toán máy đặt, máy mượn từng khiến nhiều bệnh viện bế tắc suốt nhiều năm.',
      highlightTag: 'MÁY ĐẶT · MÁY MƯỢN',
    },
    {
      role: 'GIÁM ĐỐC CHUYỂN ĐỔI SỐ',
      source: 'GÓI THẦU CÔNG NGHỆ',
      quote:
        'Xếp hạng kỹ thuật trước kết hợp Cơ sở dữ liệu quốc gia về giá giúp các cơ quan nhà nước chọn được nền tảng phần mềm tốt thực sự mà vẫn minh bạch tuyệt đối.',
      highlightTag: 'AI & CSDL GIÁ',
    },
  ],
  colophon: {
    edition: 'Tập 06 · Chuyên đề Y tế, CNTT & Chuyển đổi số 2027',
    lastLegalSync: '17/12/2026 (Đồng bộ Luật 60/2026/QH16)',
    pageCount: 158,
    wordCount: '41.600 từ + Kiến trúc xếp hạng kỹ thuật trước',
    difficulty: 'Nâng cao · Chuyên ngành',
    legalBasisList: [
      'Luật Đấu thầu 60/2026/QH16 (hiệu lực 01/03/2027 & 01/07/2027)',
      'Thông tư 79/2025/TT-BTC (Mẫu E-HSMT máy đặt, máy mượn)',
      'Luật 57/2024/QH15 (Tự chủ nhà thuốc bệnh viện công lập)',
    ],
    learningModules: [
      '3 chương chuyên sâu về Đấu thầu Y tế, CNTT và AI giám sát 2027',
      '1 case study song song EMR 24 tỷ & Hóa chất máy đặt 18 tỷ',
      '2 video chuyên đề Y tế & Chuyển đổi số Luật 60/2026',
      '5 câu hỏi trắc nghiệm chuyên sâu có giải thích chi tiết',
    ],
    changelog: [
      '12/2026: Bổ sung toàn bộ lộ trình 01/03/2027 và 01/07/2027 từ Luật 60/2026/QH16.',
      '08/2025: Cập nhật mẫu E-HSMT hóa chất, vật tư xét nghiệm từ Thông tư 79/2025/TT-BTC.',
    ],
    galleryLabels: ['Bìa thủy tinh xanh 3D', 'Luồng xếp hạng KT trước', 'Minh họa Y tế – Cloud', 'Hệ sinh thái AI 2027'],
  },
};
