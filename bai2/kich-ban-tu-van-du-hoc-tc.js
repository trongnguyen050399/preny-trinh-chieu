/* Kịch bản video demo NGANG 16:9: TƯ VẤN DU HỌC (nhóm cân nhắc nhiều), làm 03/12/2026 theo người dùng: "Tư vấn du học – cần bot tự động hóa trong việc vận hành tư vấn – cân nhắc lâu".
   Mạch cnn (mẫu vật lý trị liệu): 1 cảnh, không có bình luận, 1 khách từ đầu tới cuối.
   Trọng tâm: AI làm thay phần việc lặp lại của tư vấn viên: báo khoảng chi phí, hỏi hồ sơ 4 ý (GPA, IELTS, ngành, ngân sách), ghi lại,
   xin tên + SĐT/Zalo, giữ lịch tư vấn 1-1, đẩy hồ sơ đã sàng lọc cho tư vấn viên.
   Mạch: logo → quảng cáo du học Úc, Canada → chị Hằng (phụ huynh) bấm "Gửi tin nhắn", hỏi đi Úc 1 năm hết bao nhiêu → AI báo khoảng học phí, sinh hoạt + đúng ảnh quảng cáo
   → AI hỏi 4 ý hồ sơ → GPA 8.2, IELTS 6.0, ngành Kinh doanh, khoảng 1,3 tỷ/năm; hỏi có học bổng không, visa có khó không
   → AI không hứa visa, học bổng (tư vấn viên xem hồ sơ thật), ghi lại hồ sơ, mời tư vấn 1-1 miễn phí, xin tên + SĐT/Zalo
   → khách im → gắn thẻ + bám đuổi 5 tin giãn dài (15 phút, 1 ngày, 3 ngày, 1 tuần, 1 tuần) vì khách cân nhắc lâu
   → khách hẹn 9h thứ Bảy 26/12 tại văn phòng → xin tên + SĐT/Zalo → dặn mang học bạ, IELTS → gửi địa chỉ + Google Maps
   → báo tư vấn viên hồ sơ đã sàng lọc → Lead lên Facebook (không gửi điểm số, ngân sách gia đình)
   → Zalo 3 tin (bước tiếp theo sau buổi tư vấn, hội thảo học bổng, ưu đãi hồ sơ sớm) → tổng kết → logo.
   Không hứa đậu visa, không hứa học bổng, không tự đánh giá hồ sơ đủ hay không. Không có tin nhắc trước giờ hẹn.
   Tên trung tâm, chi phí, khách, SĐT, địa chỉ, ưu đãi là dữ liệu minh họa. Ảnh: Unsplash (ảnh thật, không có logo). */
window.VN_KB = {
  ten: 'Tư vấn du học video ngang',
  ketSub: 'Để AI hỏi hồ sơ, giữ lịch tư vấn 1-1 và đẩy hồ sơ đã sàng lọc cho tư vấn viên',
  shop: { ten: 'Du học Sao Mai', av: 'SM', mau: '#1D4ED8', sub: 'Thường trả lời ngay' },
  anh: {
    'quang-cao': '../assets/img/u/1627556704290-2b1f5853ff78_800x800.jpg',  // sinh viên tốt nghiệp tung mũ (ảnh quảng cáo)
    'tot-nghiep': '../assets/img/u/1623461487986-9400110de28e_800x800.jpg', // nữ sinh cầm mũ tốt nghiệp
    'khuon-vien': '../assets/img/u/1577985043696-8bd54d9f093f_800x800.jpg', // bãi cỏ khuôn viên, sinh viên ngồi
    'sv-di-bo': '../assets/img/u/1663162550938-60f70fab5d31_800x800.jpg',   // sinh viên đeo ba lô đi trong khuôn viên
    'campus-moi': '../assets/img/u/1576495199011-eb94736d05d6_800x800.jpg', // tòa nhà khuôn viên hiện đại
    'anh-truong': '../assets/img/u/1772418028359-823f2eb333d4_800x800.jpg', // khuôn viên gạch đỏ nhìn từ trên cao
    'thu-vien': '../assets/img/u/1718327453695-4d32b94c90a4_800x800.jpg',   // thư viện đại học
    'lop-hoc': '../assets/img/u/1758270705482-cee87ea98738_800x800.jpg',    // sinh viên trong giảng đường
    'hoi-thao': '../assets/img/u/1544531586-fde5298cdd40_800x800.jpg',      // hội thảo đông người
    'tu-van': '../assets/img/u/1573497620053-ea5300f94f21_800x800.jpg',     // tư vấn viên trò chuyện 1-1
    'tu-van-3': '../assets/img/u/1758691737278-3af15b37af48_800x800.jpg',   // tư vấn viên nam trao đổi với khách
    'ho-so': '../assets/img/u/1562564055-71e051d33c19_800x800.jpg',         // ký giấy tờ hồ sơ
    'sydney': '../assets/img/u/1624138784614-87fd1b6528f8_800x800.jpg',     // nhà hát và cầu cảng Sydney
    'melbourne': '../assets/img/u/1545044846-351ba102b6d5_800x800.jpg',     // thành phố Melbourne bên sông
    'toronto': '../assets/img/u/1486325212027-8081e485255e_800x800.jpg',    // thành phố Toronto
    'ky-tuc': '../assets/img/u/1632119289059-793dd347950f_800x800.jpg',     // phòng ở sinh viên
    'ielts': '../assets/img/u/1456513080510-7bf3a84b82f8_800x800.jpg',      // sách vở ôn thi
    'phong-van': '../assets/img/u/1686771416282-3888ddaf249b_800x800.jpg',  // bắt tay sau buổi phỏng vấn
    'may-bay': '../assets/img/u/1543797414-a0c3ad076f7c_800x800.jpg',       // cửa sổ máy bay
    'san-bay': '../assets/img/u/1603792835233-f4f7c2497d4f_800x800.jpg',    // người kéo vali ở sân bay
    'canada': '../assets/img/u/1699155759495-855eaf21cfde_800x800.jpg',     // khuôn viên mùa thu
    'the-gioi': '../assets/img/u/1524661135-423995f22d0b_800x800.jpg',      // bản đồ thế giới
    'vali': '../assets/img/u/1660082120861-952dc7ad9652_800x800.jpg',       // vali và ba lô
    'phong-hop': '../assets/img/u/1571624436279-b272aff752b5_800x800.jpg',  // phòng tư vấn của văn phòng
  },
  beats: [
    { k: 'intro', d: 4200 },

    /* ================= QUẢNG CÁO → MESSENGER (1 cảnh, không có bình luận) ================= */
    { k: 'canh', nhan: 'Khách từ quảng cáo → Messenger', gio: '21:05' },
    { k: 'ad', ad: {
        img: 'quang-cao', nhan: 'MESSENGER', tieuDe: 'Du học Úc, Canada 2027 · Tư vấn 1-1 miễn phí', nut: 'Gửi tin nhắn',
        text: 'CON MUỐN DU HỌC, BA MẸ CHƯA BIẾT BẮT ĐẦU TỪ ĐÂU? 🎓 Tư vấn viên xem học bạ, lên lộ trình và danh sách trường theo ngân sách gia đình. Tư vấn 1-1 miễn phí tại văn phòng hoặc online. #duhocuc #duhoccanada #duhoc2027',
      }, d: 1500 },
    { k: 'cap', e: 'Quảng cáo Facebook', t: 'Phụ huynh bấm "Gửi tin nhắn" từ quảng cáo', s: 'Hỏi lúc nào, AI trả lời ngay' },
    { k: 'tap', d: 1100 },
    { k: 'ms', ref: { loai: 'ad', img: 'quang-cao', dong1: 'Thu Hằng đã trả lời một quảng cáo', dong2: 'Du học Úc, Canada 2027 · Tư vấn 1-1 miễn phí' }, gio: '21:06', d: 900 },
    { k: 'kh', text: 'con e đang lớp 12, muốn qua úc học đh thì 1 năm hết bn tiền vậy e' },
    { k: 'cap', e: 'Phụ huynh hỏi chi phí', t: 'AI báo khoảng chi phí, gửi đúng ảnh quảng cáo', s: 'Học phí và sinh hoạt, tùy trường, thành phố' },
    { k: 'ai', text: 'Dạ chào chị Hằng, du học Úc bậc đại học **học phí khoảng 650–900 triệu/năm**, **sinh hoạt khoảng 450–550 triệu/năm**, tùy trường và thành phố ạ.' },
    { k: 'ai', img: 'quang-cao' },
    { k: 'cap', e: 'Tự hỏi hồ sơ', t: 'AI hỏi 4 ý tư vấn viên nào cũng phải hỏi', s: 'Phần việc lặp lại, AI làm thay' },
    { k: 'ai', checks: { tieuDe: 'Chị cho em hỏi nhanh 4 ý để tư vấn viên chuẩn bị lộ trình cho bé ạ:', dong: [
        '**Điểm trung bình** lớp 11, 12', 'Bé đã có **IELTS** chưa, được bao nhiêu', '**Ngành** bé muốn học', '**Ngân sách** gia đình dự tính mỗi năm'] } },
    { k: 'kh', text: 'GPA 8.2, ielts 6.0, bé thích học kinh doanh. nhà tính tầm 1,3 tỷ/năm cả ăn ở. vậy bé có săn được học bổng ko e, visa có khó ko' },
    { k: 'cap', e: 'Không hứa visa, học bổng', t: 'AI ghi lại hồ sơ, không tự đánh giá', s: 'Tư vấn viên xem hồ sơ thật rồi mới nói' },
    { k: 'ai', text: 'Dạ học bổng và visa thì **tư vấn viên phải xem hồ sơ thật** của bé mới nói được ạ, em không dám hứa trước qua tin nhắn. Em đã ghi lại: **GPA 8.2, IELTS 6.0, ngành Kinh doanh, khoảng 1,3 tỷ/năm**.', d: 3000 },
    { k: 'ai', text: 'Chị và bé đặt **buổi tư vấn 1-1 miễn phí** nha: tư vấn viên xem học bạ, lên lộ trình và danh sách trường theo ngân sách, tại văn phòng hoặc online. Chị cho em xin **tên và SĐT/Zalo** ạ 💙', d: 3200 },

    // Khách im → màn hình phụ: gắn thẻ (hashtag quảng cáo + thẻ từ cuộc chat), bám đuổi 5 tin giãn dài vì cân nhắc lâu
    { k: 'seen', d: 1200 },
    { k: 'cap', e: 'Khách im', t: 'Preny tự gắn thẻ nước, ngành khách quan tâm', s: 'Hashtag của bài quảng cáo thành thẻ của khách' },
    { k: 'panel', v: 'tag', d: 900 },
    { k: 'p', a: 'tag1', d: 450 }, { k: 'p', a: 'tag2', d: 450 }, { k: 'p', a: 'tag3', d: 750 }, { k: 'p', a: 'tag4', d: 650 }, { k: 'p', a: 'tag5', d: 900 },
    { k: 'p', a: 'im', d: 1300 },
    { k: 'p', a: 'rule', d: 2600 },
    { k: 'cap', e: 'Bám đuổi 5 tin', t: 'Giãn dần: 15 phút, 1 ngày, 3 ngày, 1 tuần, 1 tuần', s: 'Khách du học cân nhắc lâu: mỗi tin có giá trị riêng' },
    { k: 'time', nhan: '15 phút sau', gio: '21:24', ngay: 'T5 03/12/2026', d: 700 },
    { k: 'ai', text: 'Chị Hằng ơi, em gửi chị vài hình **sinh viên bên em** đang học ngành Kinh doanh tại Úc: khuôn viên, thư viện, lớp học nha 🎓' },
    { k: 'ai', imgs: ['sv-di-bo', 'thu-vien', 'lop-hoc'] },
    { k: 'p', a: 'r1', d: 800 },
    { k: 'time', nhan: '1 ngày sau', gio: '21:24', ngay: 'T6 04/12/2026', d: 700 },
    { k: 'ai', text: 'Đây là chia sẻ của một phụ huynh có con đi Úc cùng năm với bé nhà chị ạ 💬' },
    { k: 'ai', review: { av: 'NL', ten: 'Chị Ngọc Lan', sub: 'Phụ huynh · con học năm 2 tại Melbourne', mau: '#F59E0B',
        text: 'Lúc đầu mình lo nhất là chi phí và visa. Tư vấn viên xem học bạ kỹ, đưa 3 phương án trường theo ngân sách, nói rõ phần nào chưa chắc. Con mình giờ học năm 2, cả nhà yên tâm.',
        note: 'Kết quả mỗi hồ sơ một khác' } },
    { k: 'p', a: 'r2', d: 800 },
    { k: 'time', nhan: '3 ngày sau', gio: '21:24', ngay: 'T2 07/12/2026', d: 700 },
    { k: 'ai', img: 'the-gioi' },
    { k: 'ai', checks: { tieuDe: 'Chi phí 1 năm tham khảo (tùy trường, thành phố):', dong: [
        '**Úc**: học phí 650–900 triệu, sinh hoạt 450–550 triệu', '**Canada**: học phí 450–700 triệu, sinh hoạt 350–450 triệu', 'Học bổng, nếu có, tư vấn viên xét theo **hồ sơ thật** của bé'] } },
    { k: 'p', a: 'r3', d: 800 },
    { k: 'time', nhan: '1 tuần sau', gio: '21:24', ngay: 'T2 14/12/2026', d: 700 },
    { k: 'ai', text: 'Quy trình bên em: **tư vấn 1-1 → chọn trường → nộp hồ sơ → nhận thư mời → xin visa**. Phí dịch vụ báo trước, chị đồng ý mới làm ạ 📋' },
    { k: 'ai', img: 'ho-so' },
    { k: 'p', a: 'r4', d: 800 },
    { k: 'time', nhan: '1 tuần sau', gio: '21:24', ngay: 'T2 21/12/2026', d: 700 },
    { k: 'ai', text: 'Kỳ nhập học **tháng 7/2027** nên chuẩn bị hồ sơ từ bây giờ ạ. Thứ Bảy **26/12** tư vấn viên còn **3 khung tư vấn 1-1**, chị muốn em giữ cho chị và bé 1 khung không ạ?' },
    { k: 'p', a: 'r5', d: 1000 },
    { k: 'cap', e: 'Khách quay lại', t: 'Sau tin thứ 5, phụ huynh hẹn tư vấn 1-1', s: 'AI giữ khung giờ, xin SĐT ngay' },
    { k: 'kh', text: 'sáng t7 này 9h 2 mẹ con ghé vp đc ko e' },
    { k: 'p', a: 'reply', d: 1600 },
    { k: 'panel', v: null, d: 500 },
    { k: 'ai', text: 'Dạ được ạ, em giữ khung **9h sáng thứ Bảy 26/12** tại văn phòng Quận 3. Chị cho em xin **tên và SĐT/Zalo** để tư vấn viên liên hệ nha 💙' },
    { k: 'cap', e: 'Lấy SĐT', t: 'Phụ huynh để lại tên, SĐT/Zalo', s: 'Đây là lúc AI chốt: chuyển hồ sơ cho người thật' },
    { k: 'kh', text: 'Nguyễn Thu Hằng, 0912 486 305, zalo cùng số' },
    { k: 'ai', text: 'Dạ em ghi rồi ạ: **9h thứ Bảy 26/12**, tư vấn 1-1 cho bé. Chị mang giúp em **học bạ lớp 10–12** và **bảng điểm IELTS** để tư vấn viên xem nha.', d: 2200 },
    { k: 'cap', e: 'Gửi địa chỉ văn phòng', t: 'AI gửi địa chỉ kèm Google Maps', s: 'Khách bấm là chỉ đường tới nơi' },
    { k: 'ai', map: { img: 'phong-hop', ten: 'Du học Sao Mai – Quận 3', nhan: 'Du học Sao Mai', dc: '45 Võ Văn Tần, Phường Xuân Hòa, TP.HCM' } },

    // Có SĐT → màn hình phụ: đẩy hồ sơ đã sàng lọc cho tư vấn viên → gửi Lead lên Facebook
    { k: 'cap', e: 'Đẩy hồ sơ cho tư vấn viên', t: 'Hồ sơ đã sàng lọc: điểm, IELTS, ngành, ngân sách, lịch', s: 'Tư vấn viên không phải hỏi lại từ đầu' },
    { k: 'panel', v: 'sale', d: 800 },
    { k: 'p', a: 's1', d: 700 }, { k: 'p', a: 's2', d: 500 }, { k: 'p', a: 's3', d: 500 }, { k: 'p', a: 's4', d: 600 },
    { k: 'p', a: 's5', d: 1600 }, { k: 'p', a: 's6', d: 2600 },
    { k: 'cap', e: 'Gửi Lead về Facebook', t: 'Phụ huynh để lại SĐT: gửi sự kiện Lead lên Facebook', s: 'Không gửi điểm số, ngân sách gia đình' },
    { k: 'panel', v: 'capi', d: 900 },
    { k: 'p', a: 'flow', d: 1500 }, { k: 'p', a: 'event', d: 1300 }, { k: 'p', a: 'ok', d: 3200 },
    { k: 'panel', v: null, d: 600 },

    // Sau buổi tư vấn, qua Zalo OA: 3 tin (bước tiếp theo, hội thảo học bổng, ưu đãi hồ sơ sớm)
    { k: 'cap', e: 'Chăm sóc qua Zalo', t: 'Sau buổi tư vấn: gửi các bước tiếp theo', s: 'Tin gửi qua Zalo OA của trung tâm' },
    { k: 'zalo', gio: '19:30', ngay: 'T2 28/12/2026', chip: 'Sau buổi tư vấn 1-1', d: 1500 },
    { k: 'zns', zns: { img: 'tu-van', sao: false, tieuDe: 'Chị Hằng ơi, cảm ơn chị và Khánh Vy đã ghé hôm thứ Bảy ạ',
        noiDung: 'Du học Sao Mai gửi chị các bước tiếp theo theo lộ trình tư vấn viên Phương Linh đã trao đổi nha:',
        dong: ['**Danh sách trường đề xuất** đã gửi qua Zalo', 'Bé chuẩn bị **bài luận cá nhân** theo mẫu gợi ý', 'Muốn đổi trường hay ngân sách: **nhắn ngay** tư vấn viên'],
        nut: 'Nhắn tư vấn viên' }, d: 5000 },
    { k: 'cap', e: 'Mời hội thảo học bổng', t: 'Gửi lịch hội thảo học bổng du học Úc', s: 'Thông tin có giá trị, không giục chốt' },
    { k: 'zstamp', gio: '19:30', ngay: 'T2 11/01/2027', chip: '2 tuần sau', d: 800 },
    { k: 'zns', zns: { img: 'hoi-thao', sao: false, tieuDe: 'Hội thảo học bổng du học Úc · CN 17/01/2027',
        noiDung: 'Đại diện trường chia sẻ **điều kiện học bổng**, học phí, chỗ ở cho sinh viên năm nhất. Chị và bé đăng ký trước để có chỗ ngồi nha 💙',
        nut: 'Đăng ký tham dự' }, d: 4400 },
    { k: 'cap', e: 'Ưu đãi hồ sơ sớm', t: 'Gửi ưu đãi cho gia đình làm hồ sơ sớm', s: 'Khách không cần trả lời' },
    { k: 'zstamp', gio: '19:30', ngay: 'T6 22/01/2027', chip: 'Ưu đãi hồ sơ sớm', d: 800 },
    { k: 'zns', zns: { banner: ['sydney', 'melbourne', 'khuon-vien', 'tot-nghiep'], nhan: 'ƯU ĐÃI HỒ SƠ SỚM', mau: '#1D4ED8',
        tieuDe: 'Giảm 5 triệu phí dịch vụ hồ sơ du học Úc',
        noiDung: 'Gia đình đăng ký làm hồ sơ kỳ **tháng 7/2027** trước **28/02/2027** được giảm **5.000.000đ** phí dịch vụ và tặng **1 buổi luyện phỏng vấn**.',
        nut: 'Xem chi tiết' }, d: 4800 },

    { k: 'tongket', d: 8500 },
    { k: 'outro', d: 5200 },
  ],
  // Slide tổng kết cuối video: theo mẫu vật lý trị liệu (cột 3 là "Bám đuổi"); du học cân nhắc lâu nên 5 tin trải trong 3 tuần
  tongKet: { tieuDe: 'Quy trình Preny AI giúp', em: 'tăng số buổi tư vấn 1-1', cot: [
    { ten: 'Khách hàng', icon: 'users', dong: ['Data thô', 'Hội thảo', 'Ads', 'Giới thiệu', 'Tự tìm đến'] },
    { ten: 'AI Chatbot', icon: 'bot', dong: ['Phản hồi nhanh tức thì', 'Báo khoảng chi phí theo nước', 'Hỏi hồ sơ 4 ý, không hứa visa', 'Lấy SĐT/Zalo, giữ lịch 1-1'] },
    { ten: 'Bám đuổi', icon: 'heart', dong: ['Gửi 5 tin nhắn trong 3 tuần: sinh viên thật, phụ huynh kể, chi phí, quy trình'] },
    { ten: 'Tư vấn 1-1', icon: 'calendar', dong: ['Tư vấn viên nhận hồ sơ đã sàng lọc', 'Xem học bạ, lên danh sách trường'] },
    { ten: 'Đồng hành', icon: 'refresh', dong: ['Bước tiếp theo, hội thảo học bổng, ưu đãi hồ sơ sớm qua FB và Zalo'] },
  ] },
  panels: {
    tag: { av: 'TH', ten: 'Nguyễn Thu Hằng', sub: 'Messenger · từ quảng cáo Du học Úc, Canada 2027',
      nhom: [['Thẻ từ hashtag bài quảng cáo', [['#duhocuc', 'qt hot'], ['#duhoccanada', 'qt hot'], ['#duhoc2027', 'ng']]],
             ['Thẻ từ cuộc chat', [['#baogia', 'ht'], ['#KinhDoanh_IELTS6', 'qt']]]],
      im: 'Khách im từ 21:09, chưa để lại SĐT',
      rule: { lb: 'Bám đuổi theo thẻ #duhocuc', tieuDe: 'Bám đuổi bằng 5 tin ngắn',
              dong: [['15 phút', 'Ảnh sinh viên ngành Kinh doanh'], ['1 ngày', 'Phụ huynh có con du học kể'], ['3 ngày', 'Chi phí Úc, Canada'],
                     ['1 tuần', 'Quy trình, phí báo trước'], ['1 tuần', 'Mời giữ khung tư vấn 1-1']] },
      reply: 'Phụ huynh hẹn tư vấn 1-1 · dừng bám đuổi' },
    sale: { tieuDe: 'Báo hồ sơ mới cho Tư vấn viên', ntTieuDe: 'Hồ sơ đã sàng lọc vừa để lại SĐT', khNhan: 'Phụ huynh · Số điện thoại', lichNhan: 'Hẹn tư vấn 1-1',
      nguon: 'Quảng cáo Du học Úc, Canada 2027 → Messenger', ten: 'Nguyễn Thu Hằng', sdt: '0912 486 305',
      nhuCau: 'Con gái lớp 12 · GPA 8.2 · IELTS 6.0 · ngành Kinh doanh · Úc · khoảng 1,3 tỷ/năm · hỏi học bổng, visa', lich: 'Văn phòng Quận 3 · 9:00 thứ Bảy 26/12 · mang học bạ, IELTS',
      the: [['#duhocuc', 'qt'], ['#KinhDoanh_IELTS6', 'qt'], ['Đã cho SĐT', 'ok']],
      sale: { av: 'PL', ten: 'Phương Linh · Tư vấn viên', sub: 'Phụ trách du học Úc · nhận hồ sơ tự động' }, ok: 'Phương Linh đã nhận hồ sơ, gọi chị Hằng ngay' },
    capi: { tieuDe: 'Gửi khách tiềm năng cho Facebook', event: 'Lead', nhan: 'SỰ KIỆN KHÁCH TIỀM NĂNG', giaTri: 'Có SĐT', pk: 'Lead · khách để lại SĐT',
      dong: [['Khách', 'Nguyễn Thu Hằng · đã để lại SĐT'], ['Nguồn', 'Quảng cáo Du học Úc, Canada 2027 → Messenger'], ['Nhu cầu', 'Tư vấn 1-1 du học Úc'], ['Event ID', 'SM2612-LEAD (chống trùng)']],
      ok: 'Facebook đã nhận sự kiện Lead', khong: 'Không gửi điểm số, học bạ hay ngân sách gia đình lên Facebook.' },
  },
};
