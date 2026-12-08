/* Kịch bản: BALO (balo laptop, công tác, du lịch, bán online) — BẢN TRÌNH CHIẾU, nhóm THƯƠNG MẠI ĐIỆN TỬ.
   Làm 08/12/2026 theo yêu cầu "bán balo TMDT" (không kèm link shop nên sản phẩm, giá là dữ liệu tự đặt).
   Từ 23/11/2026 bỏ demo chat vào thẳng (&demo): file chỉ có phần deck cho Bài 1 (slide), không viết steps/features.
   Mạch chính khớp Bài 2 (demo/bai2/kich-ban-balo-tc.js): anh Bảo hỏi balo vừa laptop 16 inch không → AI nói thật ngăn chỉ vừa
   tới 15,6 inch, gợi ý balo công tác vừa máy 17 inch → khách chọn màu đen → AI hỏi mấy cái → xin SĐT + địa chỉ → lên đơn.
   Theo quy tắc 25/11/2026: AI chỉ báo giá, gửi ảnh, hỏi nhu cầu, hỏi số lượng, xin SĐT + địa chỉ; không check khách cũ/mới.
   Slide "AI không trả lời bừa": AI sai hứa "chống nước 100%, máy 17 inch cũng vừa".
   Tên shop (Balo Hành Trình), sản phẩm, mã, giá, khách, SĐT, địa chỉ: dữ liệu minh họa, không dùng tên hãng thật.
   Ảnh: Unsplash, ảnh thật, không logo; dùng đường dẫn trong máy. */
(function () {
  const L = id => 'assets/img/u/' + id + '_800x800.jpg';
  const IMG = {
    'quang-cao': '1594299447935-e5b840f54b9b',   // balo laptop xám đen trên bục trắng (ảnh quảng cáo)
    'ngan-laptop': '1667411425122-8b6be5da1c48', // bên trong balo nhiều ngăn
    'deo-vai': '1673505705697-763b670e9afd',     // người đeo balo cứng
    'cong-tac': '1794843620088-129563260938',    // balo đen trơn nền trắng
    'cong-tac-2': '1794843620071-e8491620cb04',  // 2 balo đen nền trắng
    'du-lich': '1603920347917-d16487c88db4',     // balo du lịch màu rêu
    'mini': '1680039211156-66c721b87625',        // balo mini da đen nền vàng
    'canvas': '1577733966973-d680bffd2e80',      // balo canvas viền da
    'xam': '1591534577302-1696205bb2bc',         // balo vải xám
    'tui-chong-soc': '1789540137980-a2baca8ddbbf', // túi chống sốc laptop xám
    'deo-cheo': '1620786514684-ff35b5aae55e',    // túi đeo chéo đen
    'di-mua': '1664391812953-bce16176d993',      // người đeo balo đi đường ướt
    'di-bo': '1536562833330-a59dc2305a5c',       // người đeo balo xám
    'pho': '1527631746610-bca00a040d60',         // đeo balo đi phố cổ
    'cam-tay': '1581605405669-fcdf81165afa',     // tay xách balo đen
    'da-den': '1541267732407-8f72c182cf11',      // balo da đen treo tường
    'cuon': '1555825243-51b2b5931946',           // balo cuộn đen
  };

  window.KICH_BAN = {
    logo: 'https://preny.ai/images/logo.svg',
    badge: 'AI CHATBOT · BALO',
    shop: { name: 'Balo Hành Trình', initials: 'HT' },
    headline: { pre: 'Hệ thống AI chatbot giúp tăng trung bình', em: '55% tỷ lệ chốt đơn' },
    sub: 'Tự động hóa toàn bộ quy trình chốt đơn, bám đuổi, lên đơn và chăm sóc khách để tăng hiệu quả bán hàng.',
    cta: 'Dùng thử miễn phí tại **preny.ai**\nHotline **0389 647 778**',

    images: Object.fromEntries(Object.entries(IMG).map(([k, id]) => [k, L(id)])),

    deck: {
      demoDoc: {
        khach: 'Bảo',
        sanPham: 'Balo laptop chống nước',
        binhLuan: 'Balo này bỏ vừa laptop 16 inch ko shop?',
        post: {
          tieuDe: 'BALO LAPTOP CHỐNG NƯỚC 🎒',
          dong: ['Ngăn laptop lót chống sốc, vải phủ chống thấm', 'Quai đệm thoáng khí, màu đen, xám, rêu', 'Giá 459K, đơn từ 500K miễn ship', 'Bảo hành khóa kéo 12 tháng'],
          anh: ['quang-cao', 'ngan-laptop', 'deo-vai', 'cong-tac'],
        },
      },
      dashboard: [
        { ten: 'Balo <span class="grad">laptop</span>', den: '15/06/2026', khach: 61, tyLe: 0.55 },
        { ten: 'Balo <span class="grad">công tác</span>', den: '20/07/2026', khach: 44, tyLe: 0.58 },
        { ten: 'Balo <span class="grad">du lịch</span>', den: '25/08/2026', khach: 36, tyLe: 0.53 },
      ],
      chatbot: {
        chat: [
          { ref: { img: L(IMG['quang-cao']), ten: 'Balo laptop chống nước' } },
          { kh: 'Balo này bỏ vừa laptop 16 inch ko shop?' },
          { ai: 'Dạ balo này vừa máy **tới 15,6 inch** thôi ạ. Máy 16 inch anh lấy **balo công tác mở rộng**, vừa máy **17 inch**, giá **589.000đ** nha.', meta: '⚡ Preny AI trả lời sau 2 giây' },
          { kh: 'có màu đen ko e' },
          { ai: 'Dạ có **màu đen, xám, rêu** ạ. Đơn từ 500K **miễn ship**, tặng **áo mưa trùm balo**. Anh lấy **mấy cái** ạ?' },
          { kh: '1 cái màu đen nha' },
          { ai: 'Dạ 1 balo công tác màu đen ạ. Anh gửi em **SĐT và địa chỉ** để em lên đơn nha.' },
          { kh: 'Bảo, 0905 284 619, 48 Nguyễn Văn Linh, Hải Châu, Đà Nẵng' },
          { don: true },
          { ok: true },
        ],
        don: {
          ten: 'Bảo', sdt: '0905 284 619', diaChi: '48 Nguyễn Văn Linh, P. Hải Châu, Đà Nẵng', ma: '#HT26127', phi: 'Miễn phí',
          sp: [
            { img: L(IMG['cong-tac']), ten: 'Balo công tác mở rộng 30→38L · màu đen, tặng áo mưa balo', sl: 1, dv: 'cái', gia: 589000 },
          ],
        },
        anh: {
          img: L(IMG['da-den']),
          kh: 'Shop có balo da như này ko e?',
          ai: 'Dạ em nhận được ảnh **balo da màu đen** rồi ạ. Bên em gần nhất có **balo mini da** giá **399.000đ**, vừa iPad, ví, điện thoại ạ. Anh lấy **mấy cái** để em thêm vào đơn nha?',
        },
      },
      afterSale: {
        loi: 'Cảm ơn anh Bảo đã đặt hàng ở Balo Hành Trình 🎒 Khách lấy balo công tác bên em hay mua thêm mấy món này ạ:',
        sp: [
          { img: L(IMG['tui-chong-soc']), ten: 'Túi chống sốc laptop 16"', gia: 129000 },
          { img: L(IMG['deo-cheo']), ten: 'Túi đeo chéo chống nước', gia: 249000 },
          { img: L(IMG['du-lich']), ten: 'Balo du lịch 40L · ngăn giày riêng', gia: 649000 },
          { img: L(IMG['canvas']), ten: 'Balo canvas viền da vintage', gia: 599000 },
          { img: L(IMG['mini']), ten: 'Balo mini da nữ · vừa iPad', gia: 359000, cu: 399000 },
        ],
        khach: 'Lấy thêm a túi chống sốc nhé',
        pill: '🛍 Khách lấy thêm ngay: đơn tăng từ 589.000đ lên 718.000đ',
        fmm: {
          chao: 'Chào anh Bảo 👋 Sắp Tết rồi, Hành Trình có balo đi chơi Tết, em gửi anh xem nha!',
          img: L(IMG['du-lich']), nhan: 'ĐI CHƠI TẾT',
          ten: 'Balo du lịch 40L', mo: 'Giảm 10% cho khách đã mua, miễn ship.', nut: 'Xem balo',
        },
        zbs: {
          ten: 'Tặng anh Bảo voucher 50.000đ',
          mo: 'Cảm ơn anh đã mua hàng tại Balo Hành Trình. Gửi anh ưu đãi cho lần mua tiếp theo:',
          dong: [['Mã voucher', '**HANHTRINH50**'], ['Ưu đãi', 'Giảm 50.000đ đơn từ 500.000đ'], ['Hạn dùng', '31/01/2027']],
          nut: 'Dùng voucher ngay',
        },
      },
      bamDuoi: {
        cmpDung: ['Khách nhắn xong im → nhắc đúng mẫu balo khách đã hỏi (thẻ <b>#balodulich</b> từ quảng cáo)',
                  'Báo giá xong im → bám đuổi theo giá: quà tặng, miễn ship (thẻ <b>#HoiGia</b>)',
                  'Đúng nhu cầu, đúng lý do im → khách quay lại chốt đơn'],
        hoi: 'Balo này bỏ vừa laptop 16 inch ko shop?',
        traLoiThuong: 'Dạ ko vừa ạ.',
        refImg: L(IMG['quang-cao']), refTen: 'Balo laptop chống nước',
        vd1: {
          kh: 'Balo du lịch 40L có ngăn giày riêng ko shop?',
          ai: 'Dạ có **ngăn giày riêng** ở đáy, vừa giày size 44, giá **649.000đ** ạ.',
          tag: '🏷 #balodulich', tagNote: 'thẻ từ quảng cáo · khách im 1 ngày',
          nhac: 'Anh ơi, em gửi anh <b>ảnh thật balo du lịch 40L</b> xếp đồ đi 3 ngày nè, ngăn giày riêng không lẫn quần áo ạ 🎒',
          dung: '🎯 Theo thẻ #balodulich: nhắc đúng mẫu khách hỏi',
          khach: 'Ok lấy a 1 cái màu rêu nha',
        },
        vd2: {
          kh: 'Balo công tác giá bao nhiêu shop?',
          ai: 'Dạ balo công tác mở rộng giá <b>589.000đ</b> ạ.',
          tag: '🏷 #HoiGia', tagNote: 'báo giá xong khách im 1 ngày',
          nhac: 'Anh ơi, balo công tác anh hỏi hôm qua, đặt trong hôm nay bên em <b>miễn ship và tặng áo mưa trùm balo</b> ạ. Em lên đơn cho anh nha?',
          dung: '🎯 Theo thẻ #HoiGia: bám đuổi theo giá, đúng lý do khách im',
          khach: 'Ok lên a 1 cái màu đen',
        },
      },
      binhLuan: {
        post: '<b>Balo laptop chống nước</b> 🎒 Ngăn laptop chống sốc, vải phủ chống thấm, giá 459K, đơn từ 500K miễn ship',
        img: L(IMG['quang-cao']),
        kav: 'TV', kten: 'Chị Vy', hoi: 'Có màu xám không shop, ship Hà Nội mấy ngày?',
        traLoi: 'Dạ chào chị Vy! Shop vừa nhắn tin tư vấn chi tiết cho chị, chị xem tin nhắn nhé 💬',
        act2: 'Nhắn tin riêng: màu xám, thời gian ship',
        nhan: 'Chào chị Vy! Balo laptop chống nước có <b>màu đen, xám, rêu</b> ạ. Ship Hà Nội <b>2–3 ngày</b>, đơn từ 500K miễn ship. Chị dùng máy <b>bao nhiêu inch</b> ạ?',
        sp: { ten: 'Balo vải gọn nhẹ · màu xám', gia: '389.000đ', img: L(IMG['xam']) },
        khach: 'Máy 14 inch, lấy c màu xám nha',
      },
      duLieu: {
        sai: ['Không có dữ liệu thì tự suy đoán', 'Nói sai: balo chống nước 100%, máy 17 inch cũng vừa', 'Khách đi mưa ướt máy, nhét máy không vừa, đòi trả hàng'],
        hoi: 'Balo laptop này chống nước hoàn toàn ko e? máy a 17 inch bỏ vừa ko',
        aiSai: 'Dạ balo <b>chống nước 100%</b>, mưa to cả tiếng vẫn khô, máy <b>17 inch cũng vừa</b> luôn ạ 🥰',
        thucTe: '⚠ Thực tế: vải chỉ chống thấm mưa nhỏ; ngăn laptop chỉ vừa máy tới 15,6 inch',
        gian: 'Đi mưa về máy ướt, mà máy 17 inch nhét không vừa! Sao shop nói vậy? 😠',
        cho: 'Dạ anh chờ em một chút để em kiểm tra chính xác cho anh nhé!',
        nv: 'Quản lý shop Phúc · người thật',
        nvTraLoi: 'Dạ em xin lỗi anh, tư vấn vậy là sai ạ. Em đổi cho anh balo công tác vừa máy 17 inch, tặng áo mưa trùm balo và voucher 50.000đ cho đơn sau ạ!',
      },
    },
  };
})();
