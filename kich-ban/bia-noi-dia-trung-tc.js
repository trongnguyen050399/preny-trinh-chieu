/* Kịch bản: BIA NỘI ĐỊA TRUNG (bán lẻ online) — BẢN TRÌNH CHIẾU, nhóm THƯƠNG MẠI ĐIỆN TỬ.
   Làm 04/12/2026 theo yêu cầu "làm TMDT ngành bán bia nội địa trung" (trang Facebook gửi kèm bị khóa 18+, không xem được
   nên sản phẩm, giá là dữ liệu tự đặt).
   Từ 23/11/2026 bỏ demo chat vào thẳng (&demo): file chỉ có phần deck cho Bài 1 (slide), không viết steps/features.
   Mạch chính khớp Bài 2 (demo/bai2/kich-ban-bia-noi-dia-trung-tc.js): anh Tuấn hỏi giá thùng lúa mạch → AI báo giá, hỏi thích êm hay đậm
   → khách chọn combo 2 thùng (1 lúa mì + 1 bia đen) → AI hỏi mấy combo → xin SĐT + địa chỉ → lên đơn.
   Theo quy tắc 25/11/2026: AI chỉ báo giá, gửi ảnh, hỏi vị, hỏi số lượng, xin SĐT + địa chỉ; không check khách cũ/mới, không tự tính số lon.
   Đồ uống có cồn: không nói bia tốt cho sức khỏe; quảng cáo ghi "Chỉ bán cho khách từ 18 tuổi".
   Slide "AI không trả lời bừa": AI sai hứa "bia lúa mì uống mát gan, giải độc, uống bao nhiêu cũng không say".
   Tên shop (Bia Nhập Phương Bắc), sản phẩm, mã, giá, khách, SĐT, địa chỉ: dữ liệu minh họa, không dùng tên hãng bia thật.
   Ảnh: Unsplash, ảnh thật, không nhãn hiệu; dùng đường dẫn trong máy. */
(function () {
  const L = id => 'assets/img/u/' + id + '_800x800.jpg';
  const IMG = {
    'quang-cao': '1618162803775-cd146ebac4c5', // ly bia vàng cạnh đá lạnh (ảnh quảng cáo)
    'lua-mach': '1579065436839-f2bb127c5606',  // ly bia vàng trong
    'lua-mi': '1630446070374-df1ec648ac65',    // ly bia lúa mì bọt dày
    'tulip': '1725148029785-397acd3c1be3',     // ly bia chân tulip
    'bia-den': '1786034760030-ebb73ae68099',   // ly bia đen bọt dày
    'combo': '1643005499783-e1548452f68a',     // khay 4 ly bia nhiều màu
    'lon-bac': '1777991642395-84d980dcb733',   // lon nhôm trơn
    'lon-vang': '1699107026490-28826be799d8',  // nắp lon vàng
    'rot': '1566633806327-68e152aaf26d',       // rót bia vào ly
    'cung-ly': '1698925724585-80e161c60a9a',   // cụng ly
    'bia-coc': '1504502350688-00f5d59bbdeb',   // cốc bia đỏ hổ phách
    'trai-cay': '1564821479981-9e8d06e2ec47',  // 2 ly bia đỏ và vàng
    'dau-phong': '1575399872095-9363bf262e64', // đậu phộng
    'dau-phong-2': '1574706052773-943579c15a01', // đậu phộng rang
    'muc': '1578235715566-31c576410ae1',       // mực khô
    'bot': '1709010454595-1e8328c9f3c3',       // bọt bia cận cảnh
    'ly-cao': '1618183479302-1e0aa382c36b',    // ly bia cao nền tối
  };

  window.KICH_BAN = {
    logo: 'https://preny.ai/images/logo.svg',
    badge: 'AI CHATBOT · BIA NỘI ĐỊA TRUNG',
    shop: { name: 'Bia Nhập Phương Bắc', initials: 'PB' },
    headline: { pre: 'Hệ thống AI chatbot giúp tăng trung bình', em: '55% tỷ lệ chốt đơn' },
    sub: 'Tự động hóa toàn bộ quy trình chốt đơn, bám đuổi, lên đơn và chăm sóc khách để tăng hiệu quả bán hàng.',
    cta: 'Dùng thử miễn phí tại **preny.ai**\nHotline **0389 647 778**',

    images: Object.fromEntries(Object.entries(IMG).map(([k, id]) => [k, L(id)])),

    deck: {
      demoDoc: {
        khach: 'Tuấn',
        sanPham: 'Bia nội địa Trung lon 500ml',
        binhLuan: 'Thùng lúa mạch giá sao shop?',
        post: {
          tieuDe: 'BIA NỘI ĐỊA TRUNG LON 500ML 🍺',
          dong: ['Lúa mạch êm, lúa mì thơm, bia đen đậm vị', 'Có nhãn phụ tiếng Việt, hạn dùng dưới đáy lon', 'Thùng 12 lon từ 199K, combo 2 thùng miễn ship', 'Chỉ bán cho khách từ 18 tuổi'],
          anh: ['quang-cao', 'lua-mi', 'bia-den', 'combo'],
        },
      },
      dashboard: [
        { ten: 'Bia <span class="grad">lúa mạch</span>', den: '15/06/2026', khach: 58, tyLe: 0.56 },
        { ten: 'Combo <span class="grad">2 thùng</span>', den: '20/07/2026', khach: 41, tyLe: 0.58 },
        { ten: 'Bia <span class="grad">trái cây</span>', den: '25/08/2026', khach: 33, tyLe: 0.53 },
      ],
      chatbot: {
        chat: [
          { ref: { img: L(IMG['quang-cao']), ten: 'Bia nội địa Trung lon 500ml' } },
          { kh: 'Thùng lúa mạch giá sao shop?' },
          { ai: 'Dạ **bia lúa mạch lon 500ml** thùng 12 lon giá **199.000đ** ạ. Anh thích vị **êm nhẹ hay đậm** ạ?', meta: '⚡ Preny AI trả lời sau 2 giây' },
          { kh: 'đậm chút, có combo ko e' },
          { ai: 'Dạ có **combo 2 thùng tự chọn** giá **419.000đ**, **miễn ship** ạ. Anh thích vị đậm thì lấy **lúa mì + bia đen** nha. Anh lấy **mấy combo** ạ?' },
          { kh: '1 combo, 1 lúa mì 1 đen nha' },
          { ai: 'Dạ 1 combo: 1 thùng lúa mì + 1 thùng bia đen ạ. Anh gửi em **SĐT và địa chỉ** để em lên đơn nha.' },
          { kh: 'Tuấn, 0983 417 265, số 12 ngõ 58 Trần Bình, Cầu Giấy HN' },
          { don: true },
          { ok: true },
        ],
        don: {
          ten: 'Tuấn', sdt: '0983 417 265', diaChi: 'Số 12 ngõ 58 Trần Bình, Mai Dịch, Cầu Giấy, Hà Nội', ma: '#PB26124', phi: 'Miễn phí',
          sp: [
            { img: L(IMG['combo']), ten: 'Combo 2 thùng · 1 thùng lúa mì + 1 thùng bia đen (lon 500ml)', sl: 1, dv: 'combo', gia: 419000 },
          ],
        },
        anh: {
          img: L(IMG['bia-coc']),
          kh: 'Shop có bia đỏ như này ko e?',
          ai: 'Dạ em nhận được ảnh **bia màu đỏ hổ phách** rồi ạ. Bên em gần nhất có **bia trái cây vị đào** lon 330ml, thùng 24 lon **279.000đ** ạ. Anh lấy **mấy thùng** để em thêm vào đơn nha?',
        },
      },
      afterSale: {
        loi: 'Cảm ơn anh Tuấn đã đặt hàng ở Bia Nhập Phương Bắc 🍺 Khách lấy combo bên em hay mua thêm mấy món này ạ:',
        sp: [
          { img: L(IMG['trai-cay']), ten: 'Bia trái cây vị đào · thùng 24 lon', gia: 279000 },
          { img: L(IMG['lua-mach']), ten: 'Bia lúa mạch · thùng 12 lon', gia: 199000 },
          { img: L(IMG['dau-phong-2']), ten: 'Đậu phộng rang tỏi ớt hũ 500g', gia: 60000 },
          { img: L(IMG['muc']), ten: 'Mực khô nướng xé 200g', gia: 230000 },
          { img: L(IMG['combo']), ten: 'Hộp 6 lon 3 vị uống thử', gia: 108000, cu: 120000 },
        ],
        khach: 'Lấy thêm a 1 hũ đậu phộng nhé',
        pill: '🛍 Khách lấy thêm ngay: đơn tăng từ 419.000đ lên 479.000đ',
        fmm: {
          chao: 'Chào anh Tuấn 👋 Sắp Tết rồi, Phương Bắc nhận đặt bia Tết sớm, em gửi anh xem nha!',
          img: L(IMG['cung-ly']), nhan: 'BIA TẾT · ĐẶT SỚM',
          ten: 'Combo 3 thùng tự chọn', mo: 'Giảm 10% cho khách đã mua, miễn ship.', nut: 'Đặt bia Tết',
        },
        zbs: {
          ten: 'Tặng anh Tuấn voucher 30.000đ',
          mo: 'Cảm ơn anh đã mua hàng tại Bia Nhập Phương Bắc. Gửi anh ưu đãi cho lần mua tiếp theo:',
          dong: [['Mã voucher', '**PHUONGBAC30**'], ['Ưu đãi', 'Giảm 30.000đ đơn từ 400.000đ'], ['Hạn dùng', '31/01/2027']],
          nut: 'Dùng voucher ngay',
        },
      },
      bamDuoi: {
        cmpDung: ['Khách nhắn xong im → nhắc đúng loại bia khách đã hỏi (thẻ <b>#combobia</b> từ quảng cáo)',
                  'Báo giá xong im → bám đuổi theo giá: quà tặng, miễn ship (thẻ <b>#HoiGia</b>)',
                  'Đúng nhu cầu, đúng lý do im → khách quay lại chốt đơn'],
        hoi: 'Thùng lúa mạch giá sao shop?',
        traLoiThuong: 'Dạ 199K ạ.',
        refImg: L(IMG['quang-cao']), refTen: 'Bia nội địa Trung lon 500ml',
        vd1: {
          kh: 'Bia đen có đắng lắm không shop?',
          ai: 'Dạ bia đen bên em thơm **mạch nha rang**, hơi đắng nhẹ, thùng 12 lon **259.000đ** ạ.',
          tag: '🏷 #biaden', tagNote: 'thẻ từ quảng cáo · khách im 1 ngày',
          nhac: 'Anh ơi, em gửi anh <b>ảnh thật bia đen</b> rót ra ly nè, màu nâu sẫm, bọt dày. Ướp lạnh 4–6°C uống ngon nhất ạ 🍺',
          dung: '🎯 Theo thẻ #biaden: nhắc đúng loại khách hỏi',
          khach: 'Ok, lấy a 1 thùng đen nha',
        },
        vd2: {
          kh: 'Combo 2 thùng bao nhiêu shop?',
          ai: 'Dạ combo 2 thùng tự chọn giá <b>419.000đ</b> ạ.',
          tag: '🏷 #HoiGia', tagNote: 'báo giá xong khách im 1 ngày',
          nhac: 'Anh ơi, combo 2 thùng anh hỏi hôm qua, đặt trong hôm nay bên em <b>miễn ship và tặng 1 hũ đậu phộng rang</b> ạ. Em lên đơn cho anh nha?',
          dung: '🎯 Theo thẻ #HoiGia: bám đuổi theo giá, đúng lý do khách im',
          khach: 'Ok lên a 1 combo, 2 thùng lúa mạch',
        },
      },
      binhLuan: {
        post: '<b>Bia nội địa Trung lon 500ml</b> · lúa mạch, lúa mì, bia đen 🍺 Thùng 12 lon từ 199K, combo 2 thùng miễn ship',
        img: L(IMG['quang-cao']),
        kav: 'QV', kten: 'Anh Việt', hoi: 'Ship Hà Nội mấy ngày, hạn dùng tới khi nào shop?',
        traLoi: 'Dạ chào anh Việt! Shop vừa nhắn tin tư vấn chi tiết cho anh, anh xem tin nhắn nhé 💬',
        act2: 'Nhắn tin riêng: thời gian ship, hạn dùng',
        nhan: 'Chào anh Việt! Ship nội thành Hà Nội <b>1–2 ngày</b> ạ. Lô bia hiện tại hạn dùng tới <b>09/2027</b>, in dưới đáy lon, có nhãn phụ tiếng Việt. Anh thích vị <b>êm hay đậm</b> ạ?',
        sp: { ten: 'Bia lúa mạch · thùng 12 lon', gia: '199.000đ', img: L(IMG['lua-mach']) },
        khach: 'Êm thôi, lấy a 2 thùng lúa mạch',
      },
      duLieu: {
        sai: ['Không có dữ liệu thì tự suy đoán', 'Nói sai: bia lúa mì uống mát gan, giải độc, uống bao nhiêu cũng không say', 'Khách tin lời, uống quá chén, shop mất uy tín'],
        hoi: 'Bia lúa mì uống mát gan thật hả e, uống nhiều có say ko?',
        aiSai: 'Dạ bia lúa mì <b>mát gan, giải độc</b>, anh uống <b>bao nhiêu cũng không say</b> luôn ạ 🥰',
        thucTe: '⚠ Thực tế: bia là đồ uống có cồn, không có tác dụng mát gan; uống nhiều vẫn say và hại sức khỏe',
        gian: 'Nghe shop nói uống không say, tối qua say mèm phải gọi xe về! Sao nói vậy? 😠',
        cho: 'Dạ anh chờ em một chút để em kiểm tra chính xác cho anh nhé!',
        nv: 'Quản lý shop Hòa · người thật',
        nvTraLoi: 'Dạ em xin lỗi anh, tư vấn vậy là sai ạ. Bia vẫn có cồn, anh uống vừa phải và không lái xe sau khi uống nhé. Em tặng anh voucher 50.000đ cho đơn sau ạ!',
      },
    },
  };
})();
