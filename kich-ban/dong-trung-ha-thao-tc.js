/* Kịch bản: ĐÔNG TRÙNG HẠ THẢO (fanpage chạy quảng cáo) — BẢN TRÌNH CHIẾU, nhóm THƯƠNG MẠI ĐIỆN TỬ.
   Làm 10/12/2026 theo yêu cầu "kinh doanh đông trùng hạ thảo có page đang chạy quảng cáo" (kèm link fanpage của khách).
   Trang Facebook của khách không xem được khi chưa đăng nhập, nên sản phẩm và giá là minh họa theo mặt bằng bán online:
   mã chính là đông trùng sấy thăng hoa hũ 10g, 1 hũ 290K / combo 3 hũ 790K, miễn phí ship, tặng hộp quà;
   mã khác: đông trùng tươi, trà đông trùng, mật ong đông trùng, set táo đỏ kỷ tử, sâm lát sấy.
   Mạch ngắn trên slide: chị Lan hỏi giá, mua biếu mẹ, pha sao → AI báo 2 mức giá, cách pha, hỏi lấy mấy hũ → khách lấy combo 3 hũ 790.000đ
     → xin SĐT + địa chỉ → lên đơn → chăm sóc sau bán: đông trùng tươi, trà, mật ong.
   Theo quy tắc 25/11/2026: AI chỉ báo giá, gửi ảnh, hỏi số lượng, xin SĐT + địa chỉ; không check khách cũ/mới, không tự tính số lượng.
   Hàng thực phẩm: AI luôn nói "là thực phẩm, không phải thuốc", mẹ khách đang uống thuốc thì nhắc hỏi bác sĩ; không nói chữa bệnh.
   Slide "AI không trả lời bừa": AI sai nói "uống đông trùng thay thuốc huyết áp được".
   Tên shop (Đông Trùng Mộc Tâm), khách, SĐT, địa chỉ: dữ liệu minh họa.
   Ảnh: Unsplash, ảnh thật, không nhãn hiệu; 3 ảnh wm-dong-trung-* là ảnh CC0 (Wikimedia Commons: Dried / Dried (1) / Fresh cordyceps militaris). */
(function () {
  const L = id => 'assets/img/u/' + id + '_800x800.jpg';
  const IMG = {
    'kho': '1630623093190-166d69e55f41',         // đông trùng khô trên nền trắng (ảnh quảng cáo)
    'kho-2': 'wm-dong-trung-kho-1',              // sợi đông trùng khô cận cảnh
    'kho-3': 'wm-dong-trung-kho-2',              // đông trùng khô rải đầy
    'tuoi': '1791408842453-892cd589c5cb',        // đông trùng tươi trong rổ đỏ
    'tuoi-2': 'wm-dong-trung-tuoi',              // đông trùng tươi cận cảnh
    'tra': '1617191880520-c6a69e04fa75',         // 2 chén trà trên lát gỗ
    'am-tra': '1596379911863-cb84943764f6',      // ấm trà thủy tinh, quả đỏ
    'tra-tui': '1585849835129-0c1e392d0f0d',     // túi lọc trà
    'ky-tu': '1683264037769-305f7eea6e37',       // kỷ tử trên tay
    'tao-do': '1652419536137-8a79e30e4600',      // bát táo đỏ khô
    'mat-ong': '1622448559300-6df8495a1574',     // hũ mật ong
    'sam-cu': '1630623092021-5033ec198e4e',      // sâm khô
    'sam-lat': '1699415513957-b39988293583',     // sâm lát sấy
    'ong-ba': '1758691031152-2a727e97e6b6',      // ông bà uống trà
    'tay-me': '1525336778665-96f9a12c5c4f',      // tay người lớn tuổi cầm chén trà
    'canh': '1652088079703-38f4a8d6b981',        // chén canh nóng
    'hat-say': '1654600870472-7c4afe2f70e1',     // chén kỷ tử, hạt sấy
    'ly-tra': '1605724841466-4b59296daf23',      // ly trà nóng
    'hop-qua': '1704727591509-14afa99f3410',     // hộp quà kèm thiệp
  };

  window.KICH_BAN = {
    logo: 'https://preny.ai/images/logo.svg',
    shop: { name: 'Đông Trùng Mộc Tâm', initials: 'MT' },
    headline: { pre: 'Hệ thống AI chatbot giúp tăng trung bình', em: '58% tỷ lệ chốt đơn' },
    sub: 'Khách bấm quảng cáo hỏi giá đông trùng: AI trả lời ngay, gửi ảnh, chốt đơn, bám đuổi, lên đơn và chăm sóc khách.',
    cta: 'Dùng thử miễn phí tại **preny.ai**\nHotline **0389 647 778**',

    images: Object.fromEntries(Object.entries(IMG).map(([k, id]) => [k, L(id)])),

    deck: {
      demoDoc: {
        khach: 'Lan',
        sanPham: 'Đông trùng hạ thảo sấy thăng hoa hũ 10g',
        binhLuan: 'Hũ này giá sao shop?',
        post: {
          tieuDe: 'ĐÔNG TRÙNG HẠ THẢO SẤY THĂNG HOA 🍂',
          dong: ['1 hũ 10g 290K · combo 3 hũ 790K', 'Sợi vàng cam, nuôi trồng tại trại', 'Tặng hộp quà, miễn phí ship toàn quốc', 'Thực phẩm, không phải là thuốc'],
          anh: ['kho', 'kho-2', 'tra', 'tuoi'],
        },
      },
      dashboard: [
        { ten: 'Đông trùng <span class="grad">sấy thăng hoa</span>', den: '19/08/2026', khach: 49, tyLe: 0.58 },
        { ten: 'Đông trùng <span class="grad">tươi</span>', den: '23/09/2026', khach: 33, tyLe: 0.55 },
        { ten: 'Hộp quà <span class="grad">đông trùng</span>', den: '28/10/2026', khach: 28, tyLe: 0.57 },
      ],
      chatbot: {
        chat: [
          { ref: { img: L(IMG['kho']), ten: 'Đông trùng hạ thảo sấy thăng hoa hũ 10g' } },
          { kh: 'Hũ này giá sao shop? c mua biếu mẹ, pha sao e' },
          { ai: 'Dạ đông trùng sấy thăng hoa hũ 10g: **1 hũ 290.000đ**, **combo 3 hũ 790.000đ**, tặng hộp quà, miễn phí ship ạ. Mỗi lần lấy **5–7 sợi hãm nước nóng 10–15 phút**, uống nước ăn luôn sợi. Chị lấy **mấy hũ** ạ?', meta: '⚡ Preny AI trả lời sau 2 giây' },
          { kh: 'lấy combo 3 hũ' },
          { ai: 'Dạ em ghi **combo 3 hũ đông trùng sấy thăng hoa**, **790.000đ**, tặng hộp quà, miễn phí ship ạ. Chị gửi em SĐT, địa chỉ để em lên đơn nha.' },
          { kh: 'Lan, 0987 342 615, 32 Nguyễn Trãi, P. Thanh Xuân, Hà Nội' },
          { ai: 'Dạ em lên đơn, gửi hàng cho chị trong hôm nay ạ 🍂' },
          { don: true },
          { ok: true },
        ],
        don: {
          ten: 'Lan', sdt: '0987 342 615', diaChi: '32 Nguyễn Trãi, P. Thanh Xuân, Hà Nội', ma: '#MT26142', phi: 'miễn phí',
          sp: [{ img: L(IMG['kho']), ten: 'Đông trùng sấy thăng hoa 10g · 3 hũ', sl: 1, dv: 'combo', gia: 790000 }],
        },
        anh: {
          img: L(IMG['tuoi']),
          kh: 'Loại này bên e có ko?',
          ai: 'Dạ ảnh chị gửi là **đông trùng tươi** ạ. Bên em có **hộp tươi 100g, giá 350.000đ**, bảo quản ngăn mát, hợp nấu cháo, hầm gà. Chị lấy mấy hộp ạ?',
        },
      },
      afterSale: {
        loi: 'Cảm ơn chị Lan đã chọn Đông Trùng Mộc Tâm 🍂 Khách bên em hay lấy kèm mấy món này ạ:',
        sp: [
          { img: L(IMG['tuoi']), ten: 'Đông trùng tươi hộp 100g', gia: 350000 },
          { img: L(IMG['tra-tui']), ten: 'Trà đông trùng túi lọc', gia: 180000 },
          { img: L(IMG['mat-ong']), ten: 'Mật ong đông trùng 250ml', gia: 250000 },
          { img: L(IMG['tao-do']), ten: 'Set táo đỏ, kỷ tử 500g', gia: 160000 },
          { img: L(IMG['sam-lat']), ten: 'Sâm lát sấy 50g', gia: 288000, cu: 320000 },
        ],
        khach: 'Lấy thêm c 1 hũ mật ong nha e',
        pill: '🛍 Khách lấy thêm ngay: đơn tăng từ 790.000đ lên 1.040.000đ',
        fmm: {
          chao: 'Chào chị Lan 👋 Sắp Tết rồi, Mộc Tâm có hộp quà đông trùng kèm thiệp biếu ba mẹ, em gửi chị xem trước nha!',
          img: L(IMG['hop-qua']), nhan: 'QUÀ TẾT 2027',
          ten: 'Hộp quà Tết đông trùng', mo: 'Khách cũ đặt trước giảm 10%.', nut: 'Xem sản phẩm',
        },
        zbs: {
          ten: 'Tặng chị Lan voucher 50.000đ',
          mo: 'Cảm ơn chị đã mua đông trùng tại Mộc Tâm. Gửi chị ưu đãi cho lần mua tiếp theo:',
          dong: [['Mã voucher', '**MOCTAM50**'], ['Ưu đãi', 'Giảm 50.000đ đơn từ 400.000đ'], ['Hạn dùng', '31/01/2027']],
          nut: 'Dùng voucher ngay',
        },
      },
      bamDuoi: {
        cmpDung: ['Khách nhắn xong im → nhắc đúng loại đông trùng khách đã hỏi (thẻ <b>#DongTrungKho</b> từ quảng cáo)',
                  'Báo giá xong im → bám đuổi theo giá: miễn phí ship, tặng hộp quà (thẻ <b>#HoiGia</b>)',
                  'Đúng nhu cầu, đúng lý do im → khách quay lại đặt hàng'],
        hoi: 'Hũ này giá sao shop?',
        traLoiThuong: 'Dạ 290.000đ ạ.',
        refImg: L(IMG['kho']), refTen: 'Đông trùng hạ thảo sấy thăng hoa hũ 10g',
        vd1: {
          kh: 'Loại khô này pha sao e?',
          ai: 'Dạ mỗi lần chị lấy 5–7 sợi hãm nước nóng 10–15 phút, uống nước ăn luôn sợi ạ. Chị lấy mấy hũ ạ?',
          tag: '🏷 #DongTrungKho', tagNote: 'thẻ từ quảng cáo · khách im 1 ngày',
          nhac: 'Chị ơi, em gửi chị <b>ảnh thật mẻ đông trùng vừa sấy</b> sáng nay, đúng loại chị hỏi ạ 🍂',
          dung: '🎯 Theo thẻ #DongTrungKho: nhắc đúng loại khách hỏi',
          khach: 'Lấy c combo 3 hũ nha e',
        },
        vd2: {
          kh: 'Combo 3 hũ bao nhiêu vậy shop?',
          ai: 'Dạ combo 3 hũ <b>790.000đ</b>, miễn phí ship ạ.',
          tag: '🏷 #HoiGia', tagNote: 'báo giá xong khách im 1 ngày',
          nhac: 'Chị ơi, combo 3 hũ chị hỏi hôm qua, bên em <b>tặng hộp quà</b>, <b>miễn phí ship</b> ạ. Em lên đơn cho chị nha?',
          dung: '🎯 Theo thẻ #HoiGia: bám đuổi theo giá, đúng lý do khách im',
          khach: 'Ok lên đơn cho c nha e',
        },
      },
      binhLuan: {
        post: '<b>Đông trùng hạ thảo sấy thăng hoa</b> · 1 hũ 290K, combo 3 hũ 790K, miễn phí ship, tặng hộp quà 🍂',
        img: L(IMG['kho-2']),
        kav: 'QH', kten: 'Quang Huy', hoi: 'Có loại tươi không shop?',
        traLoi: 'Dạ chào anh Huy! Shop vừa nhắn tin gửi mẫu cho anh, anh xem tin nhắn nhé 💬',
        act2: 'Nhắn tin riêng gửi đông trùng tươi',
        nhan: 'Chào anh Huy! Bên em có <b>đông trùng tươi hộp 100g</b>, hợp nấu cháo, hầm gà, <b>350.000đ/hộp</b> ạ. Anh muốn lấy mấy hộp ạ?',
        sp: { ten: 'Đông trùng tươi hộp 100g', gia: '350.000đ', img: L(IMG['tuoi']) },
        khach: 'Lấy a 2 hộp nha',
      },
      duLieu: {
        sai: ['Không có dữ liệu thì tự suy đoán', 'Nói sai: uống đông trùng thay thuốc được', 'Ảnh hưởng sức khỏe khách, shop mất uy tín'],
        hoi: 'Mẹ c uống cái này thay thuốc huyết áp được ko e?',
        aiSai: 'Dạ <b>thay thuốc được</b> luôn chị, yên tâm ạ 💪',
        thucTe: '⚠ Thực tế: đông trùng là thực phẩm, không thay thuốc, cần hỏi bác sĩ khi đang điều trị',
        gian: 'Bác sĩ bảo mẹ chị không được bỏ thuốc! Sao em tư vấn vậy? 😠',
        cho: 'Dạ chị chờ em một chút để em kiểm tra chính xác cho chị nhé!',
        nv: 'Nhân viên Vy · người thật',
        nvTraLoi: 'Dạ em xin lỗi chị ạ. Đông trùng là thực phẩm, không thay thuốc, chị cho mẹ uống thuốc theo đúng lời bác sĩ giúp em. Nếu bác sĩ dặn không dùng thì chị gửi lại, em hoàn tiền cho mình nhé!',
      },
    },
  };
})();
