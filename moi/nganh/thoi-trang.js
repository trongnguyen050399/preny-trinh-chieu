/* Mẫu thuyết trình mới · THỜI TRANG (đại diện nhóm Thương mại điện tử). Kết cấu theo người dùng gửi 08/12/2026:
     1. Giới thiệu: Preny là AI agent tự động hoàn toàn bán hàng + CSKH: khách nhắn tin → AI kiểm tra tồn kho → AI tư vấn
        → chốt đơn → gửi đơn vị vận chuyển → gửi sự kiện mua hàng lên Facebook để tối ưu quảng cáo.
     2. CSKH: AI trả lời khách → gửi số CSKH → phân loại bằng tag CSKH → gửi khảo sát sau khi hoàn tất.
     3. Mời xem video (YouTube VS2RZ9TFh3k, từ giây 11).
     4. Khách hàng lớn đang dùng + giải thưởng.
   Tên shop, khách, SĐT, giá, mã đơn: dữ liệu minh họa. Ảnh: Unsplash (đã tải về assets/img/u). */
(function () {
  const L = id => '../assets/img/u/' + id + '_800x800.jpg';
  const A = {
    poloDen: L('1625910513399-c9fcba54338c'), kaki: L('1473966968600-fa801b869a1a'), poloTrang: L('1671438118097-479e63198629'),
    poloXam: L('1586363090844-099253d6a1cb'), vay: L('1522218296581-1244648997fb'),
  };

  window.BAI = {
    ten: 'Thời trang',
    slides: [
      { loai: 'bia', eyebrow: 'Giải pháp cho ngành thời trang', ebIcon: 'spark',
        title: 'AI agent tự động <em>hoàn toàn</em> bán hàng và chăm sóc khách hàng',
        sub: 'Từ lúc khách nhắn tin đến khi **đơn được gửi đi** và **báo về Facebook** để tối ưu quảng cáo. Nhân viên chỉ còn đóng gói.',
        chips: [{ i: 'box', t: 'Kiểm tra tồn kho' }, { i: 'cart', t: 'Chốt đơn' }, { i: 'truck', t: 'Gửi vận chuyển' }, { i: 'heart', t: 'Chăm sóc khách hàng' }],
        anh: [A.poloDen, A.vay, A.kaki],
        badge: { i: 'bolt', t: 'Đơn #SM24118 đã tạo', d: 'Preny AI · 2 phút sau tin nhắn đầu' },
        tip: 'Giới thiệu' },

      { loai: 'quyTrinh', eyebrow: 'Quy trình bán hàng tự động', ebIcon: 'bot',
        title: 'Một đơn hàng chạy <em>từ đầu đến cuối</em> không cần nhân viên',
        sub: 'Mỗi bước AI tự làm, anh chị bấm để xem lần lượt.',
        nodes: [
          { i: 'msg', t: 'Khách nhắn tin', d: 'Từ quảng cáo, fanpage, bình luận', ex: '“Áo polo đen còn size L không shop?”' },
          { i: 'box', t: 'AI kiểm tra tồn kho', d: 'Đúng mẫu, màu, size', ex: 'Polo đen · L: **còn 4 áo**' },
          { i: 'bot', t: 'AI tư vấn', d: 'Size theo số đo, chất liệu, đổi trả', ex: '1m72 – 68kg → **size L**' },
          { i: 'cart', t: 'Chốt đơn', d: 'Xin tên, SĐT, địa chỉ, gửi tin xác nhận', ex: 'Đơn **#SM24118** · 279.000đ' },
          { i: 'truck', t: 'Gửi đơn vị vận chuyển', d: 'Tự tạo vận đơn', ex: 'Mã vận đơn **VD58210473**' },
          { i: 'fb', t: 'Gửi sự kiện mua hàng lên Facebook', d: 'Facebook học đúng người mua', ex: '**Purchase** 279.000đ → tối ưu quảng cáo', hl: true },
        ],
        note: 'Quảng cáo càng chạy càng **tìm đúng người mua**, chi phí mỗi đơn giảm dần',
        tip: 'Quy trình bán hàng' },

      { loai: 'chat', eyebrow: 'Ví dụ thực tế', ebIcon: 'msg',
        title: 'Khách hỏi áo lúc 23h, <em>sáng ra đã có đơn</em>',
        shop: { ten: 'Thời Trang Smart', vt: 'TS' },
        buoc: [
          { i: 'msg', t: 'Khách nhắn tin', d: 'Gửi ảnh mẫu từ quảng cáo', tin: [
            { sep: '23:14 · Khách nhắn từ quảng cáo Facebook' }, { anh: A.poloDen, cap: 'Áo Polo Cotton Classic' }, { kh: 'Áo này còn size L không shop?' }] },
          { i: 'box', t: 'AI kiểm tra tồn kho', d: 'Trả lời đúng mẫu, đúng size còn hàng', tin: [
            { ai: 'Dạ **size L màu đen còn 4 áo** ạ 🥰 Áo **Polo Cotton Classic** giá **279.000đ**, freeship. Anh cao, nặng bao nhiêu để em chọn size chuẩn nha?', meta: '⚡ Trả lời sau 2 giây · đã kiểm tra kho' }] },
          { i: 'bot', t: 'AI tư vấn', d: 'Size, chất liệu, chính sách đổi', tin: [
            { kh: '1m72, 68kg. Vải có nóng không em?' },
            { ai: 'Anh mặc **size L** vừa đẹp ạ. Áo **cotton cá sấu 100%**, thấm hút tốt, shop **đổi size miễn phí 7 ngày**. Anh cho em xin **tên, SĐT, địa chỉ** để lên đơn nha.' }] },
          { i: 'cart', t: 'Chốt đơn, gửi vận chuyển', d: 'Tạo đơn, tạo vận đơn, báo Facebook', tin: [
            { kh: 'Trần Minh, 0901 234 567, 456 Cao Thắng, Q.3, TP.HCM' },
            { the: { tag: '✓ PRENY AI ĐÃ XỬ LÝ', dong: ['Tạo đơn **#SM24118** · 279.000đ', 'Gửi đơn vị vận chuyển · **VD58210473**', 'Gửi sự kiện **Purchase** lên Facebook'] } }] },
        ],
        tip: 'Ví dụ chat' },

      { loai: 'quyTrinh', eyebrow: 'Chăm sóc khách hàng tự động', ebIcon: 'heart',
        title: 'Khách cần hỗ trợ, <em>AI lo trọn vòng</em>',
        sub: 'Hỏi đơn, đổi size, khiếu nại: AI trả lời trước, chuyển đúng người, đo mức hài lòng sau cùng.',
        nodes: [
          { i: 'bot', t: 'AI trả lời khách', d: 'Ngay lập tức, cả đêm và cuối tuần', ex: '“Áo bị lỗi đường may, đổi giúp mình” → AI xin lỗi, hướng dẫn đổi' },
          { i: 'phone', t: 'Gửi số chăm sóc khách hàng', d: 'Ca cần người thật xử lý', ex: 'Hotline CSKH: **0909 123 456** (8h – 21h)' },
          { i: 'tag', t: 'Phân loại bằng tag CSKH', d: 'Biết ngay khách cần gì', ex: '**#CSKH_DoiHang** · #CSKH_GiaoHang · #CSKH_KhieuNai' },
          { i: 'star', t: 'Gửi khảo sát sau khi hoàn tất', d: 'Đo mức hài lòng từng lần hỗ trợ', ex: '“Anh chấm mấy sao cho lần hỗ trợ này?” ★★★★★' },
        ],
        note: 'Không sót tin khách nào, chủ shop **xem được ngay** ca nào đang chờ xử lý',
        tip: 'Chăm sóc khách hàng' },

      { loai: 'video', eyebrow: 'Xem Preny hoạt động', ebIcon: 'msg', title: 'Mời anh chị xem <em>video</em>', yt: 'VS2RZ9TFh3k', batDau: 11, tip: 'Video' },
      { loai: 'khachHang', tip: 'Khách hàng' },
      { loai: 'giaiThuong', tip: 'Giải thưởng' },
      { loai: 'ket', tip: 'Kết' },
    ],
  };
})();
