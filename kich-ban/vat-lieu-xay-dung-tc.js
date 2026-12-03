/* Kịch bản: VẬT LIỆU XÂY DỰNG — BẢN TRÌNH CHIẾU, nhóm CÂN NHẮC NHIỀU. Làm 03/12/2026 theo yêu cầu đồng nghiệp:
   "kịch bản Vật liệu xây dựng, cái này liên quan cân nhắc, gửi dữ liệu về cho sale".
   "AI chốt đơn = lấy tên + SĐT + nhu cầu công trình (m², địa chỉ, mẫu thích) rồi đẩy về cho sale": AI không tự tính số lượng, tổng tiền;
   nhân viên kinh doanh tính theo mặt bằng thật (có phần cắt gạch, hao hụt) rồi báo giá. Gửi sự kiện Lead lên Facebook.
   Từ 23/11/2026 bỏ demo chat vào thẳng (&demo): file chỉ có phần deck cho Bài 1 (slide), không viết steps/features.
   Mạch ngắn (khớp Bài 2 demo/bai2/kich-ban-vat-lieu-xay-dung-tc.js): chị Minh Thư bấm quảng cáo gạch bông, hỏi giá 1m²
   → AI báo gạch bông 20x20 từ 245.000đ/m², gạch lát 60x60 từ 165.000đ/m² → hỏi công trình gì, bao nhiêu m², khu vực nào
   → nhà phố đang sửa ở Gò Vấp, phòng khách + bếp khoảng 45m², sân trước, thích mẫu xanh trắng; hỏi cần mua bao nhiêu, hết bao nhiêu tiền
   → AI để nhân viên tính theo mặt bằng, mời ghé showroom, xin tên + SĐT → bám đuổi 5 tin → hẹn xem mẫu 9h thứ Bảy 12/12
   → đẩy dữ liệu cho sale Hoàng Nam → sau buổi xem mẫu: lưu ý trước khi lát, mẹo giữ gạch bông, ưu đãi gạch ốp bếp + phào chỉ.
   Không check khách cũ/mới. Không có tin báo giao hàng, không có tin nhắc trước giờ hẹn.
   Tên cửa hàng, giá, khách, SĐT, địa chỉ, feedback, nhân viên: dữ liệu minh họa. Ảnh: Unsplash (ảnh thật, không logo). */
(function () {
  const L = id => 'assets/img/u/' + id + '_800x800.jpg';
  const IMG = {
    'quang-cao': '1771843471340-7387d7d903ce',    // gạch bông xanh trắng (ảnh quảng cáo)
    'xanh-trang': '1541320779116-ec4a3d4692bc',   // gạch bông xanh trắng họa tiết dày
    'xanh-trang-2': '1719597677017-3067451ea84d', // gạch bông xanh trắng họa tiết thoáng
    'den-trang': '1675475280175-8a3e756d3186',    // gạch bông đen trắng
    'nhieu-mau': '1647102256335-7a7370d99924',    // gạch bông nhiều màu
    'xanh-la': '1624963839936-6fbc054393b5',      // gạch bông xanh lá
    'showroom': '1693854774681-e24977fc66f5',     // kệ mẫu gạch trong showroom
    'cuon-mau': '1587177139620-987629766ec7',     // cuốn mẫu gạch
    'mau-hon-hop': '1515018403349-872e8206d50a',  // nhiều mẫu gạch bông bày cạnh nhau
    'tho-lat': '1624574470112-46944be68409',      // thợ lát nền trong phòng trống
    'cha-ron': '1747729495579-b26ab7b9c3a6',      // thợ trét vữa lát gạch
    'dat-gach': '1523413363574-c30aa1c2a516',     // tay đặt viên gạch
    'bep': '1582667407868-07060cb5e61f',          // bếp ốp gạch thẻ trắng
    'bep-den': '1703868669362-562283170216',      // bếp ốp gạch thẻ đen
    'gach-the': '1523413651479-597eb2da0ad6',     // tường ốp gạch thẻ trắng
    'phong-khach': '1708540084677-dc5838b37627',  // phòng khách lát gạch vân đá
    'phong-khach-2': '1628744876490-19b035ecf9c3',// phòng khách sáng, nền gạch
    'sanh-bong': '1780147343308-7ede77816ee6',    // sảnh nền gạch bóng
    'san-trong': '1776083928944-f427c6f1f738',    // sân trong lát gạch, chậu hoa
    'san-truoc': '1701422052265-64f0ac28dcd6',    // sân trước có bậc tam cấp
    'san-vuon': '1719324923613-ff0884b031ed',     // sân vườn lát gạch sáng màu
    'gach-lon': '1614598632980-35ee54daa5b9',     // gạch khổ lớn màu trắng
    'gach-do': '1629608444154-6d052691632f',      // chồng gạch đỏ
    'be-tong': '1650460533962-601b36580ef4',      // gạch bê tông
    'ban-ve': '1608303588026-884930af2559',       // xem bản vẽ mặt bằng
    'phao-chi': '1790293336266-e37fe9805e1c',     // phào chỉ trần
    'sua-nha': '1618832515490-e181c4794a45',      // nhà đang sửa
    'nha-cu': '1517581177682-a085bb7ffb15',       // nhà cũ đang đập sửa
    'hanh-lang': '1563219125-1db796e20ff2',       // hành lang lát gạch họa tiết
    'nen-nang': '1570881826833-ad7b98b7dffe',     // nền gạch bông xanh trắng trong nắng
    'nen-cu': '1767022062386-36d4af393776',       // nền gạch cũ
  };

  window.KICH_BAN = {
    logo: 'https://preny.ai/images/logo.svg',
    badge: 'AI CHATBOT · VẬT LIỆU XÂY DỰNG',
    shop: { name: 'Vật liệu xây dựng Phú Hưng', initials: 'PH' },
    headline: { pre: 'AI chatbot tư vấn vật liệu xây dựng và', em: 'đẩy dữ liệu khách về cho sale' },
    sub: 'Báo giá gạch theo m², gửi đúng mẫu, hỏi công trình gì, bao nhiêu m², ở đâu, không tự tính số lượng, xin SĐT và địa chỉ công trình rồi chuyển ngay cho sale báo giá.',
    cta: 'Dùng thử miễn phí tại **preny.ai**\nHotline **0389 647 778**',

    images: Object.fromEntries(Object.entries(IMG).map(([k, id]) => [k, L(id)])),

    deck: {
      demoDoc: {
        khach: 'Minh Thư Trần',
        sanPham: 'Gạch bông lát nền · Showroom 300 mẫu',
        ngay: '03/12/2026',
        gio: '20:14',
        binhLuan: [
          { ten: 'Quốc Bảo', noiDung: 'Gạch này lát sân ngoài trời có bị trơn không shop?', traLoi: 'Dạ bên em vừa nhắn tin tư vấn chi tiết cho anh, anh xem inbox nha!' },
        ],
        post: {
          tieuDe: 'GẠCH BÔNG XI MĂNG LÁT NỀN, ỐP TƯỜNG 🏠',
          dong: ['Hơn 300 mẫu cổ điển và hiện đại', 'Gạch lát 60x60, gạch thẻ ốp bếp, phào chỉ', 'Nhân viên tính số lượng theo mặt bằng', 'Giao tận công trình, showroom Gò Vấp'],
          anh: ['quang-cao', 'nen-nang', 'showroom', 'hanh-lang'],
        },
        quangCao: {
          tieuDe: 'GẠCH BÔNG LÁT NỀN · SHOWROOM 300 MẪU',
          mo: 'Gạch bông, gạch lát, gạch ốp bếp, phào chỉ. Nhân viên tính số lượng theo mặt bằng, giao tận công trình.',
          anh: 'quang-cao', nhan: 'MESSENGER', dong: 'Tư vấn 24/7 · Báo giá theo mặt bằng', nut: 'Gửi tin nhắn',
        },
        ket: {
          tieuDe: 'PRENY AI – TƯ VẤN VẬT LIỆU, ĐẨY DỮ LIỆU CHO SALE',
          y: ['Trả lời ngay 24/7', 'Giá theo m², gửi đúng mẫu', 'Hỏi công trình, m², khu vực', 'Lấy SĐT, địa chỉ công trình',
              'Bám đuổi 5 tin trong 7 ngày', 'Báo ngay sale báo giá', 'Đồng hành khách qua Zalo', 'Meta CAPI Lead'],
        },
      },
      dashboard: [
        { ten: 'Gạch <span class="grad">bông lát nền</span>', den: '18/08/2026', khach: 27, tyLe: 0.52 },
        { ten: 'Gạch <span class="grad">lát 60x60</span>', den: '25/09/2026', khach: 21, tyLe: 0.5 },
        { ten: 'Gạch ốp bếp, <span class="grad">phào chỉ</span>', den: '02/11/2026', khach: 14, tyLe: 0.48 },
      ],
      chatbot: {
        y: [
          ['Trả lời ngay tức thì, 24/7', 'Khách nhắn lúc nào, AI trả lời sau 2 giây'],
          ['Giá theo m², gửi đúng mẫu', 'Hỏi công trình gì, bao nhiêu m², ở đâu'],
          ['Chốt đơn = lấy SĐT + dữ liệu công trình', 'Chuyển ngay cho sale tính số lượng, báo giá'],
          ['Hiểu hình ảnh khách gửi', 'Khách gửi ảnh mẫu tự tìm, AI gửi mẫu gần giống'],
        ],
        chat: [
          { ref: { img: L(IMG['quang-cao']), ten: 'Gạch bông lát nền · Showroom 300 mẫu' } },
          { kh: 'lát phòng khách vs bếp tầm 45m2, c cần mua bn m với hết bn tiền e' },
          {
            ai: 'Dạ số lượng (tính cả **cắt gạch, hao hụt**) và tổng tiền thì **nhân viên tính theo mặt bằng thật** rồi báo giá cho chị ạ, để mình không mua thiếu hay dư 🏠',
            meta: '⚡ Preny AI trả lời sau 2 giây',
          },
          { kh: 'v e báo giá giúp c' },
          {
            ai: 'Dạ chị cho em xin **tên, SĐT** và **địa chỉ công trình** ạ. Nhân viên gửi ảnh mẫu xanh trắng và báo giá chi tiết cho chị nha.',
          },
          { kh: 'Minh Thư - 0938 274 615. nhà hẻm 120 Lê Đức Thọ, gò vấp. 9h T7 c ghé xem mẫu' },
          { ai: 'Dạ em hẹn chị **9h thứ Bảy 12/12** ở showroom ạ! Nhân viên **Hoàng Nam** tính số lượng, gọi báo giá cho chị trong hôm nay nha ⚡' },
          { don: true },
          { ok: true },
        ],
        lead: {
          ten: 'Chị Minh Thư',
          sdt: '0938 274 615',
          nhuCau: '**Nhà phố đang sửa ở Gò Vấp** · phòng khách + bếp **khoảng 45m²**, sân trước · thích gạch bông xanh trắng',
          the: [['FB Ads · Gạch bông lát nền', 'ng'], ['#gachbong', 'qt'], ['#NhaPho45m2', 'qt'], ['Đã cho SĐT', 'ht']],
          lichNhan: 'Hẹn xem mẫu',
          lich: ['Xem mẫu', '9:00 · thứ Bảy 12/12'],
          sale: 'Hoàng Nam · Kinh doanh',
          nut: 'Chuyển cho Sale',
          xong: 'Đã chuyển cho Hoàng Nam',
          okTieuDe: 'Đã chuyển sale báo giá',
        },
        anh: {
          img: L(IMG['den-trang']),
          nhan: 'Khách gửi ảnh mẫu tự tìm',
          kh: 'C thấy mẫu này trên mạng, bên e có mẫu giống vầy ko?',
          ai: 'Dạ em thấy là **gạch bông họa tiết đen trắng** kiểu cổ điển ạ. Bên em có **3 mẫu gần giống**, em gửi chị ảnh lát thật nha. Chị ghé showroom xem gạch thật thì chuẩn màu nhất ạ.',
          pill: '🔍 AI nhìn ảnh, tìm mẫu gạch gần giống',
        },
      },
      afterSale: {
        y1: 'AI gửi tiếp 5 món đi kèm để khách mua thêm',
        y2: 'Gạch ốp bếp mới về, ưu đãi khách quen, phào chỉ',
        gio: 'Sale vừa tính xong số lượng theo mặt bằng, chị Thư chốt đơn gạch bông',
        don: { ma: '#PH26121', phi: 'giao tận công trình', sp: [
          { ten: 'Gạch bông 20x20 · mẫu xanh trắng', sl: 50, dv: 'm²', gia: 245000 },
          { ten: 'Gạch lát sân chống trơn 40x40', sl: 14, dv: 'm²', gia: 189000 },
        ] },
        loi: 'Cảm ơn chị Thư đã chọn Vật liệu xây dựng Phú Hưng 🏠 Khách lát gạch bông hay lấy thêm mấy món này để thợ thi công cho chuẩn, chị xem nha:',
        sp: [
          { img: L(IMG['cha-ron']), ten: 'Keo dán gạch bao 25kg', gia: 185000, nut: 'Thêm' },
          { img: L(IMG['dat-gach']), ten: 'Keo chà ron chống thấm', gia: 95000, cu: 120000, nut: 'Thêm' },
          { img: L(IMG['xanh-trang-2']), ten: 'Gạch viền xanh trắng (m dài)', gia: 120000, nut: 'Thêm' },
          { img: L(IMG['gach-the']), ten: 'Gạch thẻ ốp bếp (m²)', gia: 285000, nut: 'Thêm' },
          { img: L(IMG['phao-chi']), ten: 'Phào chỉ trần (m dài)', gia: 65000, nut: 'Thêm' },
        ],
        khach: 'Lấy giúp c 4 bao keo dán với 2 hộp keo chà ron nha e',
        pill: '🛍 Khách mua thêm keo dán, keo chà ron: tăng thêm 930.000đ',
        fmm: {
          sep: '1 tháng sau · tin Facebook FMM',
          chao: 'Chào chị Thư 👋 Phú Hưng vừa về mẫu gạch thẻ ốp bếp mới, hợp với nền gạch bông xanh trắng nhà mình, mời chị xem nha!',
          img: L(IMG['bep']),
          nhan: 'GẠCH ỐP BẾP MỚI VỀ',
          ten: 'Gạch thẻ ốp bếp · 12 màu',
          mo: 'Gửi ảnh phối thử với nền nhà chị trước khi mua.',
          nut: 'Xem mẫu',
        },
        zbs: {
          ten: 'Ưu đãi khách quen',
          mo: 'Khách đã mua tại Phú Hưng được ưu đãi:',
          dong: [
            ['Sản phẩm', '**Gạch thẻ ốp bếp, phào chỉ**'],
            ['Ưu đãi', 'Giảm 10%'],
            ['Hạn dùng', '31/01/2027'],
          ],
          nut: 'Nhận báo giá',
        },
      },
      tieuDe6: 'Hệ thống AI chatbot giúp tăng<br><span class="grad">số khách để lại SĐT nhận báo giá</span>',
      tinhNang: [
        ['AI tư vấn, chủ động xin dữ liệu công trình', 'Lấy SĐT, m², địa chỉ cho sale'],
        ['Bám đuổi khách cân nhắc lâu', 'Gửi ảnh showroom thật, khách kể'],
        ['AI đồng hành khách sau khi mua', 'Lưu ý thi công, mẹo giữ gạch, ưu đãi'],
        ['Bộ công cụ Remarketing FMM và ZBS', 'Khai thác lại dữ liệu khách cũ'],
        ['Gửi sự kiện Lead qua Meta CAPI', 'Hỗ trợ tối ưu quảng cáo Facebook'],
      ],

      chotDon: {
        nganh: 'vật liệu xây dựng',
        nguoi: 'Sale',
        chotLa: 'AI chốt đơn = lấy SĐT + dữ liệu công trình cho sale',
        buoc: [
          { t: 'Chạy quảng cáo', d: 'Thu hút khách đang xây, sửa nhà', icon: 'megaphone', own: 'Cửa hàng chạy quảng cáo', mock: 'ad', img: L(IMG['quang-cao']), text: 'Gạch bông lát nền, showroom 300 mẫu, giao tận công trình 🏠', btn: 'Gửi tin nhắn' },
          { t: 'Bắt đầu chat', d: 'Báo giá theo m², hỏi nhu cầu', icon: 'chat', ai: true, mock: 'chat',
            msgs: [['kh', 'gạch bông này bn 1m vậy shop'], ['ai', 'Dạ gạch bông 20x20 từ 245.000đ/m² ạ. Chị lát công trình gì, khoảng bao nhiêu m² ạ? 🏠']] },
          { t: 'Lấy SĐT, dữ liệu công trình', d: 'Nhu cầu, m², địa chỉ', icon: 'phone', ai: true, chot: true, mock: 'form', fields: ['Chị Minh Thư · nhà phố 45m², Gò Vấp', '0938 274 615'], ok: 'Đã chuyển cho sale' },
          { t: 'Sale tính số lượng, báo giá', d: 'Theo mặt bằng, có phần hao hụt', icon: 'call', mock: 'img', img: L(IMG['ban-ve']), cap: 'Sale tính theo mặt bằng thật' },
          { t: 'Khách xem mẫu ở showroom', d: 'Xem gạch thật rồi mới chốt', icon: 'users', mock: 'lich', ten: 'Showroom Gò Vấp', gio: '9:00 · thứ Bảy 12/12', ok: 'Đã hẹn xem mẫu' },
          { t: 'Chốt đơn, giao tận công trình', d: 'Gạch cùng một lô màu', icon: 'check', mock: 'img', img: L(IMG['nen-nang']), cap: '✓ Chị Thư chốt 50m² gạch bông' },
        ],
        vong: { t: 'Đồng hành khách & Remarketing', d: 'Lưu ý trước khi lát, mẹo giữ gạch, gạch ốp bếp mới, ưu đãi khách quen' },
      },

      bamDuoi: {
        nhan: 'Vì sao bám đuổi của Preny đặc biệt', shopB: 'Cửa hàng B',
        cmpSai: ['Khách im → gửi “Chị còn quan tâm không ạ?”', 'Không biết khách cần gạch gì, công trình ra sao', 'Khách thấy phiền, bỏ qua tin nhắn'],
        cmpDung: ['Khách nhắn xong im → gửi đúng loại gạch khách hỏi (thẻ <b>#gachbong</b> từ quảng cáo)',
                  'Báo giá xong im → bám đuổi theo giá: ưu đãi tháng 12, sale tính số lượng miễn phí (thẻ <b>#hoigia</b>)',
                  'Đúng nhu cầu, đúng lý do im → khách quay lại để SĐT nhận báo giá'],
        hoi: 'Gạch bông này bao nhiêu 1m vậy shop?',
        traLoiThuong: 'Dạ 245.000đ/m² ạ.',
        nhacChung: 'Chị còn quan tâm không ạ? 😊',
        refImg: L(IMG['quang-cao']), refTen: 'Gạch bông lát nền',
        vd1: {
          ten: 'Khách nhắn xong im',
          kh: 'Bên em có gạch lát sân chống trơn không? Sân nhà anh hay đọng nước.',
          ai: 'Dạ bên em có gạch lát sân chống trơn 40x40 ạ. Sân nhà anh khoảng bao nhiêu m², có mái che không ạ?',
          tag: '🏷 #gachsan', tagNote: 'thẻ từ cuộc chat · khách im 1 ngày',
          nhac: 'Anh ơi, em gửi anh <b>ảnh sân thật</b> lát gạch chống trơn sau mưa nè 🏠 Anh gửi em <b>SĐT</b>, nhân viên tính số lượng theo diện tích sân và báo giá cho anh nha.',
          dung: '🎯 Theo thẻ #gachsan: gửi đúng loại gạch khách hỏi',
          khach: 'Ok 0909 351 862, báo giá giúp a',
        },
        vd2: {
          ten: 'Báo giá xong im',
          kh: 'Gạch bông này bao nhiêu 1m vậy shop?',
          ai: 'Dạ gạch bông 20x20 <b>từ 245.000đ/m²</b>, tùy mẫu ạ.',
          tag: '🏷 #hoigia', tagNote: 'báo giá xong khách im 2 ngày',
          nhac: 'Chị ơi, tháng 12 bên em <b>giảm 8%</b> cho đơn gạch bông từ 40m², nhân viên <b>tính số lượng miễn phí</b> theo mặt bằng ạ. Chị gửi em SĐT để nhận báo giá nha?',
          dung: '🎯 Theo thẻ #hoigia: bám đuổi theo giá, đúng lý do khách im',
          khach: 'Ok e, thứ 7 c ghé xem mẫu',
        },
      },

      binhLuan: {
        post: '<b>Gạch bông lát nền, showroom 300 mẫu</b>: nhân viên tính số lượng theo mặt bằng, giao tận công trình 🏠',
        img: L(IMG['san-trong']),
        kav: 'QB', kten: 'Quốc Bảo', hoi: 'Gạch này lát sân ngoài trời có bị trơn không shop?',
        traLoi: 'Dạ chào anh Bảo! Bên em vừa nhắn tin tư vấn chi tiết cho anh, anh xem tin nhắn nhé 💬',
        act2: 'Nhắn riêng, gửi mẫu gạch sân chống trơn',
        nhan: 'Chào anh Bảo! Sân ngoài trời bên em tư vấn <b>gạch lát sân chống trơn</b> ạ. Anh cho em xin <b>SĐT và diện tích sân</b>, nhân viên tính số lượng và báo giá cho anh nha!',
        sp: { ten: 'Gạch lát sân chống trơn 40x40', gia: '189.000đ/m²', img: L(IMG['san-vuon']) },
        khach: 'Số anh 0909 351 862 nhé, sân tầm 20m2',
      },

      duLieu: {
        shopA: 'Cửa hàng A',
        sai: ['Không có dữ liệu thì tự suy đoán', 'Tự tính sai: 45m² mua đúng 45m² là đủ', 'Thiếu gạch, lô sau lệch màu, mất uy tín'],
        dung: ['Chỉ trả lời theo dữ liệu cửa hàng cung cấp', 'Không chắc chắn → xin khách chờ, AI tạm dừng', 'Báo ngay nhân viên kinh doanh vào trả lời'],
        hoi: 'Nhà chị lát 45m² thì mua bao nhiêu gạch, hết bao nhiêu tiền em?',
        aiSai: 'Dạ chị lấy <b>đúng 45m²</b> là đủ, tổng <b>11.025.000đ</b> luôn chị 🥰',
        thucTe: '⚠ Thực tế: phải cộng phần cắt gạch, hao hụt; số lượng do nhân viên tính theo mặt bằng',
        gian: 'Lát tới góc bếp thì thiếu 3m², lô mới lệch màu! Sao nói 45m² là đủ? 😠',
        cho: 'Dạ chị chờ em một chút để em kiểm tra chính xác thông tin cho mình nhé!',
        nv: 'Hoàng Nam · Kinh doanh · người thật',
        nvTraLoi: 'Dạ em xin lỗi chị ạ. Số lượng phải tính theo mặt bằng, có cả phần cắt gạch, hao hụt. Em gửi chị bảng tính chính xác và giao bù gạch cùng lô ngay nhé!',
      },

      tags: {
        rows: [
          { ten: 'Trần Minh Thư', av: 'MT', kenh: 'fb', msg: 'lát 45m2 c cần mua bn m với hết bn tiền e?', gio: '20:15',
            tags: [['FB Ads · Gạch bông lát nền', 'ng'], ['#gachbong', 'qt'], ['#NhaPho45m2', 'qt'], ['Hẹn xem mẫu 12/12', 'ht']] },
          { ten: 'Quốc Bảo', av: 'QB', kenh: 'fb', msg: 'Gạch này lát sân ngoài trời có bị trơn không?', gio: '10:12',
            tags: [['Bình luận bài viết', 'ng'], ['#gachsan', 'qt'], ['Đã cho SĐT', 'ht'], ['Gọi lần 1 ✓', 'sa']] },
          { ten: 'Lê Hoàng Phúc', av: 'HP', kenh: 'tiktok', msg: 'Gạch thẻ ốp bếp màu xanh rêu còn không?', gio: '16:30',
            tags: [['TikTok · Video ốp bếp', 'ng'], ['#gachthe', 'qt'], ['Đã cho SĐT', 'ht'], ['Gọi lần 2 · không bắt máy', 'sa']] },
          { ten: 'Phạm Văn Tài', av: 'VT', kenh: 'zalo', msg: 'Anh làm thầu, lấy số lượng lớn có giá sỉ không?', gio: '09:05',
            tags: [['Zalo OA', 'ng'], ['#ThauXayDung', 'qt'], ['Đang bám đuổi', 'ht']] },
          { ten: 'Đỗ Thu Trang', av: 'TT', kenh: 'zalo', msg: 'Cho chị đặt thêm 20m dài phào chỉ trần nhé', gio: 'Hôm qua',
            tags: [['Zalo · Khách đã mua', 'ng'], ['#phaochi', 'qt'], ['Đã chốt đơn', 'ht'], ['Đã kết nối Zalo', 'za']] },
        ],
        chanDung: {
          ten: 'Trần Minh Thư', av: 'MT', kenh: 'fb', sub: 'Facebook Messenger · 0938 274 615',
          nhom: [
            ['Nguồn khách', [['Facebook Ads', 'ng'], ['Bài: Gạch bông lát nền', 'ng']]],
            ['Quan tâm', [['#gachbong', 'qt'], ['#NhaPho45m2', 'qt']]],
            ['Hành trình', [['Nhắn tin 03/12', 'ht'], ['Cho SĐT 08/12', 'ht'], ['Hẹn xem mẫu 12/12', 'ht']]],
            ['Sale gọi', [['Hoàng Nam · lần 1 ✓', 'sa']]],
            ['Kết nối', [['Đã kết nối Zalo', 'za'], ['Khách mới · L1', 'lv']]],
          ],
          ghiChu: 'Nhà phố đang sửa, hẻm 120 Lê Đức Thọ, Gò Vấp. Lát phòng khách + bếp khoảng 45m², thêm sân trước. Thích gạch bông xanh trắng cổ điển. Cần sale tính số lượng (có hao hụt) và báo giá. Hẹn xem mẫu 9h thứ Bảy 12/12 tại showroom.',
        },
      },

      chotLai: [
        ['KHÁCH HÀNG', ['Data thô', 'Sự kiện', 'Ads', 'Giới thiệu', 'Tự tìm đến']],
        ['AI CHATBOT', ['Phản hồi nhanh tức thì', 'Giá theo m², gửi đúng mẫu', 'Hỏi công trình, m², khu vực', 'Lấy SĐT, đẩy dữ liệu cho sale']],
        ['BÁM ĐUỔI', ['Gửi 5 tin nhắn trong 7 ngày: showroom thật, khách kể, hỗ trợ tính số lượng, quy trình báo giá']],
        ['BÁO GIÁ, XEM MẪU', ['Sale tính số lượng theo mặt bằng', 'Khách xem gạch thật ở showroom']],
        ['ĐỒNG HÀNH', ['Lưu ý trước khi lát, mẹo giữ gạch, ưu đãi gạch ốp bếp qua FB và Zalo']],
      ],
    },
  };
})();
