/* Kịch bản: DỊCH VỤ MEDIA (quay phim, chụp ảnh, sản xuất video quảng cáo) — BẢN TRÌNH CHIẾU, nhóm CÂN NHẮC NHIỀU.
   Làm 09/12/2026 theo đồng nghiệp: "doanh nghiệp kinh doanh dịch vụ Media (quay phim, chụp ảnh, sản xuất video quảng cáo).
   Khách hàng nhắn tin từ quảng cáo Facebook → AI khai thác nhu cầu → tư vấn dịch vụ và báo giá tham khảo → gửi video dự án mẫu
   → xin SĐT → đặt lịch tư vấn chuyên sâu → tự động bám đuổi nếu khách chưa phản hồi. Hội thoại ngắn gọn, tự nhiên, thuyết phục."
   AI chốt = lấy đủ nhu cầu (sản phẩm gì, video dùng ở đâu, số lượng video, người mẫu, kịch bản, ngân sách) + tên + SĐT
   + đặt lịch tư vấn chuyên sâu 30 phút với đạo diễn (online hoặc tại studio). Gửi sự kiện Lead (không gửi Purchase khi chưa ký hợp đồng).
   Từ 23/11/2026 bỏ demo chat vào thẳng (&demo): file này chỉ có phần deck cho Bài 1.
   Khớp Bài 2 (demo/bai2/kich-ban-media-tc.js): chị Ngọc Anh làm mỹ phẩm thiên nhiên, cần 4 video ngắn chạy quảng cáo Facebook, TikTok
   trước Tết, cần người mẫu + kịch bản, ngân sách ~30 triệu, sợ video nhìn rẻ, quay xong không ra đơn → AI báo giá tham khảo, gửi video
   dự án mẫu, KHÔNG chốt giá cuối trong chat → bám đuổi 5 tin → tư vấn chuyên sâu 14h T4 16/12 qua Google Meet → anh Duy · Đạo diễn.
   AI không cam kết số đơn hay doanh thu cho khách. Không có tin nhắc trước giờ hẹn.
   Tên đơn vị (Mắt Xanh Media), giá, khách, SĐT, nhân viên: dữ liệu minh họa. Ảnh: Unsplash (ảnh thật, đã bỏ ảnh có chữ, nhãn hiệu). */
(function () {
  const L = id => 'assets/img/u/' + id + '_800x800.jpg';
  const IMG = {
    'truong-quay': '1632187981988-40f3cbaeef5e',  // ê-kíp đang quay, diễn viên ngồi ghế (ảnh quảng cáo)
    'truong-quay-2': '1632187989763-c9c620420b4d',// trường quay nhìn từ trên
    'studio-lon': '1612544409025-e1f6a56c1152',   // studio lớn, đèn, máy quay
    'ekip-toi': '1681137063068-081072cf04b4',     // ê-kíp quay đêm
    'may-quay': '1589337068036-86d6826cd3a9',     // máy quay phỏng vấn
    'quay-phim': '1584224549374-995cbac1ab62',    // quay phim trong quán
    'quay-bep': '1695408246612-584543865997',     // quay video người mẫu trong bếp
    'studio': '1637250067262-758c5b8fb18c',       // studio trắng, quay gimbal
    'chup-sp': '1763970586854-62e14f07ae35',      // chụp sản phẩm dưới đèn studio
    'chup-sp-2': '1763970586854-fe90924fd4fb',    // góc chụp sản phẩm nền cam
    'dung-video': '1574717024653-61fd2cf4d44d',   // timeline dựng video
    'dung-dem': '1490810194309-344b3661ba39',     // dựng video trong phòng tối
    'dung-cuoi': '1779896412277-c4fd15c7a89c',    // biên tập viên dựng video
    'trang-diem': '1758613653786-a954a5e11281',   // trang điểm người mẫu trước giờ quay
    'quay-dem': '1696332415657-9fbe802a8875',     // quay cảnh đêm
  };

  window.KICH_BAN = {
    logo: 'https://preny.ai/images/logo.svg',
    badge: 'AI CHATBOT · DỊCH VỤ MEDIA',
    shop: { name: 'Mắt Xanh Media', initials: 'MX' },
    headline: { pre: 'AI chatbot tư vấn sản xuất video và', em: 'đặt lịch tư vấn chuyên sâu' },
    sub: 'Hỏi lần lượt sản phẩm, video dùng ở đâu, cần mấy video, ngân sách; gửi video dự án mẫu; xin SĐT, giữ lịch tư vấn với đạo diễn.',
    images: Object.fromEntries(Object.entries(IMG).map(([k, id]) => [k, L(id)])),

    deck: {
      demoDoc: {
        khach: 'Chị Ngọc Anh',
        sanPham: 'Video quảng cáo ngắn · Facebook, TikTok',
        ngay: '09/12/2026',
        gio: '21:40',
        binhLuan: [
          { ten: 'Trần Minh Khoa', noiDung: 'Quay video giới thiệu quán cà phê giá sao shop?', traLoi: 'Dạ bên em vừa nhắn tin gửi video mẫu cho anh, anh xem inbox nha!' },
        ],
        post: {
          tieuDe: 'SẢN XUẤT VIDEO QUẢNG CÁO · RA ĐƠN TỪ 3 GIÂY ĐẦU 🎬',
          dong: ['Video ngắn 30–60 giây từ 6.000.000đ', 'Trọn gói kịch bản, người mẫu, quay, dựng', 'Chỉnh sửa 2 lần miễn phí', 'Tư vấn ý tưởng miễn phí với đạo diễn'],
          anh: ['truong-quay', 'quay-bep', 'chup-sp', 'dung-video'],
        },
        quangCao: {
          tieuDe: 'SẢN XUẤT VIDEO QUẢNG CÁO TRỌN GÓI',
          mo: 'Video ngắn 30–60 giây từ 6.000.000đ: kịch bản, người mẫu, quay, dựng, chỉnh sửa 2 lần. Tư vấn ý tưởng miễn phí với đạo diễn.',
          anh: 'truong-quay', nhan: 'MESSENGER', dong: 'Tư vấn 24/7 · Đặt lịch với đạo diễn', nut: 'Gửi tin nhắn',
        },
        ket: {
          tieuDe: 'PRENY AI – TƯ VẤN SẢN XUẤT VIDEO, ĐẶT LỊCH TƯ VẤN',
          y: ['Trả lời ngay 24/7', 'Hỏi lần lượt từng nhu cầu', 'Gửi video dự án mẫu', 'Lấy SĐT, giữ lịch tư vấn',
              'Bám đuổi 5 tin trong 7 ngày', 'Báo ngay đạo diễn', 'Chăm sóc sau tư vấn qua Zalo', 'Meta CAPI Lead'],
        },
      },
      dashboard: [
        { ten: 'Video <span class="grad">quảng cáo ngắn</span>', den: '21/07/2026', khach: 24, tyLe: 0.54 },
        { ten: 'Chụp ảnh <span class="grad">sản phẩm</span>', den: '25/08/2026', khach: 17, tyLe: 0.56 },
        { ten: 'TVC <span class="grad">thương hiệu</span>', den: '29/09/2026', khach: 8, tyLe: 0.52 },
      ],
      chatbot: {
        y: [
          ['Trả lời ngay tức thì, 24/7', 'Khách nhắn lúc nào, AI trả lời sau 2 giây'],
          ['Hỏi lần lượt từng nhu cầu', 'Sản phẩm, kênh chạy, số video, ngân sách'],
          ['Chốt = lấy SĐT + đặt lịch tư vấn', 'Giữ lịch với đạo diễn, chuyển người thật'],
          ['Hiểu hình ảnh khách gửi', 'Khách gửi ảnh video mẫu, AI nhận ra phong cách'],
        ],
        chat: [
          { ref: { img: L(IMG['truong-quay']), ten: 'Sản xuất video quảng cáo trọn gói' } },
          { kh: 'bên em quay video quảng cáo giá sao? c làm mỹ phẩm' },
          {
            ai: 'Dạ video ngắn 30–60 giây bên em **từ 6.000.000đ/video**, trọn gói kịch bản, quay, dựng ạ. Chị cần **mấy video**, chạy trên **Facebook hay TikTok** ạ? 🎬',
            meta: '⚡ Preny AI trả lời sau 2 giây',
          },
          { kh: '4 video chạy cả 2, cần người mẫu. sợ quay xong nhìn rẻ, ko ra đơn' },
          {
            ai: 'Dạ em gửi chị **video dự án mỹ phẩm** bên em vừa làm ạ. Đạo diễn sẽ cùng chị lên ý tưởng, **3 giây đầu** giữ người xem. Chị cho em xin **tên, SĐT** để đặt lịch tư vấn 30 phút nha.',
          },
          { kh: 'Ngọc Anh - 0938 517 264. chiều T4 16/12 đc ko e?' },
          { ai: 'Dạ được ạ! Em giữ lịch tư vấn **14h T4 16/12** qua Google Meet, anh Duy đạo diễn gọi xác nhận liền nha ⚡' },
          { don: true },
          { ok: true },
        ],
        lead: {
          ten: 'Chị Ngọc Anh',
          sdt: '0938 517 264',
          nhuCau: 'Mỹ phẩm thiên nhiên · **4 video ngắn** chạy Facebook, TikTok · cần người mẫu + kịch bản · ngân sách **khoảng 30 triệu** · xong **trước Tết**',
          the: [['FB Ads · Video quảng cáo', 'ng'], ['#videoquangcao', 'qt'], ['#MyPham', 'qt'], ['Đã cho SĐT', 'ht']],
          lichNhan: 'Lịch tư vấn chuyên sâu',
          lich: ['Online qua Google Meet', '14:00 · Thứ Tư 16/12'],
          sale: 'Anh Duy · Đạo diễn sáng tạo',
          nut: 'Chuyển cho đạo diễn',
          xong: 'Đã chuyển cho anh Duy',
          okTieuDe: 'Đã giữ lịch tư vấn 16/12',
        },
        anh: {
          img: L(IMG['quay-bep']),
          nhan: 'Khách gửi ảnh video mẫu trên mạng',
          kh: 'Quay được kiểu video như này ko e?',
          ai: 'Ảnh chị gửi là kiểu **video lifestyle**: người mẫu dùng sản phẩm trong bối cảnh nhà bếp thật, ánh sáng tự nhiên ạ. Bên em làm được; mỹ phẩm thì em gợi ý quay ở **phòng tắm, bàn trang điểm**. Buổi tư vấn đạo diễn gửi chị kịch bản mẫu nha.',
          pill: '🔍 AI nhìn ảnh, nhận ra phong cách video và gợi ý hợp sản phẩm',
        },
      },
      afterSale: {
        y1: 'AI gửi tiếp 5 dịch vụ cho khách vừa ký hợp đồng',
        y2: 'Dự án mới, ưu đãi khách giới thiệu',
        gio: 'Đạo diễn vừa chốt hợp đồng 4 video cho chị Ngọc Anh',
        don: { ma: '#MX1612', phi: 'đã gồm người mẫu', sp: [{ ten: 'Gói 4 video quảng cáo ngắn · kịch bản + người mẫu', sl: 1, dv: 'gói', gia: 28500000 }] },
        loi: 'Cảm ơn chị Ngọc Anh đã chọn Mắt Xanh 🎬 Khách bên em hay làm thêm mấy hạng mục này cùng buổi quay ạ:',
        sp: [
          { img: L(IMG['chup-sp']), ten: 'Chụp bộ 20 ảnh sản phẩm', gia: 3000000, nut: 'Thêm vào' },
          { img: L(IMG['trang-diem']), ten: 'Chụp ảnh người mẫu dùng sản phẩm', gia: 4500000, nut: 'Thêm vào' },
          { img: L(IMG['studio']), ten: 'Quay livestream bán hàng 2 giờ', gia: 5000000, nut: 'Xem thêm' },
          { img: L(IMG['dung-video']), ten: 'Cắt thêm 6 bản 15 giây từ video gốc', gia: 1500000, nut: 'Thêm vào' },
          { img: L(IMG['quay-phim']), ten: 'Gói 8 video TikTok mỗi tháng', gia: 18000000, nut: 'Xem thêm' },
        ],
        khach: 'Thêm c bộ 20 ảnh sản phẩm nha e',
        pill: '🛍 Khách thêm ngay: hợp đồng tăng từ 28.500.000đ lên 31.500.000đ',
        fmm: {
          sep: '1 tháng sau · tin Facebook FMM',
          chao: 'Chào chị Ngọc Anh 👋 Mắt Xanh vừa hoàn thành dự án video Tết cho một thương hiệu mỹ phẩm, gửi chị xem trước nha!',
          img: L(IMG['truong-quay-2']),
          nhan: 'DỰ ÁN MỚI',
          ten: 'Video Tết cho thương hiệu mỹ phẩm',
          mo: 'Khách cũ giới thiệu được tặng 1 bản cắt 15 giây.',
          nut: 'Xem dự án',
        },
        zbs: {
          ten: 'Ưu đãi giới thiệu cho chị Ngọc Anh',
          mo: 'Cảm ơn chị đã tin chọn Mắt Xanh. Chị giới thiệu bạn bè làm video sẽ nhận:',
          dong: [
            ['Mã giới thiệu', '**MATXANH2027**'],
            ['Ưu đãi', 'Bạn chị giảm 5%, chị nhận 3 bản cắt 15 giây'],
            ['Hạn dùng', '31/03/2027'],
          ],
          nut: 'Gửi cho bạn bè',
        },
      },
      tieuDe6: 'Hệ thống AI chatbot giúp tăng<br><span class="grad">tỷ lệ đặt lịch tư vấn</span>',
      tinhNang: [
        ['AI tư vấn, chủ động mời tư vấn chuyên sâu', 'Lấy đủ nhu cầu, SĐT, giữ lịch với đạo diễn'],
        ['Bám đuổi khách cân nhắc lâu', 'Gửi video dự án, hậu trường, khách đã làm'],
        ['AI chăm sóc sau buổi tư vấn', 'Gửi kịch bản đề xuất, báo giá, dự án mới'],
        ['Bộ công cụ Remarketing FMM và ZBS', 'Khai thác lại dữ liệu khách cũ'],
        ['Gửi sự kiện Lead qua Meta CAPI', 'Hỗ trợ tối ưu quảng cáo Facebook'],
      ],

      chotDon: {
        nganh: 'dịch vụ media',
        nguoi: 'Đạo diễn sáng tạo',
        chotLa: 'AI chốt đơn = lấy SĐT + đặt lịch tư vấn',
        buoc: [
          { t: 'Chạy quảng cáo', d: 'Thu hút chủ shop cần video', icon: 'megaphone', own: 'Đơn vị chạy quảng cáo', mock: 'ad', img: L(IMG['truong-quay']), text: 'Video quảng cáo trọn gói 🎬', btn: 'Gửi tin nhắn' },
          { t: 'Bắt đầu chat', d: 'Hỏi sản phẩm, kênh, số video', icon: 'chat', ai: true, mock: 'chat',
            msgs: [['kh', 'Quay video quảng cáo giá sao em?'], ['ai', 'Dạ từ 6.000.000đ/video ạ. Chị cần mấy video ạ? 🎬']] },
          { t: 'Mời tư vấn', d: 'Gửi video mẫu, lấy SĐT', icon: 'phone', ai: true, chot: true, mock: 'form', fields: ['Chị Ngọc Anh · 4 video, ~30 triệu', '0938 517 264'], ok: 'Đã giữ lịch 16/12' },
          { t: 'Đạo diễn gọi', d: 'Xác nhận giờ, link họp', icon: 'call', mock: 'lich', ten: 'Tư vấn video mỹ phẩm', gio: '14:00 · Thứ Tư 16/12', ok: 'Đã xác nhận lịch' },
          { t: 'Tư vấn chuyên sâu', d: 'Lên ý tưởng, kịch bản', icon: 'users', mock: 'img', img: L(IMG['studio-lon']), cap: 'Đạo diễn trình bày ý tưởng quay' },
          { t: 'Chốt hợp đồng', d: 'Kịch bản, báo giá, ký', icon: 'check', mock: 'img', img: L(IMG['dung-cuoi']), cap: '✓ Khách ký hợp đồng 4 video' },
        ],
        vong: { t: 'Chăm sóc sau tư vấn & Remarketing', d: 'Gửi kịch bản đề xuất, báo giá, dự án mới, ưu đãi khách giới thiệu' },
      },

      bamDuoi: {
        nhan: 'Vì sao bám đuổi của Preny đặc biệt', shopB: 'Đơn vị B',
        cmpSai: ['Khách im → gửi “Chị còn quan tâm làm video không ạ?”', 'Không biết khách bán gì, cần mấy video', 'Khách thấy phiền, bỏ qua tin nhắn'],
        cmpDung: ['Khách nhắn xong im → nhắc đúng nỗi lo của khách (thẻ <b>#videoquangcao</b> từ quảng cáo)',
                  'Báo giá xong im → bám đuổi theo giá: tư vấn miễn phí, chỉnh sửa 2 lần (thẻ <b>#baogia</b>)',
                  'Đúng nhu cầu, đúng lý do im → khách quay lại đặt lịch tư vấn'],
        hoi: 'Quay video quảng cáo giá sao em?',
        traLoiThuong: 'Dạ từ 6.000.000đ/video ạ.',
        nhacChung: 'Chị còn quan tâm làm video không ạ? 😊',
        refImg: L(IMG['truong-quay']), refTen: 'Sản xuất video quảng cáo trọn gói',
        vd1: {
          ten: 'Khách nhắn xong im',
          kh: 'Sợ quay xong nhìn rẻ tiền lắm em',
          ai: 'Dạ bên em có đạo diễn lên kịch bản, quay máy cinema, dựng màu kỹ ạ. Chị bán sản phẩm gì ạ?',
          tag: '🏷 #videoquangcao', tagNote: 'thẻ từ quảng cáo · khách im 1 ngày',
          nhac: 'Chị Ngọc Anh ơi, em gửi chị <b>hậu trường buổi quay mỹ phẩm</b> tuần này, chị xem ánh sáng, bối cảnh thật nha 🎬 Tư vấn ý tưởng với đạo diễn <b>miễn phí</b> ạ.',
          dung: '🎯 Theo thẻ #videoquangcao: nhắc đúng nỗi lo video nhìn rẻ',
          khach: 'Chiều T4 tư vấn được ko e?',
        },
        vd2: {
          ten: 'Báo giá xong im',
          kh: 'Gói 4 video bao nhiêu em?',
          ai: 'Dạ video ngắn <b>từ 6.000.000đ/video</b> ạ.',
          tag: '🏷 #baogia', tagNote: 'báo giá xong khách im 2 ngày',
          nhac: 'Chị ơi, giá chính xác tùy kịch bản, bên em <b>tư vấn miễn phí 30 phút</b> với đạo diễn, có <b>2 lần chỉnh sửa</b> ạ. Lịch quay trước Tết đang kín dần, em giữ lịch cho chị nha?',
          dung: '🎯 Theo thẻ #baogia: bám đuổi theo giá, đúng lý do khách im',
          khach: 'Ok giữ giúp c chiều T4',
        },
      },

      binhLuan: {
        post: '<b>Sản xuất video quảng cáo</b> trọn gói từ 6.000.000đ/video · kịch bản, người mẫu, quay, dựng 🎬',
        img: L(IMG['quay-phim']),
        kav: 'MK', kten: 'Trần Minh Khoa', hoi: 'Quay video giới thiệu quán cà phê giá sao shop?',
        traLoi: 'Dạ chào anh Khoa! Bên em vừa nhắn tin gửi video mẫu cho anh, anh xem tin nhắn nhé 💬',
        act2: 'Nhắn riêng, gửi video dự án quán cà phê',
        nhan: 'Chào anh Khoa! Video giới thiệu quán 60 giây bên em <b>từ 6.000.000đ</b>, quay trong 1 buổi ạ. Em gửi anh dự án quán cà phê bên em vừa làm. Anh cho em xin SĐT để đạo diễn tư vấn nha!',
        sp: { ten: 'Video giới thiệu quán', gia: 'từ 6.000.000đ', img: L(IMG['quay-phim']) },
        khach: 'Số mình 0907 341 582 nhé',
      },

      duLieu: {
        shopA: 'Đơn vị A',
        sai: ['Không có dữ liệu thì tự suy đoán', 'Hứa sai: cam kết ra 1.000 đơn, 1 ngày xong 4 video', 'Khách khiếu nại, đơn vị mất uy tín'],
        dung: ['Chỉ trả lời theo dữ liệu đơn vị cung cấp', 'Không chắc chắn → xin khách chờ, AI tạm dừng', 'Báo ngay đạo diễn vào trả lời'],
        hoi: 'Làm video bên em cam kết ra bao nhiêu đơn? Mấy ngày xong 4 video?',
        aiSai: 'Dạ <b>cam kết 1.000 đơn/tháng</b> ạ, <b>1 ngày</b> là xong cả 4 video luôn chị 🥰',
        thucTe: '⚠ Thực tế: không ai cam kết được số đơn; 4 video cần 7–10 ngày',
        gian: 'Quay 10 ngày mới xong, chạy chưa được 1.000 đơn! Sao hôm trước nói vậy? 😠',
        cho: 'Dạ chị chờ em một chút để em kiểm tra chính xác thông tin cho mình nhé!',
        nv: 'Anh Duy · Đạo diễn sáng tạo · người thật',
        nvTraLoi: 'Dạ em xin lỗi chị ạ. Bên em không cam kết số đơn, vì còn tùy sản phẩm và cách chạy quảng cáo; 4 video cần 7–10 ngày. Em tặng chị thêm 3 bản cắt 15 giây để chị thử nhiều mẫu quảng cáo nhé!',
      },

      tags: {
        rows: [
          { ten: 'Lê Ngọc Anh', av: 'NA', kenh: 'fb', msg: 'Quay video quảng cáo mỹ phẩm giá sao?', gio: '21:41',
            tags: [['FB Ads · Video quảng cáo', 'ng'], ['#videoquangcao', 'qt'], ['#MyPham', 'qt'], ['Hẹn tư vấn 16/12', 'ht']] },
          { ten: 'Trần Minh Khoa', av: 'MK', kenh: 'fb', msg: 'Quay video quán cà phê giá sao?', gio: '10:12',
            tags: [['Bình luận bài viết', 'ng'], ['#quancafe', 'qt'], ['Đã cho SĐT', 'ht'], ['Gọi lần 1 ✓', 'sa']] },
          { ten: 'Phạm Quốc Bảo', av: 'QB', kenh: 'tiktok', msg: 'Chụp ảnh sản phẩm 50 món bao nhiêu?', gio: '16:30',
            tags: [['TikTok · Video hậu trường', 'ng'], ['#chupsanpham', 'qt'], ['Đã cho SĐT', 'ht'], ['Gọi lần 2 · không bắt máy', 'sa']] },
          { ten: 'Đỗ Thu Trang', av: 'TT', kenh: 'zalo', msg: 'Quay TVC 30 giây cho công ty được không?', gio: '09:05',
            tags: [['Zalo OA', 'ng'], ['#tvc', 'qt'], ['Đang bám đuổi', 'ht']] },
          { ten: 'Ngô Hải Nam', av: 'HN', kenh: 'zalo', msg: 'Giới thiệu bạn mở spa cần video', gio: 'Hôm qua',
            tags: [['Zalo · Khách cũ', 'ng'], ['#gioithieu', 'qt'], ['Đã ký', 'ht'], ['Đã kết nối Zalo', 'za']] },
        ],
        chanDung: {
          ten: 'Lê Ngọc Anh', av: 'NA', kenh: 'fb', sub: 'Facebook Messenger · 0938 517 264',
          nhom: [
            ['Nguồn khách', [['Facebook Ads', 'ng'], ['Bài: Video quảng cáo', 'ng']]],
            ['Quan tâm', [['#videoquangcao', 'qt'], ['#MyPham', 'qt']]],
            ['Hành trình', [['Nhắn tin 09/12', 'ht'], ['Cho SĐT 14/12', 'ht'], ['Hẹn tư vấn 16/12', 'ht']]],
            ['Đạo diễn gọi', [['Anh Duy · lần 1 ✓', 'sa']]],
            ['Kết nối', [['Đã kết nối Zalo', 'za'], ['Khách mới · L1', 'lv']]],
          ],
          ghiChu: 'Làm mỹ phẩm thiên nhiên. Cần 4 video ngắn chạy quảng cáo Facebook, TikTok trước Tết, cần người mẫu và kịch bản. Ngân sách khoảng 30 triệu. Sợ video nhìn rẻ, quay xong không ra đơn. Hẹn tư vấn 14h T4 16/12 qua Google Meet.',
        },
      },

      chotLai: [
        ['KHÁCH HÀNG', ['Data thô', 'Sự kiện', 'Ads', 'Giới thiệu', 'Tự tìm đến']],
        ['AI CHATBOT', ['Phản hồi nhanh tức thì', 'Hỏi lần lượt từng nhu cầu', 'Gửi video dự án mẫu', 'Lấy SĐT, đặt lịch tư vấn']],
        ['BÁM ĐUỔI', ['Gửi 5 tin nhắn trong 7 ngày: hậu trường, khách đã làm, quy trình, dự án mẫu']],
        ['TƯ VẤN', ['Đạo diễn lên ý tưởng, kịch bản cùng khách', 'Báo giá, ký hợp đồng']],
        ['GIỚI THIỆU', ['Gửi dự án mới, ưu đãi khách giới thiệu bạn bè qua FB và Zalo']],
      ],
    },
  };
})();
