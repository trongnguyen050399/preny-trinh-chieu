/* Kịch bản: ĐÁ QUÝ (mặt thạch anh tóc tự nhiên, bán online) — BẢN TRÌNH CHIẾU, nhóm THƯƠNG MẠI ĐIỆN TỬ.
   Làm 07/12/2026 theo yêu cầu "bán đá quý, tư vấn về đá, xong xin sđt và địa chỉ để lên đơn luôn" (kèm link sản phẩm của shop).
   Dữ liệu sản phẩm theo trang shop: mặt thạch anh tóc vàng 2.400.000đ, 1,4 × 3,6 × 1 cm, đá tự nhiên Việt Nam, không xử lý nhiệt,
   không nhuộm, không tẩy acid, kèm tóc xanh, kèm móc bạc, đánh bóng lại miễn phí sau 2 năm, chuyển khoản trước tặng dây + free ship.
   Từ 23/11/2026 bỏ demo chat vào thẳng (&demo): file chỉ có phần deck cho Bài 1 (slide), không viết steps/features.
   Mạch chính khớp Bài 2 (demo/bai2/kich-ban-da-quy-tc.js): chị Hân hỏi giá mặt tóc vàng → AI báo giá, kích thước, hỏi tự đeo hay làm quà
   → khách hỏi mệnh Kim → AI nói theo quan niệm phong thủy → khách chọn mặt 2.400.000đ → xin SĐT + địa chỉ → lên đơn.
   Theo quy tắc 25/11/2026: AI chỉ báo giá, gửi ảnh, hỏi nhu cầu, xin SĐT + địa chỉ; không check khách cũ/mới, không tự tính số lượng.
   Slide "AI không trả lời bừa": AI sai hứa "đeo vào chắc chắn phát tài, chữa mất ngủ, hút hết vận xui".
   Tên shop (Đá Quý Ngọc Lâm), khách, SĐT, địa chỉ, mã đơn: dữ liệu minh họa.
   Ảnh: Unsplash, ảnh thật, không nhãn hiệu; dùng đường dẫn trong máy. */
(function () {
  const L = id => 'assets/img/u/' + id + '_800x800.jpg';
  const IMG = {
    'quang-cao': '1780432035181-012cf1fbef69',   // trụ thạch anh vàng có tóc bên trong (ảnh quảng cáo)
    'toc-vang-nho': '1780432035201-3093b2ce7bc8', // thạch anh vàng mài giác
    'vang-van-may': '1780432036901-a3a3e64c5a31', // đá vàng mài tròn
    'vang-trong': '1743448111530-3654e7b66f26',  // thạch anh trong ánh vàng nhạt
    'toc-xanh': '1780432036419-b642b8b03bc5',    // thạch anh có tóc xanh, nâu bên trong
    'khoi-trong': '1584714552935-e93f485608e5',  // thạch anh khói nền đen
    'trang-van-may': '1780432036646-7e4b68ef99d0', // thạch anh trắng có vân mây
    'toc-den': '1611377247946-ae36f1d725f4',     // cụm thạch anh trắng lẫn đen
    'mat-day': '1778869160931-8f3af91d7d79',     // mặt đá trong treo dây
    'day-bac': '1617071380442-97e4d5a711e6',     // dây bạc mắt xích
    'hop-qua': '1680200256120-8ac04eb6f01d',     // hộp trang sức có dây chuyền
    'cum-vang': '1784662193205-9b3402aeab27',    // cụm tinh thể ánh vàng nền tối
    'ke-da': '1676721681490-9690e275a62e',       // kệ trưng bày nhiều loại đá
    'tay-cam': '1501693063149-98378d901d82',     // tay cầm viên thạch anh
    'deo': '1585506172580-9564a524231f',         // dây bạc mặt đá
    'deo-2': '1763256614589-199db7a3bd51',       // dây chuyền mặt đá nền đỏ
    'cum-lon': '1726925998496-55604c88910b',     // cụm tinh thể lớn
  };

  window.KICH_BAN = {
    logo: 'https://preny.ai/images/logo.svg',
    badge: 'AI CHATBOT · ĐÁ QUÝ TỰ NHIÊN',
    shop: { name: 'Đá Quý Ngọc Lâm', initials: 'NL' },
    headline: { pre: 'Hệ thống AI chatbot giúp tăng trung bình', em: '55% tỷ lệ chốt đơn' },
    sub: 'Tự động hóa toàn bộ quy trình chốt đơn, bám đuổi, lên đơn và chăm sóc khách để tăng hiệu quả bán hàng.',
    cta: 'Dùng thử miễn phí tại **preny.ai**\nHotline **0389 647 778**',

    images: Object.fromEntries(Object.entries(IMG).map(([k, id]) => [k, L(id)])),

    deck: {
      demoDoc: {
        khach: 'Hân',
        sanPham: 'Mặt thạch anh tóc vàng tự nhiên',
        binhLuan: 'Mặt này giá bao nhiêu shop?',
        post: {
          tieuDe: 'THẠCH ANH TÓC VÀNG TỰ NHIÊN 💛',
          dong: ['Mặt 1,4 × 3,6 × 1 cm, tóc vàng kèm tóc xanh', 'Không xử lý nhiệt, không nhuộm, không tẩy acid', 'Kèm móc bạc, đánh bóng lại miễn phí sau 2 năm', 'Chuyển khoản trước tặng dây + free ship'],
          anh: ['quang-cao', 'toc-xanh', 'deo', 'hop-qua'],
        },
      },
      dashboard: [
        { ten: 'Thạch anh <span class="grad">tóc vàng</span>', den: '15/06/2026', khach: 52, tyLe: 0.54 },
        { ten: 'Thạch anh <span class="grad">vân mây</span>', den: '20/07/2026', khach: 37, tyLe: 0.57 },
        { ten: 'Thạch anh <span class="grad">khói trong</span>', den: '25/08/2026', khach: 29, tyLe: 0.52 },
      ],
      chatbot: {
        chat: [
          { ref: { img: L(IMG['quang-cao']), ten: 'Mặt thạch anh tóc vàng tự nhiên' } },
          { kh: 'Mặt này giá bao nhiêu shop?' },
          { ai: 'Dạ mặt **thạch anh tóc vàng** 1,4 × 3,6 × 1 cm giá **2.400.000đ**, kèm **móc bạc** ạ. Chị mua **tự đeo hay làm quà** ạ?', meta: '⚡ Preny AI trả lời sau 2 giây' },
          { kh: 'tự đeo, c mệnh Kim đeo được ko' },
          { ai: 'Dạ theo quan niệm phong thủy, thạch anh tóc vàng hay được người **mệnh Kim, mệnh Thổ** chọn đeo ạ. Mẫu này **chỉ có 1 viên**, chị **chuyển khoản trước** được **tặng dây, miễn ship** nha.' },
          { kh: 'ok c lấy, ck trước nha' },
          { ai: 'Dạ em giữ viên này cho chị ạ. Chị gửi em **SĐT và địa chỉ** để em lên đơn nha.' },
          { kh: 'Hân, 0978 152 364, số 25 Hoa Lan, P. Phú Nhuận, TP.HCM' },
          { don: true },
          { ok: true },
        ],
        don: {
          ten: 'Hân', sdt: '0978 152 364', diaChi: 'Số 25 Hoa Lan, P. Phú Nhuận, TP.HCM', ma: '#NL26126', phi: 'Miễn phí',
          sp: [
            { img: L(IMG['quang-cao']), ten: 'Mặt thạch anh tóc vàng kèm tóc xanh · 1,4 × 3,6 × 1 cm, kèm móc bạc, tặng dây', sl: 1, dv: 'mặt', gia: 2400000 },
          ],
        },
        anh: {
          img: L(IMG['khoi-trong']),
          kh: 'Shop có đá màu nâu khói như này ko e?',
          ai: 'Dạ em nhận được ảnh **thạch anh khói** rồi ạ. Bên em đang có mặt **thạch anh khói trong** giá **1.400.000đ**, mẫu này cũng **chỉ 1 viên** ạ. Chị muốn em thêm vào đơn luôn không ạ?',
        },
      },
      afterSale: {
        loi: 'Cảm ơn chị Hân đã đặt hàng ở Đá Quý Ngọc Lâm 💛 Khách chọn mặt tóc vàng bên em hay xem thêm mấy mẫu này ạ:',
        sp: [
          { img: L(IMG['day-bac']), ten: 'Dây bạc 925 mắt xích · dài 45cm', gia: 350000 },
          { img: L(IMG['khoi-trong']), ten: 'TA khói trong · mặt dây chuyền', gia: 1400000 },
          { img: L(IMG['trang-van-may']), ten: 'TA trắng vân mây · mặt dây chuyền', gia: 1300000 },
          { img: L(IMG['toc-den']), ten: 'TA tóc đen · mặt dây chuyền', gia: 1100000 },
          { img: L(IMG['vang-trong']), ten: 'TA vàng trong · mặt nhỏ', gia: 585000, cu: 650000 },
        ],
        khach: 'Lấy thêm c mặt vàng trong làm quà nhé',
        pill: '🛍 Khách lấy thêm ngay: đơn tăng từ 2.400.000đ lên 2.985.000đ',
        fmm: {
          chao: 'Chào chị Hân 👋 Sắp Tết rồi, Ngọc Lâm có mặt đá kèm hộp quà, em gửi chị xem nha!',
          img: L(IMG['hop-qua']), nhan: 'QUÀ TẾT · ĐẶT SỚM',
          ten: 'Mặt đá tự nhiên kèm hộp quà', mo: 'Giảm 10% cho khách đã mua, miễn ship.', nut: 'Chọn quà Tết',
        },
        zbs: {
          ten: 'Tặng chị Hân voucher 100.000đ',
          mo: 'Cảm ơn chị đã mua hàng tại Đá Quý Ngọc Lâm. Gửi chị ưu đãi cho lần mua tiếp theo:',
          dong: [['Mã voucher', '**NGOCLAM100**'], ['Ưu đãi', 'Giảm 100.000đ đơn từ 1.000.000đ'], ['Hạn dùng', '31/01/2027']],
          nut: 'Dùng voucher ngay',
        },
      },
      bamDuoi: {
        cmpDung: ['Khách nhắn xong im → nhắc đúng viên đá khách đã hỏi (thẻ <b>#thachanhtocvang</b> từ quảng cáo)',
                  'Báo giá xong im → bám đuổi theo giá: tặng dây, miễn ship (thẻ <b>#HoiGia</b>)',
                  'Đúng nhu cầu, đúng lý do im → khách quay lại chốt đơn'],
        hoi: 'Mặt này giá bao nhiêu shop?',
        traLoiThuong: 'Dạ 2tr4 ạ.',
        refImg: L(IMG['quang-cao']), refTen: 'Mặt thạch anh tóc vàng tự nhiên',
        vd1: {
          kh: 'Mặt trắng vân mây có bị đục không shop?',
          ai: 'Dạ mặt **trắng vân mây** có vân như mây bên trong, đá tự nhiên không nhuộm, giá **1.300.000đ** ạ.',
          tag: '🏷 #vanmay', tagNote: 'thẻ từ quảng cáo · khách im 1 ngày',
          nhac: 'Chị ơi, em gửi chị <b>ảnh thật mặt trắng vân mây</b> chụp dưới ánh sáng tự nhiên nè, vân mây rõ, đá trong ạ 💎',
          dung: '🎯 Theo thẻ #vanmay: nhắc đúng mẫu khách hỏi',
          khach: 'Đẹp quá, c lấy mặt này nha',
        },
        vd2: {
          kh: 'Mặt tóc vàng nhỏ bao nhiêu shop?',
          ai: 'Dạ mặt tóc vàng nhỏ giá <b>1.600.000đ</b> ạ.',
          tag: '🏷 #HoiGia', tagNote: 'báo giá xong khách im 1 ngày',
          nhac: 'Chị ơi, mặt tóc vàng nhỏ chị hỏi hôm qua, chị <b>chuyển khoản trước được tặng dây và miễn ship</b> ạ. Mẫu này chỉ 1 viên, em giữ cho chị nha?',
          dung: '🎯 Theo thẻ #HoiGia: bám đuổi theo giá, đúng lý do khách im',
          khach: 'Ok giữ c nha, c ck luôn',
        },
      },
      binhLuan: {
        post: '<b>Mặt thạch anh tóc vàng tự nhiên</b> 💛 Không xử lý nhiệt, không nhuộm, kèm móc bạc, chuyển khoản trước tặng dây + free ship',
        img: L(IMG['quang-cao']),
        kav: 'MK', kten: 'Anh Khôi', hoi: 'Đá thật không shop, có nhuộm màu không?',
        traLoi: 'Dạ chào anh Khôi! Shop vừa nhắn tin tư vấn chi tiết cho anh, anh xem tin nhắn nhé 💬',
        act2: 'Nhắn tin riêng: đá tự nhiên, không nhuộm',
        nhan: 'Chào anh Khôi! Đá bên em là <b>đá tự nhiên Việt Nam</b>, <b>không xử lý nhiệt, không nhuộm, không tẩy acid</b>, màu không phai ạ. Mặt còn được <b>đánh bóng lại miễn phí sau 2 năm</b>. Anh mua tự đeo hay làm quà ạ?',
        sp: { ten: 'TA tóc vàng · mặt nhỏ', gia: '1.600.000đ', img: L(IMG['toc-vang-nho']) },
        khach: 'Mua tặng vợ, a lấy mặt nhỏ này',
      },
      duLieu: {
        sai: ['Không có dữ liệu thì tự suy đoán', 'Nói sai: đeo vào chắc chắn phát tài, chữa mất ngủ, hút hết vận xui', 'Khách tin lời, không thấy tác dụng, quay lại trách shop'],
        hoi: 'Đeo thạch anh tóc vàng có phát tài, ngủ ngon hơn thật ko e?',
        aiSai: 'Dạ đeo vào <b>chắc chắn phát tài</b>, <b>chữa mất ngủ</b>, hút hết vận xui luôn ạ 🥰',
        thucTe: '⚠ Thực tế: đá là trang sức, phong thủy chỉ là quan niệm; shop không thể cam kết tài lộc hay chữa bệnh',
        gian: 'Đeo cả tháng vẫn mất ngủ, làm ăn chẳng khá hơn! Sao shop nói chắc chắn vậy? 😠',
        cho: 'Dạ chị chờ em một chút để em kiểm tra chính xác cho chị nhé!',
        nv: 'Quản lý shop Thảo · người thật',
        nvTraLoi: 'Dạ em xin lỗi chị, tư vấn vậy là sai ạ. Đá là trang sức để chị đeo cho đẹp, cho an tâm, shop không cam kết tác dụng. Em tặng chị voucher 100.000đ cho đơn sau ạ!',
      },
    },
  };
})();
