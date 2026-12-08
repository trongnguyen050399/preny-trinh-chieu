/* Mẫu thuyết trình mới · THẨM MỸ VIỆN (đại diện nhóm Cân nhắc nhiều). Kết cấu theo người dùng gửi 08/12/2026:
     Preny cung cấp nhiều giải pháp tăng tỷ lệ chốt và doanh thu:
       - Tăng tỷ lệ xin SĐT: AI trả lời nhanh, kêu gọi để lại SĐT, bám đuổi khi khách im lặng (gửi 5 tin miễn phí)
       - Tăng tỷ lệ mua hàng: mỗi ngày 1 tin bám đuổi theo ý định mua (ví dụ khách chê mắc: trả góp, giảm khi thanh toán
         toàn bộ hôm nay, combo, voucher)
       - Nhắc khách quay lại · Nhắc lịch hẹn · Khảo sát sau mua · Gửi tài liệu hướng dẫn tự động · CSKH (trả lời, phân loại, khảo sát)
     Xem video hoặc bài viết · Khách hàng lớn đang dùng + giải thưởng.
   Không hứa kết quả điều trị: kết quả tùy cơ địa, bác sĩ soi da tư vấn. Tên, giá, SĐT: dữ liệu minh họa. Ảnh: Unsplash. */
(function () {
  const L = id => '../assets/img/u/' + id + '_800x800.jpg';
  const A = {
    tuVan: L('1785861001619-b263ebd4e615'), chamSoc: L('1552693673-1bf958298935'), phong: L('1787651343620-8d5303006ecb'),
    soiDa: L('1689103722266-1f2f837145e7'), massage: L('1706795033728-9232ef548a16'),
  };

  window.BAI = {
    ten: 'Thẩm mỹ viện',
    slides: [
      { loai: 'bia', eyebrow: 'Giải pháp cho thẩm mỹ viện', ebIcon: 'spark',
        title: 'Tăng <em>tỷ lệ chốt</em> và <em>doanh thu</em> cho thẩm mỹ viện',
        sub: 'Khách thẩm mỹ cân nhắc lâu, hỏi nhiều nơi. Preny giúp **xin được SĐT**, **bám đuổi đến khi khách đặt lịch** và **kéo khách quay lại**.',
        chips: [{ i: 'phone', t: 'Xin SĐT' }, { i: 'refresh', t: 'Bám đuổi' }, { i: 'cal', t: 'Nhắc lịch hẹn' }, { i: 'heart', t: 'Chăm sóc khách hàng' }],
        anh: [A.tuVan, A.soiDa, A.chamSoc],
        badge: { i: 'phone', t: 'Chị Hạnh để lại SĐT', d: 'Sau tin bám đuổi thứ 3' },
        tip: 'Giới thiệu' },

      { loai: 'luoi', eyebrow: 'Giải pháp Preny AI', ebIcon: 'spark',
        title: 'Nhiều giải pháp giúp anh chị <em>tăng tỷ lệ chốt</em>',
        sub: 'Mỗi giải pháp chạy tự động trên Messenger, Zalo, gắn với đúng dịch vụ khách quan tâm.',
        items: [
          { i: 'phone', t: 'Tăng tỷ lệ xin được SĐT', d: 'AI trả lời nhanh, kêu gọi để lại SĐT, **bám đuổi khi khách im lặng: 5 tin miễn phí**', big: true },
          { i: 'chart', t: 'Tăng tỷ lệ mua hàng', d: 'Mỗi ngày 1 tin bám đuổi, đúng ý định mua: trả góp, combo, voucher…', big: true },
          { i: 'refresh', t: 'Nhắc khách quay lại', d: 'Sau số ngày anh chị đặt, tự mời khách quay lại' },
          { i: 'cal', t: 'Nhắc lịch hẹn', d: 'Nhắc trước giờ hẹn để khách không quên' },
          { i: 'star', t: 'Khảo sát sau mua hàng', d: 'Hỏi mức hài lòng sau mỗi buổi làm' },
          { i: 'doc', t: 'Gửi tài liệu hướng dẫn', d: 'Hướng dẫn chăm sóc sau điều trị, gửi tự động' },
        ],
        tip: 'Tổng quan giải pháp' },

      { loai: 'bamDuoi', eyebrow: 'Giải pháp 1 · Tăng tỷ lệ xin được SĐT', ebIcon: 'phone',
        title: 'Khách im lặng, <em>AI vẫn bám đuổi</em>',
        y: [
          { i: 'bolt', t: 'AI trả lời nhanh', d: 'Vài giây sau tin nhắn đầu, kể cả 23h hay Chủ nhật' },
          { i: 'phone', t: 'Kêu gọi để lại SĐT', d: 'Đổi lại quyền lợi rõ ràng: bác sĩ soi da, tư vấn miễn phí' },
          { i: 'refresh', t: 'Bám đuổi khi khách im lặng', d: 'Mỗi tin một nội dung mới, không nhắc lại tin cũ', free: '5 tin miễn phí', hl: true },
        ],
        tin: [
          { luc: '15 phút', nhan: 'Tin 1 · Nhắc lại quyền lợi', m: 'Chị Hạnh ơi, chị để lại SĐT, **bác sĩ soi da miễn phí** và báo chi phí đúng tình trạng nám của chị nha.' },
          { luc: '1 ngày', nhan: 'Tin 2 · Kết quả khách thật', m: 'Em gửi chị hình khách đã làm liệu trình (khách đồng ý chia sẻ). Kết quả tùy cơ địa, bác sĩ sẽ đánh giá kỹ cho chị ạ.' },
          { luc: '2 ngày', nhan: 'Tin 3 · Giải đáp băn khoăn', m: 'Nhiều chị hỏi **làm có đau không, có phải nghỉ dưỡng không**: em gửi chị quy trình 5 bước để chị tham khảo nha.' },
          { luc: '3 ngày', nhan: 'Tin 4 · Lịch còn trống', m: 'Lịch soi da miễn phí cuối tuần này **còn 3 suất**, chị muốn em giữ 1 suất không ạ?' },
          { luc: '5 ngày', nhan: 'Tin 5 · Ưu đãi', m: 'Tháng 12 khách đặt lịch trước được **tặng 1 buổi dưỡng trắng**. Chị để lại SĐT em giữ ưu đãi cho chị nha.' },
          { luc: 'Khách trả lời', m: '“Chị Hạnh, 0912 345 678, cho chị lịch sáng thứ 7” → **AI gửi SĐT cho tư vấn viên**', win: true },
        ],
        tip: 'Xin SĐT' },

      { loai: 'yDinh', eyebrow: 'Giải pháp 2 · Tăng tỷ lệ mua hàng', ebIcon: 'chart',
        title: 'Mỗi ngày 1 tin, <em>đúng ý định mua</em> của khách',
        sub: 'AI đọc lý do khách chưa mua rồi gửi thông tin hữu ích đúng lý do đó. Ví dụ khách chê mắc:',
        khach: '“Liệu trình trị nám 9.800.000đ hơi cao, để chị suy nghĩ thêm”', the: '#CheMac',
        khac: ['#SoDau', '#ChuaTin', '#BanLich'],
        ngay: [
          { n: 'NGÀY 1', i: 'card', t: 'Chính sách trả góp', m: 'Chị có thể **trả góp qua thẻ tín dụng**, chia 6 – 12 tháng. Tư vấn viên sẽ báo chị số tiền mỗi kỳ ạ.' },
          { n: 'NGÀY 2', i: 'percent', t: 'Giảm khi thanh toán toàn bộ hôm nay', m: 'Chị thanh toán toàn bộ trong hôm nay được **giảm thêm 10%** trên giá liệu trình ạ.' },
          { n: 'NGÀY 3', i: 'layers', t: 'Mua theo combo', m: '**Combo trị nám + dưỡng trắng** rẻ hơn mua lẻ 2.000.000đ, nhiều chị chọn gói này ạ.' },
          { n: 'NGÀY 4', i: 'gift', t: 'Voucher giảm giá', m: 'Em gửi chị **voucher 500.000đ** dùng đến hết 31/12, áp dụng cho mọi liệu trình ạ 🎁' },
        ],
        note: 'Chị Hạnh trả lời sau tin ngày 3, **đặt lịch làm combo** → AI chuyển ngay cho tư vấn viên',
        tip: 'Tăng tỷ lệ mua' },

      { loai: 'haiCot', eyebrow: 'Giải pháp 3 · 4 · Nhắc lịch và kéo khách quay lại', ebIcon: 'cal',
        title: 'Khách <em>không quên lịch</em>, <em>quay lại đúng hẹn</em>',
        cot: [
          { i: 'cal', t: 'Nhắc lịch hẹn', d: 'Tự nhắc trước giờ hẹn, giảm khách quên, khách hủy phút chót.', tin: [
            { luc: 'Trước 1 ngày', m: 'Chị Hạnh ơi, **9h sáng mai** chị có lịch soi da tại cơ sở 25 Lý Thường Kiệt ạ. Chị cần đổi giờ cứ nhắn em nha.' }] },
          { i: 'refresh', t: 'Nhắc khách quay lại', d: 'Anh chị đặt **sau bao nhiêu ngày** thì nhắc, AI tự gửi đúng hẹn.', tin: [
            { luc: 'Sau 30 ngày', m: 'Đã 1 tháng từ buổi cuối liệu trình, chị ghé **tái khám, soi da miễn phí** để bác sĩ xem da mình nha chị.' }] },
        ],
        note: 'Giờ nhắc, số ngày nhắc: anh chị **tự cài theo từng dịch vụ**',
        tip: 'Nhắc lịch, quay lại' },

      { loai: 'haiCot', eyebrow: 'Giải pháp 5 · 6 · Sau khi khách làm dịch vụ', ebIcon: 'heart',
        title: 'Chăm sóc sau mua <em>tự động</em>',
        cot: [
          { i: 'doc', t: 'Gửi tài liệu hướng dẫn sử dụng', d: 'Khách làm xong là nhận ngay hướng dẫn chăm sóc tại nhà, không cần nhân viên gửi tay.', tin: [
            { luc: 'Ngay sau buổi làm', m: 'Em gửi chị hướng dẫn chăm sóc da sau laser: **tránh nắng 7 ngày**, dùng kem chống nắng mỗi sáng ạ.' }],
            tep: 'Huong-dan-cham-soc-sau-laser.pdf' },
          { i: 'star', t: 'Gửi khảo sát sau mua hàng', d: 'Đo mức hài lòng từng buổi, phát hiện sớm khách chưa vui để xử lý.', tin: [
            { luc: 'Sau 2 ngày', m: 'Chị chấm giúp em buổi làm hôm trước được mấy sao ạ? Góp ý của chị giúp bên em phục vụ tốt hơn 💜' }], sao: true },
        ],
        note: 'Khách chấm **dưới 4 sao** → báo ngay cho quản lý để gọi lại',
        tip: 'Chăm sóc sau mua' },

      { loai: 'quyTrinh', eyebrow: 'Giải pháp 7 · Chăm sóc khách hàng', ebIcon: 'heart',
        title: 'CSKH tự động: <em>trả lời, phân loại, khảo sát</em>',
        sub: 'Câu hỏi sau dịch vụ, đổi lịch, phản hồi: không tin nào bị bỏ sót.',
        nodes: [
          { i: 'bot', t: 'Tự động trả lời', d: 'Ngay lập tức, 24/7', ex: '“Da chị hơi đỏ sau buổi làm có sao không?” → AI hướng dẫn, mời liên hệ bác sĩ' },
          { i: 'tag', t: 'Phân loại khách', d: 'Gắn tag để chuyển đúng người', ex: '**#CSKH_SauDieuTri** → chuyển bác sĩ phụ trách' },
          { i: 'star', t: 'Gửi khảo sát', d: 'Sau khi hỗ trợ xong', ex: '“Vấn đề của chị đã được giải quyết chưa ạ?” ★★★★★' },
        ],
        note: 'Quản lý **xem được ngay** ca nào đang chờ, ca nào khách chưa hài lòng',
        tip: 'CSKH' },

      { loai: 'lienKet', eyebrow: 'Xem thêm', ebIcon: 'msg',
        title: 'Xem <em>video</em> hoặc <em>bài viết</em>',
        the: [
          { loai: 'VIDEO DEMO', video: true, anh: A.phong, t: 'Video demo AI cho thẩm mỹ viện', d: 'Khách nhắn từ quảng cáo, AI tư vấn, xin SĐT, bám đuổi.', link: '../bai2/index.html?kb=tham-my-vien', nut: 'Xem video' },
          { loai: 'BÀI VIẾT', anh: A.massage, t: 'Bài viết từ Preny', d: 'Kinh nghiệm dùng AI bán hàng, tăng tỷ lệ lấy SĐT.', link: 'https://preny.ai/gioi-thieu', nut: 'Đọc bài viết' },
        ],
        tip: 'Video, bài viết' },

      { loai: 'khachHang', tip: 'Khách hàng' },
      { loai: 'giaiThuong', tip: 'Giải thưởng' },
      { loai: 'ket', tip: 'Kết' },
    ],
  };
})();
