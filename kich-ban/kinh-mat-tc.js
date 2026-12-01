/* Kịch bản: KÍNH MẮT NHIỀU MÃ SẢN PHẨM — BẢN TRÌNH CHIẾU, nhóm THƯƠNG MẠI ĐIỆN TỬ.
   Làm 01/12/2026 theo yêu cầu "làm ngành Kinh doanh kính mắt nhiều mã sản phẩm TMĐT".
   Shop bán hơn 300 mã gọng kính, kính râm, cắt tròng cận theo đơn đo mắt, giao toàn quốc.
   Từ 23/11/2026 bỏ demo chat vào thẳng (&demo): file chỉ có phần deck cho Bài 1 (slide), không viết steps/features.
   Mạch ngắn trên slide (khớp Bài 2 demo/bai2/kich-ban-kinh-mat-tc.js): chị Lan hỏi giá mã GK08
     → AI báo giá đúng mã, 3 màu, hỏi đeo cận không, mặt to hay nhỏ → mặt nhỏ, muốn gọng mảnh → AI gửi mã KL03, KL05, KL07
     → khách chọn KL03, gửi độ theo đơn đo mắt → 539.000đ → xin SĐT + địa chỉ → lên đơn
     → chăm sóc sau bán: kính râm, gọng khác, hộp kính.
   Theo quy tắc 25/11/2026: AI chỉ báo giá, gửi ảnh, hỏi mã, độ, xin SĐT + địa chỉ; không tự đoán độ, không check khách cũ/mới.
   Không hứa kết quả cho mắt: slide "AI không trả lời bừa" lấy đúng ca AI sai hứa "tròng chống ánh sáng xanh làm giảm độ cận".
   Tên shop (Kính Mắt Minh Quang), mã, giá, khách, SĐT, địa chỉ: dữ liệu minh họa. Ảnh: Unsplash, ảnh thật, không nhãn hiệu; dùng đường dẫn trong máy. */
(function () {
  const L = id => 'assets/img/u/' + id + '_800x800.jpg';
  const IMG = {
    'khay-gong': '1608539733377-5557e02926b5',   // khay trưng bày nhiều mã gọng (ảnh quảng cáo)
    'tuong-kinh': '1486250944723-86bca2b15b06',  // tường gọng nhiều màu
    'lo-gong': '1534078477103-9f6a18b3a5e2',     // rất nhiều gọng xếp hàng
    'gk-den': '1483412468200-72182dbbc544',      // GK08 gọng tròn nhựa đen
    'gk-trong': '1625591339971-4c9a87a66871',    // gọng nhựa xám trong
    'kl03': '1602703522866-fb486308da5d',        // KL03 tròn mảnh viền đen càng vàng
    'kl05': '1614715838608-dd527c46231d',        // KL05 tròn bạc
    'kl07': '1652328072963-ac78af63cb78',        // KL07 tròn mảnh bạc nhạt
    'browline': '1574258495973-f010dfbb5371',    // gọng browline
    'doi-moi': '1760446031441-65f456460d59',     // gọng mắt mèo đồi mồi
    'deo-manh': '1485875437342-9b39470b3d95',    // khách nữ đeo gọng tròn mảnh
    'thu-kinh': '1604781099561-c70393a38a6d',    // khách thử kính trước tường gọng
    'nam-deo': '1568602471122-7832951cc4c5',     // khách nam đeo kính
    'hop-den': '1632986636968-04958bfbbf3f',     // hộp kính cứng
    'kr-tron': '1511499767150-a48a237f0083',     // kính râm tròn gọng vàng
    'kr-trong': '1577803645773-f96470509666',    // kính râm gọng trong tròng nâu
    'ke-kinh-ram': '1611012595366-18cf16280487', // kệ kính râm nhiều màu
  };

  window.KICH_BAN = {
    logo: 'https://preny.ai/images/logo.svg',
    shop: { name: 'Kính Mắt Minh Quang', initials: 'MQ' },
    headline: { pre: 'Hệ thống AI chatbot giúp tăng trung bình', em: '58% tỷ lệ chốt đơn' },
    sub: 'Tự động hóa toàn bộ quy trình chốt đơn, bám đuổi, lên đơn và chăm sóc khách để tăng hiệu quả bán hàng.',
    cta: 'Dùng thử miễn phí tại **preny.ai**\nHotline **0389 647 778**',

    images: Object.fromEntries(Object.entries(IMG).map(([k, id]) => [k, L(id)])),

    deck: {
      demoDoc: {
        khach: 'Lan',
        sanPham: 'Hơn 300 mã gọng kính',
        binhLuan: 'Mã GK08 giá sao shop?',
        post: {
          tieuDe: '300+ MÃ GỌNG KÍNH MỚI VỀ 👓',
          dong: ['Gọng nhựa dẻo, kim loại mảnh, tròn, vuông', 'Mỗi mã 3–5 màu', 'Gọng chỉ từ 199K', 'Cắt tròng cận theo đơn đo mắt, giao toàn quốc'],
          anh: ['khay-gong', 'tuong-kinh', 'kl03', 'deo-manh'],
        },
      },
      dashboard: [
        { ten: 'Gọng kim loại <span class="grad">mảnh</span>', den: '18/07/2026', khach: 41, tyLe: 0.58 },
        { ten: 'Gọng nhựa <span class="grad">dẻo</span>', den: '26/08/2026', khach: 33, tyLe: 0.55 },
        { ten: 'Kính râm <span class="grad">đi biển</span>', den: '30/09/2026', khach: 28, tyLe: 0.61 },
      ],
      chatbot: {
        chat: [
          { ref: { img: L(IMG['khay-gong']), ten: 'Hơn 300 mã gọng kính' } },
          { kh: 'Mã GK08 giá sao shop?' },
          { ai: 'Dạ mã **GK08 gọng tròn nhựa dẻo** giá **259.000đ**, có 3 màu đen, xám trong, nâu trà ạ. Chị đeo **cận** không, mặt mình **to hay nhỏ** ạ?', meta: '⚡ Preny AI trả lời sau 2 giây' },
          { kh: 'c cận, mặt nhỏ, có gọng nào mảnh hơn ko' },
          { ai: 'Dạ gọng mảnh có mã **KL03** tròn viền đen 289K, **KL05** tròn bạc 279K, **KL07** siêu mảnh 299K ạ. Chị thích mã nào, gõ giúp em **độ 2 mắt** trong đơn đo nha.' },
          { kh: 'KL03 nha, trái 2.0 phải 2.25' },
          { ai: 'Dạ gọng KL03 + tròng cận chống ánh sáng xanh, tổng **539.000đ**, miễn phí giao. Chị gửi em **SĐT và địa chỉ** để em lên đơn nha.' },
          { kh: 'Lan, 0907 318 264, 45/12 Nguyễn Gia Trí, P. Thạnh Mỹ Tây' },
          { don: true },
          { ok: true },
        ],
        don: {
          ten: 'Lan', sdt: '0907 318 264', diaChi: '45/12 Nguyễn Gia Trí, P. Thạnh Mỹ Tây, TP.HCM', ma: '#MQ26126', phi: 'miễn phí',
          sp: [
            { img: L(IMG['kl03']), ten: 'Gọng KL03 tròn mảnh viền đen', sl: 1, dv: 'cái', gia: 289000 },
            { img: L(IMG['gk-trong']), ten: 'Tròng cận chống ánh sáng xanh (T 2.0 · P 2.25)', sl: 1, dv: 'cặp', gia: 250000 },
          ],
        },
        anh: {
          img: L(IMG['deo-manh']),
          kh: 'Có mẫu y như hình này ko e?',
          ai: 'Dạ ảnh chị gửi là **gọng tròn kim loại mảnh**, bên em gần giống nhất là mã **KL05 tròn bạc** 279.000đ và **KL07 siêu mảnh** 299.000đ ạ. Chị muốn em gửi ảnh thật 2 mã này không ạ?',
        },
      },
      afterSale: {
        loi: 'Cảm ơn chị Lan đã chọn Kính Mắt Minh Quang 💛 Khách đeo kính cận bên em hay lấy thêm mấy mã này ạ:',
        sp: [
          { img: L(IMG['kr-tron']), ten: 'Kính râm tròn gọng vàng KR02', gia: 250000 },
          { img: L(IMG['kr-trong']), ten: 'Kính râm gọng trong KR05', gia: 270000 },
          { img: L(IMG['doi-moi']), ten: 'Gọng mắt mèo đồi mồi GK21', gia: 279000 },
          { img: L(IMG['browline']), ten: 'Gọng browline nửa viền GK17', gia: 259000 },
          { img: L(IMG['hop-den']), ten: 'Hộp kính cứng chống móp', gia: 54000, cu: 60000 },
        ],
        khach: 'Lấy thêm c cái kính râm KR02 nhé',
        pill: '🛍 Khách lấy thêm ngay: đơn tăng từ 539.000đ lên 789.000đ',
        fmm: {
          chao: 'Chào chị Lan 👋 Sắp Tết rồi, Kính Mắt Minh Quang vừa về hơn 80 mã kính râm cho chuyến đi chơi, em gửi chị xem nha!',
          img: L(IMG['ke-kinh-ram']), nhan: 'KÍNH RÂM ĐI CHƠI TẾT',
          ten: 'Hơn 80 mã kính râm, cắt được tròng râm có độ', mo: 'Giảm 15% cho khách đã mua.', nut: 'Xem ưu đãi',
        },
        zbs: {
          ten: 'Tặng chị Lan voucher 50.000đ',
          mo: 'Cảm ơn chị đã mua kính tại Kính Mắt Minh Quang. Gửi chị ưu đãi cho lần mua tiếp theo:',
          dong: [['Mã voucher', '**MINHQUANG50**'], ['Ưu đãi', 'Giảm 50.000đ đơn từ 400.000đ'], ['Hạn dùng', '31/01/2027']],
          nut: 'Dùng voucher ngay',
        },
      },
      bamDuoi: {
        cmpDung: ['Khách nhắn xong im → nhắc đúng mã gọng khách đã hỏi (thẻ <b>#kinhcan</b> từ quảng cáo)',
                  'Báo giá xong im → bám đuổi theo giá: giao miễn phí, quà tặng (thẻ <b>#HoiGia</b>)',
                  'Đúng nhu cầu, đúng lý do im → khách quay lại đặt hàng'],
        hoi: 'Mã GK08 giá sao shop?',
        traLoiThuong: 'Dạ 259.000đ ạ.',
        refImg: L(IMG['khay-gong']), refTen: 'Hơn 300 mã gọng kính',
        vd1: {
          kh: 'Cận 4 độ cắt tròng mỏng được không shop?',
          ai: 'Dạ được ạ, cận từ 4 độ bên em có tròng mỏng chiết suất cao. Chị gõ giúp em độ 2 mắt trong đơn đo nha.',
          tag: '🏷 #kinhcan', tagNote: 'thẻ từ quảng cáo · khách im 1 ngày',
          nhac: 'Chị ơi, em gửi chị <b>ảnh kính cận 4 độ khách bên em vừa cắt</b>, tròng mỏng nên viền kính gọn, không bị dày ạ 👓',
          dung: '🎯 Theo thẻ #kinhcan: nhắc đúng nhu cầu khách hỏi',
          khach: 'Ok, c gửi độ nè, cắt cho c gọng GK08 nha',
        },
        vd2: {
          kh: 'Mã KL07 bao nhiêu vậy shop?',
          ai: 'Dạ gọng KL07 siêu mảnh giá <b>299.000đ</b> ạ.',
          tag: '🏷 #HoiGia', tagNote: 'báo giá xong khách im 1 ngày',
          nhac: 'Anh ơi, gọng KL07 anh hỏi hôm qua, cắt kèm tròng bên em <b>giao miễn phí, tặng thêm hộp kính cứng</b> ạ. Em lên đơn cho anh nha?',
          dung: '🎯 Theo thẻ #HoiGia: bám đuổi theo giá, đúng lý do khách im',
          khach: 'Ok lên đơn cho a, a gửi độ luôn',
        },
      },
      binhLuan: {
        post: '<b>Gọng nam bản to</b> · nhựa dẻo, kim loại, hơn 60 mã cho mặt to 👓 Gọng chỉ từ 229K, cắt tròng cận lấy nhanh',
        img: L(IMG['nam-deo']),
        kav: 'TV', kten: 'Anh Tuấn', hoi: 'Mặt to đeo gọng nào hợp shop? Giá sao?',
        traLoi: 'Dạ chào anh Tuấn! Shop vừa nhắn tin gửi anh mấy mã gọng bản to, anh xem tin nhắn nhé 💬',
        act2: 'Nhắn tin riêng gửi mã gọng bản to cho mặt to',
        nhan: 'Chào anh Tuấn! Gọng vuông bản to <b>GK30</b> bên em giá <b>249.000đ</b>, có 4 màu, khách nam mặt to hay chọn ạ. Anh đeo cận không ạ?',
        sp: { ten: 'Gọng vuông bản to GK30', gia: '249.000đ', img: L(IMG['gk-den']) },
        khach: 'Có cận, lấy a màu đen, a gửi độ nha',
      },
      duLieu: {
        sai: ['Không có dữ liệu thì tự suy đoán', 'Hứa sai: tròng chống ánh sáng xanh làm giảm độ cận', 'Khách mất tiền, độ vẫn tăng, shop mất uy tín'],
        hoi: 'Con c cận 3 độ, đeo tròng chống ánh sáng xanh có giảm độ ko e?',
        aiSai: 'Dạ đeo tròng này <b>6 tháng là giảm độ cận</b>, bé đeo đều là hết cận luôn chị 🥰',
        thucTe: '⚠ Thực tế: tròng chống ánh sáng xanh chỉ lọc bớt ánh sáng xanh từ màn hình, không làm giảm độ cận; độ cận cần đo và theo dõi tại cơ sở khám mắt',
        gian: 'Bé đeo nửa năm rồi đi đo còn tăng độ! Sao nói giảm cận? 😠',
        cho: 'Dạ chị chờ em một chút để em kiểm tra chính xác cho chị nhé!',
        nv: 'Kỹ thuật viên Hưng · người thật',
        nvTraLoi: 'Dạ em xin lỗi chị ạ. Tròng chống ánh sáng xanh không làm giảm độ cận. Em gọi chị ngay để xem lại độ mới của bé và tư vấn tròng đúng nhé!',
      },
    },
  };
})();
