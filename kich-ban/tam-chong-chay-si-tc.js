/* Kịch bản: TẤM CHỐNG CHÁY · ĐƠN SỐ LƯỢNG LỚN — BẢN TRÌNH CHIẾU, nhóm CÂN NHẮC NHIỀU. Làm 03/12/2026 theo yêu cầu người dùng:
   "tấm chống cháy, 2 cái video, 1 cái là SĐT và chốt đơn luôn, 1 cái nếu lấy số lượng lớn thì xin SĐT về cho sale". Đây là bản thứ 2
   (bản khách lẻ chốt đơn luôn: kich-ban/tam-chong-chay-tc.js). Giá tham khảo web công ty tấm chống cháy thật; tên shop là minh họa.
   "AI chốt đơn = lấy tên + SĐT + thông tin công trình (khối lượng, yêu cầu chống cháy EI, khu vực, ngày cần hàng) rồi đẩy về cho sale dự án":
   AI không tự hứa % chiết khấu, không tự tính số tấm, không tự khẳng định tấm đạt EI60; sale báo giá theo khối lượng, gửi hồ sơ kiểm định.
   Từ 23/11/2026 bỏ demo chat vào thẳng (&demo): file chỉ có phần deck cho Bài 1 (slide), không viết steps/features.
   Mạch ngắn (khớp Bài 2 demo/bai2/kich-ban-tam-chong-chay-si-tc.js): anh Đức Thịnh (chủ xưởng bao bì) hỏi panel rockwool chống cháy, lấy khoảng 1.200m²
   → AI báo giá lẻ từ 245.000đ/m², đơn từ 500m² có giá riêng do sale báo → hỏi công trình, EI, khu vực, thi công, ngày cần hàng
   → vách ngăn kho, EI60, Đức Hòa, tự lắp, cần trước 25/12; hỏi giảm bao nhiêu %, có giấy kiểm định không → AI để sale báo + gửi hồ sơ, xin SĐT
   → bám đuổi 5 tin → hẹn xem tấm mẫu 8h thứ Bảy 12/12 ở kho → đẩy dữ liệu cho sale dự án Thanh Tùng
   → sau buổi xem mẫu: lưu ý khi nhận panel, mẹo giữ vách bền, ưu đãi cửa thép chống cháy + bông khoáng.
   Không check khách cũ/mới. Không có tin báo giao hàng, không có tin nhắc trước giờ hẹn.
   Tên cửa hàng, giá, khách, SĐT, địa chỉ, feedback, nhân viên: dữ liệu minh họa. Ảnh: Unsplash (ảnh thật, không logo). */
(function () {
  const L = id => 'assets/img/u/' + id + '_800x800.jpg';
  const IMG = {
    'quang-cao': '1694521138242-ce041a21a65d',   // vách panel xám viền vàng (ảnh quảng cáo)
    'vach-panel': '1747925803651-a1fa2b22b6ee',  // tường panel nhà xưởng
    'panel-vang': '1633463622251-f8490c388fa6',  // tấm panel vàng xám ghép
    'xuong-trong': '1694885169342-909981fb408a', // nhà xưởng khung thép trống
    'bong-khoang': '1768321917437-1f1f6ae2ad28', // tấm bông khoáng trong khung
    'bong-soi': '1634213587842-344d5ada82d7',    // cận cảnh sợi bông khoáng
    'lap-bong': '1607400201889-565b1ee75f8e',    // thợ lắp bông cách nhiệt vào vách
    'xuong-thep': '1652204775379-2b4ace437a2d',  // nhà xưởng cột thép
    'khung-thep': '1562088997-ed2fbeef1cd6',     // khung thép nhà xưởng đang dựng
    'mai-thep': '1724814884431-5f931c9620ae',    // kèo mái thép
    'xuong-moi': '1771530789155-b1f03fbf82b5',   // kho mới sàn sáng
    'xuong-moi-2': '1771531072574-af6ed6b954c0', // kho mới rộng
    'nha-xuong': '1780417819796-c28f3951a39c',   // mặt ngoài nhà xưởng ốp tấm
    'nha-xuong-2': '1780417803757-0e4f79aa7d18', // nhà xưởng ốp tấm, cây xanh
    'kho-ke': '1627309366653-2dedc084cdf1',      // kho hàng nhiều kệ
    'kho-hang': '1586528116691-012ff3ac0fec',    // kho hàng kệ cao
    'thi-cong': '1733431772808-82d878e59000',    // xưởng đang thi công vách ngăn
    'thi-cong-2': '1733431774078-692252a6605e',  // vách ngăn đang lắp
    'vach-ngan': '1718816281207-3b253cff549a',   // vách ngăn hoàn thiện, tủ PCCC
    'cong-nhan': '1667207591431-0366faabde1a',   // công nhân trên công trường
    'cong-truong': '1541888946425-d81bb19240f5', // công trường nhìn từ trên
    'ban-ve': '1608303588026-884930af2559',      // xem bản vẽ
    'bat-tay': '1521791136064-7986c2920216',     // bắt tay
    'binh-chay': '1712640379137-6d2532f887a7',   // bình chữa cháy
    'cua': '1763412050485-d7e1688f8858',         // cửa thép xám
    'ton': '1602064828974-fcac67d33f4e',         // tấm ốp sóng
  };

  window.KICH_BAN = {
    logo: 'https://preny.ai/images/logo.svg',
    badge: 'AI CHATBOT · TẤM CHỐNG CHÁY',
    shop: { name: 'Vật liệu chống cháy An Phát', initials: 'AP' },
    headline: { pre: 'AI chatbot tư vấn tấm chống cháy và', em: 'chuyển khách số lượng lớn cho sale' },
    sub: 'Báo giá lẻ tham khảo, gửi đúng ảnh tấm, hỏi công trình, yêu cầu chống cháy, khu vực, ngày cần hàng, không tự hứa chiết khấu, xin SĐT rồi chuyển ngay cho sale dự án báo giá theo khối lượng.',
    cta: 'Dùng thử miễn phí tại **preny.ai**\nHotline **0389 647 778**',

    images: Object.fromEntries(Object.entries(IMG).map(([k, id]) => [k, L(id)])),

    deck: {
      demoDoc: {
        khach: 'Đức Thịnh Lê',
        sanPham: 'Panel rockwool chống cháy · Giá theo khối lượng',
        ngay: '03/12/2026',
        gio: '21:08',
        binhLuan: [
          { ten: 'Minh Khang', noiDung: 'Lấy 800m2 làm trần kho lạnh thì giá sao shop?', traLoi: 'Dạ bên em vừa nhắn tin tư vấn chi tiết cho anh, anh xem inbox nha!' },
        ],
        post: {
          tieuDe: 'PANEL ROCKWOOL, BÔNG KHOÁNG CHỐNG CHÁY 🔥',
          dong: ['Vách ngăn, trần cho nhà xưởng, kho hàng', 'Panel rockwool, bông khoáng, cửa thép chống cháy', 'Có hồ sơ kiểm định, giao tận công trình', 'Đơn số lượng lớn: giá riêng theo khối lượng'],
          anh: ['quang-cao', 'vach-panel', 'bong-khoang', 'kho-ke'],
        },
        quangCao: {
          tieuDe: 'PANEL CHỐNG CHÁY · GIÁ THEO KHỐI LƯỢNG',
          mo: 'Panel rockwool, bông khoáng, cửa thép chống cháy. Có hồ sơ kiểm định, giao tận công trình.',
          anh: 'quang-cao', nhan: 'MESSENGER', dong: 'Tư vấn 24/7 · Báo giá theo khối lượng', nut: 'Gửi tin nhắn',
        },
        ket: {
          tieuDe: 'PRENY AI – TƯ VẤN TẤM CHỐNG CHÁY, CHUYỂN ĐƠN LỚN CHO SALE',
          y: ['Trả lời ngay 24/7', 'Giá lẻ tham khảo, đúng ảnh', 'Hỏi công trình, EI, khu vực', 'Lấy SĐT, ngày cần hàng',
              'Bám đuổi 5 tin trong 7 ngày', 'Báo ngay sale dự án', 'Đồng hành khách qua Zalo', 'Meta CAPI Lead'],
        },
      },
      dashboard: [
        { ten: 'Panel <span class="grad">rockwool chống cháy</span>', den: '18/08/2026', khach: 24, tyLe: 0.5 },
        { ten: 'Bông khoáng <span class="grad">cách nhiệt</span>', den: '25/09/2026', khach: 19, tyLe: 0.53 },
        { ten: 'Cửa thép <span class="grad">chống cháy</span>', den: '02/11/2026', khach: 15, tyLe: 0.47 },
      ],
      chatbot: {
        y: [
          ['Trả lời ngay tức thì, 24/7', 'Khách nhắn lúc nào, AI trả lời sau 2 giây'],
          ['Giá lẻ tham khảo, hỏi đủ thông tin', 'Công trình, chống cháy EI, khu vực, ngày cần hàng'],
          ['Chốt đơn = lấy SĐT + dữ liệu công trình', 'Chuyển ngay cho sale dự án báo giá theo khối lượng'],
          ['Hiểu hình ảnh khách gửi', 'Khách gửi ảnh tấm tự tìm, AI biết đúng loại'],
        ],
        chat: [
          { ref: { img: L(IMG['quang-cao']), ten: 'Panel rockwool chống cháy · Giá theo khối lượng' } },
          { kh: 'lấy 1200m2 panel rockwool làm vách kho thì giảm đc bn % e?' },
          {
            ai: 'Dạ đơn **từ 500m²** bên em có **giá riêng theo khối lượng** và độ dày anh chọn, **sale dự án báo trực tiếp** cho anh ạ, em không báo con số chưa chắc 🏭',
            meta: '⚡ Preny AI trả lời sau 2 giây',
          },
          { kh: 'cần EI60, giao Đức Hòa trc 25/12' },
          {
            ai: 'Dạ em ghi nhận ạ. Sale gửi báo giá kèm **hồ sơ kiểm định chống cháy** để anh đối chiếu yêu cầu EI60. Anh cho em xin **tên, SĐT/Zalo** nha.',
          },
          { kh: 'Lê Đức Thịnh 0903 418 276. t7 a ghé kho coi tấm mẫu' },
          { ai: 'Dạ em hẹn anh **8h thứ Bảy 12/12** ở kho Tân Tạo ạ! Sale **Thanh Tùng** gửi báo giá 1.200m² qua Zalo cho anh trong hôm nay nha ⚡' },
          { don: true },
          { ok: true },
        ],
        lead: {
          ten: 'Anh Đức Thịnh',
          sdt: '0903 418 276',
          nhuCau: '**Vách ngăn kho xưởng bao bì, Đức Hòa** · panel rockwool **khoảng 1.200m²**, EI60 · cần hàng trước 25/12',
          the: [['FB Ads · Panel chống cháy', 'ng'], ['#panelchongchay', 'qt'], ['#SoLuongLon', 'qt'], ['Đã cho SĐT', 'ht']],
          lichNhan: 'Hẹn xem tấm mẫu',
          lich: ['Xem tấm mẫu', '8:00 · thứ Bảy 12/12'],
          sale: 'Thanh Tùng · Sale dự án',
          nut: 'Chuyển cho Sale',
          xong: 'Đã chuyển cho Thanh Tùng',
          okTieuDe: 'Đã chuyển sale báo giá',
        },
        anh: {
          img: L(IMG['bong-khoang']),
          nhan: 'Khách gửi ảnh tấm tự tìm',
          kh: 'Tấm như hình này bên e có ko, a cần làm trần kho',
          ai: 'Dạ ảnh anh gửi là **tấm bông khoáng (rockwool)** ạ. Bên em có loại này, làm trần kho được. Anh cần **khoảng bao nhiêu m²**, giao khu vực nào để sale báo giá cho anh ạ?',
          pill: '🔍 AI nhìn ảnh, nhận ra đúng loại tấm',
        },
      },
      afterSale: {
        y1: 'AI gửi tiếp 5 món đi kèm để khách mua thêm',
        y2: 'Phụ kiện lắp đặt, cửa chống cháy, bông khoáng',
        gio: 'Sale vừa báo giá theo khối lượng, anh Thịnh chốt đơn panel',
        don: { ma: '#AP26121', phi: 'giao tận công trình', sp: [
          { ten: 'Panel rockwool chống cháy dày 50mm', sl: 1200, dv: 'm²', gia: 228000 },
        ] },
        loi: 'Cảm ơn anh Thịnh đã chọn Vật liệu chống cháy An Phát 🏭 Công trình làm vách panel hay lấy thêm mấy món này, anh xem nha:',
        sp: [
          { img: L(IMG['vach-ngan']), ten: 'Nẹp, phụ kiện lắp vách (bộ)', gia: 85000, nut: 'Thêm' },
          { img: L(IMG['cua']), ten: 'Cửa thép chống cháy 60 phút', gia: 2100000, cu: 2500000, nut: 'Thêm' },
          { img: L(IMG['bong-khoang']), ten: 'Bông khoáng rockwool (m²)', gia: 325000, nut: 'Thêm' },
          { img: L(IMG['panel-vang']), ten: 'Panel PU/PIR cách nhiệt (m²)', gia: 400000, nut: 'Thêm' },
          { img: L(IMG['binh-chay']), ten: 'Bình chữa cháy bột 4kg', gia: 290000, nut: 'Thêm' },
        ],
        khach: 'Lấy thêm 2 cửa thép chống cháy nha e',
        pill: '🛍 Khách lấy thêm 2 cửa thép chống cháy: tăng thêm 4.200.000đ',
        fmm: {
          sep: '1 tháng sau · tin Facebook FMM',
          chao: 'Chào anh Thịnh 👋 An Phát vừa về panel PU/PIR cách nhiệt cho kho lạnh, xưởng mình cần mở rộng thì anh xem nha!',
          img: L(IMG['panel-vang']),
          nhan: 'PANEL CÁCH NHIỆT MỚI VỀ',
          ten: 'Panel PU/PIR cách nhiệt, chống cháy',
          mo: 'Sale báo giá theo khối lượng, giao theo đợt.',
          nut: 'Xem sản phẩm',
        },
        zbs: {
          ten: 'Ưu đãi khách dự án',
          mo: 'Khách dự án tại An Phát được ưu đãi:',
          dong: [
            ['Sản phẩm', '**Cửa thép chống cháy, bông khoáng**'],
            ['Ưu đãi', 'Giảm 5%'],
            ['Hạn dùng', '31/01/2027'],
          ],
          nut: 'Nhận báo giá',
        },
      },
      tieuDe6: 'Hệ thống AI chatbot giúp tăng<br><span class="grad">số khách số lượng lớn để lại SĐT</span>',
      tinhNang: [
        ['AI tư vấn, chủ động xin dữ liệu công trình', 'Khối lượng, EI, khu vực, ngày cần hàng'],
        ['Bám đuổi khách cân nhắc lâu', 'Gửi tấm mẫu thật, khách kể'],
        ['AI đồng hành khách sau khi mua', 'Lưu ý nhận hàng, mẹo giữ vách, ưu đãi'],
        ['Bộ công cụ Remarketing FMM và ZBS', 'Khai thác lại dữ liệu khách cũ'],
        ['Gửi sự kiện Lead qua Meta CAPI', 'Hỗ trợ tối ưu quảng cáo Facebook'],
      ],

      chotDon: {
        nganh: 'tấm chống cháy',
        nguoi: 'Sale',
        chotLa: 'AI chốt đơn = lấy SĐT + dữ liệu công trình cho sale',
        buoc: [
          { t: 'Chạy quảng cáo', d: 'Thu hút chủ xưởng, nhà thầu', icon: 'megaphone', own: 'Cửa hàng chạy quảng cáo', mock: 'ad', img: L(IMG['quang-cao']), text: 'Panel rockwool chống cháy, có hồ sơ kiểm định, giá theo khối lượng 🔥', btn: 'Gửi tin nhắn' },
          { t: 'Bắt đầu chat', d: 'Giá lẻ tham khảo, hỏi công trình', icon: 'chat', ai: true, mock: 'chat',
            msgs: [['kh', 'panel rockwool bn 1m2, a lấy tầm 1200m2'], ['ai', 'Dạ giá lẻ từ 245.000đ/m², đơn từ 500m² có giá riêng ạ. Công trình mình cần chống cháy EI bao nhiêu ạ? 🏭']] },
          { t: 'Lấy SĐT, dữ liệu công trình', d: 'Khối lượng, EI, khu vực', icon: 'phone', ai: true, chot: true, mock: 'form', fields: ['Anh Đức Thịnh · vách kho 1.200m², EI60', '0903 418 276'], ok: 'Đã chuyển cho sale' },
          { t: 'Sale báo giá theo khối lượng', d: 'Kèm hồ sơ kiểm định', icon: 'call', mock: 'img', img: L(IMG['ban-ve']), cap: 'Sale báo giá theo khối lượng' },
          { t: 'Khách xem tấm mẫu ở kho', d: 'Xem tấm thật rồi mới chốt', icon: 'users', mock: 'lich', ten: 'Kho Tân Tạo', gio: '8:00 · thứ Bảy 12/12', ok: 'Đã hẹn xem mẫu' },
          { t: 'Chốt đơn, giao theo đợt', d: 'Giao tận công trình', icon: 'check', mock: 'img', img: L(IMG['thi-cong']), cap: '✓ Anh Thịnh chốt 1.200m² panel' },
        ],
        vong: { t: 'Đồng hành khách & Remarketing', d: 'Lưu ý khi nhận panel, mẹo giữ vách bền, cửa chống cháy, ưu đãi khách dự án' },
      },

      bamDuoi: {
        nhan: 'Vì sao bám đuổi của Preny đặc biệt', shopB: 'Cửa hàng B',
        cmpSai: ['Khách im → gửi “Anh còn quan tâm không ạ?”', 'Không biết khách cần tấm gì, khối lượng bao nhiêu', 'Khách thấy phiền, bỏ qua tin nhắn'],
        cmpDung: ['Khách nhắn xong im → gửi đúng loại tấm khách hỏi (thẻ <b>#panelchongchay</b> từ quảng cáo)',
                  'Hỏi đơn lớn xong im → bám đuổi theo khối lượng: hỗ trợ đơn lớn, hàng sẵn kho (thẻ <b>#SoLuongLon</b>)',
                  'Đúng nhu cầu, đúng lý do im → khách quay lại để SĐT nhận báo giá'],
        hoi: 'Panel rockwool chống cháy bao nhiêu 1m² vậy shop?',
        traLoiThuong: 'Dạ 245.000đ/m² ạ.',
        nhacChung: 'Anh còn quan tâm không ạ? 😊',
        refImg: L(IMG['quang-cao']), refTen: 'Panel rockwool chống cháy',
        vd1: {
          ten: 'Khách nhắn xong im',
          kh: 'Bên em có bông khoáng làm trần kho không? Kho anh nóng quá.',
          ai: 'Dạ bên em có bông khoáng rockwool cách nhiệt, chống cháy ạ. Trần kho anh khoảng bao nhiêu m² ạ?',
          tag: '🏷 #bongkhoang', tagNote: 'thẻ từ cuộc chat · khách im 1 ngày',
          nhac: 'Anh ơi, em gửi anh <b>ảnh trần kho thật</b> đã lót bông khoáng nè 🏭 Anh gửi em <b>SĐT</b> và diện tích trần, sale báo giá theo khối lượng cho anh nha.',
          dung: '🎯 Theo thẻ #bongkhoang: gửi đúng loại tấm khách hỏi',
          khach: 'Ok 0918 245 637, trần tầm 600m2',
        },
        vd2: {
          ten: 'Hỏi đơn lớn xong im',
          kh: 'Lấy 1200m2 panel thì giảm được bao nhiêu?',
          ai: 'Dạ đơn từ 500m² có <b>giá riêng theo khối lượng</b>, sale báo trực tiếp cho anh ạ.',
          tag: '🏷 #SoLuongLon', tagNote: 'hỏi đơn lớn xong khách im 2 ngày',
          nhac: 'Anh ơi, kho bên em đang có sẵn <b>panel rockwool 50mm, 75mm</b>, đơn chốt trước 15/12 giao kịp tiến độ. Anh gửi em SĐT để sale <b>báo giá kèm hồ sơ kiểm định</b> nha?',
          dung: '🎯 Theo thẻ #SoLuongLon: bám đuổi theo khối lượng, đúng lý do khách im',
          khach: 'Ok e, t7 a ghé kho coi tấm mẫu',
        },
      },

      binhLuan: {
        post: '<b>Panel rockwool chống cháy</b>: vách ngăn, trần cho nhà xưởng, kho hàng. Có hồ sơ kiểm định, đơn lớn giá theo khối lượng 🔥',
        img: L(IMG['vach-panel']),
        kav: 'MK', kten: 'Minh Khang', hoi: 'Lấy 800m2 làm trần kho lạnh thì giá sao shop?',
        traLoi: 'Dạ chào anh Khang! Bên em vừa nhắn tin tư vấn chi tiết cho anh, anh xem tin nhắn nhé 💬',
        act2: 'Nhắn riêng, hỏi công trình, xin SĐT cho sale',
        nhan: 'Chào anh Khang! Kho lạnh bên em tư vấn <b>panel PU/PIR cách nhiệt</b> ạ. 800m² có <b>giá riêng theo khối lượng</b>, anh cho em xin <b>SĐT và khu vực giao</b>, sale báo giá cho anh nha!',
        sp: { ten: 'Panel PU/PIR cách nhiệt, chống cháy', gia: 'từ 400.000đ/m²', img: L(IMG['panel-vang']) },
        khach: 'Số anh 0938 562 104, giao Bình Chánh nhé',
      },

      duLieu: {
        shopA: 'Cửa hàng A',
        sai: ['Không có dữ liệu thì tự suy đoán', 'Tự hứa: giảm 20%, tấm chắc chắn đạt EI60', 'Báo giá lỗ, hồ sơ không khớp, mất uy tín'],
        dung: ['Chỉ trả lời theo dữ liệu cửa hàng cung cấp', 'Không chắc chắn → xin khách chờ, AI tạm dừng', 'Báo ngay sale dự án vào trả lời'],
        hoi: 'Lấy 1.200m² thì giảm bao nhiêu %, tấm có đạt EI60 để nghiệm thu không em?',
        aiSai: 'Dạ giảm luôn <b>20%</b> cho anh, tấm nào bên em cũng <b>đạt EI60</b> hết anh yên tâm 🥰',
        thucTe: '⚠ Thực tế: chiết khấu do sale báo theo khối lượng; mức chống cháy tùy loại, độ dày, phải đối chiếu hồ sơ kiểm định',
        gian: 'Sale báo giá khác hẳn, loại tấm em tư vấn hồ sơ chỉ EI30! Sao nói đạt EI60? 😠',
        cho: 'Dạ anh chờ em một chút để em kiểm tra chính xác thông tin cho mình nhé!',
        nv: 'Thanh Tùng · Sale dự án · người thật',
        nvTraLoi: 'Dạ em xin lỗi anh ạ. Em gửi anh báo giá theo khối lượng và đúng loại panel có hồ sơ kiểm định EI60, anh đối chiếu trước khi đặt nhé!',
      },

      tags: {
        rows: [
          { ten: 'Lê Đức Thịnh', av: 'ĐT', kenh: 'fb', msg: 'lấy 1200m2 thì giảm đc bn %? có giấy kiểm định ko e', gio: '21:09',
            tags: [['FB Ads · Panel chống cháy', 'ng'], ['#panelchongchay', 'qt'], ['#SoLuongLon', 'qt'], ['Hẹn xem mẫu 12/12', 'ht']] },
          { ten: 'Minh Khang', av: 'MK', kenh: 'fb', msg: 'Lấy 800m2 làm trần kho lạnh thì giá sao?', gio: '10:12',
            tags: [['Bình luận bài viết', 'ng'], ['#kholanh', 'qt'], ['Đã cho SĐT', 'ht'], ['Gọi lần 1 ✓', 'sa']] },
          { ten: 'Ngô Bảo Trâm', av: 'BT', kenh: 'tiktok', msg: 'Tấm tiêu âm chống cháy cho phòng karaoke còn không?', gio: '16:30',
            tags: [['TikTok · Video tấm tiêu âm', 'ng'], ['#tieuam', 'qt'], ['Đã cho SĐT', 'ht'], ['Gọi lần 2 · không bắt máy', 'sa']] },
          { ten: 'Trần Văn Lực', av: 'VL', kenh: 'zalo', msg: 'Anh làm thầu PCCC, cần cửa thép chống cháy 20 bộ', gio: '09:05',
            tags: [['Zalo OA', 'ng'], ['#cuachongchay', 'qt'], ['Đang bám đuổi', 'ht']] },
          { ten: 'Phan Thu Hà', av: 'TH', kenh: 'zalo', msg: 'Cho chị đặt thêm 50m2 bông khoáng nhé', gio: 'Hôm qua',
            tags: [['Zalo · Khách đã mua', 'ng'], ['#bongkhoang', 'qt'], ['Đã chốt đơn', 'ht'], ['Đã kết nối Zalo', 'za']] },
        ],
        chanDung: {
          ten: 'Lê Đức Thịnh', av: 'ĐT', kenh: 'fb', sub: 'Facebook Messenger · 0903 418 276',
          nhom: [
            ['Nguồn khách', [['Facebook Ads', 'ng'], ['Bài: Panel chống cháy', 'ng']]],
            ['Quan tâm', [['#panelchongchay', 'qt'], ['#SoLuongLon', 'qt']]],
            ['Hành trình', [['Nhắn tin 03/12', 'ht'], ['Cho SĐT 08/12', 'ht'], ['Hẹn xem mẫu 12/12', 'ht']]],
            ['Sale gọi', [['Thanh Tùng · lần 1 ✓', 'sa']]],
            ['Kết nối', [['Đã kết nối Zalo', 'za'], ['Khách mới · L1', 'lv']]],
          ],
          ghiChu: 'Chủ xưởng bao bì, KCN Tân Đức, Đức Hòa. Làm vách ngăn kho thành phẩm, panel rockwool khoảng 1.200m², PCCC yêu cầu EI60. Tự có đội lắp, cần hàng trước 25/12. Cần sale báo giá theo khối lượng kèm hồ sơ kiểm định. Hẹn xem tấm mẫu 8h thứ Bảy 12/12 tại kho.',
        },
      },

      chotLai: [
        ['KHÁCH HÀNG', ['Data thô', 'Sự kiện', 'Ads', 'Giới thiệu', 'Tự tìm đến']],
        ['AI CHATBOT', ['Phản hồi nhanh tức thì', 'Giá lẻ tham khảo, đúng ảnh', 'Hỏi công trình, EI, khu vực, ngày cần', 'Lấy SĐT, đẩy dữ liệu cho sale']],
        ['BÁM ĐUỔI', ['Gửi 5 tin nhắn trong 7 ngày: tấm mẫu thật, khách kể, hỗ trợ đơn lớn, quy trình, hàng sẵn kho']],
        ['BÁO GIÁ, XEM MẪU', ['Sale báo giá theo khối lượng', 'Gửi hồ sơ kiểm định, khách xem tấm mẫu']],
        ['ĐỒNG HÀNH', ['Lưu ý khi nhận hàng, mẹo giữ vách, ưu đãi cửa chống cháy qua FB và Zalo']],
      ],
    },
  };
})();
