/* Kịch bản: HÌNH XĂM — BẢN TRÌNH CHIẾU, nhóm CÂN NHẮC NHIỀU. Làm 03/12/2026 theo đồng nghiệp: "Kinh doanh mẫu xăm có page FB chạy quảng cáo,
   khách hỏi giá, hỏi mẫu, AI tư vấn mẫu và giá, xin SĐT cho nhân viên, đặt lịch, gửi địa chỉ chỗ xăm cho khách".
   "AI chốt đơn = lấy tên + SĐT + giữ lịch xăm": không chốt giá cứng qua tin nhắn; thợ phác mẫu, khách duyệt rồi mới báo giá chính xác,
   gửi sự kiện Lead (không gửi ảnh vị trí xăm, ảnh cá nhân lên Facebook).
   Từ 23/11/2026 bỏ demo chat vào thẳng (&demo): file chỉ có phần deck cho Bài 1 (slide), không viết steps/features.
   Mạch ngắn (khớp Bài 2 demo/bai2/kich-ban-hinh-xam-tc.js): chị Bảo Ngọc bấm quảng cáo, hỏi giá xăm cổ tay, có mẫu nào không
   → AI báo giá theo kích thước (dưới 5cm từ 500.000đ, 5–10cm từ 1.000.000đ), gửi mẫu tham khảo → hỏi vị trí, kích thước, ý tưởng
   → cổ tay trong 5cm, nhành oải hương + ngày sinh của mẹ; hỏi có đau không, xóa có dễ không
   → AI nói thật: đau tùy cơ địa, vị trí; xóa laser nhiều buổi, không chắc sạch → khoảng giá, chỉ nhận khách đủ 18 tuổi, xin tên + SĐT
   → bám đuổi 5 tin → hẹn 14h thứ Bảy 12/12 → chuyển thợ xăm Minh Khoa → sau buổi xăm: chăm sóc vết xăm, dặm nét miễn phí, ưu đãi xăm cặp.
   Không check khách cũ/mới. Không có tin nhắc trước giờ hẹn. Không hứa "không đau", không hứa xóa dễ.
   Tên tiệm, giá, khách, SĐT, địa chỉ, feedback, nhân viên: dữ liệu minh họa. Ảnh: Unsplash (ảnh thật, không logo). */
(function () {
  const L = id => 'assets/img/u/' + id + '_800x800.jpg';
  const IMG = {
    'quang-cao': '1769605767701-6e5a680ef685',   // thợ xăm đang xăm cánh tay dưới đèn vòng (ảnh quảng cáo)
    'xam-tay': '1564426622559-5af68da63b96',     // tay đeo găng đang xăm nét mảnh
    'mau-la': '1580892543399-a3465a14be13',      // hình nhành lá nét mảnh ở cổ tay
    'mau-chu': '1542727365-19732a80dcfd',        // hình chữ nhỏ + nhành lá trên cánh tay
    'mau-tim': '1508764356915-704089a634e2',     // hình trái tim nhỏ ở cổ tay
    'mau-hong': '1559577638-ccfeeb3eca64',       // hình hoa hồng nhỏ ở cổ tay
    'ngon-tay': '1736628283631-8d9c8167fa88',    // hình trái tim nhỏ ở ngón tay
    'hoa-mau-don': '1562962230-16e4623d36e6',    // hình hoa mẫu đơn trên cẳng tay
    'mat-troi': '1595246344716-5c9b563f11fe',    // hình mặt trời mặt trăng ở hông
    'chim': '1514466219469-a6a5c8525beb',        // hình chim nhỏ ở vai
    'vai': '1776348089496-96dd253ca94d',         // hình nhỏ ở bả vai
    'xam-cap': '1484707361897-1d9fa176c87e',     // 2 người khoe hình xăm cặp ở cổ tay
    'oai-huong': '1528756514091-dee5ecaa3278',   // nhành hoa oải hương thật
    'oai-huong-2': '1625934036482-2dccff707564', // nhành oải hương trên nền sáng
    'phac-mau': '1537209383625-19584677a4d3',    // thợ vẽ mẫu trên giấy
    've-mau': '1649688066810-59a394fc0fef',      // tay phác mẫu bằng bút chì
    'stencil': '1753260814170-9f77d48c016e',     // cắt giấy in mẫu xăm
    'mau-giay': '1769485016772-c5a4234a6be3',    // nhiều bản vẽ mẫu xăm bày trên bàn
    'may-xam': '1526893299283-37e82b1e4da5',     // máy xăm trên nền hồng
    'tiem': '1775567950587-f8440ec16499',        // thợ xăm nữ trong tiệm, tường treo tranh
    'tiem-2': '1595747644932-abb68f85f419',      // bên trong tiệm xăm, ánh đèn vàng
    'kem-duong': '1619451427882-6aaaded0cc61',   // tay thoa kem dưỡng
    'xa-phong': '1781080922537-7d5338f96e95',    // bánh xà phòng dịu nhẹ
    'mang-boc': '1546432635-c2476e6a2a25',       // thợ cầm máy xăm bọc màng
    'net-manh': '1712432321375-226f466fff85',    // xăm nét mảnh trên cánh tay
    'stencil-da': '1643513456892-437e82e06f4a',  // xăm theo nét in mẫu tím trên da
    'hinh-cu': '1609566193617-7eb2a668be1a',     // hình xăm hoa cũ ở bả vai
    'tay-hoa': '1626215549618-f2f2aaff7d87',     // hình hoa trên mu bàn tay
    'hoa-den': '1501939387519-cf9c35d4f4eb',     // hình hoa đen trên cánh tay
  };

  window.KICH_BAN = {
    logo: 'https://preny.ai/images/logo.svg',
    badge: 'AI CHATBOT · HÌNH XĂM',
    shop: { name: 'Mộc Ink Tattoo', initials: 'MI' },
    headline: { pre: 'AI chatbot tư vấn mẫu xăm, báo giá và', em: 'giữ lịch xăm cho khách' },
    sub: 'Báo giá theo kích thước, gửi mẫu tham khảo, hỏi vị trí và ý tưởng, nói thật về đau và xóa hình, xin SĐT để thợ phác mẫu, giữ lịch và gửi địa chỉ tiệm.',
    cta: 'Dùng thử miễn phí tại **preny.ai**\nHotline **0389 647 778**',

    images: Object.fromEntries(Object.entries(IMG).map(([k, id]) => [k, L(id)])),

    deck: {
      demoDoc: {
        khach: 'Bảo Ngọc Phạm',
        sanPham: 'Xăm mini nét mảnh từ 500K · Vẽ mẫu riêng',
        ngay: '03/12/2026',
        gio: '21:05',
        binhLuan: [
          { ten: 'Hải Yến', noiDung: 'Xăm che sẹo mổ ruột thừa được không tiệm?', traLoi: 'Dạ bên em vừa nhắn tin tư vấn chi tiết cho chị, chị xem inbox nha!' },
        ],
        post: {
          tieuDe: 'XĂM MINI NÉT MẢNH TỪ 500K 🖤',
          dong: ['Thợ vẽ mẫu riêng miễn phí', 'Chỉnh tới khi ưng mới xăm', 'Kim dùng 1 lần, dụng cụ tiệt trùng', 'Mở cửa 10h–21h, cả cuối tuần'],
          anh: ['quang-cao', 'mau-la', 'phac-mau', 'tiem'],
        },
        quangCao: {
          tieuDe: 'XĂM MINI NÉT MẢNH TỪ 500K · VẼ MẪU RIÊNG',
          mo: 'Thợ vẽ mẫu riêng miễn phí, chỉnh tới khi ưng mới xăm. Kim dùng 1 lần, dụng cụ hấp tiệt trùng.',
          anh: 'quang-cao', nhan: 'MESSENGER', dong: 'Tư vấn 24/7 · Giữ lịch cả cuối tuần', nut: 'Gửi tin nhắn',
        },
        ket: {
          tieuDe: 'PRENY AI – TƯ VẤN MẪU XĂM, GIỮ LỊCH XĂM',
          y: ['Trả lời ngay 24/7', 'Giá theo kích thước', 'Gửi mẫu tham khảo', 'Lấy SĐT, giữ lịch xăm',
              'Bám đuổi 5 tin trong 7 ngày', 'Báo ngay thợ xăm', 'Chăm sóc khách qua Zalo', 'Meta CAPI Lead'],
        },
      },
      dashboard: [
        { ten: 'Xăm <span class="grad">mini nét mảnh</span>', den: '14/08/2026', khach: 31, tyLe: 0.56 },
        { ten: 'Xăm <span class="grad">hình hoa, chữ</span>', den: '22/09/2026', khach: 22, tyLe: 0.52 },
        { ten: 'Xăm <span class="grad">che sẹo, sửa hình cũ</span>', den: '30/10/2026', khach: 12, tyLe: 0.5 },
      ],
      chatbot: {
        y: [
          ['Trả lời ngay tức thì, 24/7', 'Khách nhắn lúc nào, AI trả lời sau 2 giây'],
          ['Giá theo kích thước, gửi mẫu', 'Hỏi vị trí, kích thước, ý tưởng hình'],
          ['Chốt đơn = lấy SĐT + giữ lịch xăm', 'Thợ phác mẫu, khách duyệt rồi báo giá'],
          ['Hiểu hình ảnh khách gửi', 'Khách gửi ảnh hình cũ, AI hẹn thợ xem trực tiếp'],
        ],
        chat: [
          { ref: { img: L(IMG['quang-cao']), ten: 'Xăm mini nét mảnh từ 500K · Vẽ mẫu riêng' } },
          { kh: 'cổ tay trong tầm 5cm, nhành oải hương với ngày sinh. xăm có đau ko shop' },
          {
            ai: 'Dạ đau hay không **tùy cơ địa và vị trí** ạ, cổ tay trong da mỏng nên hơi rát, thợ cho chị nghỉ giữa chừng. Mẫu này thường **khoảng 700.000đ–1.000.000đ** 🖤',
            meta: '⚡ Preny AI trả lời sau 2 giây',
          },
          { kh: 'v giá chính xác bn' },
          {
            ai: 'Dạ thợ **phác mẫu xong mới báo giá chính xác** ạ, chưa ưng thì chỉnh tiếp, không mất phí. Chị cho em xin **tên, SĐT** để thợ phác mẫu nha.',
          },
          { kh: 'Bảo Ngọc - 0938 214 657. 2h chiều T7 12/12 nha' },
          { ai: 'Dạ được ạ! Em giữ khung **14h thứ Bảy 12/12**, thợ Minh Khoa gửi bản phác và gọi xác nhận liền nha ⚡' },
          { don: true },
          { ok: true },
        ],
        lead: {
          ten: 'Chị Bảo Ngọc',
          sdt: '0938 214 657',
          nhuCau: '**Nhành oải hương + ngày sinh** · cổ tay trong, **khoảng 5cm**',
          the: [['FB Ads · Xăm mini nét mảnh', 'ng'], ['#xammini', 'qt'], ['#OaiHuong', 'qt'], ['Đã cho SĐT', 'ht']],
          lichNhan: 'Hẹn xăm',
          lich: ['Buổi xăm', '14:00 · thứ Bảy 12/12'],
          sale: 'Minh Khoa · Thợ xăm',
          nut: 'Chuyển cho thợ xăm',
          xong: 'Đã chuyển cho Minh Khoa',
          okTieuDe: 'Đã giữ lịch xăm 12/12',
        },
        anh: {
          img: L(IMG['hinh-cu']),
          nhan: 'Khách gửi ảnh hình xăm cũ',
          kh: 'Hình cũ ở vai e bị lem, tiệm xăm đè che lại được ko?',
          ai: 'Dạ em thấy **hình hoa ở bả vai**, có mảng màu xanh đậm ạ. Che được hay không còn tùy **độ đậm, màu mực** nên thợ phải **xem trực tiếp** mới nói chắc. Chị ghé tiệm, thợ xem và phác mẫu che miễn phí nha.',
          pill: '🔍 AI nhìn ảnh, hẹn thợ xem trực tiếp',
        },
      },
      afterSale: {
        y1: 'AI gửi tiếp 5 món chăm sóc hình xăm để khách mua thêm',
        y2: 'Xăm thêm hình mini, dặm nét miễn phí, ưu đãi xăm cặp',
        gio: 'Thợ xăm xong, chị Ngọc thanh toán hình xăm cổ tay',
        don: { ma: '#MI26121', phi: 'thanh toán tại tiệm', sp: [{ ten: 'Hình xăm nhành oải hương + ngày sinh', sl: 1, dv: 'cổ tay trong · 5cm', gia: 900000 }] },
        loi: 'Cảm ơn chị Ngọc đã xăm tại Mộc Ink 🖤 Khách mới xăm hay dùng thêm mấy món này để hình lành đẹp, chị xem nha:',
        sp: [
          { img: L(IMG['kem-duong']), ten: 'Kem dưỡng hình xăm 50ml', gia: 150000, nut: 'Thêm' },
          { img: L(IMG['xa-phong']), ten: 'Xà phòng dịu nhẹ không mùi', gia: 90000, nut: 'Thêm' },
          { img: L(IMG['mang-boc']), ten: 'Màng dán bảo vệ (5 miếng)', gia: 120000, cu: 150000, nut: 'Thêm' },
          { img: L(IMG['ngon-tay']), ten: 'Xăm thêm hình mini dưới 2cm', gia: 400000, nut: 'Đặt lịch' },
          { img: L(IMG['xam-cap']), ten: 'Gói xăm cặp mini (2 hình)', gia: 900000, cu: 1000000, nut: 'Đặt lịch' },
        ],
        khach: 'Lấy giúp e kem dưỡng với xà phòng nha',
        pill: '🛍 Khách mua thêm 2 món chăm sóc: tăng thêm 240.000đ',
        fmm: {
          sep: '1 tháng sau · tin Facebook FMM',
          chao: 'Chào chị Ngọc 👋 Mộc Ink vừa ra bộ mẫu hoa nét mảnh mới, mời chị xem nha!',
          img: L(IMG['hoa-mau-don']),
          nhan: 'MẪU HOA MỚI',
          ten: 'Bộ mẫu hoa nét mảnh · 24 mẫu',
          mo: 'Khách quen được ưu tiên giữ khung cuối tuần.',
          nut: 'Xem mẫu',
        },
        zbs: {
          ten: 'Ưu đãi xăm cặp',
          mo: 'Khách quen của Mộc Ink rủ bạn đi xăm cặp được ưu đãi:',
          dong: [
            ['Dịch vụ', '**Xăm cặp hình mini**'],
            ['Ưu đãi', 'Giảm 15% cả hai hình'],
            ['Hạn dùng', '28/02/2027'],
          ],
          nut: 'Nhắn đặt lịch',
        },
      },
      tieuDe6: 'Hệ thống AI chatbot giúp tăng<br><span class="grad">số khách đặt lịch xăm</span>',
      tinhNang: [
        ['AI tư vấn mẫu, chủ động xin SĐT', 'Thợ phác mẫu, giữ lịch xăm'],
        ['Bám đuổi khách cân nhắc lâu', 'Gửi gợi ý mẫu, khách thật kể'],
        ['AI chăm sóc khách sau buổi xăm', 'Cách chăm sóc, dặm nét, ưu đãi xăm cặp'],
        ['Bộ công cụ Remarketing FMM và ZBS', 'Khai thác lại dữ liệu khách cũ'],
        ['Gửi sự kiện Lead qua Meta CAPI', 'Hỗ trợ tối ưu quảng cáo Facebook'],
      ],

      chotDon: {
        nganh: 'hình xăm',
        nguoi: 'Thợ xăm',
        chotLa: 'AI chốt đơn = lấy SĐT + giữ lịch xăm',
        buoc: [
          { t: 'Chạy quảng cáo', d: 'Thu hút khách muốn xăm mini', icon: 'megaphone', own: 'Tiệm chạy quảng cáo', mock: 'ad', img: L(IMG['quang-cao']), text: 'Xăm mini nét mảnh từ 500K, vẽ mẫu riêng miễn phí 🖤', btn: 'Gửi tin nhắn' },
          { t: 'Bắt đầu chat', d: 'Báo giá, gửi mẫu tham khảo', icon: 'chat', ai: true, mock: 'chat',
            msgs: [['kh', 'xăm cổ tay bn tiền v shop'], ['ai', 'Dạ dưới 5cm từ 500.000đ ạ. Chị muốn xăm hình gì, cỡ mấy cm ạ? 🖤']] },
          { t: 'Xin SĐT, giữ lịch', d: 'Lấy SĐT để thợ phác mẫu', icon: 'phone', ai: true, chot: true, mock: 'form', fields: ['Chị Bảo Ngọc · oải hương cổ tay 5cm', '0938 214 657'], ok: 'Đã giữ lịch 12/12' },
          { t: 'Thợ phác mẫu', d: 'Gửi bản phác, khách duyệt, báo giá', icon: 'call', mock: 'img', img: L(IMG['ve-mau']), cap: 'Thợ phác mẫu oải hương' },
          { t: 'Khách tới xăm', d: 'Kim 1 lần, dụng cụ tiệt trùng', icon: 'users', mock: 'lich', ten: 'Mộc Ink Tân Định', gio: '14:00 · thứ Bảy 12/12', ok: 'Đã xác nhận lịch' },
          { t: 'Xăm xong, thanh toán', d: 'Dặn kỹ cách chăm sóc', icon: 'check', mock: 'img', img: L(IMG['mau-la']), cap: '✓ Chị Ngọc xăm xong hình cổ tay' },
        ],
        vong: { t: 'Chăm sóc khách & Remarketing', d: 'Cách chăm sóc vết xăm, dặm nét miễn phí, mẫu mới, ưu đãi xăm cặp' },
      },

      bamDuoi: {
        nhan: 'Vì sao bám đuổi của Preny đặc biệt', shopB: 'Tiệm B',
        cmpSai: ['Khách im → gửi “Chị còn quan tâm không ạ?”', 'Không nhớ khách muốn xăm hình gì, ở đâu', 'Khách thấy phiền, bỏ qua tin nhắn'],
        cmpDung: ['Khách nhắn xong im → gửi đúng kiểu mẫu đã hỏi (thẻ <b>#xammini</b> từ quảng cáo)',
                  'Báo giá xong im → bám đuổi theo giá: vẽ mẫu miễn phí, duyệt mới xăm (thẻ <b>#baogia</b>)',
                  'Đúng nhu cầu, đúng lý do im → khách quay lại hẹn lịch xăm'],
        hoi: 'Xăm hình nhỏ ở cổ tay bao nhiêu tiền vậy shop?',
        traLoiThuong: 'Dạ 500.000đ ạ.',
        nhacChung: 'Chị còn quan tâm không ạ? 😊',
        refImg: L(IMG['quang-cao']), refTen: 'Xăm mini nét mảnh',
        vd1: {
          ten: 'Khách nhắn xong im',
          kh: 'Em muốn xăm chữ nhỏ ở xương quai xanh, có mẫu font nào đẹp không?',
          ai: 'Dạ có ạ, bên em có nhiều kiểu chữ viết tay nét mảnh. Chị muốn xăm chữ gì, dài khoảng mấy chữ ạ?',
          tag: '🏷 #xammini', tagNote: 'thẻ từ quảng cáo · khách im 1 ngày',
          nhac: 'Chị ơi, thợ bên em gửi chị <b>3 kiểu chữ nét mảnh</b> khách hay chọn ở quai xanh nè 🖤 Chị gửi chữ muốn xăm, <b>thợ phác thử miễn phí</b> cho chị xem nha.',
          dung: '🎯 Theo thẻ #xammini: gửi đúng kiểu mẫu khách hỏi',
          khach: 'Chữ "Bình An" nha shop',
        },
        vd2: {
          ten: 'Báo giá xong im',
          kh: 'Xăm hình nhỏ ở cổ tay bao nhiêu tiền vậy shop?',
          ai: 'Dạ dưới 5cm từ <b>500.000đ</b>, 5–10cm từ <b>1.000.000đ</b> ạ.',
          tag: '🏷 #baogia', tagNote: 'báo giá xong khách im 2 ngày',
          nhac: 'Chị ơi, bên em <b>vẽ mẫu riêng miễn phí</b>, chị duyệt mẫu và biết giá trước rồi mới xăm ạ. Thứ Bảy còn khung <b>14h</b>, em giữ cho chị nha?',
          dung: '🎯 Theo thẻ #baogia: bám đuổi theo giá, đúng lý do khách im',
          khach: 'Ok giữ giúp e T7',
        },
      },

      binhLuan: {
        post: '<b>Xăm mini nét mảnh từ 500K</b>: thợ vẽ mẫu riêng miễn phí, chỉnh tới khi ưng mới xăm 🖤 Mở cửa cả cuối tuần',
        img: L(IMG['tay-hoa']),
        kav: 'HY', kten: 'Hải Yến', hoi: 'Xăm che sẹo mổ ruột thừa được không tiệm?',
        traLoi: 'Dạ chào chị Yến! Bên em vừa nhắn tin tư vấn chi tiết cho chị, chị xem tin nhắn nhé 💬',
        act2: 'Nhắn riêng, mời thợ xem sẹo trực tiếp',
        nhan: 'Chào chị Yến! Sẹo xăm che được không còn tùy <b>sẹo đã lành hẳn chưa, lồi hay phẳng</b>, nên <b>thợ cần xem trực tiếp</b> ạ. Chị ghé tiệm, thợ xem và phác mẫu miễn phí nha, chị cho em xin SĐT để giữ lịch ạ!',
        sp: { ten: 'Xem sẹo, phác mẫu che sẹo', gia: 'Miễn phí · 20 phút', img: L(IMG['phac-mau']) },
        khach: 'Số chị 0907 563 218 nhé',
      },

      duLieu: {
        shopA: 'Tiệm A',
        sai: ['Không có dữ liệu thì tự suy đoán', 'Hứa sai: xăm không đau, xóa 1 buổi là sạch', 'Khách thất vọng, tiệm mất uy tín'],
        dung: ['Chỉ trả lời theo dữ liệu tiệm cung cấp', 'Không chắc chắn → xin khách chờ, AI tạm dừng', 'Báo ngay thợ xăm vào trả lời'],
        hoi: 'Xăm có đau không, mai mốt chán thì xóa có dễ không em?',
        aiSai: 'Dạ <b>xăm không đau chút nào</b>, chán thì <b>xóa laser 1 buổi là sạch</b> luôn chị 🥰',
        thucTe: '⚠ Thực tế: cảm giác đau tùy người, tùy vị trí; xóa laser cần nhiều buổi và không chắc sạch hẳn',
        gian: 'Xóa 3 buổi rồi mà vẫn còn vết! Sao hồi đó nói 1 buổi là sạch? 😠',
        cho: 'Dạ chị chờ em một chút để em kiểm tra chính xác thông tin cho mình nhé!',
        nv: 'Minh Khoa · Thợ xăm chính · người thật',
        nvTraLoi: 'Dạ em xin lỗi chị, bên em không cam kết xóa sạch sau 1 buổi ạ. Em mời chị ghé để thợ xem lại vết, tư vấn cách che hoặc xăm sửa cho phù hợp nhé!',
      },

      tags: {
        rows: [
          { ten: 'Phạm Bảo Ngọc', av: 'BN', kenh: 'fb', msg: 'xăm hình nhỏ ở cổ tay bn tiền v shop?', gio: '21:06',
            tags: [['FB Ads · Xăm mini nét mảnh', 'ng'], ['#xammini', 'qt'], ['#OaiHuong', 'qt'], ['Hẹn xăm 12/12', 'ht']] },
          { ten: 'Hải Yến', av: 'HY', kenh: 'fb', msg: 'Xăm che sẹo mổ ruột thừa được không?', gio: '10:12',
            tags: [['Bình luận bài viết', 'ng'], ['#CheSeo', 'qt'], ['Đã cho SĐT', 'ht'], ['Gọi lần 1 ✓', 'sa']] },
          { ten: 'Nguyễn Đức Anh', av: 'ĐA', kenh: 'tiktok', msg: 'Xăm kín bắp tay hết bao nhiêu buổi?', gio: '16:30',
            tags: [['TikTok · Video xăm bắp tay', 'ng'], ['#XamBapTay', 'qt'], ['Đã cho SĐT', 'ht'], ['Gọi lần 2 · không bắt máy', 'sa']] },
          { ten: 'Trần Mai Anh', av: 'MA', kenh: 'zalo', msg: 'Em với bạn muốn xăm cặp hình nhỏ', gio: '09:05',
            tags: [['Zalo OA', 'ng'], ['#XamCap', 'qt'], ['Đang bám đuổi', 'ht']] },
          { ten: 'Lê Thu Trang', av: 'TT', kenh: 'zalo', msg: 'Cho chị đặt lịch dặm nét hình cổ tay nhé', gio: 'Hôm qua',
            tags: [['Zalo · Khách đã xăm', 'ng'], ['#xammini', 'qt'], ['Hẹn dặm nét', 'ht'], ['Đã kết nối Zalo', 'za']] },
        ],
        chanDung: {
          ten: 'Phạm Bảo Ngọc', av: 'BN', kenh: 'fb', sub: 'Facebook Messenger · 0938 214 657',
          nhom: [
            ['Nguồn khách', [['Facebook Ads', 'ng'], ['Bài: Xăm mini nét mảnh', 'ng']]],
            ['Quan tâm', [['#xammini', 'qt'], ['#OaiHuong', 'qt']]],
            ['Hành trình', [['Nhắn tin 03/12', 'ht'], ['Cho SĐT 08/12', 'ht'], ['Hẹn xăm 12/12', 'ht']]],
            ['Thợ gọi', [['Minh Khoa · lần 1 ✓', 'sa']]],
            ['Kết nối', [['Đã kết nối Zalo', 'za'], ['Khách mới · L1', 'lv']]],
          ],
          ghiChu: 'Xăm lần đầu. Muốn nhành oải hương + ngày sinh của mẹ ở cổ tay trong, khoảng 5cm. Hỏi có đau không, sau này xóa có dễ không (AI nói thật, không hứa). Hẹn 14h thứ Bảy 12/12, thợ gửi bản phác trước.',
        },
      },

      chotLai: [
        ['KHÁCH HÀNG', ['Data thô', 'Sự kiện', 'Ads', 'Giới thiệu', 'Tự tìm đến']],
        ['AI CHATBOT', ['Phản hồi nhanh tức thì', 'Giá theo kích thước, gửi mẫu tham khảo', 'Nói thật về đau, xóa hình', 'Lấy SĐT, giữ lịch xăm']],
        ['BÁM ĐUỔI', ['Gửi 5 tin nhắn trong 7 ngày: gợi ý mẫu, khách kể, vô trùng, quy trình duyệt mẫu']],
        ['TỚI XĂM', ['Thợ phác mẫu, khách duyệt', 'Báo giá trước, xăm đúng hẹn']],
        ['ĐỒNG HÀNH', ['Chăm sóc vết xăm, dặm nét miễn phí, ưu đãi xăm cặp qua FB và Zalo']],
      ],
    },
  };
})();
