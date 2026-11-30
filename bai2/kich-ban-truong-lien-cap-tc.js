/* Kịch bản video demo NGANG 16:9: TRƯỜNG LIÊN CẤP SONG NGỮ MẦM NON – LỚP 12 (nhóm cân nhắc nhiều), làm 30/11/2026 theo người dùng:
   "tạo ngành cân nhắc nhiều trường liên cấp song ngữ từ mầm non - lớp 12" kèm trang Facebook một trường quốc tế song ngữ ở Bà Rịa.
   Mạch cnn (mẫu cửa hàng điện thoại / xe hơi): 1 cảnh, không có bình luận, 1 phụ huynh từ đầu tới cuối.
   Mạch: logo → quảng cáo tuyển sinh → mẹ bấm "Gửi tin nhắn", hỏi học phí cho 2 bé → AI báo học phí tham khảo + đúng ảnh quảng cáo
   → hỏi 2 bé mấy tuổi, đang học ở đâu → bé lớn lớp 2 trường công muốn chuyển học kỳ 2, tiếng Anh yếu; bé nhỏ 4 tuổi; hỏi có giảm khi học 2 bé
   → AI không hứa bé theo kịp, không tự tính ưu đãi anh chị em (phòng Tuyển sinh báo theo hồ sơ), mời tham quan + học thử, xin tên + SĐT
   → mẹ im → gắn thẻ + bám đuổi 5 tin → mẹ hẹn thứ Bảy 12/12 → xin SĐT → gửi địa chỉ + Google Maps → báo cô tuyển sinh → Lead lên Facebook
   → sau khi bé nhập học, Zalo 3 tin (tuần đầu, ngày hội, giữ chỗ sớm cho bé nhỏ) → tổng kết → logo.
   Không làm hồ sơ online: gia đình tới tham quan, học thử rồi cô tuyển sinh mới tư vấn nhập học. Không có tin nhắc trước giờ hẹn.
   Tên trường, học phí, phụ huynh, SĐT, địa chỉ, ưu đãi là dữ liệu minh họa. Ảnh: Unsplash (ảnh thật, không có logo trường). */
window.VN_KB = {
  ten: 'Trường liên cấp song ngữ video ngang',
  ketSub: 'Để AI tư vấn tuyển sinh và mời phụ huynh tới tham quan, học thử',
  shop: { ten: 'Trường Song ngữ Sao Mai', av: 'SM', mau: '#0F4C81', sub: 'Thường trả lời ngay' },
  anh: {
    'quang-cao': '../assets/img/u/1636202339022-7d67f7447e3a_800x800.jpg',  // học sinh tiểu học cười trong lớp (ảnh quảng cáo)
    'lop-mam-non': '../assets/img/u/1777056491418-d4ff81a4ad92_800x800.jpg', // bé mầm non ngồi bàn trong lớp
    'choi-lop': '../assets/img/u/1761208663763-c4d30657c910_800x800.jpg',    // các bé chơi đồ chơi trong lớp sáng
    'lop-tieu-hoc': '../assets/img/u/1761208662734-fb46f1398551_800x800.jpg', // cô hướng dẫn học sinh tiểu học
    'tieng-anh': '../assets/img/u/1771765767087-ce71e4a7916a_800x800.jpg',    // cô dạy bé đếm bằng ngón tay
    'lop-ve': '../assets/img/u/1771765812031-22653b4c70a6_800x800.jpg',       // các bé làm thủ công
    'thu-vien': '../assets/img/u/1680178776508-41a276595b0f_800x800.jpg',     // học sinh trước kệ sách thư viện
    'doc-sach': '../assets/img/u/1762475833699-53a01f26565a_800x800.jpg',     // bé gái đọc sách ở thư viện
    'an-trua': '../assets/img/u/1588075592806-bbe6da990469_800x800.jpg',      // học sinh ăn trưa bán trú
    'san-choi': '../assets/img/u/1767589565213-1daee51888b2_800x800.jpg',     // sân chơi trong trường
    'truong': '../assets/img/u/1592066575517-58df903152f2_800x800.jpg',       // tòa nhà trường giữa cây xanh
    'thpt': '../assets/img/u/1776571661811-c311d42634d9_800x800.jpg',         // học sinh lớn học ở thư viện
    'gio-tay': '../assets/img/u/1786291937154-bf859e8c674b_800x800.jpg',      // học sinh giơ tay phát biểu
    'thi-nghiem': '../assets/img/u/1766297248084-b32bacb4a1e4_800x800.jpg',   // học sinh dùng kính hiển vi
    'robot': '../assets/img/u/1743677077216-00a458eff9e0_800x800.jpg',        // học sinh với robot
    'boi': '../assets/img/u/1651614158095-b98b6c1da74b_800x800.jpg',          // các bé học bơi
    'bong-da': '../assets/img/u/1622659097509-4d56de14539e_800x800.jpg',      // các bé đá bóng
    'den-truong': '../assets/img/u/1761266158207-26a70892763d_800x800.jpg',   // học sinh đeo cặp tới trường
    'dong-phuc': '../assets/img/u/1769201153045-98827f62996b_800x800.jpg',    // học sinh mặc đồng phục
  },
  beats: [
    { k: 'intro', d: 4200 },

    /* ================= QUẢNG CÁO TUYỂN SINH → MESSENGER (1 cảnh, không có bình luận) ================= */
    { k: 'canh', nhan: 'Phụ huynh từ quảng cáo → Messenger', gio: '14:46' },
    { k: 'ad', ad: {
        img: 'quang-cao', nhan: 'MESSENGER', tieuDe: 'Liên cấp song ngữ Mầm non – Lớp 12 · Học thử miễn phí', nut: 'Gửi tin nhắn',
        text: 'TUYỂN SINH LIÊN CẤP SONG NGỮ 🎒 Mầm non, Tiểu học, THCS, THPT trong cùng một khuôn viên. Học tiếng Anh với giáo viên bản ngữ mỗi ngày, bán trú, xe đưa đón. Nhận học sinh chuyển trường học kỳ 2. Đăng ký tham quan và học thử miễn phí sáng thứ Bảy. #truongsongngu #liencap #hocthumienphi',
      }, d: 1500 },
    { k: 'cap', e: 'Quảng cáo tuyển sinh', t: 'Phụ huynh bấm "Gửi tin nhắn" từ quảng cáo', s: 'Hỏi gì, AI trả lời ngay lập tức' },
    { k: 'tap', d: 1100 },
    { k: 'ms', ref: { loai: 'ad', img: 'quang-cao', dong1: 'Ngọc Anh đã trả lời một quảng cáo', dong2: 'Liên cấp song ngữ Mầm non – Lớp 12 · Học thử miễn phí' }, gio: '14:47', d: 900 },
    { k: 'kh', text: 'học phí lớp 2 với mầm non bn vậy em? c có 2 bé' },
    { k: 'cap', e: 'Phụ huynh hỏi học phí', t: 'AI gửi đúng ảnh trên quảng cáo kèm học phí', s: 'Học phí tham khảo theo cấp học' },
    { k: 'ai', text: 'Dạ chào chị Ngọc Anh, học phí chương trình song ngữ bên em: **mầm non từ 5.400.000đ/tháng**, **tiểu học từ 7.200.000đ/tháng**, đã gồm tiếng Anh với giáo viên bản ngữ ạ.' },
    { k: 'ai', img: 'quang-cao' },
    { k: 'cap', e: 'Hỏi đúng nhu cầu', t: 'Hỏi 2 bé mấy tuổi, đang học ở đâu', s: 'Để tư vấn đúng cấp học, đúng lúc chuyển trường' },
    { k: 'ai', text: 'Hai bé nhà mình năm nay **mấy tuổi**, đang học **ở trường nào** ạ?' },
    { k: 'kh', text: 'bé lớn 7t đang học lớp 2 trường công, muốn chuyển qua học kỳ 2. bé nhỏ 4t. bé lớn tiếng Anh yếu có theo kịp ko, 2 bé học có giảm ko e' },
    { k: 'cap', e: 'Mời tham quan, học thử', t: 'Không hứa bé theo kịp, không tự tính ưu đãi', s: 'Đánh giá đầu vào, báo ưu đãi theo hồ sơ tại trường' },
    { k: 'ai', text: 'Dạ bé chuyển trường học kỳ 2 sẽ làm **bài đánh giá tiếng Anh nhẹ nhàng** để xếp lớp phù hợp, bạn nào mới bắt đầu thì có **lớp bổ trợ** ạ. Còn **ưu đãi anh chị em ruột**, phòng Tuyển sinh báo cụ thể theo hồ sơ của 2 bé.', d: 2800 },
    { k: 'ai', text: 'Sáng thứ Bảy nào trường cũng có buổi **tham quan và học thử miễn phí**: bé lớn học thử 1 tiết tiếng Anh, bé nhỏ chơi ở lớp mầm non, ba mẹ xem bếp ăn bán trú và tuyến xe đưa đón. Chị cho em xin **tên và SĐT** để giữ suất cho 2 bé nha 🎒', d: 3200 },

    // Phụ huynh im → màn hình phụ: gắn thẻ (hashtag quảng cáo + thẻ từ cuộc chat), bám đuổi 5 tin
    { k: 'seen', d: 1200 },
    { k: 'cap', e: 'Phụ huynh im', t: 'Preny tự gắn thẻ cấp học phụ huynh quan tâm', s: 'Hashtag của bài quảng cáo thành thẻ của phụ huynh' },
    { k: 'panel', v: 'tag', d: 900 },
    { k: 'p', a: 'tag1', d: 450 }, { k: 'p', a: 'tag2', d: 450 }, { k: 'p', a: 'tag3', d: 750 }, { k: 'p', a: 'tag4', d: 650 }, { k: 'p', a: 'tag5', d: 900 },
    { k: 'p', a: 'im', d: 1300 },
    { k: 'p', a: 'rule', d: 2600 },
    { k: 'cap', e: 'Bám đuổi 5 tin', t: '5 tin: 15 phút, rồi cách 1 ngày, 1 ngày, 1 ngày, 2 ngày', s: 'Lớp thật, phụ huynh kể, chuẩn bị sẵn, quy trình, giữ suất' },
    { k: 'time', nhan: '15 phút sau', gio: '15:04', ngay: 'T2 30/11/2026', d: 700 },
    { k: 'ai', text: 'Chị Ngọc Anh ơi, em gửi chị vài hình **lớp học thật** ở trường: lớp tiểu học, lớp mầm non và thư viện nha 📚' },
    { k: 'ai', imgs: ['lop-tieu-hoc', 'lop-mam-non', 'thu-vien'] },
    { k: 'p', a: 'r1', d: 800 },
    { k: 'time', nhan: '1 ngày sau', gio: '15:04', ngay: 'T3 01/12/2026', d: 700 },
    { k: 'ai', text: 'Đây là chia sẻ của một chị phụ huynh có bé chuyển trường giữa năm ạ 💬' },
    { k: 'ai', review: { av: 'TT', ten: 'Chị Thu Trang', sub: 'Phụ huynh bé lớp 3 · Trường Song ngữ Sao Mai', mau: '#F59E0B',
        text: 'Bé nhà mình chuyển từ trường công qua giữa năm, tuần đầu hơi ngợp tiếng Anh nhưng cô kèm thêm nên quen dần. Mỗi ngày cô gửi hình bé ăn trưa, học bài qua Zalo nên mình yên tâm.',
        note: 'Mỗi bé thích nghi một khác' } },
    { k: 'p', a: 'r2', d: 800 },
    { k: 'time', nhan: '1 ngày sau', gio: '15:04', ngay: 'T4 02/12/2026', d: 700 },
    { k: 'ai', img: 'an-trua' },
    { k: 'ai', checks: { tieuDe: 'Khi ba mẹ ghé, trường chuẩn bị sẵn cho 2 bé ạ:', dong: [
        'Bé lớn **học thử 1 tiết tiếng Anh** với giáo viên bản ngữ', 'Xem **bếp ăn bán trú** và thực đơn tuần', 'Xem **tuyến xe đưa đón** gần nhà mình'] } },
    { k: 'p', a: 'r3', d: 800 },
    { k: 'time', nhan: '1 ngày sau', gio: '15:04', ngay: 'T5 03/12/2026', d: 700 },
    { k: 'ai', text: 'Buổi tham quan khoảng **90 phút**: bé vào học thử → ba mẹ đi xem lớp, bếp ăn, sân chơi → gặp cô tuyển sinh hỏi thêm, ưng rồi mới làm hồ sơ ạ 😊' },
    { k: 'ai', img: 'tieng-anh' },
    { k: 'p', a: 'r4', d: 800 },
    { k: 'time', nhan: '2 ngày sau', gio: '15:04', ngay: 'T7 05/12/2026', d: 700 },
    { k: 'ai', text: 'Sáng **thứ Bảy 12/12** còn **4 suất học thử**. Chị muốn em giữ cho 2 bé nhà mình 2 suất không ạ?' },
    { k: 'p', a: 'r5', d: 1000 },
    { k: 'cap', e: 'Phụ huynh quay lại', t: 'Sau tin thứ 5, mẹ hẹn cho 2 bé học thử', s: 'AI giữ suất, xin SĐT ngay' },
    { k: 'kh', text: 'Thứ 7 tuần sau c dẫn 2 bé qua, giữ giúp c nha' },
    { k: 'p', a: 'reply', d: 1600 },
    { k: 'panel', v: null, d: 500 },
    { k: 'ai', text: 'Dạ được ạ, em giữ 2 suất học thử **8h30 thứ Bảy 12/12** cho 2 bé. Chị cho em xin **tên và SĐT** để cô tuyển sinh gọi xác nhận nha 🎒' },
    { k: 'cap', e: 'Lấy SĐT', t: 'Phụ huynh để lại tên, SĐT, tên 2 bé', s: 'Đây là lúc AI chốt: chuyển cho cô tuyển sinh' },
    { k: 'kh', text: 'Ngọc Anh, 0938 214 657. bé lớn tên Bin, bé nhỏ tên Na' },
    { k: 'ai', text: 'Dạ em ghi rồi ạ: **8h30 thứ Bảy 12/12**, bé Bin học thử tiếng Anh, bé Na chơi ở lớp mầm non. Chị mang theo **học bạ lớp 1** của bé Bin để cô xem trước nha.', d: 2200 },
    { k: 'cap', e: 'Gửi địa chỉ trường', t: 'AI gửi địa chỉ kèm Google Maps', s: 'Phụ huynh bấm là chỉ đường tới trường' },
    { k: 'ai', map: { img: 'truong', ten: 'Trường Song ngữ Sao Mai – cơ sở Bà Rịa', nhan: 'Trường Song ngữ Sao Mai', dc: '28 Đường số 7, Phường Bà Rịa, TP.HCM' } },

    // Có SĐT → màn hình phụ: báo cô tuyển sinh gọi ngay (không làm hồ sơ online) → gửi Lead lên Facebook
    { k: 'cap', e: 'Báo ngay phòng Tuyển sinh', t: 'Có SĐT: báo cô tuyển sinh gọi ngay', s: 'Không làm hồ sơ online: gia đình tới học thử rồi mới quyết' },
    { k: 'panel', v: 'sale', d: 800 },
    { k: 'p', a: 's1', d: 700 }, { k: 'p', a: 's2', d: 500 }, { k: 'p', a: 's3', d: 500 }, { k: 'p', a: 's4', d: 600 },
    { k: 'p', a: 's5', d: 1600 }, { k: 'p', a: 's6', d: 2600 },
    { k: 'cap', e: 'Gửi Lead về Facebook', t: 'Phụ huynh để lại SĐT: gửi sự kiện Lead lên Facebook', s: 'Quảng cáo tìm thêm phụ huynh giống phụ huynh thật' },
    { k: 'panel', v: 'capi', d: 900 },
    { k: 'p', a: 'flow', d: 1500 }, { k: 'p', a: 'event', d: 1300 }, { k: 'p', a: 'ok', d: 3200 },
    { k: 'panel', v: null, d: 600 },

    // Sau khi bé nhập học, qua Zalo OA của trường: 3 tin (tuần đầu, ngày hội, giữ chỗ sớm cho bé nhỏ)
    { k: 'cap', e: 'Đồng hành phụ huynh qua Zalo', t: 'Tuần đầu bé nhập học: hỏi thăm, dặn giờ xe, thực đơn', s: 'Tin gửi qua Zalo OA của trường' },
    { k: 'zalo', gio: '19:30', ngay: 'T7 16/01/2027', chip: 'Tuần đầu bé Bin nhập học', d: 1500 },
    { k: 'zns', zns: { img: 'lop-tieu-hoc', sao: false, tieuDe: 'Chị Ngọc Anh ơi, tuần đầu bé Bin đi học ổn không ạ?',
        noiDung: 'Trường Song ngữ Sao Mai gửi ba mẹ vài lưu ý tuần đầu nha:',
        dong: ['Xe đón bé lúc **6h45** ở điểm đón gần nhà', '**Thực đơn bán trú** gửi qua Zalo mỗi Chủ nhật', 'Cần hỗ trợ tiếng Anh: nhắn **cô chủ nhiệm** bất cứ lúc nào'],
        nut: 'Nhắn cô chủ nhiệm' }, d: 5000 },
    { k: 'cap', e: 'Mời dự ngày hội', t: 'Mời ba mẹ dự ngày hội của bé', s: 'Phụ huynh bấm xác nhận, trường chuẩn bị chỗ' },
    { k: 'zstamp', gio: '19:30', ngay: 'T7 30/01/2027', chip: '2 tuần sau', d: 800 },
    { k: 'zns', zns: { img: 'san-choi', sao: false, tieuDe: 'Mời ba mẹ dự Ngày hội Xuân của bé',
        noiDung: 'Sáng **thứ Bảy 06/02/2027** các bé biểu diễn văn nghệ song ngữ, gói bánh chưng và hội chợ gây quỹ. Ba mẹ bấm xác nhận để trường chuẩn bị chỗ ngồi nha 🌸',
        nut: 'Xác nhận tham dự' }, d: 4400 },
    { k: 'cap', e: 'Giữ chỗ sớm cho bé nhỏ', t: 'Năm học mới: mời giữ chỗ cho bé Na', s: 'Phụ huynh không cần nhắn hỏi' },
    { k: 'zstamp', gio: '19:30', ngay: 'T7 06/03/2027', chip: 'Tuyển sinh năm học mới', d: 800 },
    { k: 'zns', zns: { banner: ['lop-mam-non', 'choi-lop', 'lop-ve', 'doc-sach'], nhan: 'TUYỂN SINH SỚM 2027–2028', mau: '#0F4C81',
        tieuDe: 'Giữ chỗ sớm cho bé Na vào lớp Chồi',
        noiDung: 'Năm học tới bé Na vào **lớp Chồi**. Gia đình đang có con học tại trường giữ chỗ trước **31/03/2027** được ưu tiên xếp lớp và tặng **bộ đồng phục** cho bé.',
        nut: 'Giữ chỗ cho bé' }, d: 4800 },

    { k: 'tongket', d: 8500 },
    { k: 'outro', d: 5200 },
  ],
  // Slide tổng kết cuối video: theo mẫu cửa hàng điện thoại (cột 3 là "Bám đuổi", 5 tin trong 7 ngày)
  tongKet: { tieuDe: 'Quy trình Preny AI giúp', em: 'tăng số gia đình tới học thử', cot: [
    { ten: 'Phụ huynh', icon: 'users', dong: ['Data thô', 'Sự kiện', 'Ads', 'Giới thiệu', 'Tự tìm đến'] },
    { ten: 'AI Chatbot', icon: 'bot', dong: ['Phản hồi nhanh tức thì', 'Học phí, cấp học, bán trú, xe đưa đón', 'Mời tham quan, học thử miễn phí', 'Lấy SĐT, giữ suất cho bé'] },
    { ten: 'Bám đuổi', icon: 'heart', dong: ['Gửi 5 tin nhắn trong 7 ngày: lớp thật, phụ huynh kể, chuẩn bị sẵn, quy trình'] },
    { ten: 'Tới học thử', icon: 'calendar', dong: ['Bé học thử, ba mẹ tham quan', 'Cô tuyển sinh tư vấn nhập học'] },
    { ten: 'Đồng hành', icon: 'refresh', dong: ['Hỏi thăm, mời ngày hội, giữ chỗ sớm cho em qua FB và Zalo'] },
  ] },
  panels: {
    tag: { av: 'NA', ten: 'Phạm Ngọc Anh', sub: 'Messenger · từ quảng cáo Liên cấp song ngữ Mầm non – Lớp 12',
      nhom: [['Thẻ từ hashtag bài quảng cáo', [['#truongsongngu', 'qt hot'], ['#liencap', 'qt hot'], ['#hocthumienphi', 'ng']]],
             ['Thẻ từ cuộc chat', [['#hoihocphi', 'ht'], ['#ChuyenTruongHK2', 'qt']]]],
      im: 'Phụ huynh im từ 14:49, chưa để lại SĐT',
      rule: { lb: 'Bám đuổi theo thẻ #liencap', tieuDe: 'Bám đuổi bằng 5 tin ngắn',
              dong: [['15 phút', 'Ảnh lớp học, thư viện thật'], ['1 ngày', 'Phụ huynh có bé chuyển trường kể'], ['1 ngày', 'Học thử, bếp ăn, xe đưa đón'],
                     ['1 ngày', 'Quy trình tham quan 90 phút'], ['2 ngày', 'Mời giữ suất học thử thứ Bảy']] },
      reply: 'Phụ huynh hẹn học thử · dừng bám đuổi' },
    sale: { tieuDe: 'Báo phụ huynh mới cho Tuyển sinh', ntTieuDe: 'Phụ huynh mới vừa để lại SĐT', khNhan: 'Phụ huynh · Số điện thoại', lichNhan: 'Hẹn học thử',
      nguon: 'Quảng cáo Liên cấp song ngữ → Messenger', ten: 'Phạm Ngọc Anh', sdt: '0938 214 657',
      nhuCau: 'Bé Bin 7 tuổi lớp 2 trường công, chuyển học kỳ 2, tiếng Anh yếu; bé Na 4 tuổi vào mầm non; hỏi ưu đãi anh chị em', lich: 'Cơ sở Bà Rịa · 8:30 thứ Bảy 12/12 · 2 bé',
      the: [['#liencap', 'qt'], ['#ChuyenTruongHK2', 'qt'], ['Đã cho SĐT', 'ok']],
      sale: { av: 'TT', ten: 'Cô Thanh Tâm · Tuyển sinh', sub: 'Đang trực · nhận phụ huynh tự động' }, ok: 'Cô Thanh Tâm đã nhận, gọi xác nhận ngay' },
    capi: { tieuDe: 'Gửi phụ huynh tiềm năng cho Facebook', event: 'Lead', nhan: 'SỰ KIỆN KHÁCH TIỀM NĂNG', giaTri: 'Có SĐT', pk: 'Lead · phụ huynh để lại SĐT',
      dong: [['Phụ huynh', 'Phạm Ngọc Anh · đã để lại SĐT'], ['Nguồn', 'Quảng cáo Liên cấp song ngữ → Messenger'], ['Nhu cầu', 'Học thử tiểu học + mầm non'], ['Event ID', 'SM1212-LEAD (chống trùng)']],
      ok: 'Facebook đã nhận sự kiện Lead', khong: 'Không gửi Purchase khi gia đình chưa làm hồ sơ nhập học.' },
  },
};
