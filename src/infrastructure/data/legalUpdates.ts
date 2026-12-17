import type { LegalUpdate } from '@domain/entities/LegalUpdate';

export const LEGAL_UPDATES_DATA: LegalUpdate[] = [
  {
    id: 'luat-60-2026-qh16',
    documentNumber: '60/2026/QH16',
    shortName: 'Luật Đấu thầu 2026',
    fullTitle: 'Luật Đấu thầu số 60/2026/QH16 của Quốc hội khóa XVI',
    documentType: 'Luật',
    issuingAuthority: 'Quốc hội nước CHXHCN Việt Nam',
    issuedDate: '2026-11-21',
    effectiveDate: '2027-03-01',
    status: 'upcoming',
    replacesOrAmends: 'Thay thế Luật Đấu thầu 22/2023/QH15 và các luật sửa đổi 2024–2025',
    summary:
      'Gồm 8 chương, 59 điều — cuộc tái cấu trúc toàn diện nhằm thu hẹp phạm vi bắt buộc, mở rộng tối đa quyền tự chủ mua sắm của doanh nghiệp nhà nước và đơn vị sự nghiệp công lập tự chủ, đồng thời đưa cơ chế xếp hạng kỹ thuật trước và giám sát AI vào đấu thầu.',
    keyChanges: [
      'Cho phép xếp hạng nhà thầu theo điểm kỹ thuật trước khi mở đề xuất tài chính với gói thầu công nghệ, phần mềm, dữ liệu lớn phức tạp.',
      'Thu hẹp phạm vi áp dụng bắt buộc, tăng quyền tự chủ và tự quyết định mua sắm cho đơn vị sự nghiệp công lập tự chủ và doanh nghiệp nhà nước.',
      'Chuẩn hóa xuyên suốt khái niệm "Chủ đầu tư", tinh giản vai trò trung gian và làm rõ căn cứ hủy thầu.',
      'Ứng dụng AI cảnh báo sớm gian lận, thông thầu và xây dựng Cơ sở dữ liệu quốc gia về giá & lịch sử thực hiện hợp đồng.',
      'Lộ trình riêng: Khoản 4 Điều 35 về mua sắm của trạm y tế cấp xã có hiệu lực từ 01/07/2027.',
    ],
    relatedBookSlugs: [
      'khung-phap-ly-va-nguyen-tac-dau-thau',
      'danh-gia-ehsdt-gia-va-ky-thuat',
      'dau-thau-y-te-cntt-va-chuyen-doi-so',
    ],
    officialReferenceUrl: 'https://muasamcong.mof.gov.vn',
  },
  {
    id: 'tt-79-2025-tt-btc',
    documentNumber: '79/2025/TT-BTC',
    shortName: 'Thông tư 79/2025/TT-BTC',
    fullTitle:
      'Thông tư số 79/2025/TT-BTC hướng dẫn cung cấp, đăng tải thông tin về đấu thầu và mẫu hồ sơ đấu thầu trên Hệ thống mạng đấu thầu quốc gia',
    documentType: 'Thông tư',
    issuingAuthority: 'Bộ Tài chính',
    issuedDate: '2025-08-04',
    effectiveDate: '2025-08-04',
    status: 'active',
    replacesOrAmends: 'Thay thế Thông tư 22/2024/TT-BKHĐT',
    summary:
      'Văn bản nghiệp vụ cốt lõi hiện hành hướng dẫn lập E-HSMT, nộp và đánh giá E-HSDT trên Hệ thống mạng đấu thầu quốc gia (muasamcong.mof.gov.vn), bao gồm các mẫu gói thầu hàng hóa, xây lắp, tư vấn, phi tư vấn, EPC và thiết bị y tế máy đặt/máy mượn.',
    keyChanges: [
      'Tinh gọn đánh giá nhân sự chủ chốt và thiết bị thi công chủ yếu: chỉ kiểm tra chi tiết đối với nhà thầu xếp hạng thứ nhất.',
      'Cho phép nâng tỷ trọng điểm kỹ thuật tối đa lên đến 60% đối với gói thầu đặc thù yêu cầu chất lượng công nghệ cao.',
      'Cho phép nêu nhãn hiệu đối với nguyên nhiên vật liệu, vật tư đầu vào trong một số trường hợp đặc thù để bảo đảm tương thích kỹ thuật.',
      'Chuẩn hóa Quy trình 02 (đánh giá rút gọn) giúp rút ngắn đáng kể thời gian chấm E-HSDT phương thức 1 giai đoạn 1 túi hồ sơ.',
      'Bổ sung mẫu E-HSMT cho gói thầu thiết bị y tế, hóa chất, vật tư xét nghiệm theo số lượng dịch vụ kỹ thuật (máy đặt, máy mượn).',
    ],
    relatedBookSlugs: [
      'lap-ehsmt-va-dau-thau-qua-mang',
      'danh-gia-ehsdt-gia-va-ky-thuat',
      'dau-thau-y-te-cntt-va-chuyen-doi-so',
    ],
    officialReferenceUrl: 'https://muasamcong.mof.gov.vn',
  },
  {
    id: 'nd-214-2025-nd-cp',
    documentNumber: '214/2025/NĐ-CP',
    shortName: 'Nghị định 214/2025/NĐ-CP',
    fullTitle:
      'Nghị định số 214/2025/NĐ-CP quy định chi tiết một số điều và biện pháp thi hành Luật Đấu thầu về lựa chọn nhà thầu',
    documentType: 'Nghị định',
    issuingAuthority: 'Chính phủ nước CHXHCN Việt Nam',
    issuedDate: '2025-08-04',
    effectiveDate: '2025-08-04',
    status: 'active',
    replacesOrAmends: 'Thay thế Nghị định 24/2024/NĐ-CP',
    summary:
      'Nghị định hướng dẫn thi hành trực tiếp quy trình lựa chọn nhà thầu, điều chỉnh nâng hạn mức chỉ định thầu, siết chặt uy tín nhà thầu qua cơ chế bảo đảm dự thầu gấp 3 lần và tháo gỡ thủ tục xử lý tình huống.',
    keyChanges: [
      'Hạn mức chỉ định thầu (Khoản 4 Điều 78): ≤ 500 triệu (dự toán mua sắm không hình thành dự án), ≤ 800 triệu (tư vấn thuộc dự án), ≤ 2 tỷ (phi tư vấn, hàng hóa, xây lắp, hỗn hợp thuộc dự án).',
      'Siết chặt kỷ luật uy tín: nhà thầu vi phạm uy tín trong 02 năm phải nộp bảo đảm dự thầu gấp 03 lần mức thông thường.',
      'Bảo đảm dự thầu giữ khung 1%–3% giá gói thầu; hiệu lực = hiệu lực HSDT + 30 ngày; hoàn trả tối đa 14 ngày cho nhà thầu không trúng.',
      'Mở rộng linh hoạt xử lý tình huống khi giá dự thầu vượt giá gói thầu hoặc chỉ có duy nhất 01 nhà thầu nộp hồ sơ.',
    ],
    relatedBookSlugs: [
      'ke-hoach-va-hinh-thuc-lua-chon-nha-thau',
      'danh-gia-ehsdt-gia-va-ky-thuat',
      'hop-dong-thanh-quyet-toan-va-xu-ly-tinh-huong',
    ],
    officialReferenceUrl: 'https://vanban.chinhphu.vn',
  },
  {
    id: 'luat-90-2025-qh15',
    documentNumber: '90/2025/QH15',
    shortName: 'Luật 90/2025/QH15',
    fullTitle:
      'Luật sửa đổi, bổ sung một số điều của Luật Đấu thầu, Luật Đầu tư theo phương thức PPP, Luật Đầu tư công và các luật liên quan',
    documentType: 'Luật',
    issuingAuthority: 'Quốc hội nước CHXHCN Việt Nam',
    issuedDate: '2025-06-25',
    effectiveDate: '2025-07-01',
    status: 'active',
    replacesOrAmends: 'Sửa đổi, bổ sung Luật Đấu thầu 22/2023/QH15',
    summary:
      'Đẩy mạnh phân cấp, đơn giản hóa thủ tục đầu tư công và đấu thầu, trao thêm quyền chủ động cho chủ đầu tư trong phê duyệt kế hoạch lựa chọn nhà thầu và tổ chức thực hiện.',
    keyChanges: [
      'Phân cấp mạnh hơn thẩm quyền quyết định và phê duyệt trong chuỗi đấu thầu.',
      'Đơn giản hóa quy trình đấu thầu đối với các dự án trọng điểm, khoa học công nghệ và đổi mới sáng tạo.',
      'Đồng bộ hóa giữa Luật Đấu thầu với Luật Đầu tư công và Luật Quản lý, sử dụng tài sản công.',
    ],
    relatedBookSlugs: [
      'khung-phap-ly-va-nguyen-tac-dau-thau',
      'ke-hoach-va-hinh-thuc-lua-chon-nha-thau',
    ],
    officialReferenceUrl: 'https://vanban.chinhphu.vn',
  },
  {
    id: 'luat-57-2024-qh15',
    documentNumber: '57/2024/QH15',
    shortName: 'Luật 57/2024/QH15',
    fullTitle:
      'Luật sửa đổi, bổ sung một số điều của Luật Quy hoạch, Luật Đầu tư, Luật PPP và Luật Đấu thầu',
    documentType: 'Luật',
    issuingAuthority: 'Quốc hội nước CHXHCN Việt Nam',
    issuedDate: '2024-11-29',
    effectiveDate: '2025-01-15',
    status: 'active',
    replacesOrAmends: 'Sửa đổi, bổ sung một số điều của Luật Đấu thầu 22/2023/QH15',
    summary:
      'Cho phép thực hiện trước một số hoạt động chuẩn bị đấu thầu khi chưa có quyết định phê duyệt dự án, đồng thời mở rộng trường hợp chỉ định thầu và rút ngắn thời gian chuẩn bị đầu tư.',
    keyChanges: [
      'Cho phép lập, thẩm định, phê duyệt HSMT và tổ chức lựa chọn nhà thầu trước đối với một số gói thầu cần triển khai sớm.',
      'Tháo gỡ vướng mắc về mua sắm thuốc bán lẻ tại nhà thuốc bệnh viện công lập.',
      'Điều chỉnh quy định áp dụng hình thức lựa chọn nhà thầu trong trường hợp đặc biệt.',
    ],
    relatedBookSlugs: [
      'khung-phap-ly-va-nguyen-tac-dau-thau',
      'dau-thau-y-te-cntt-va-chuyen-doi-so',
    ],
    officialReferenceUrl: 'https://vanban.chinhphu.vn',
  },
  {
    id: 'luat-22-2023-qh15',
    documentNumber: '22/2023/QH15',
    shortName: 'Luật Đấu thầu 2023',
    fullTitle: 'Luật Đấu thầu số 22/2023/QH15 (Văn bản hợp nhất nền tảng hiện hành)',
    documentType: 'Luật',
    issuingAuthority: 'Quốc hội nước CHXHCN Việt Nam',
    issuedDate: '2023-06-23',
    effectiveDate: '2024-01-01',
    status: 'amended',
    replacesOrAmends: 'Thay thế Luật Đấu thầu 43/2013/QH13; được sửa đổi bởi Luật 57/2024 & 90/2025',
    summary:
      'Đạo luật nền tảng đang có hiệu lực đến hết 28/02/2027 (trước khi Luật 60/2026/QH16 có hiệu lực), định hình khung pháp lý chuẩn về hành vi bị cấm, bảo đảm cạnh tranh, 8 loại hợp đồng và đấu thầu qua mạng toàn trình.',
    keyChanges: [
      'Hoàn thiện 9 nhóm hành vi bị cấm tại Điều 16 (thông thầu, gian lận, cản trở, không bảo đảm công bằng minh bạch...).',
      'Bổ sung 4 loại hợp đồng mới nâng tổng số lên 8 loại hợp đồng trong đấu thầu.',
      'Đẩy mạnh mua sắm trực tuyến, chào giá trực tuyến và danh mục mua sắm tập trung quốc gia.',
    ],
    relatedBookSlugs: [
      'khung-phap-ly-va-nguyen-tac-dau-thau',
      'hop-dong-thanh-quyet-toan-va-xu-ly-tinh-huong',
    ],
    officialReferenceUrl: 'https://vanban.chinhphu.vn',
  },
];
