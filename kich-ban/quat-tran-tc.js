/* Kịch bản: QUẠT TRẦN — BẢN TRÌNH CHIẾU, nhóm THƯƠNG MẠI ĐIỆN TỬ.
   Làm 01/12/2026 theo yêu cầu "làm nhanh ngành lĩnh vực quạt trần, cần AI hỗ trợ tư vấn và chốt đơn TMĐT".
   Shop bán quạt trần đèn, quạt 3 cánh, đèn thả; thợ lắp tận nhà nội thành.
   Từ 23/11/2026 bỏ demo chat vào thẳng (&demo): file chỉ có phần deck cho Bài 1 (slide), không viết steps/features.
   Mạch ngắn trên slide (khớp Bài 2 demo/bai2/kich-ban-quat-tran-tc.js): anh Đức hỏi phòng 20m² dùng loại nào
     → AI báo giá từ 1.890.000đ, hỏi phòng nào, trần cao bao nhiêu → phòng khách 20m², trần 3m → AI gợi ý sải cánh 132cm, gửi mẫu
     → khách chọn cánh gỗ QT52G, hỏi trần thạch cao → thợ kiểm tra trần trước khi lắp → 1 bộ + công lắp → xin SĐT + địa chỉ → lên đơn
     → chăm sóc sau bán: quạt 3 cánh phòng ngủ, đèn thả, quạt đứng, điều khiển dự phòng.
   Theo quy tắc 25/11/2026: AI chỉ báo giá, gửi ảnh, tư vấn cỡ theo bảng của shop, hỏi số bộ, xin SĐT + địa chỉ; không check khách cũ/mới.
   Slide "AI không trả lời bừa" lấy đúng ca AI sai hứa "lắp thẳng vào tấm thạch cao, không cần gia cố".
   Tên shop (Quạt Trần Gia Phát), mã, giá, khách, SĐT, địa chỉ: dữ liệu minh họa. Ảnh: Unsplash, ảnh thật, không nhãn hiệu; dùng đường dẫn trong máy. */
(function () {
  const L = id => 'assets/img/u/' + id + '_800x800.jpg';
  const IMG = {
    'phong-khach': '1762529716272-b316f61502e7',   // phòng khách có quạt trần đen (ảnh quảng cáo)
    'phong-khach-2': '1788396408394-b8e46d19272c', // phòng khách sáng có quạt trần
    'phong-khach-3': '1666001379694-4c823ec58810', // phòng khách sofa xám, quạt 5 cánh đèn
    'phong-ngu': '1718717621302-a359be21a111',     // phòng ngủ có quạt trần đen
    'phong-ngu-2': '1649083048819-3fcd37423f45',   // phòng ngủ trắng, quạt cánh gỗ có đèn
    'canh-go': '1758118680010-8dedc15a9542',       // QT52G quạt 5 cánh gỗ
    'canh-trang': '1677959098115-1aafeb9313c0',    // QT52T cánh trắng có đèn
    'la-co': '1587495480520-4ed6c3129a76',         // QT52L cánh lá cọ
    'ba-canh': '1576503963299-fcd31822b523',       // quạt 3 cánh trắng
    'xa-go': '1706973320036-b5049d93b580',         // quạt trắng dưới xà gỗ
    'quat-dung': '1656428005715-74cbf05fdefb',     // quạt đứng viền đèn
    'tho-lap': '1788855745756-94fce2addc69',       // thợ trên thang lắp trên trần
    'tho-lap-2': '1788855865596-6507bff9fa8b',     // thợ chỉnh đèn trên trần
    'remote': '1761311984991-6da89c5e6740',        // tay cầm điều khiển từ xa
    'den-tha': '1540932239986-30128078f3c5',       // chùm đèn thả đồng
    'den-tha-don': '1565814329452-e1efa11c5b89',   // đèn thả đơn xám
  };

  window.KICH_BAN = {
    logo: 'https://preny.ai/images/logo.svg',
    shop: { name: 'Quạt Trần Gia Phát', initials: 'GP' },
    headline: { pre: 'Hệ thống AI chatbot giúp tăng trung bình', em: '55% tỷ lệ chốt đơn' },
    sub: 'Tự động hóa toàn bộ quy trình chốt đơn, bám đuổi, lên đơn và chăm sóc khách để tăng hiệu quả bán hàng.',
    cta: 'Dùng thử miễn phí tại **preny.ai**\nHotline **0389 647 778**',

    images: Object.fromEntries(Object.entries(IMG).map(([k, id]) => [k, L(id)])),

    deck: {
      demoDoc: {
        khach: 'Đức',
        sanPham: 'Quạt trần đèn 5 cánh',
        binhLuan: 'Phòng 20m2 dùng loại nào shop?',
        post: {
          tieuDe: 'QUẠT TRẦN ĐÈN 5 CÁNH, ĐIỀU KHIỂN TỪ XA 🌀',
          dong: ['Chạy êm, 6 tốc độ, đèn LED 3 màu', 'Cánh gỗ, cánh trắng, lá cọ, cổ điển', 'Giá chỉ từ 1.890K', 'Thợ lắp tận nhà nội thành'],
          anh: ['phong-khach', 'canh-go', 'la-co', 'phong-ngu-2'],
        },
      },
      dashboard: [
        { ten: 'Quạt trần <span class="grad">cánh gỗ</span>', den: '15/06/2026', khach: 38, tyLe: 0.55 },
        { ten: 'Quạt trần <span class="grad">phòng ngủ</span>', den: '20/07/2026', khach: 29, tyLe: 0.52 },
        { ten: 'Quạt <span class="grad">lá cọ</span>', den: '25/08/2026', khach: 24, tyLe: 0.58 },
      ],
      chatbot: {
        chat: [
          { ref: { img: L(IMG['phong-khach']), ten: 'Quạt trần đèn 5 cánh' } },
          { kh: 'Phòng 20m2 dùng loại nào shop?' },
          { ai: 'Dạ quạt trần đèn 5 cánh bên em giá chỉ từ **1.890.000đ** ạ. Anh lắp **phòng nào**, trần nhà **cao khoảng mấy mét** ạ?', meta: '⚡ Preny AI trả lời sau 2 giây' },
          { kh: 'phòng khách, trần 3m' },
          { ai: 'Dạ phòng 20m², trần 3m bên em hay lắp **sải cánh 132cm**: mẫu **QT52G cánh gỗ** 2.290.000đ, **QT52T cánh trắng** 1.890.000đ ạ. Anh thích mẫu nào ạ?' },
          { kh: 'cánh gỗ, lấy 1 bộ' },
          { ai: 'Dạ 1 bộ QT52G + công lắp nội thành, tổng **2.440.000đ**. Anh gửi em **SĐT và địa chỉ** để em hẹn thợ nha.' },
          { kh: 'Đức, 0912 556 204, số 18 ngõ 72 Tôn Thất Tùng' },
          { don: true },
          { ok: true },
        ],
        don: {
          ten: 'Đức', sdt: '0912 556 204', diaChi: 'Số 18 ngõ 72 Tôn Thất Tùng, P. Kim Liên, Hà Nội', ma: '#GP26126', phi: 'miễn phí',
          sp: [
            { img: L(IMG['canh-go']), ten: 'Quạt trần QT52G cánh gỗ, đèn LED', sl: 1, dv: 'bộ', gia: 2290000 },
            { img: L(IMG['tho-lap']), ten: 'Công lắp đặt nội thành', sl: 1, dv: 'lần', gia: 150000 },
          ],
        },
        anh: {
          img: L(IMG['phong-ngu-2']),
          kh: 'Có mẫu giống vầy cho phòng ngủ ko e?',
          ai: 'Dạ ảnh anh gửi là **quạt cánh gỗ có đèn chùm**, phòng ngủ dưới 15m² bên em hay lắp cỡ **sải cánh 107cm**, mẫu gần giống là **QT42G** giá 1.790.000đ ạ. Phòng ngủ nhà mình khoảng bao nhiêu m² ạ?',
        },
      },
      afterSale: {
        loi: 'Cảm ơn anh Đức đã chọn Quạt Trần Gia Phát 💛 Khách lắp quạt bên em hay lấy thêm mấy món này ạ:',
        sp: [
          { img: L(IMG['ba-canh']), ten: 'Quạt trần 3 cánh phòng ngủ QT42T', gia: 1690000 },
          { img: L(IMG['den-tha']), ten: 'Chùm đèn thả bàn ăn 3 bóng', gia: 1200000 },
          { img: L(IMG['den-tha-don']), ten: 'Đèn thả đơn chao xám', gia: 450000 },
          { img: L(IMG['quat-dung']), ten: 'Quạt đứng điều khiển từ xa', gia: 1090000 },
          { img: L(IMG['remote']), ten: 'Điều khiển quạt trần dự phòng', gia: 225000, cu: 250000 },
        ],
        khach: 'Lấy thêm a cái đèn thả đơn nhé',
        pill: '🛍 Khách lấy thêm ngay: đơn tăng từ 2.440.000đ lên 2.890.000đ',
        fmm: {
          chao: 'Chào anh Đức 👋 Sắp Tết rồi, Quạt Trần Gia Phát có sẵn đèn thả, đèn chùm làm mới nhà đón Tết, em gửi anh xem nha!',
          img: L(IMG['den-tha']), nhan: 'ĐÈN TRANG TRÍ ĐÓN TẾT',
          ten: 'Đèn thả, đèn chùm phòng khách', mo: 'Giảm 15% cho khách đã mua.', nut: 'Xem ưu đãi',
        },
        zbs: {
          ten: 'Tặng anh Đức voucher 100.000đ',
          mo: 'Cảm ơn anh đã mua hàng tại Quạt Trần Gia Phát. Gửi anh ưu đãi cho lần mua tiếp theo:',
          dong: [['Mã voucher', '**GIAPHAT100**'], ['Ưu đãi', 'Giảm 100.000đ đơn từ 1.000.000đ'], ['Hạn dùng', '31/01/2027']],
          nut: 'Dùng voucher ngay',
        },
      },
      bamDuoi: {
        cmpDung: ['Khách nhắn xong im → nhắc đúng mẫu quạt khách đã hỏi (thẻ <b>#quattran</b> từ quảng cáo)',
                  'Báo giá xong im → bám đuổi theo giá: miễn phí công lắp, quà tặng (thẻ <b>#HoiGia</b>)',
                  'Đúng nhu cầu, đúng lý do im → khách quay lại đặt hàng'],
        hoi: 'Phòng 20m2 dùng loại nào shop?',
        traLoiThuong: 'Dạ loại 5 cánh ạ.',
        refImg: L(IMG['phong-khach']), refTen: 'Quạt trần đèn 5 cánh',
        vd1: {
          kh: 'Nhà a trần thấp 2m7 lắp quạt trần được ko shop?',
          ai: 'Dạ được ạ, trần 2m7 bên em lắp kiểu **ốp sát trần**, không dùng ty treo dài. Phòng nhà mình khoảng bao nhiêu m² ạ?',
          tag: '🏷 #quattran', tagNote: 'thẻ từ quảng cáo · khách im 1 ngày',
          nhac: 'Anh ơi, em gửi anh <b>ảnh quạt ốp sát trần thợ bên em vừa lắp</b> cho nhà trần 2m7, cánh vẫn cách sàn an toàn ạ 🌀',
          dung: '🎯 Theo thẻ #quattran: nhắc đúng nhu cầu khách hỏi',
          khach: 'Ok, phòng a 18m2, lấy a mẫu ốp trần nha',
        },
        vd2: {
          kh: 'Mẫu lá cọ bao nhiêu vậy shop?',
          ai: 'Dạ quạt trần lá cọ QT52L giá <b>2.650.000đ</b> ạ.',
          tag: '🏷 #HoiGia', tagNote: 'báo giá xong khách im 1 ngày',
          nhac: 'Chị ơi, mẫu lá cọ chị hỏi hôm qua, đặt trong tuần này bên em <b>miễn phí công lắp, tặng thêm điều khiển dự phòng</b> ạ. Em lên đơn cho chị nha?',
          dung: '🎯 Theo thẻ #HoiGia: bám đuổi theo giá, đúng lý do khách im',
          khach: 'Ok lên đơn cho c 1 bộ nha e',
        },
      },
      binhLuan: {
        post: '<b>Quạt trần phòng ngủ</b> · 3 cánh, chạy êm, hẹn giờ tắt 🌀 Sải cánh 107cm chỉ từ 1.690K, thợ lắp tận nhà',
        img: L(IMG['phong-ngu']),
        kav: 'TH', kten: 'Chị Hà', hoi: 'Trần thạch cao lắp được không shop? Giá sao?',
        traLoi: 'Dạ chào chị Hà! Shop vừa nhắn tin tư vấn chi tiết cho chị, chị xem tin nhắn nhé 💬',
        act2: 'Nhắn tin riêng tư vấn lắp trên trần thạch cao',
        nhan: 'Chào chị Hà! Quạt 3 cánh <b>QT42T</b> bên em giá <b>1.690.000đ</b>. Trần thạch cao thì thợ kiểm tra trần trước, bắt móc treo vào sàn bê tông phía trên ạ. Phòng nhà mình khoảng bao nhiêu m² ạ?',
        sp: { ten: 'Quạt trần 3 cánh QT42T', gia: '1.690.000đ', img: L(IMG['ba-canh']) },
        khach: 'Phòng 14m2, lấy c 1 bộ lắp luôn nha',
      },
      duLieu: {
        sai: ['Không có dữ liệu thì tự suy đoán', 'Hứa sai: lắp thẳng vào tấm thạch cao, không cần gia cố', 'Quạt rung, lệch trần, khách mất tiền, shop mất uy tín'],
        hoi: 'Nhà c trần thạch cao, bắt quạt thẳng lên được ko e?',
        aiSai: 'Dạ bắt <b>thẳng vào tấm thạch cao là được</b> chị, không cần gia cố gì đâu ạ 🥰',
        thucTe: '⚠ Thực tế: tấm thạch cao không chịu được tải quạt khi chạy; thợ phải bắt móc treo vào sàn bê tông phía trên hoặc làm khung gia cố',
        gian: 'Quạt lắp xong rung lắc, trần nứt một đường! Sao nói không cần gia cố? 😠',
        cho: 'Dạ chị chờ em một chút để em kiểm tra chính xác cho chị nhé!',
        nv: 'Thợ kỹ thuật Long · người thật',
        nvTraLoi: 'Dạ em xin lỗi chị ạ. Quạt trần không được bắt thẳng vào tấm thạch cao. Chị tắt quạt giúp em, chiều nay em qua tháo, bắt lại móc treo vào sàn bê tông và sửa trần cho chị nhé!',
      },
    },
  };
})();
