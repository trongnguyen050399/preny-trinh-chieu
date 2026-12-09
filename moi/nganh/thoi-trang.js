/* Mẫu thuyết trình mới · THỜI TRANG (đại diện nhóm Thương mại điện tử).
   Dựng lại 09/12/2026 theo file PDF người dùng gửi "Bài thuyết trình 1 - TMĐT" (5 trang):
     1. Bìa · 2. Hơn 30.000 khách hàng · 3. AI Agent tự động bán hàng và CSKH · 4. Video demo · 5. Trải nghiệm demo thực tế.
   Nút "Vào demo thực tế" mở trang video Bài 2 của ngành thời trang (bai2/?kb=yame). */
(function () {
  window.BAI = {
    ten: 'Thời trang',
    slides: [
      { loai: 'bia', eyebrow: 'Preny AI&nbsp;&nbsp;·&nbsp;&nbsp;Thương mại điện tử', title: 'Giải pháp AI Agent tự động<br>hóa bán hàng TMĐT',
        chips: ['Tự động hóa', 'Tăng doanh số', 'Giảm chi phí'], tip: 'Bìa' },

      { loai: 'khachHang', tip: 'Khách hàng' },

      { loai: 'haiLuong', title: 'AI Agent tự động bán hàng và CSKH', tip: 'Bán hàng + CSKH',
        luong: [
          { i: 'cart', t: 'Tự động hóa bán hàng', buoc: [
            { i: 'msg', t: 'Khách nhắn tin' }, { i: 'boxSearch', t: 'AI kiểm tra hàng tồn kho' }, { i: 'bot', t: 'AI tư vấn' },
            { i: 'badge', t: 'Chốt đơn' }, { i: 'truck', t: 'Gửi đơn vị vận chuyển' }, { i: 'fb', t: 'Gửi sự kiện mua hàng lên Facebook' }] },
          { i: 'chats', t: 'Tự động hóa chăm sóc khách hàng', buoc: [
            { i: 'bot', t: 'AI trả lời khách' }, { i: 'phone', t: 'Gửi số chăm sóc khách hàng' },
            { i: 'tag', t: 'Phân loại bằng tag CSKH' }, { i: 'clip', t: 'Gửi khảo sát sau khi hoàn tất CSKH' }] },
        ] },

      { loai: 'video', title: 'Demo: Preny AI vận hành thực tế', yt: 'VS2RZ9TFh3k', batDau: 11, tip: 'Video' },

      { loai: 'demo', title: 'Trải nghiệm demo thực tế',
        sub: 'Anh/chị nhắn tin như một khách hàng – Preny AI tư vấn,\nkiểm tra tồn kho và chốt đơn ngay trong hội thoại.',
        buoc: ['Chọn sản phẩm mẫu đã chuẩn bị sẵn', 'Nhắn tin hỏi mua như một khách hàng', 'Xem AI tư vấn và chốt đơn'],
        link: '../bai2/index.html?kb=yame', tip: 'Demo thực tế' },
    ],
  };
})();
