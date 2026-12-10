/* Kịch bản: ĐÁ PHONG THỦY (hốc thạch anh tím để bàn, vật phẩm trang trí, quà tặng; fanpage chạy quảng cáo) — BẢN TRÌNH CHIẾU, nhóm THƯƠNG MẠI ĐIỆN TỬ.
   Làm 10/12/2026 theo yêu cầu "kinh doanh đá phong thủy có page có chạy quảng cáo" (kèm link fanpage của khách).
   Danh mục theo trang của khách: hốc thạch anh, bi cầu, tượng Phật, đá khổng tước, vật phẩm trưng bày, quà tân gia, quà biếu.
   Trang khách chỉ ghi giá 1 mẫu cao cấp, còn lại "Liên hệ", nên sản phẩm và giá ở đây là minh họa.
   Khác với ngành Đá quý (da-quy-tc, mặt dây chuyền): ngành này bán đá bày bàn, quà tặng, có 2 size và lo vỡ khi gửi xa.
   Mạch ngắn trên slide: anh Dũng hỏi giá hốc thạch anh tím, gửi Đà Nẵng có vỡ không → AI báo 2 size, cách đóng hàng, hỏi lấy size nào
     → khách lấy size lớn 2.650.000đ → xin SĐT + địa chỉ → lên đơn → chăm sóc sau bán: quả cầu thạch anh hồng, vòng tay, trụ thạch anh.
   Theo quy tắc 25/11/2026: AI chỉ báo giá, gửi ảnh, hỏi khách lấy loại nào, xin SĐT + địa chỉ; không check khách cũ/mới, không tự tính số lượng.
   Chuyện mệnh, tài lộc: AI chỉ nói "theo quan niệm phong thủy", không hứa phát tài.
   Slide "AI không trả lời bừa": AI sai hứa "đá tự nhiên không bao giờ phai màu"; thực tế thạch anh tím để nắng gắt lâu ngày bị nhạt màu.
   Tên shop (Đá Phong Thủy Thiên Phúc), khách, SĐT, địa chỉ: dữ liệu minh họa. Ảnh: Unsplash, ảnh thật, không chữ, không nhãn hiệu. */
(function () {
  const L = id => 'assets/img/u/' + id + '_800x800.jpg';
  const IMG = {
    'hoc-tim': '1630189174104-b6ddd0c885be',     // hốc thạch anh tím nguyên khối (ảnh quảng cáo)
    'hoc-vien': '1679395283817-39f56e249ea6',    // viền hốc thạch anh tím, vân mã não
    'cum-nghieng': '1616087423194-a12fbacb3951', // lát cụm thạch anh tím nhìn nghiêng
    'cum-tim': '1643787158001-e31302634246',     // cụm thạch anh tím nền trắng
    'cum-nhat': '1626470408813-f0059745d58b',    // cụm thạch anh tím nhạt
    'tay-cam': '1579206593127-8ccc44dc661c',     // hai tay nâng hốc thạch anh tím
    'can-canh': '1609216970211-cc9814865e93',    // cận cảnh tinh thể tím
    'cum-sang': '1548357194-9e1aace4e94d',       // cụm thạch anh tím dưới nắng
    'cau-hong': '1660911703450-adf2d67b4659',    // quả cầu thạch anh hồng
    'bo-cau': '1660911866937-9399bf71af1e',      // nhiều quả cầu đá
    'ke-da': '1768569446032-c4879ed52963',       // góc bày đá: trụ, quả cầu, cụm
    'cau-trong': '1601674957874-1284f5996fea',   // quả cầu trong suốt
    'di-lac': '1788067598674-cacaf17b6e1d',      // tượng Di Lặc đá trắng
    'di-lac-xanh': '1616158235578-11cf1f427f0f', // tượng Di Lặc xanh ngọc
    'khong-tuoc': '1534882974931-c092f1562251',  // đá khổng tước
    'tru-tim': '1586658066617-501acf76eafc',     // trụ thạch anh tím
    'vong-tim': '1743127671067-62af70aa67c2',    // vòng tay thạch anh tím
    'vong-khoi': '1632670549675-952dca613fe6',   // vòng tay thạch anh khói
    'hoc-xanh': '1667680468347-a2911303a6b4',    // hốc tinh thể xanh
    'hop-qua': '1704727591509-14afa99f3410',     // hộp quà kèm thiệp
  };

  window.KICH_BAN = {
    logo: 'https://preny.ai/images/logo.svg',
    shop: { name: 'Đá Phong Thủy Thiên Phúc', initials: 'TP' },
    headline: { pre: 'Hệ thống AI chatbot giúp tăng trung bình', em: '55% tỷ lệ chốt đơn' },
    sub: 'Khách bấm quảng cáo hỏi giá đá phong thủy: AI trả lời ngay, gửi ảnh, chốt đơn, bám đuổi, lên đơn và chăm sóc khách.',
    cta: 'Dùng thử miễn phí tại **preny.ai**\nHotline **0389 647 778**',

    images: Object.fromEntries(Object.entries(IMG).map(([k, id]) => [k, L(id)])),

    deck: {
      demoDoc: {
        khach: 'Dũng',
        sanPham: 'Hốc thạch anh tím để bàn',
        binhLuan: 'Hốc đá này giá sao shop?',
        post: {
          tieuDe: 'HỐC THẠCH ANH TÍM ĐỂ BÀN 💜',
          dong: ['Size 2–3kg 1.450K · size 4–5kg 2.650K', 'Đá tự nhiên, không nhuộm màu', 'Tặng đế gỗ, đóng thùng gỗ, vỡ đổi cục mới', 'Miễn phí ship toàn quốc'],
          anh: ['hoc-tim', 'cum-tim', 'can-canh', 'tay-cam'],
        },
      },
      dashboard: [
        { ten: 'Hốc thạch anh tím <span class="grad">để bàn</span>', den: '19/08/2026', khach: 38, tyLe: 0.55 },
        { ten: 'Quả cầu <span class="grad">thạch anh hồng</span>', den: '23/09/2026', khach: 31, tyLe: 0.58 },
        { ten: 'Vòng tay <span class="grad">thạch anh tím</span>', den: '28/10/2026', khach: 27, tyLe: 0.56 },
      ],
      chatbot: {
        chat: [
          { ref: { img: L(IMG['hoc-tim']), ten: 'Hốc thạch anh tím để bàn' } },
          { kh: 'Hốc đá này giá sao shop? ship Đà Nẵng có vỡ ko' },
          { ai: 'Dạ hốc thạch anh tím tự nhiên: **size 2–3kg 1.450.000đ**, **size 4–5kg 2.650.000đ**, tặng đế gỗ, miễn phí ship ạ. Hàng quấn xốp, đóng **thùng gỗ**, vỡ là **đổi cục mới**. Anh lấy **size nào** ạ?', meta: '⚡ Preny AI trả lời sau 2 giây' },
          { kh: 'lấy size lớn' },
          { ai: 'Dạ em ghi **1 hốc thạch anh tím size 4–5kg**, **2.650.000đ**, tặng đế gỗ, miễn phí ship ạ. Anh gửi em SĐT, địa chỉ để em lên đơn nha.' },
          { kh: 'Dũng, 0936 517 284, 45 Trần Phú, P. Hải Châu, Đà Nẵng' },
          { ai: 'Dạ em lên đơn, đóng thùng gỗ gửi anh trong hôm nay ạ 💜' },
          { don: true },
          { ok: true },
        ],
        don: {
          ten: 'Dũng', sdt: '0936 517 284', diaChi: '45 Trần Phú, P. Hải Châu, Đà Nẵng', ma: '#TP26141', phi: 'miễn phí',
          sp: [{ img: L(IMG['hoc-tim']), ten: 'Hốc thạch anh tím để bàn · size 4–5kg', sl: 1, dv: 'cục', gia: 2650000 }],
        },
        anh: {
          img: L(IMG['cum-tim']),
          kh: 'Mẫu dạng cụm như này bên e có ko?',
          ai: 'Dạ ảnh anh gửi là **cụm thạch anh tím để bàn** ạ. Bên em có cụm **1–1,5kg, giá 750.000đ**, miễn phí ship. Anh muốn lấy mấy cụm ạ?',
        },
      },
      afterSale: {
        loi: 'Cảm ơn anh Dũng đã chọn Đá Phong Thủy Thiên Phúc 💜 Khách bên em hay chọn thêm mấy món này ạ:',
        sp: [
          { img: L(IMG['cau-hong']), ten: 'Quả cầu thạch anh hồng 8cm', gia: 890000 },
          { img: L(IMG['vong-tim']), ten: 'Vòng tay thạch anh tím', gia: 480000 },
          { img: L(IMG['tru-tim']), ten: 'Trụ thạch anh tím 10cm', gia: 350000 },
          { img: L(IMG['khong-tuoc']), ten: 'Đá khổng tước để bàn', gia: 650000 },
          { img: L(IMG['di-lac']), ten: 'Tượng Di Lặc đá trắng 15cm', gia: 1215000, cu: 1350000 },
        ],
        khach: 'Lấy thêm a 1 vòng tay tặng vợ nha e',
        pill: '🛍 Khách lấy thêm ngay: đơn tăng từ 2.650.000đ lên 3.130.000đ',
        fmm: {
          chao: 'Chào anh Dũng 👋 Sắp Tết rồi, Thiên Phúc có mẫu đá để bàn kèm hộp quà và thiệp, em gửi anh xem trước nha!',
          img: L(IMG['hop-qua']), nhan: 'QUÀ TẾT 2027',
          ten: 'Đá để bàn kèm hộp quà Tết', mo: 'Khách cũ đặt trước giảm 10%.', nut: 'Xem sản phẩm',
        },
        zbs: {
          ten: 'Tặng anh Dũng voucher 100.000đ',
          mo: 'Cảm ơn anh đã mua hốc thạch anh tím tại Thiên Phúc. Gửi anh ưu đãi cho lần mua tiếp theo:',
          dong: [['Mã voucher', '**THIENPHUC100**'], ['Ưu đãi', 'Giảm 100.000đ đơn từ 800.000đ'], ['Hạn dùng', '31/01/2027']],
          nut: 'Dùng voucher ngay',
        },
      },
      bamDuoi: {
        cmpDung: ['Khách nhắn xong im → nhắc đúng mẫu đá khách đã hỏi (thẻ <b>#ThachAnhTim</b> từ quảng cáo)',
                  'Báo giá xong im → bám đuổi theo giá: miễn phí ship, tặng đế gỗ, vỡ đổi mới (thẻ <b>#HoiGia</b>)',
                  'Đúng nhu cầu, đúng lý do im → khách quay lại đặt hàng'],
        hoi: 'Hốc đá này giá sao shop?',
        traLoiThuong: 'Dạ 1.450.000đ ạ.',
        refImg: L(IMG['hoc-tim']), refTen: 'Hốc thạch anh tím để bàn',
        vd1: {
          kh: 'Đá này để bàn làm việc được ko e?',
          ai: 'Dạ được ạ, size 2–3kg đặt vừa góc bàn, có sẵn đế gỗ. Anh lấy size nào ạ?',
          tag: '🏷 #ThachAnhTim', tagNote: 'thẻ từ quảng cáo · khách im 1 ngày',
          nhac: 'Anh ơi, em gửi anh <b>ảnh thật hốc thạch anh tím</b> chụp dưới ánh sáng tự nhiên, đúng mẫu anh hỏi ạ 💜',
          dung: '🎯 Theo thẻ #ThachAnhTim: nhắc đúng mẫu đá khách hỏi',
          khach: 'Đẹp, lấy a 1 cục size lớn nha e',
        },
        vd2: {
          kh: 'Size lớn bao nhiêu vậy shop?',
          ai: 'Dạ size 4–5kg <b>2.650.000đ</b>, miễn phí ship ạ.',
          tag: '🏷 #HoiGia', tagNote: 'báo giá xong khách im 1 ngày',
          nhac: 'Anh ơi, size lớn anh hỏi hôm qua, bên em <b>tặng đế gỗ</b>, đóng thùng gỗ, <b>vỡ đổi cục mới</b> ạ. Em lên đơn cho anh nha?',
          dung: '🎯 Theo thẻ #HoiGia: bám đuổi theo giá, đúng lý do khách im',
          khach: 'Ok lên đơn cho a nha e',
        },
      },
      binhLuan: {
        post: '<b>Hốc thạch anh tím để bàn</b> · size 2–3kg 1.450K, size 4–5kg 2.650K, miễn phí ship, tặng đế gỗ 💜',
        img: L(IMG['hoc-tim']),
        kav: 'TT', kten: 'Thanh Thủy', hoi: 'Có quả cầu thạch anh hồng không shop?',
        traLoi: 'Dạ chào chị Thủy! Shop vừa nhắn tin gửi mẫu cho chị, chị xem tin nhắn nhé 💬',
        act2: 'Nhắn tin riêng gửi quả cầu thạch anh hồng',
        nhan: 'Chào chị Thủy! Bên em có <b>quả cầu thạch anh hồng 8cm</b>, tặng đế gỗ, <b>890.000đ</b> ạ. Chị muốn lấy mấy quả ạ?',
        sp: { ten: 'Quả cầu thạch anh hồng 8cm', gia: '890.000đ', img: L(IMG['cau-hong']) },
        khach: 'Lấy c 1 quả nha',
      },
      duLieu: {
        sai: ['Không có dữ liệu thì tự suy đoán', 'Hứa sai: đá tự nhiên không bao giờ phai màu', 'Đá nhạt màu, khách đòi trả hàng'],
        hoi: 'Để cạnh cửa sổ có phai màu ko e?',
        aiSai: 'Dạ đá tự nhiên <b>không bao giờ phai màu</b> anh ơi 💪',
        thucTe: '⚠ Thực tế: thạch anh tím để nắng gắt lâu ngày sẽ nhạt màu, cần tránh nắng trực tiếp',
        gian: 'Để cửa sổ có 2 tháng mà nhạt hết màu rồi! Sao em bảo không phai? 😠',
        cho: 'Dạ anh chờ em một chút để em kiểm tra chính xác cho anh nhé!',
        nv: 'Nhân viên Ngọc · người thật',
        nvTraLoi: 'Dạ em xin lỗi anh ạ. Thạch anh tím cần tránh nắng gắt, bên em chưa dặn kỹ. Em đổi cho anh cục mới và gửi kèm hướng dẫn bảo quản, mong anh thông cảm cho em nhé!',
      },
    },
  };
})();
