/* Kịch bản: TRƯỜNG LIÊN CẤP SONG NGỮ MẦM NON – LỚP 12 — BẢN TRÌNH CHIẾU, nhóm CÂN NHẮC NHIỀU. Làm 30/11/2026 theo người dùng:
   "tạo ngành cân nhắc nhiều trường liên cấp song ngữ từ mầm non - lớp 12" (trang mẫu: một trường quốc tế song ngữ ở Bà Rịa).
   "AI chốt đơn = lấy tên + SĐT + giữ suất tham quan, học thử": không làm hồ sơ online; cô tuyển sinh tư vấn nhập học sau buổi học thử,
   gửi sự kiện Lead (không gửi Purchase khi gia đình chưa nhập học).
   Từ 23/11/2026 bỏ demo chat vào thẳng (&demo): file chỉ có phần deck cho Bài 1 (slide), không viết steps/features.
   Mạch ngắn (khớp Bài 2 demo/bai2/kich-ban-truong-lien-cap-tc.js): chị Ngọc Anh bấm quảng cáo tuyển sinh, hỏi học phí cho 2 bé
   → AI báo học phí tham khảo mầm non từ 5.400.000đ, tiểu học từ 7.200.000đ/tháng → hỏi 2 bé mấy tuổi, đang học ở đâu
   → bé Bin 7 tuổi lớp 2 trường công muốn chuyển học kỳ 2, tiếng Anh yếu; bé Na 4 tuổi; hỏi ưu đãi 2 bé
   → AI không hứa bé theo kịp (đánh giá đầu vào, lớp bổ trợ), không tự tính ưu đãi anh chị em (phòng Tuyển sinh báo theo hồ sơ)
   → mời tham quan + học thử, xin tên + SĐT → bám đuổi 5 tin → hẹn 8h30 thứ Bảy 12/12 → chuyển cô Thanh Tâm tuyển sinh
   → sau nhập học: hỏi thăm tuần đầu, mời ngày hội, giữ chỗ sớm cho bé Na.
   Không check khách cũ/mới. Không có tin nhắc trước giờ hẹn. Không hứa kết quả học tập.
   Tên trường, học phí, phụ huynh, SĐT, địa chỉ, feedback, nhân viên: dữ liệu minh họa. Ảnh: Unsplash (ảnh thật, không logo trường). */
(function () {
  const L = id => 'assets/img/u/' + id + '_800x800.jpg';
  const IMG = {
    'quang-cao': '1636202339022-7d67f7447e3a',   // học sinh tiểu học cười trong lớp (ảnh quảng cáo)
    'lop-mam-non': '1777056491418-d4ff81a4ad92', // bé mầm non ngồi bàn trong lớp
    'choi-lop': '1761208663763-c4d30657c910',    // các bé chơi đồ chơi trong lớp sáng
    'lop-tieu-hoc': '1761208662734-fb46f1398551', // cô hướng dẫn học sinh tiểu học
    'tieng-anh': '1771765767087-ce71e4a7916a',   // cô dạy bé đếm bằng ngón tay
    'lop-ve': '1771765812031-22653b4c70a6',      // các bé làm thủ công
    'thu-vien': '1680178776508-41a276595b0f',    // học sinh trước kệ sách thư viện
    'doc-sach': '1762475833699-53a01f26565a',    // bé gái đọc sách ở thư viện
    'an-trua': '1588075592806-bbe6da990469',     // học sinh ăn trưa bán trú
    'san-choi': '1767589565213-1daee51888b2',    // sân chơi trong trường
    'truong': '1592066575517-58df903152f2',      // tòa nhà trường giữa cây xanh
    'thpt': '1776571661811-c311d42634d9',        // học sinh lớn học ở thư viện
    'gio-tay': '1786291937154-bf859e8c674b',     // học sinh giơ tay phát biểu
    'thi-nghiem': '1766297248084-b32bacb4a1e4',  // học sinh dùng kính hiển vi
    'robot': '1743677077216-00a458eff9e0',       // học sinh với robot
    'boi': '1651614158095-b98b6c1da74b',         // các bé học bơi
    'bong-da': '1622659097509-4d56de14539e',     // các bé đá bóng
    'den-truong': '1761266158207-26a70892763d',  // học sinh đeo cặp tới trường
    'dong-phuc': '1769201153045-98827f62996b',   // học sinh mặc đồng phục
    'lop-trong': '1786667395451-3f0cbf620a90',   // lớp học tường vàng, tủ gỗ
    'me-con': '1516901408257-500ed7566e6a',      // mẹ dắt bé đi trên đường
  };

  window.KICH_BAN = {
    logo: 'https://preny.ai/images/logo.svg',
    badge: 'AI CHATBOT · TRƯỜNG LIÊN CẤP SONG NGỮ',
    shop: { name: 'Trường Song ngữ Sao Mai', initials: 'SM' },
    headline: { pre: 'AI chatbot tư vấn tuyển sinh và', em: 'mời phụ huynh tới tham quan, học thử' },
    sub: 'Báo học phí theo cấp học, hỏi tuổi và lớp của bé, mời cả nhà tới tham quan và cho bé học thử, xin SĐT và giữ suất; cô tuyển sinh tư vấn nhập học tại trường.',
    cta: 'Dùng thử miễn phí tại **preny.ai**\nHotline **0389 647 778**',

    images: Object.fromEntries(Object.entries(IMG).map(([k, id]) => [k, L(id)])),

    deck: {
      demoDoc: {
        khach: 'Ngọc Anh Phạm',
        sanPham: 'Liên cấp song ngữ Mầm non – Lớp 12 · Học thử miễn phí',
        ngay: '30/11/2026',
        gio: '14:46',
        binhLuan: [
          { ten: 'Minh Khoa', noiDung: 'Có nhận học sinh lớp 10 chuyển vào không trường?', traLoi: 'Dạ trường vừa nhắn tin tư vấn chi tiết cho anh, anh xem inbox nha!' },
        ],
        post: {
          tieuDe: 'TUYỂN SINH LIÊN CẤP SONG NGỮ 🎒',
          dong: ['Mầm non đến lớp 12 trong 1 khuôn viên', 'Tiếng Anh với giáo viên bản ngữ mỗi ngày', 'Bán trú, xe đưa đón', 'Học thử miễn phí sáng thứ Bảy'],
          anh: ['quang-cao', 'lop-mam-non', 'thu-vien', 'truong'],
        },
        quangCao: {
          tieuDe: 'LIÊN CẤP SONG NGỮ · HỌC THỬ MIỄN PHÍ',
          mo: 'Mầm non, Tiểu học, THCS, THPT trong cùng khuôn viên. Nhận học sinh chuyển trường học kỳ 2, đăng ký học thử sáng thứ Bảy.',
          anh: 'quang-cao', nhan: 'MESSENGER', dong: 'Tư vấn 24/7 · Giữ suất học thử', nut: 'Gửi tin nhắn',
        },
        ket: {
          tieuDe: 'PRENY AI – TƯ VẤN TUYỂN SINH, MỜI HỌC THỬ',
          y: ['Trả lời ngay 24/7', 'Học phí theo cấp học', 'Không hứa kết quả, không tự tính ưu đãi', 'Lấy SĐT, giữ suất học thử',
              'Bám đuổi 5 tin trong 7 ngày', 'Báo ngay cô tuyển sinh', 'Đồng hành phụ huynh qua Zalo', 'Meta CAPI Lead'],
        },
      },
      dashboard: [
        { ten: 'Tuyển sinh <span class="grad">mầm non</span>', den: '21/07/2026', khach: 19, tyLe: 0.55 },
        { ten: 'Chuyển trường <span class="grad">tiểu học</span>', den: '18/08/2026', khach: 13, tyLe: 0.52 },
        { ten: 'Tuyển sinh <span class="grad">THCS, THPT</span>', den: '26/09/2026', khach: 9, tyLe: 0.5 },
      ],
      chatbot: {
        y: [
          ['Trả lời ngay tức thì, 24/7', 'Phụ huynh nhắn lúc nào, AI trả lời sau 2 giây'],
          ['Học phí theo cấp học', 'Hỏi tuổi, lớp, trường bé đang học'],
          ['Chốt đơn = lấy SĐT + giữ suất học thử', 'Giữ suất cho bé, chuyển cô tuyển sinh'],
          ['Hiểu hình ảnh phụ huynh gửi', 'Phụ huynh gửi ảnh học bạ, AI mời mang theo khi học thử'],
        ],
        chat: [
          { ref: { img: L(IMG['quang-cao']), ten: 'Liên cấp song ngữ Mầm non – Lớp 12 · Học thử miễn phí' } },
          { kh: 'bé lớn lớp 2 trường công tiếng Anh yếu, chuyển qua kỳ 2 có theo kịp ko e? 2 bé có giảm ko' },
          {
            ai: 'Dạ bé chuyển trường làm **bài đánh giá tiếng Anh nhẹ nhàng** để xếp lớp, mới bắt đầu thì có **lớp bổ trợ** ạ. **Ưu đãi anh chị em**, phòng Tuyển sinh báo theo hồ sơ của 2 bé 🎒',
            meta: '⚡ Preny AI trả lời sau 2 giây',
          },
          { kh: 'v phải qua trường hả e?' },
          {
            ai: 'Dạ chị cho 2 bé qua **học thử miễn phí sáng thứ Bảy** ạ, ba mẹ xem lớp, bếp ăn, xe đưa đón luôn. Chị cho em xin **tên, SĐT** để giữ suất nha.',
          },
          { kh: 'Ngọc Anh - 0938 214 657. sáng T7 12/12 c qua nha' },
          { ai: 'Dạ được ạ! Em giữ 2 suất học thử **8h30 thứ Bảy 12/12**, cô Thanh Tâm tuyển sinh gọi xác nhận liền nha ⚡' },
          { don: true },
          { ok: true },
        ],
        lead: {
          ten: 'Chị Ngọc Anh',
          sdt: '0938 214 657',
          nhuCau: '**Bé Bin 7 tuổi** lớp 2, chuyển học kỳ 2 · **bé Na 4 tuổi** vào mầm non',
          the: [['FB Ads · Liên cấp song ngữ', 'ng'], ['#liencap', 'qt'], ['#ChuyenTruongHK2', 'qt'], ['Đã cho SĐT', 'ht']],
          lichNhan: 'Hẹn học thử',
          lich: ['Học thử', '8:30 · thứ Bảy 12/12'],
          sale: 'Cô Thanh Tâm · Tuyển sinh',
          nut: 'Chuyển cho Tuyển sinh',
          xong: 'Đã chuyển cho cô Thanh Tâm',
          okTieuDe: 'Đã giữ suất học thử 12/12',
        },
        anh: {
          img: L(IMG['den-truong']),
          nhan: 'Phụ huynh gửi ảnh bé đi học',
          kh: 'Bé c đang học trường này, đồng phục vầy, qua bên mình có phải mua đồng phục mới ko e?',
          ai: 'Ảnh chị gửi là **bé đeo cặp đi học** ạ. Qua trường mình bé dùng **đồng phục riêng của trường**, cô tuyển sinh gửi bảng size khi chị làm hồ sơ. Hôm học thử bé mặc đồ thoải mái là được nha.',
          pill: '🔍 AI nhìn ảnh, trả lời đúng câu phụ huynh hỏi',
        },
      },
      afterSale: {
        y1: 'AI gửi tiếp 5 hoạt động hợp tuổi bé để phụ huynh đăng ký thêm',
        y2: 'Ngày hội, tuyển sinh sớm cho em, khóa hè',
        gio: 'Cô tuyển sinh vừa hoàn tất hồ sơ nhập học cho bé Bin',
        don: { ma: '#SM12121', phi: 'đóng tại trường', sp: [{ ten: 'Học phí học kỳ 2 · lớp 2 song ngữ', sl: 1, dv: 'học kỳ', gia: 36000000 }] },
        loi: 'Cảm ơn chị Ngọc Anh đã chọn Trường Song ngữ Sao Mai 💙 Các bé lớp 2 hay đăng ký thêm mấy hoạt động này, chị xem cho bé Bin nha:',
        sp: [
          { img: L(IMG['boi']), ten: 'CLB bơi lội (2 buổi/tuần)', gia: 1200000, nut: 'Đăng ký' },
          { img: L(IMG['robot']), ten: 'CLB Robotics, STEM', gia: 1500000, nut: 'Đăng ký' },
          { img: L(IMG['bong-da']), ten: 'CLB bóng đá chiều thứ Sáu', gia: 900000, nut: 'Đăng ký' },
          { img: L(IMG['lop-ve']), ten: 'Lớp vẽ, thủ công cuối tuần', gia: 800000, cu: 1000000, nut: 'Đăng ký' },
          { img: L(IMG['doc-sach']), ten: 'Lớp đọc sách tiếng Anh', gia: 1100000, nut: 'Đăng ký' },
        ],
        khach: 'Cho bé Bin học bơi với Robotics nha em',
        pill: '🛍 Phụ huynh đăng ký thêm 2 CLB: tăng thêm 2.700.000đ mỗi tháng',
        fmm: {
          sep: '1 tháng sau · tin Facebook FMM',
          chao: 'Chào chị Ngọc Anh 👋 Trường mở đăng ký khóa hè song ngữ cho các bé, mời chị xem lịch nha!',
          img: L(IMG['san-choi']),
          nhan: 'KHÓA HÈ SONG NGỮ',
          ten: 'Khóa hè 6 tuần · bơi, STEM, tiếng Anh',
          mo: 'Ưu tiên chỗ cho học sinh đang học tại trường.',
          nut: 'Xem lịch',
        },
        zbs: {
          ten: 'Giữ chỗ sớm cho bé Na',
          mo: 'Năm học tới bé Na vào lớp Chồi. Gia đình đang có con học tại trường được ưu tiên:',
          dong: [
            ['Lớp', '**Chồi · năm học 2027–2028**'],
            ['Ưu đãi', 'Ưu tiên xếp lớp, tặng bộ đồng phục'],
            ['Hạn giữ chỗ', '31/03/2027'],
          ],
          nut: 'Giữ chỗ cho bé',
        },
      },
      tieuDe6: 'Hệ thống AI chatbot giúp tăng<br><span class="grad">số gia đình tới học thử</span>',
      tinhNang: [
        ['AI tư vấn, chủ động mời học thử', 'Lấy SĐT, giữ suất cho bé'],
        ['Bám đuổi phụ huynh cân nhắc lâu', 'Gửi ảnh lớp thật, phụ huynh kể'],
        ['AI đồng hành phụ huynh sau nhập học', 'Hỏi thăm, mời ngày hội, tuyển sinh sớm'],
        ['Bộ công cụ Remarketing FMM và ZBS', 'Khai thác lại dữ liệu phụ huynh cũ'],
        ['Gửi sự kiện Lead qua Meta CAPI', 'Hỗ trợ tối ưu quảng cáo Facebook'],
      ],

      chotDon: {
        nganh: 'trường học',
        nguoi: 'Cô tuyển sinh',
        chotLa: 'AI chốt đơn = lấy SĐT + giữ suất học thử',
        buoc: [
          { t: 'Chạy quảng cáo', d: 'Thu hút phụ huynh tìm trường', icon: 'megaphone', own: 'Trường chạy quảng cáo', mock: 'ad', img: L(IMG['quang-cao']), text: 'Liên cấp song ngữ Mầm non – Lớp 12, học thử miễn phí 🎒', btn: 'Gửi tin nhắn' },
          { t: 'Bắt đầu chat', d: 'Báo học phí, hỏi tuổi bé', icon: 'chat', ai: true, mock: 'chat',
            msgs: [['kh', 'học phí lớp 2 bn vậy em?'], ['ai', 'Dạ tiểu học từ 7.200.000đ/tháng ạ. Bé nhà mình mấy tuổi ạ? 🎒']] },
          { t: 'Mời học thử', d: 'Lấy SĐT, giữ suất', icon: 'phone', ai: true, chot: true, mock: 'form', fields: ['Chị Ngọc Anh · bé Bin lớp 2, bé Na 4 tuổi', '0938 214 657'], ok: 'Đã giữ suất 12/12' },
          { t: 'Tuyển sinh gọi xác nhận', d: 'Xác nhận giờ, dặn mang học bạ', icon: 'call', mock: 'lich', ten: 'Cơ sở Bà Rịa', gio: '8:30 · thứ Bảy 12/12', ok: 'Đã xác nhận lịch' },
          { t: 'Tham quan, học thử', d: 'Bé học thử, ba mẹ xem trường', icon: 'users', mock: 'img', img: L(IMG['tieng-anh']), cap: 'Bé học thử tiết tiếng Anh' },
          { t: 'Làm hồ sơ nhập học', d: 'Cô tuyển sinh tư vấn, nhận hồ sơ', icon: 'check', mock: 'img', img: L(IMG['lop-tieu-hoc']), cap: '✓ Bé Bin nhập học học kỳ 2' },
        ],
        vong: { t: 'Đồng hành phụ huynh & Remarketing', d: 'Hỏi thăm tuần đầu, mời ngày hội, khóa hè, giữ chỗ sớm cho em' },
      },

      bamDuoi: {
        nhan: 'Vì sao bám đuổi của Preny đặc biệt', shopB: 'Trường B',
        cmpSai: ['Phụ huynh im → gửi “Chị còn quan tâm không ạ?”', 'Không biết phụ huynh hỏi cấp học nào, vì sao im', 'Phụ huynh thấy phiền, bỏ qua tin nhắn'],
        cmpDung: ['Phụ huynh nhắn xong im → nhắc đúng cấp học đã hỏi (thẻ <b>#liencap</b> từ quảng cáo)',
                  'Báo học phí xong im → bám đuổi theo giá: học thử miễn phí, ưu đãi đăng ký sớm (thẻ <b>#hoihocphi</b>)',
                  'Đúng nhu cầu, đúng lý do im → phụ huynh quay lại hẹn học thử'],
        hoi: 'Học phí lớp 2 bao nhiêu vậy em?',
        traLoiThuong: 'Dạ từ 7.200.000đ/tháng ạ.',
        nhacChung: 'Chị còn quan tâm không ạ? 😊',
        refImg: L(IMG['quang-cao']), refTen: 'Liên cấp song ngữ Mầm non – Lớp 12',
        vd1: {
          ten: 'Phụ huynh nhắn xong im',
          kh: 'Bé 4 tuổi chưa biết tiếng Anh vào mầm non được không em?',
          ai: 'Dạ được ạ, các bé mầm non làm quen tiếng Anh qua bài hát, trò chơi mỗi ngày. Bé nhà mình đang đi học hay ở nhà ạ?',
          tag: '🏷 #liencap', tagNote: 'thẻ từ quảng cáo · phụ huynh im 1 ngày',
          nhac: 'Chị ơi, em gửi chị <b>ảnh lớp mầm non thật</b> và một buổi các bé học tiếng Anh qua trò chơi nè 🎒 Chị cho bé <b>qua chơi thử sáng thứ Bảy</b> nha, chưa cần đăng ký gì ạ.',
          dung: '🎯 Theo thẻ #liencap: nhắc đúng cấp học phụ huynh hỏi',
          khach: 'Thứ 7 này c cho bé qua chơi thử được ko e?',
        },
        vd2: {
          ten: 'Báo học phí xong im',
          kh: 'Học phí lớp 2 bao nhiêu vậy em?',
          ai: 'Dạ tiểu học song ngữ <b>từ 7.200.000đ/tháng</b>, đã gồm tiếng Anh với giáo viên bản ngữ ạ.',
          tag: '🏷 #hoihocphi', tagNote: 'báo học phí xong phụ huynh im 2 ngày',
          nhac: 'Chị ơi, hồ sơ nộp trước <b>31/12</b> được <b>tặng bộ đồng phục</b> và miễn phí tháng đầu xe đưa đón ạ. Em giữ cho bé 1 suất học thử thứ Bảy nha?',
          dung: '🎯 Theo thẻ #hoihocphi: bám đuổi theo giá, đúng lý do phụ huynh im',
          khach: 'Ok giữ giúp c sáng T7',
        },
      },

      binhLuan: {
        post: '<b>Học thử miễn phí</b> sáng thứ Bảy: bé học 1 tiết tiếng Anh, ba mẹ tham quan lớp, bếp ăn, xe đưa đón 🎒 Liên cấp song ngữ Mầm non – Lớp 12',
        img: L(IMG['thpt']),
        kav: 'MK', kten: 'Minh Khoa', hoi: 'Có nhận học sinh lớp 10 chuyển vào không trường?',
        traLoi: 'Dạ chào anh Khoa! Trường vừa nhắn tin tư vấn chi tiết cho anh, anh xem tin nhắn nhé 💬',
        act2: 'Nhắn riêng, mời tham quan khối THPT',
        nhan: 'Chào anh Khoa! Khối <b>THPT</b> bên em có nhận học sinh lớp 10 chuyển vào, bé làm <b>bài đánh giá đầu vào</b> để xếp lớp ạ. Anh cho bé qua tham quan sáng thứ Bảy nha, anh cho em xin SĐT để giữ suất ạ!',
        sp: { ten: 'Tham quan khối THPT', gia: 'Miễn phí · 90 phút', img: L(IMG['thi-nghiem']) },
        khach: 'Số anh 0909 552 813 nhé',
      },

      duLieu: {
        shopA: 'Trường A',
        sai: ['Không có dữ liệu thì tự suy đoán', 'Hứa sai: học 1 năm nói tiếng Anh như người bản xứ', 'Phụ huynh thất vọng, trường mất uy tín'],
        dung: ['Chỉ trả lời theo dữ liệu trường cung cấp', 'Không chắc chắn → xin phụ huynh chờ, AI tạm dừng', 'Báo ngay cô tuyển sinh vào trả lời'],
        hoi: 'Bé chưa biết tiếng Anh, học ở trường mình bao lâu thì nói được em?',
        aiSai: 'Dạ bé học <b>1 năm là nói tiếng Anh như người bản xứ</b>, chắc chắn <b>đạt IELTS 6.5 khi hết lớp 9</b> luôn chị 🥰',
        thucTe: '⚠ Thực tế: tiến bộ của mỗi bé khác nhau; trường không cam kết kết quả hay điểm thi',
        gian: 'Học hơn năm rồi bé vẫn chưa nói được bao nhiêu! Sao hồi đó nói 1 năm như người bản xứ? 😠',
        cho: 'Dạ chị chờ em một chút để em kiểm tra chính xác thông tin cho mình nhé!',
        nv: 'Cô Thanh Tâm · Tuyển sinh · người thật',
        nvTraLoi: 'Dạ em xin lỗi chị, trường không cam kết kết quả cho từng bé ạ. Em hẹn chị gặp cô chủ nhiệm để xem tiến bộ của bé và lộ trình bổ trợ phù hợp nhé!',
      },

      tags: {
        rows: [
          { ten: 'Phạm Ngọc Anh', av: 'NA', kenh: 'fb', msg: 'bé lớn lớp 2 chuyển kỳ 2 có theo kịp ko e?', gio: '14:47',
            tags: [['FB Ads · Liên cấp song ngữ', 'ng'], ['#liencap', 'qt'], ['#ChuyenTruongHK2', 'qt'], ['Hẹn học thử 12/12', 'ht']] },
          { ten: 'Minh Khoa', av: 'MK', kenh: 'fb', msg: 'Có nhận học sinh lớp 10 chuyển vào không trường?', gio: '10:12',
            tags: [['Bình luận bài viết', 'ng'], ['#THPT', 'qt'], ['Đã cho SĐT', 'ht'], ['Gọi lần 1 ✓', 'sa']] },
          { ten: 'Lê Thảo Vy', av: 'TV', kenh: 'tiktok', msg: 'Mầm non có xe đưa đón khu Long Điền không?', gio: '16:30',
            tags: [['TikTok · Video lớp mầm non', 'ng'], ['#MamNon', 'qt'], ['Đã cho SĐT', 'ht'], ['Gọi lần 2 · không bắt máy', 'sa']] },
          { ten: 'Trần Quốc Bảo', av: 'QB', kenh: 'zalo', msg: 'Bán trú ăn mấy bữa, có ngủ trưa không?', gio: '09:05',
            tags: [['Zalo OA', 'ng'], ['#BanTru', 'qt'], ['Đang bám đuổi', 'ht']] },
          { ten: 'Đỗ Thu Trang', av: 'TT', kenh: 'zalo', msg: 'Đăng ký khóa hè cho bé lớp 3 giúp chị', gio: 'Hôm qua',
            tags: [['Zalo · Phụ huynh đang học', 'ng'], ['#KhoaHe', 'qt'], ['Đã nhập học', 'ht'], ['Đã kết nối Zalo', 'za']] },
        ],
        chanDung: {
          ten: 'Phạm Ngọc Anh', av: 'NA', kenh: 'fb', sub: 'Facebook Messenger · 0938 214 657',
          nhom: [
            ['Nguồn khách', [['Facebook Ads', 'ng'], ['Bài: Liên cấp song ngữ', 'ng']]],
            ['Quan tâm', [['#liencap', 'qt'], ['#ChuyenTruongHK2', 'qt']]],
            ['Hành trình', [['Nhắn tin 30/11', 'ht'], ['Cho SĐT 05/12', 'ht'], ['Hẹn học thử 12/12', 'ht']]],
            ['Sale gọi', [['Cô Thanh Tâm · lần 1 ✓', 'sa']]],
            ['Kết nối', [['Đã kết nối Zalo', 'za'], ['Khách mới · L1', 'lv']]],
          ],
          ghiChu: 'Có 2 bé: bé Bin 7 tuổi đang học lớp 2 trường công, muốn chuyển học kỳ 2, tiếng Anh còn yếu; bé Na 4 tuổi vào mầm non. Hỏi ưu đãi anh chị em (phòng Tuyển sinh báo theo hồ sơ). Hẹn học thử 8h30 thứ Bảy 12/12, mang học bạ lớp 1 của bé Bin.',
        },
      },

      chotLai: [
        ['PHỤ HUYNH', ['Data thô', 'Sự kiện', 'Ads', 'Giới thiệu', 'Tự tìm đến']],
        ['AI CHATBOT', ['Phản hồi nhanh tức thì', 'Học phí, cấp học, bán trú, xe đưa đón', 'Mời tham quan, học thử miễn phí', 'Lấy SĐT, giữ suất cho bé']],
        ['BÁM ĐUỔI', ['Gửi 5 tin nhắn trong 7 ngày: lớp thật, phụ huynh kể, chuẩn bị sẵn, quy trình']],
        ['TỚI HỌC THỬ', ['Bé học thử, ba mẹ tham quan', 'Cô tuyển sinh tư vấn nhập học']],
        ['ĐỒNG HÀNH', ['Hỏi thăm, mời ngày hội, giữ chỗ sớm cho em qua FB và Zalo']],
      ],
    },
  };
})();
