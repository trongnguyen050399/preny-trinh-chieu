/* Mẫu thuyết trình mới · THẨM MỸ VIỆN (đại diện nhóm Cân nhắc nhiều / ngành cần tư vấn).
   Dựng lại 09/12/2026 theo file PDF người dùng gửi "Bài thuyết trình 2 - AI Agent giúp tăng tỉ lệ chốt đơn và doanh số" (6 trang):
     1. Bìa · 2. Hơn 30.000 khách hàng · 3. 4 giai đoạn phễu · 4. Gửi sự kiện mua hàng lên Facebook · 5. Các giải pháp · 6. Demo thực tế.
   Chữ "Soft follow-up", "Nuôi dưỡng" trong PDF đổi thành "bám đuổi" (quy ước chữ của deck).
   Nút "Vào demo thực tế" mở trang quản lý khách hàng Preny để người thuyết trình chuyển trang nói tiếp. */
(function () {
  window.BAI = {
    ten: 'Thẩm mỹ viện',
    slides: [
      { loai: 'bia', eyebrow: 'Preny AI&nbsp;&nbsp;·&nbsp;&nbsp;Giải pháp cho ngành cần tư vấn', title: 'AI Agent giúp tăng tỉ lệ<br>chốt đơn và doanh số',
        chips: ['Tăng lead', 'Chốt', 'Mua lại'], muiTen: true,
        linhVuc: { t: 'Dành cho lĩnh vực cần tư vấn bán hàng',
          ds: ['Thẩm mỹ', 'Spa', 'Bất động sản', 'Xe hơi', 'Khóa học', 'Du học', 'Xây dựng', 'Thi bằng lái xe', 'Kế toán', 'Tài chính', 'Cưới hỏi', 'Sản phẩm giá trị cao'] },
        tip: 'Bìa' },

      { loai: 'khachHang', tip: 'Khách hàng' },

      { loai: 'phieu', title: '4 giai đoạn marketing phễu', sub: 'Từ khách tiềm năng đến khách hàng quay lại', tip: 'Phễu 4 giai đoạn',
        giaiDoan: [
          { i: 'mega', t: 'Thu hút', en: 'Lead generation', muc: 'Tăng lead',
            y: ['Tự động tư vấn, xin thông tin', 'Gửi 5 tin nhắn bám đuổi khi khách im lặng'], chan: 'Quảng cáo → Tin nhắn → SĐT' },
          { i: 'heartHand', t: 'Nuôi dưỡng', en: 'Lead nurture', muc: 'Tăng chốt bán',
            y: ['Tin bám đuổi gửi trên Facebook và Zalo', 'Nhắc lịch sự kiện'], chan: 'Tư vấn · Demo · Bám đuổi' },
          { i: 'hands', t: 'Chốt bán', en: 'Sales', muc: 'Chốt đơn',
            y: ['Sales tư vấn và chốt đơn', 'AI tạo đơn nháp, phân loại khách hàng'], chan: 'Tư vấn → Demo → Chốt đơn' },
          { i: 'refresh', t: 'Mua lại', en: 'Resell', muc: 'Tăng doanh số bán lại',
            y: ['Nhắc quay lại mua hàng', 'Gửi khảo sát', 'Gửi hướng dẫn'], chan: 'Chăm sóc · Gia hạn · Nâng cấp' },
        ],
        thanh: 'Tối ưu quảng cáo tin nhắn Facebook trên cả 4 giai đoạn' },

      { loai: 'vongLap', title: 'Gửi sự kiện mua hàng lên Facebook', sub: 'Tối ưu quảng cáo bằng dữ liệu đơn hàng thật', tip: 'Sự kiện Facebook',
        trai: { t: 'Mỗi đơn chốt được gửi thành sự kiện mua hàng về Facebook', d: 'Giúp quảng cáo tìm đúng người mua.', pill: 'Meta Ads · Conversions API' },
        buoc: [
          { i: 'mega', t: 'Khách nhắn tin từ quảng cáo Facebook' }, { i: 'bot', t: 'AI tư vấn và chốt đơn trong hội thoại' },
          { i: 'send', t: 'Gửi dữ liệu đơn hàng về Meta Ads qua Conversions API' }, { i: 'target', t: 'Quảng cáo tìm đúng người mua' }],
        giua: 'Vòng lặp tối ưu liên tục' },

      { loai: 'giaiPhap', title: 'Các giải pháp của Preny', sub: 'Bộ giải pháp AI giúp tăng tỷ lệ chốt và doanh thu', tip: 'Giải pháp',
        items: [
          { i: 'bot', t: 'AI chatbot tư vấn', d: 'Tăng lead – lấy yêu cầu khách hàng' },
          { i: 'clock', t: '5 tin bám đuổi', d: 'Khi khách im lặng' },
          { i: 'listCheck', t: 'Phân loại khách hàng', d: 'Theo L1 – L5' },
          { i: 'chats', t: 'Bám đuổi theo ý định', d: 'Tự động gửi tin theo ý định mua hàng của khách' },
          { i: 'users', t: 'Mini CRM', d: 'Miễn phí' },
          { i: 'target', t: 'Tool remarketing', d: 'ZBS và FMM' },
          { i: 'cal', t: 'Nhắc lịch hẹn', d: 'Nhắc khách đến lịch hẹn' },
          { i: 'refresh', t: 'Nhắc mua lại', d: 'Tự động nhắc khách quay lại mua hàng' },
          { i: 'phone', t: 'CSKH', d: 'Tự động trả lời, phân loại, gửi khảo sát' },
        ] },

      { loai: 'demo', title: 'Demo thực tế AI bán hàng',
        sub: 'Đào tạo AI chốt sales như một sales chuyên nghiệp – rồi\ntest ngay cách AI trả lời.',
        buoc: ['Chọn 1 tình huống, VD: khách hỏi giá', 'Đào tạo AI trong mục Hướng dẫn của bot', 'Test thử cách AI trả lời'],
        link: 'https://app.preny.ai/quan-ly/khach-hang?page=1', tip: 'Demo thực tế' },
    ],
  };
})();
