/* Kịch bản: VẬT LÝ TRỊ LIỆU — BẢN TRÌNH CHIẾU, nhóm CÂN NHẮC NHIỀU. Làm 02/12/2026 theo người dùng: "tạo ngành vạt lý trị liệu cân nhắc nhiều."
   "AI chốt đơn = lấy tên + SĐT + giữ lịch buổi đánh giá đầu tiên": không bán liệu trình qua tin nhắn; bác sĩ khám, xem phim rồi mới lên phác đồ,
   gửi sự kiện Lead (không gửi triệu chứng, thông tin sức khỏe lên Facebook).
   Từ 23/11/2026 bỏ demo chat vào thẳng (&demo): file chỉ có phần deck cho Bài 1 (slide), không viết steps/features.
   Mạch ngắn (khớp Bài 2 demo/bai2/kich-ban-vat-ly-tri-lieu-tc.js): anh Quốc Huy bấm quảng cáo, hỏi giá 1 buổi
   → AI báo buổi lẻ 350.000đ, liệu trình 10 buổi 3.000.000đ, buổi đánh giá đầu 199.000đ → hỏi đau bao lâu, đã chụp phim chưa
   → đau lưng 3 tháng, ngồi máy tính, MRI phồng đĩa đệm L4-L5, hơi tê chân; hỏi bao nhiêu buổi thì hết, có phải mổ không
   → AI không hứa số buổi, không trả lời thay bác sĩ, dặn tê chân tăng hoặc yếu chân thì đi khám ngay → mời buổi đánh giá, xin tên + SĐT
   → bám đuổi 5 tin → hẹn 18h30 thứ Năm 10/12 → chuyển lễ tân Linh Trang → sau buổi đánh giá: hỏi thăm, mẹo tư thế, ưu đãi người nhà.
   Không check khách cũ/mới. Không có tin nhắc trước giờ hẹn. Không hứa kết quả điều trị.
   Tên cơ sở, giá, khách, SĐT, địa chỉ, feedback, nhân viên: dữ liệu minh họa. Ảnh: Unsplash (ảnh thật, không logo). */
(function () {
  const L = id => 'assets/img/u/' + id + '_800x800.jpg';
  const IMG = {
    'quang-cao': '1768507423533-b87b62769758',   // kỹ thuật viên trị liệu lưng trên (ảnh quảng cáo)
    'song-xung': '1772122028843-9139d23af4fb',   // máy trị liệu trên cánh tay
    'xoa-lung': '1519823551278-64ac92734fb1',    // tay trị liệu vùng lưng
    'day-khang-luc': '1645005512942-a17817fb7c11', // tập với dây kháng lực
    'gian-co': '1540205895360-4ad4cffb3aa8',     // kỹ thuật viên giúp giãn cơ lưng
    'vai': '1645005512968-0c1fe99f0093',         // trị liệu khớp vai
    'dau-co': '1615997380705-504484cd99c4',      // người đưa tay ôm cổ vì mỏi
    'tap-tay': '1645005513709-77336f075dc8',     // tập tay với thanh kháng lực
    'cot-song': '1772122028898-1640a4dd2d7f',    // mô hình cột sống, đĩa đệm
    'van-phong': '1690384058153-09d5cfe13690',   // người ngồi máy tính văn phòng
    'pilates': '1747239069226-55382c570116',     // tập trên máy pilates
    'phong-tap': '1783841193384-4269c68aa050',   // phòng tập có máy
    'lung': '1668422550557-f096364b72b4',        // trị liệu vùng thắt lưng
    'tap-di': '1709880754472-be89c13abc52',      // tập đi với thanh song song
    'sanh': '1629909614456-6b1c5c94cecc',        // sảnh chờ, ghế xanh
    'ghe': '1688578735427-994ecdea3ea4',         // ghế công thái học bên bàn làm việc
    'phim': '1763198302249-db661c45bf7d',        // phim X-quang cột sống cổ
    'kham': '1758691461990-03b49d969495',        // bác sĩ ghi phiếu khám
    'tap-bong': '1666979289446-6e9ebb257091',    // tập plank trên bóng
    'keo-gian': '1645005513751-e22717a66ae6',    // kỹ thuật viên hướng dẫn giãn tay
    'dau-vai': '1767972463825-96eaa9e0766b',     // vùng cổ vai đau
    'xoa-vai': '1519824145371-296894a0daa9',     // trị liệu vai gáy
    'ta-tay': '1586401100295-7a8096fd231a',      // tập tạ tay nhẹ
  };

  window.KICH_BAN = {
    logo: 'https://preny.ai/images/logo.svg',
    badge: 'AI CHATBOT · VẬT LÝ TRỊ LIỆU',
    shop: { name: 'Vật lý trị liệu An Nhiên', initials: 'AN' },
    headline: { pre: 'AI chatbot tư vấn vật lý trị liệu và', em: 'mời khách tới buổi đánh giá đầu tiên' },
    sub: 'Báo giá buổi lẻ và liệu trình, hỏi đau bao lâu, đã chụp phim chưa, không đoán bệnh qua tin nhắn, mời khách tới buổi đánh giá với bác sĩ, xin SĐT và giữ lịch sau giờ làm.',
    cta: 'Dùng thử miễn phí tại **preny.ai**\nHotline **0389 647 778**',

    images: Object.fromEntries(Object.entries(IMG).map(([k, id]) => [k, L(id)])),

    deck: {
      demoDoc: {
        khach: 'Quốc Huy Lê',
        sanPham: 'Vật lý trị liệu cột sống · Buổi đánh giá 199K',
        ngay: '02/12/2026',
        gio: '20:14',
        binhLuan: [
          { ten: 'Thanh Hà', noiDung: 'Đau khớp vai giơ tay không lên có tập được không bên ơi?', traLoi: 'Dạ bên em vừa nhắn tin tư vấn chi tiết cho chị, chị xem inbox nha!' },
        ],
        post: {
          tieuDe: 'ĐAU LƯNG, CỔ VAI GÁY VÌ NGỒI MÁY TÍNH? 💆',
          dong: ['Bác sĩ khám, đánh giá cột sống trước', 'Kỹ thuật viên lên bài tập riêng', 'Buổi đánh giá đầu tiên 199.000đ', 'Mở cửa tới 20h, có khung sau giờ làm'],
          anh: ['quang-cao', 'phong-tap', 'gian-co', 'sanh'],
        },
        quangCao: {
          tieuDe: 'VẬT LÝ TRỊ LIỆU CỘT SỐNG · BUỔI ĐÁNH GIÁ 199K',
          mo: 'Bác sĩ khám và đánh giá trước, kỹ thuật viên lên bài tập riêng cho từng người. Có khung giờ sau giờ làm.',
          anh: 'quang-cao', nhan: 'MESSENGER', dong: 'Tư vấn 24/7 · Giữ lịch sau giờ làm', nut: 'Gửi tin nhắn',
        },
        ket: {
          tieuDe: 'PRENY AI – TƯ VẤN VẬT LÝ TRỊ LIỆU, MỜI BUỔI ĐÁNH GIÁ',
          y: ['Trả lời ngay 24/7', 'Giá buổi lẻ, liệu trình', 'Không đoán bệnh, không hứa số buổi', 'Lấy SĐT, giữ lịch đánh giá',
              'Bám đuổi 5 tin trong 7 ngày', 'Báo ngay lễ tân', 'Đồng hành khách qua Zalo', 'Meta CAPI Lead'],
        },
      },
      dashboard: [
        { ten: 'Trị liệu <span class="grad">đau lưng</span>', den: '14/08/2026', khach: 23, tyLe: 0.55 },
        { ten: 'Trị liệu <span class="grad">cổ vai gáy</span>', den: '22/09/2026', khach: 18, tyLe: 0.53 },
        { ten: 'Phục hồi <span class="grad">sau chấn thương</span>', den: '30/10/2026', khach: 11, tyLe: 0.5 },
      ],
      chatbot: {
        y: [
          ['Trả lời ngay tức thì, 24/7', 'Khách nhắn lúc nào, AI trả lời sau 2 giây'],
          ['Giá buổi lẻ, liệu trình', 'Hỏi đau bao lâu, đã chụp phim chưa'],
          ['Chốt đơn = lấy SĐT + giữ lịch đánh giá', 'Giữ suất sau giờ làm, chuyển lễ tân'],
          ['Hiểu hình ảnh khách gửi', 'Khách gửi ảnh phim, AI mời mang theo cho bác sĩ xem'],
        ],
        chat: [
          { ref: { img: L(IMG['quang-cao']), ten: 'Vật lý trị liệu cột sống · Buổi đánh giá 199K' } },
          { kh: 'phồng đĩa đệm L4 L5 tê chân trái, tập bn buổi thì hết e, có phải mổ ko' },
          {
            ai: 'Dạ số buổi, có cần can thiệp khác không thì **bác sĩ phải xem phim MRI và khám trực tiếp** mới nói được ạ. Tê chân tăng hoặc yếu chân thì anh đi khám ngay nha 💚',
            meta: '⚡ Preny AI trả lời sau 2 giây',
          },
          { kh: 'v phải qua bên e hả?' },
          {
            ai: 'Dạ anh qua **buổi đánh giá 199K** ạ: bác sĩ khám, xem phim, anh tập thử với kỹ thuật viên. Anh cho em xin **tên, SĐT** để giữ lịch nha.',
          },
          { kh: 'Quốc Huy - 0905 318 742. 6h30 tối T5 10/12 nha' },
          { ai: 'Dạ được ạ! Em giữ lịch **18h30 thứ Năm 10/12**, lễ tân Linh Trang gọi xác nhận liền nha ⚡' },
          { don: true },
          { ok: true },
        ],
        lead: {
          ten: 'Anh Quốc Huy',
          sdt: '0905 318 742',
          nhuCau: '**Đau lưng 3 tháng** · MRI **phồng đĩa đệm L4-L5**, hơi tê chân',
          the: [['FB Ads · Vật lý trị liệu cột sống', 'ng'], ['#daulung', 'qt'], ['#PhongDiaDem', 'qt'], ['Đã cho SĐT', 'ht']],
          lichNhan: 'Hẹn đánh giá',
          lich: ['Buổi đánh giá', '18:30 · thứ Năm 10/12'],
          sale: 'Linh Trang · Lễ tân',
          nut: 'Chuyển cho Lễ tân',
          xong: 'Đã chuyển cho Linh Trang',
          okTieuDe: 'Đã giữ lịch đánh giá 10/12',
        },
        anh: {
          img: L(IMG['phim']),
          nhan: 'Khách gửi ảnh phim chụp',
          kh: 'Đây là phim cổ a chụp năm ngoái, e xem giúp a bị nặng ko?',
          ai: 'Dạ em nhận được **ảnh phim X-quang vùng cổ** của anh rồi ạ. Đọc phim thì **bác sĩ mới làm được**, em không dám nói nặng hay nhẹ. Anh mang phim gốc theo buổi đánh giá, bác sĩ xem kỹ cho anh nha.',
          pill: '🔍 AI nhìn ảnh, không đọc phim thay bác sĩ',
        },
      },
      afterSale: {
        y1: 'AI gửi tiếp 5 món tập ở nhà để khách mua thêm',
        y2: 'Lớp Pilates trị liệu, ưu đãi người nhà, gói cổ vai gáy',
        gio: 'Bác sĩ vừa lên phác đồ, anh Huy đăng ký liệu trình 10 buổi',
        don: { ma: '#AN26121', phi: 'đóng tại cơ sở', sp: [{ ten: 'Liệu trình vật lý trị liệu cột sống', sl: 1, dv: 'liệu trình 10 buổi', gia: 3000000 }] },
        loi: 'Cảm ơn anh Huy đã chọn Vật lý trị liệu An Nhiên 💚 Khách tập cột sống hay dùng thêm mấy món này để tập ở nhà theo hướng dẫn của kỹ thuật viên, anh xem nha:',
        sp: [
          { img: L(IMG['day-khang-luc']), ten: 'Dây kháng lực 3 mức', gia: 180000, nut: 'Thêm' },
          { img: L(IMG['ghe']), ten: 'Đệm tựa lưng công thái học', gia: 450000, cu: 550000, nut: 'Thêm' },
          { img: L(IMG['tap-bong']), ten: 'Bóng tập 65cm', gia: 250000, nut: 'Thêm' },
          { img: L(IMG['ta-tay']), ten: 'Tạ tay 1kg (cặp)', gia: 150000, nut: 'Thêm' },
          { img: L(IMG['xoa-vai']), ten: 'Gói 5 buổi cổ vai gáy', gia: 1500000, nut: 'Đăng ký' },
        ],
        khach: 'Lấy giúp a dây kháng lực với đệm tựa lưng nha e',
        pill: '🛍 Khách mua thêm 2 món tập ở nhà: tăng thêm 630.000đ',
        fmm: {
          sep: '1 tháng sau · tin Facebook FMM',
          chao: 'Chào anh Huy 👋 An Nhiên mở lớp Pilates trị liệu buổi tối cho dân văn phòng, mời anh xem lịch nha!',
          img: L(IMG['pilates']),
          nhan: 'PILATES TRỊ LIỆU',
          ten: 'Lớp Pilates trị liệu · 2 buổi/tuần',
          mo: 'Ưu tiên chỗ cho khách đang tập tại An Nhiên.',
          nut: 'Xem lịch',
        },
        zbs: {
          ten: 'Ưu đãi cho người nhà',
          mo: 'Người nhà khách đang tập tại An Nhiên được ưu đãi:',
          dong: [
            ['Dịch vụ', '**Buổi đánh giá đầu tiên**'],
            ['Ưu đãi', 'Giảm 20%'],
            ['Hạn dùng', '31/01/2027'],
          ],
          nut: 'Đặt lịch cho người nhà',
        },
      },
      tieuDe6: 'Hệ thống AI chatbot giúp tăng<br><span class="grad">số khách tới buổi đánh giá</span>',
      tinhNang: [
        ['AI tư vấn, chủ động mời buổi đánh giá', 'Lấy SĐT, giữ lịch sau giờ làm'],
        ['Bám đuổi khách cân nhắc lâu', 'Gửi ảnh phòng tập thật, khách kể'],
        ['AI đồng hành khách sau buổi tập', 'Hỏi thăm, mẹo tư thế, ưu đãi người nhà'],
        ['Bộ công cụ Remarketing FMM và ZBS', 'Khai thác lại dữ liệu khách cũ'],
        ['Gửi sự kiện Lead qua Meta CAPI', 'Hỗ trợ tối ưu quảng cáo Facebook'],
      ],

      chotDon: {
        nganh: 'vật lý trị liệu',
        nguoi: 'Lễ tân',
        chotLa: 'AI chốt đơn = lấy SĐT + giữ lịch đánh giá',
        buoc: [
          { t: 'Chạy quảng cáo', d: 'Thu hút khách đau lưng, cổ vai gáy', icon: 'megaphone', own: 'Cơ sở chạy quảng cáo', mock: 'ad', img: L(IMG['quang-cao']), text: 'Vật lý trị liệu cột sống, buổi đánh giá đầu tiên 199K 💆', btn: 'Gửi tin nhắn' },
          { t: 'Bắt đầu chat', d: 'Báo giá, hỏi tình trạng', icon: 'chat', ai: true, mock: 'chat',
            msgs: [['kh', 'trị liệu 1 buổi bn tiền e'], ['ai', 'Dạ buổi lẻ 350.000đ, buổi đánh giá đầu 199.000đ ạ. Anh đau bao lâu rồi ạ? 💚']] },
          { t: 'Mời buổi đánh giá', d: 'Lấy SĐT, giữ lịch', icon: 'phone', ai: true, chot: true, mock: 'form', fields: ['Anh Quốc Huy · đau lưng, MRI phồng đĩa đệm', '0905 318 742'], ok: 'Đã giữ lịch 10/12' },
          { t: 'Lễ tân gọi xác nhận', d: 'Xác nhận giờ, dặn mang phim', icon: 'call', mock: 'lich', ten: 'Cơ sở Hải Châu', gio: '18:30 · thứ Năm 10/12', ok: 'Đã xác nhận lịch' },
          { t: 'Bác sĩ đánh giá', d: 'Khám, xem phim, kiểm tra tư thế', icon: 'users', mock: 'img', img: L(IMG['kham']), cap: 'Bác sĩ khám, xem phim MRI' },
          { t: 'Lên phác đồ, tập liệu trình', d: 'Kỹ thuật viên hướng dẫn bài tập', icon: 'check', mock: 'img', img: L(IMG['gian-co']), cap: '✓ Anh Huy đăng ký liệu trình 10 buổi' },
        ],
        vong: { t: 'Đồng hành khách & Remarketing', d: 'Hỏi thăm sau buổi tập, mẹo tư thế, lớp Pilates, ưu đãi người nhà' },
      },

      bamDuoi: {
        nhan: 'Vì sao bám đuổi của Preny đặc biệt', shopB: 'Cơ sở B',
        cmpSai: ['Khách im → gửi “Anh còn quan tâm không ạ?”', 'Không biết khách đau ở đâu, vì sao im', 'Khách thấy phiền, bỏ qua tin nhắn'],
        cmpDung: ['Khách nhắn xong im → nhắc đúng vùng đau đã hỏi (thẻ <b>#daucovaigay</b> từ quảng cáo)',
                  'Báo giá xong im → bám đuổi theo giá: buổi đánh giá 199K, chưa cần mua gói (thẻ <b>#hoigia</b>)',
                  'Đúng nhu cầu, đúng lý do im → khách quay lại hẹn buổi đánh giá'],
        hoi: 'Trị liệu 1 buổi bao nhiêu tiền vậy em?',
        traLoiThuong: 'Dạ 350.000đ/buổi ạ.',
        nhacChung: 'Anh còn quan tâm không ạ? 😊',
        refImg: L(IMG['quang-cao']), refTen: 'Vật lý trị liệu cột sống',
        vd1: {
          ten: 'Khách nhắn xong im',
          kh: 'Chị bị cứng cổ vai gáy, sáng dậy quay đầu không được, bên em có trị không?',
          ai: 'Dạ bên em có trị liệu cổ vai gáy ạ, bác sĩ sẽ khám trước để biết nguyên nhân. Chị bị bao lâu rồi, có ngồi máy tính nhiều không ạ?',
          tag: '🏷 #daucovaigay', tagNote: 'thẻ từ quảng cáo · khách im 1 ngày',
          nhac: 'Chị ơi, em gửi chị <b>ảnh khu trị liệu cổ vai gáy thật</b> và 2 bài giãn cơ cổ 3 phút nè 💚 Chị qua <b>buổi đánh giá sau giờ làm</b> để bác sĩ xem cho chị nha.',
          dung: '🎯 Theo thẻ #daucovaigay: nhắc đúng vùng đau khách hỏi',
          khach: 'Tối T6 này c qua được ko e?',
        },
        vd2: {
          ten: 'Báo giá xong im',
          kh: 'Trị liệu 1 buổi bao nhiêu tiền vậy em?',
          ai: 'Dạ buổi lẻ <b>350.000đ</b>, liệu trình 10 buổi <b>3.000.000đ</b> ạ.',
          tag: '🏷 #hoigia', tagNote: 'báo giá xong khách im 2 ngày',
          nhac: 'Anh ơi, buổi đầu bên em chỉ <b>199.000đ</b>: bác sĩ khám, xem phim, tập thử, <b>chưa cần mua gói</b> ạ. Em giữ cho anh 1 suất 18h30 nha?',
          dung: '🎯 Theo thẻ #hoigia: bám đuổi theo giá, đúng lý do khách im',
          khach: 'Ok giữ giúp a T5',
        },
      },

      binhLuan: {
        post: '<b>Buổi đánh giá 199K</b>: bác sĩ khám cột sống, xem phim, kỹ thuật viên lên bài tập riêng 💆 Mở cửa tới 20h',
        img: L(IMG['vai']),
        kav: 'TH', kten: 'Thanh Hà', hoi: 'Đau khớp vai giơ tay không lên thì có tập được không bên ơi?',
        traLoi: 'Dạ chào chị Hà! Bên em vừa nhắn tin tư vấn chi tiết cho chị, chị xem tin nhắn nhé 💬',
        act2: 'Nhắn riêng, mời buổi đánh giá khớp vai',
        nhan: 'Chào chị Hà! Đau vai giơ tay không lên thì <b>bác sĩ cần khám trực tiếp</b> để biết nguyên nhân rồi mới lên bài tập ạ. Chị qua <b>buổi đánh giá 199K</b> nha, chị cho em xin SĐT để giữ lịch ạ!',
        sp: { ten: 'Buổi đánh giá khớp vai', gia: '199.000đ · 60 phút', img: L(IMG['keo-gian']) },
        khach: 'Số chị 0935 627 104 nhé',
      },

      duLieu: {
        shopA: 'Cơ sở A',
        sai: ['Không có dữ liệu thì tự suy đoán', 'Hứa sai: tập 5 buổi là hết thoát vị, khỏi mổ', 'Khách thất vọng, cơ sở mất uy tín'],
        dung: ['Chỉ trả lời theo dữ liệu cơ sở cung cấp', 'Không chắc chắn → xin khách chờ, AI tạm dừng', 'Báo ngay bác sĩ vào trả lời'],
        hoi: 'Anh bị thoát vị đĩa đệm, tập bao nhiêu buổi thì khỏi hẳn em?',
        aiSai: 'Dạ anh tập <b>5 buổi là hết thoát vị</b>, <b>chắc chắn không phải mổ</b> luôn anh 🥰',
        thucTe: '⚠ Thực tế: mỗi người hồi phục khác nhau; số buổi do bác sĩ đánh giá, không cam kết khỏi',
        gian: 'Tập 5 buổi rồi mà vẫn tê chân! Sao hồi đó nói chắc chắn hết? 😠',
        cho: 'Dạ anh chờ em một chút để em kiểm tra chính xác thông tin cho mình nhé!',
        nv: 'Bác sĩ Minh Châu · Vật lý trị liệu · người thật',
        nvTraLoi: 'Dạ em xin lỗi anh, bên em không cam kết số buổi khỏi bệnh ạ. Em mời anh qua để bác sĩ khám lại, xem phim và điều chỉnh phác đồ cho phù hợp nhé!',
      },

      tags: {
        rows: [
          { ten: 'Lê Quốc Huy', av: 'QH', kenh: 'fb', msg: 'phồng đĩa đệm L4 L5 tập bn buổi thì hết e?', gio: '20:15',
            tags: [['FB Ads · Vật lý trị liệu cột sống', 'ng'], ['#daulung', 'qt'], ['#PhongDiaDem', 'qt'], ['Hẹn đánh giá 10/12', 'ht']] },
          { ten: 'Thanh Hà', av: 'TH', kenh: 'fb', msg: 'Đau khớp vai giơ tay không lên có tập được không?', gio: '10:12',
            tags: [['Bình luận bài viết', 'ng'], ['#DauVai', 'qt'], ['Đã cho SĐT', 'ht'], ['Gọi lần 1 ✓', 'sa']] },
          { ten: 'Nguyễn Văn Phúc', av: 'VP', kenh: 'tiktok', msg: 'Đau gối khi leo cầu thang có tập được không?', gio: '16:30',
            tags: [['TikTok · Video tập gối', 'ng'], ['#DauGoi', 'qt'], ['Đã cho SĐT', 'ht'], ['Gọi lần 2 · không bắt máy', 'sa']] },
          { ten: 'Trần Mỹ Linh', av: 'ML', kenh: 'zalo', msg: 'Sau mổ dây chằng bao lâu thì tập được?', gio: '09:05',
            tags: [['Zalo OA', 'ng'], ['#SauPhauThuat', 'qt'], ['Đang bám đuổi', 'ht']] },
          { ten: 'Đỗ Tuấn Minh', av: 'TM', kenh: 'zalo', msg: 'Cho anh đặt thêm 5 buổi liệu trình nhé', gio: 'Hôm qua',
            tags: [['Zalo · Khách đang tập', 'ng'], ['#daulung', 'qt'], ['Đang tập liệu trình', 'ht'], ['Đã kết nối Zalo', 'za']] },
        ],
        chanDung: {
          ten: 'Lê Quốc Huy', av: 'QH', kenh: 'fb', sub: 'Facebook Messenger · 0905 318 742',
          nhom: [
            ['Nguồn khách', [['Facebook Ads', 'ng'], ['Bài: Vật lý trị liệu cột sống', 'ng']]],
            ['Quan tâm', [['#daulung', 'qt'], ['#PhongDiaDem', 'qt']]],
            ['Hành trình', [['Nhắn tin 02/12', 'ht'], ['Cho SĐT 07/12', 'ht'], ['Hẹn đánh giá 10/12', 'ht']]],
            ['Sale gọi', [['Linh Trang · lần 1 ✓', 'sa']]],
            ['Kết nối', [['Đã kết nối Zalo', 'za'], ['Khách mới · L1', 'lv']]],
          ],
          ghiChu: 'Đau lưng 3 tháng, ngồi máy tính cả ngày. Đã chụp MRI: phồng đĩa đệm L4-L5, hơi tê xuống chân trái. Hỏi số buổi và có phải mổ không (AI không trả lời thay bác sĩ). Hẹn đánh giá 18h30 thứ Năm 10/12, mang phim MRI.',
        },
      },

      chotLai: [
        ['KHÁCH HÀNG', ['Data thô', 'Sự kiện', 'Ads', 'Giới thiệu', 'Tự tìm đến']],
        ['AI CHATBOT', ['Phản hồi nhanh tức thì', 'Giá buổi lẻ, liệu trình, buổi đánh giá', 'Không đoán bệnh, mời bác sĩ đánh giá', 'Lấy SĐT, giữ lịch sau giờ làm']],
        ['BÁM ĐUỔI', ['Gửi 5 tin nhắn trong 7 ngày: phòng tập thật, khách kể, buổi đầu gồm gì, quy trình']],
        ['TỚI ĐÁNH GIÁ', ['Bác sĩ khám, xem phim', 'Kỹ thuật viên lên bài tập riêng']],
        ['ĐỒNG HÀNH', ['Hỏi thăm sau buổi tập, mẹo tư thế, ưu đãi người nhà qua FB và Zalo']],
      ],
    },
  };
})();
