/* Kịch bản video demo NGANG 16:9: SPA ĐÔNG Y (nhóm cân nhắc nhiều), làm 04/12/2026 theo người dùng:
   "thêm ngành spa đông y cân nhắc nhiều (châm cứu, massage thảo mộc, đông y, giác hơi..)".
   Mạch cnn (mẫu vật lý trị liệu / thẩm mỹ viện): 1 cảnh, không có bình luận, 1 khách, 1 dịch vụ từ đầu tới cuối:
   massage túi chườm thảo mộc + giác hơi cổ vai gáy (90 phút). Châm cứu, xông, ngâm chân chỉ nhắc ở quy trình / ưu đãi.
   Mạch: logo → quảng cáo → chị Thảo bấm "Gửi tin nhắn", hỏi giá → AI báo giá buổi lẻ, liệu trình, buổi trải nghiệm + đúng ảnh quảng cáo
   → hỏi mỏi ở đâu, bao lâu, đã đi khám chưa → mỏi cổ vai gáy gần 1 năm, hay tê tay, chưa khám; hỏi giác hơi có chữa dứt thoát vị không
   → AI không hứa chữa khỏi, không chẩn đoán; tê tay kéo dài nên đi khám bác sĩ; kỹ thuật viên hỏi bệnh nền, huyết áp, mang thai trước buổi
   → mời buổi trải nghiệm, xin tên + SĐT → khách im → gắn thẻ + bám đuổi 5 tin → khách hẹn 19h thứ Năm 10/12 → xin SĐT → dặn trước buổi
   → gửi địa chỉ + Google Maps → báo lễ tân gọi xác nhận → Lead lên Facebook (không gửi tình trạng sức khỏe)
   → Zalo 3 tin (hỏi thăm + dặn sau giác hơi, gợi ý buổi tiếp theo, ưu đãi khách quen) → tổng kết → logo.
   Không hứa kết quả, không chẩn đoán qua tin nhắn. Không có tin nhắc trước giờ hẹn.
   Tên spa, giá, khách, SĐT, địa chỉ, ưu đãi là dữ liệu minh họa. Ảnh: Unsplash (ảnh thật, không có logo). */
window.VN_KB = {
  ten: 'Spa đông y video ngang',
  ketSub: 'Để AI tư vấn liệu trình đông y và mời khách tới buổi trải nghiệm đầu tiên',
  shop: { ten: 'Đông Y Mộc Lan', av: 'ML', mau: '#92400E', sub: 'Thường trả lời ngay' },
  anh: {
    'quang-cao': '../assets/img/u/1639162906614-0603b0ae95fd_800x800.jpg',   // massage vai gáy trên giường spa (ảnh quảng cáo, đổi 07/12/2026)
    'giac-hoi': '../assets/img/u/1745327883389-17150e99dcf7_800x800.jpg',    // giác hơi trên lưng
    'giac-hoi-2': '../assets/img/u/1598555748505-ccca0d9b9f7b_800x800.jpg',  // nhiều cốc giác hơi
    'giac-hoi-3': '../assets/img/u/1740689593879-b44e3eeaef31_800x800.jpg',  // kỹ thuật viên đặt cốc giác hơi
    'cham-cuu': '../assets/img/u/1598555763574-dca77e10427e_800x800.jpg',    // kim châm cứu
    'ktv': '../assets/img/u/1709755491926-f7aa83748967_800x800.jpg',         // kỹ thuật viên massage lưng
    'khay-thao-moc': '../assets/img/u/1544161558-d5fa96ee28c6_800x800.jpg',  // khay túi chườm thảo mộc, đá nóng
    'xoa-lung': '../assets/img/u/1752071368979-e26605337768_800x800.jpg',    // massage lưng
    'ngam-chan': '../assets/img/u/1577117633143-a2437fb9bdda_800x800.jpg',   // ngâm chân chậu gỗ
    'thao-duoc': '../assets/img/u/1742762212843-3179bb580be1_800x800.jpg',   // thảo dược khô xếp hàng
    'phong': '../assets/img/u/1787651343620-8d5303006ecb_800x800.jpg',       // phòng massage, giường trải khăn
    'xong': '../assets/img/u/1761470575018-135c213340eb_800x800.jpg',        // phòng xông hơi
    'massage-vai': '../assets/img/u/1741522509438-a120c0bb5e88_800x800.jpg', // massage vai lưng
    'massage-2': '../assets/img/u/1775133262667-316bd4d9e5b5_800x800.jpg',   // chườm túi thảo mộc lên vai (ảnh quảng cáo cũ)
    'da-nong': '../assets/img/u/1600334129128-685c5582fd35_800x800.jpg',     // massage đá nóng
    'hoa-kho': '../assets/img/u/1778423618436-75f7620ebd10_800x800.jpg',     // nụ hoa hồng khô, thảo mộc
    'tra-thao-moc': '../assets/img/u/1567922045116-2a00fae2ed03_800x800.jpg',// chén nước thảo mộc giữa lá xanh
    'tra': '../assets/img/u/1577016029703-cc22a7c0c28c_800x800.jpg',         // khay trà, chén trà
    'bam-chan': '../assets/img/u/1675159364615-38e1f6b62282_800x800.jpg',    // bấm huyệt bàn chân
    'thao-moc-2': '../assets/img/u/1740250136478-de138c6b9f41_800x800.jpg',  // bát hoa lá khô
    'muoi-ngam': '../assets/img/u/1636333885549-86304699925f_800x800.jpg',   // muối ngâm chân với hoa
    'dau-co': '../assets/img/u/1615997380705-504484cd99c4_800x800.jpg',      // người ôm cổ vì mỏi
    'van-phong': '../assets/img/u/1690384058153-09d5cfe13690_800x800.jpg',   // ngồi máy tính văn phòng
    'xoa-vai': '../assets/img/u/1519824145371-296894a0daa9_800x800.jpg',     // massage vai gáy
  },
  beats: [
    { k: 'intro', d: 4200 },

    /* ================= QUẢNG CÁO → MESSENGER (1 cảnh, không có bình luận) ================= */
    { k: 'canh', nhan: 'Khách từ quảng cáo → Messenger', gio: '20:14' },
    { k: 'ad', ad: {
        img: 'quang-cao', nhan: 'MESSENGER', tieuDe: 'Massage thảo mộc + giác hơi cổ vai gáy · Trải nghiệm 249K', nut: 'Gửi tin nhắn',
        text: 'CỔ VAI GÁY MỎI CỨNG VÌ NGỒI MÁY TÍNH? 🌿 90 phút ngâm chân thảo mộc, massage túi chườm nóng, giác hơi, xông thảo dược. Kỹ thuật viên hỏi kỹ tình trạng trước khi làm. Buổi trải nghiệm đầu chỉ 249.000đ, mở cửa tới 21h. #spadongy #giachoi #covaigay',
      }, d: 1500 },
    { k: 'cap', e: 'Quảng cáo Facebook', t: 'Khách bấm "Gửi tin nhắn" từ quảng cáo', s: 'Hỏi gì, AI trả lời ngay lập tức' },
    { k: 'tap', d: 1100 },
    { k: 'ms', ref: { loai: 'ad', img: 'quang-cao', dong1: 'Phương Thảo đã trả lời một quảng cáo', dong2: 'Massage thảo mộc + giác hơi cổ vai gáy · Trải nghiệm 249K' }, gio: '20:15', d: 900 },
    { k: 'kh', text: 'massage giác hơi cổ vai gáy giá sao e' },
    { k: 'cap', e: 'Khách hỏi giá', t: 'AI gửi đúng ảnh trên quảng cáo kèm giá', s: 'Buổi lẻ, liệu trình, buổi trải nghiệm đầu' },
    { k: 'ai', text: 'Dạ chào chị Thảo, massage thảo mộc + giác hơi cổ vai gáy bên em **390.000đ/buổi** (90 phút), **liệu trình 5 buổi 1.750.000đ**. Buổi trải nghiệm đầu tiên chỉ **249.000đ** ạ.' },
    { k: 'ai', img: 'quang-cao' },
    { k: 'cap', e: 'Hỏi đúng tình trạng', t: 'Hỏi mỏi ở đâu, bao lâu, đã đi khám chưa', s: 'Không đoán bệnh qua tin nhắn' },
    { k: 'ai', text: 'Chị mỏi ở **cổ vai gáy hay cả lưng**, bị **bao lâu rồi**, đã **đi khám** chưa ạ? Em báo trước để kỹ thuật viên làm đúng chỗ cho chị.' },
    { k: 'kh', text: 'mỏi cổ vai gáy gần 1 năm, ngồi máy tính cả ngày, hay tê tay nữa, chưa đi khám. đồng nghiệp nói giác hơi chữa dứt thoát vị, làm mấy buổi thì khỏi e' },
    { k: 'cap', e: 'Không hứa chữa khỏi', t: 'Không chẩn đoán, không hứa số buổi khỏi bệnh', s: 'Tê tay kéo dài: mời đi khám bác sĩ trước' },
    { k: 'ai', text: 'Dạ massage, giác hơi bên em giúp **thư giãn cơ, đỡ cảm giác mỏi**, **không chữa dứt thoát vị** ạ. Chị hay **tê tay** thì nên **đi khám bác sĩ** để biết nguyên nhân trước nha, em không dám đoán qua tin nhắn.', d: 3000 },
    { k: 'ai', text: 'Trước buổi, kỹ thuật viên hỏi **huyết áp, bệnh nền, có mang thai không** để xem làm có phù hợp. Bên em mở tới **21h**, có khung sau giờ làm. Chị cho em xin **tên và SĐT** để giữ suất trải nghiệm nha 🌿', d: 3200 },

    // Khách im → màn hình phụ: gắn thẻ (hashtag quảng cáo + thẻ từ cuộc chat), bám đuổi 5 tin
    { k: 'seen', d: 1200 },
    { k: 'cap', e: 'Khách im', t: 'Preny tự gắn thẻ vùng mỏi khách quan tâm', s: 'Hashtag của bài quảng cáo thành thẻ của khách' },
    { k: 'panel', v: 'tag', d: 900 },
    { k: 'p', a: 'tag1', d: 450 }, { k: 'p', a: 'tag2', d: 450 }, { k: 'p', a: 'tag3', d: 750 }, { k: 'p', a: 'tag4', d: 650 }, { k: 'p', a: 'tag5', d: 900 },
    { k: 'p', a: 'im', d: 1300 },
    { k: 'p', a: 'rule', d: 2600 },
    { k: 'cap', e: 'Bám đuổi 5 tin', t: '5 tin: 15 phút, rồi cách 1 ngày, 1 ngày, 1 ngày, 2 ngày', s: 'Không gian thật, quy trình, khách kể, người làm, giữ suất' },
    { k: 'time', nhan: '15 phút sau', gio: '20:33', ngay: 'T6 04/12/2026', d: 700 },
    { k: 'ai', text: 'Chị Thảo ơi, em gửi chị vài hình **không gian thật** bên em: phòng massage, khu xông thảo dược nha 🌿' },
    { k: 'ai', imgs: ['phong', 'xong', 'thao-duoc'] },
    { k: 'p', a: 'r1', d: 800 },
    { k: 'time', nhan: '1 ngày sau', gio: '20:33', ngay: 'T7 05/12/2026', d: 700 },
    { k: 'ai', text: 'Buổi 90 phút bên em gồm: **ngâm chân thảo mộc → massage túi chườm nóng → giác hơi cổ vai gáy → xông thảo dược**, xong có trà gừng ấm ạ.' },
    { k: 'ai', img: 'khay-thao-moc' },
    { k: 'p', a: 'r2', d: 800 },
    { k: 'time', nhan: '1 ngày sau', gio: '20:33', ngay: 'CN 06/12/2026', d: 700 },
    { k: 'ai', text: 'Đây là chia sẻ của một chị khách cũng ngồi văn phòng như chị ạ 💬' },
    { k: 'ai', review: { av: 'MA', ten: 'Chị Mai Anh', sub: 'Khách massage giác hơi cổ vai gáy · Mộc Lan', mau: '#F59E0B',
        text: 'Mình ngồi máy tính cả ngày nên cổ vai cứng đơ. Trước khi làm, kỹ thuật viên hỏi kỹ huyết áp, có bầu không. Túi chườm thảo mộc thơm, làm xong thấy nhẹ người, tối ngủ ngon hơn.',
        note: 'Cảm nhận tùy cơ địa mỗi người' } },
    { k: 'p', a: 'r3', d: 800 },
    { k: 'time', nhan: '1 ngày sau', gio: '20:33', ngay: 'T2 07/12/2026', d: 700 },
    { k: 'ai', img: 'ktv' },
    { k: 'ai', checks: { tieuDe: 'Người làm cho chị ạ:', dong: [
        'Kỹ thuật viên **được đào tạo massage, giác hơi**, có kinh nghiệm 5 năm', '**Hỏi huyết áp, bệnh nền, mang thai** trước mỗi buổi', 'Châm cứu chỉ do **lương y có chứng chỉ hành nghề** thực hiện'] } },
    { k: 'p', a: 'r4', d: 800 },
    { k: 'time', nhan: '2 ngày sau', gio: '20:33', ngay: 'T4 09/12/2026', d: 700 },
    { k: 'ai', text: 'Tuần này khung **19h** sau giờ làm còn **3 suất** trải nghiệm 249K. Chị muốn em giữ cho chị 1 suất không ạ?' },
    { k: 'p', a: 'r5', d: 1000 },
    { k: 'cap', e: 'Khách quay lại', t: 'Sau tin thứ 5, khách hẹn buổi trải nghiệm', s: 'AI giữ suất, xin SĐT ngay' },
    { k: 'kh', text: 'tối mai 7h c qua đc ko e, giữ giúp c' },
    { k: 'p', a: 'reply', d: 1600 },
    { k: 'panel', v: null, d: 500 },
    { k: 'ai', text: 'Dạ được ạ, em giữ suất **19h thứ Năm 10/12** cho chị. Chị cho em xin **tên và SĐT** để lễ tân gọi xác nhận nha 🌿' },
    { k: 'cap', e: 'Lấy SĐT', t: 'Khách để lại tên, SĐT', s: 'Đây là lúc AI chốt: chuyển khách cho người thật' },
    { k: 'kh', text: 'Trần Phương Thảo, 0938 472 615' },
    { k: 'ai', text: 'Dạ em ghi rồi ạ: **19h thứ Năm 10/12**, buổi trải nghiệm massage thảo mộc + giác hơi. Chị **ăn nhẹ trước 1 tiếng**, có bệnh nền hay đang uống thuốc thì báo kỹ thuật viên giúp em nha.', d: 2200 },
    { k: 'cap', e: 'Gửi địa chỉ spa', t: 'AI gửi địa chỉ kèm Google Maps', s: 'Khách bấm là chỉ đường tới nơi' },
    { k: 'ai', map: { img: 'phong', ten: 'Đông Y Mộc Lan – Phú Nhuận', nhan: 'Đông Y Mộc Lan', dc: '27 Hồ Văn Huê, Phường 9, Phú Nhuận, TP.HCM' } },

    // Có SĐT → màn hình phụ: báo lễ tân gọi xác nhận → gửi Lead lên Facebook
    { k: 'cap', e: 'Báo ngay cho lễ tân', t: 'Có SĐT: báo lễ tân gọi xác nhận ngay', s: 'Kỹ thuật viên hỏi tình trạng rồi mới làm' },
    { k: 'panel', v: 'sale', d: 800 },
    { k: 'p', a: 's1', d: 700 }, { k: 'p', a: 's2', d: 500 }, { k: 'p', a: 's3', d: 500 }, { k: 'p', a: 's4', d: 600 },
    { k: 'p', a: 's5', d: 1600 }, { k: 'p', a: 's6', d: 2600 },
    { k: 'cap', e: 'Gửi Lead về Facebook', t: 'Khách để lại SĐT: gửi sự kiện Lead lên Facebook', s: 'Không gửi tình trạng sức khỏe' },
    { k: 'panel', v: 'capi', d: 900 },
    { k: 'p', a: 'flow', d: 1500 }, { k: 'p', a: 'event', d: 1300 }, { k: 'p', a: 'ok', d: 3200 },
    { k: 'panel', v: null, d: 600 },

    // Sau buổi trải nghiệm, qua Zalo OA: 3 tin (hỏi thăm + dặn sau giác hơi, gợi ý buổi tiếp theo, ưu đãi khách quen)
    { k: 'cap', e: 'Chăm sóc qua Zalo', t: 'Sau buổi đầu: hỏi thăm, dặn sau giác hơi', s: 'Tin gửi qua Zalo OA của spa' },
    { k: 'zalo', gio: '19:30', ngay: 'T6 11/12/2026', chip: 'Sau buổi trải nghiệm đầu tiên', d: 1500 },
    { k: 'zns', zns: { img: 'tra-thao-moc', sao: false, tieuDe: 'Chị Thảo ơi, sau buổi massage giác hơi hôm qua chị thấy thế nào ạ?',
        noiDung: 'Đông Y Mộc Lan gửi chị vài lưu ý sau buổi giác hơi nha:',
        dong: ['Uống **nước ấm**, nghỉ ngơi sớm', '**Không tắm ngay** trong 4–6 tiếng sau giác hơi', 'Tê tay kéo dài chị nên **đi khám bác sĩ**, có gì **nhắn em** nha'],
        nut: 'Nhắn spa' }, d: 5000 },
    { k: 'cap', e: 'Gợi ý buổi tiếp theo', t: '1 tuần sau: mời đặt buổi tiếp theo', s: 'Khách chọn giờ trống ngay trong tin' },
    { k: 'zstamp', gio: '19:30', ngay: 'T6 18/12/2026', chip: '1 tuần sau', d: 800 },
    { k: 'zns', zns: { img: 'ngam-chan', sao: false, tieuDe: 'Cổ vai gáy mỏi lại thì ghé Mộc Lan nha chị',
        noiDung: 'Nhiều khách văn phòng ghé **1–2 tuần/lần** cho đỡ mỏi. Chị chọn giờ trống sau giờ làm, em giữ phòng cho chị nha 🌿',
        nut: 'Đặt buổi tiếp theo' }, d: 4400 },
    { k: 'cap', e: 'Ưu đãi khách quen', t: 'Ưu đãi liệu trình massage thảo mộc + giác hơi', s: 'Khách không cần trả lời' },
    { k: 'zstamp', gio: '19:30', ngay: 'T6 25/12/2026', chip: 'Ưu đãi khách quen', d: 800 },
    { k: 'zns', zns: { banner: ['quang-cao', 'giac-hoi', 'ngam-chan', 'da-nong'], nhan: 'ƯU ĐÃI KHÁCH QUEN', mau: '#92400E',
        tieuDe: 'Liệu trình 5 buổi giảm 15% cho chị Thảo',
        noiDung: '**Liệu trình 5 buổi massage thảo mộc + giác hơi cổ vai gáy** giảm **15%**, tặng thêm **1 lần ngâm chân thảo mộc**. Áp dụng tới hết **31/01/2027**.',
        nut: 'Đặt liệu trình' }, d: 4800 },

    { k: 'tongket', d: 8500 },
    { k: 'outro', d: 5200 },
  ],
  // Slide tổng kết cuối video: theo mẫu thẩm mỹ viện (cột 3 là "Bám đuổi", 5 tin trong 7 ngày)
  tongKet: { tieuDe: 'Quy trình Preny AI giúp', em: 'tăng số khách tới buổi trải nghiệm', cot: [
    { ten: 'Khách hàng', icon: 'users', dong: ['Data thô', 'Sự kiện', 'Ads', 'Giới thiệu', 'Tự tìm đến'] },
    { ten: 'AI Chatbot', icon: 'bot', dong: ['Phản hồi nhanh tức thì', 'Giá buổi lẻ, liệu trình, buổi trải nghiệm', 'Không chẩn đoán, không hứa chữa khỏi', 'Lấy SĐT, giữ suất sau giờ làm'] },
    { ten: 'Bám đuổi', icon: 'heart', dong: ['Gửi 5 tin nhắn trong 7 ngày: không gian thật, quy trình, khách kể, người làm'] },
    { ten: 'Tới trải nghiệm', icon: 'calendar', dong: ['Kỹ thuật viên hỏi tình trạng trước', 'Massage thảo mộc, giác hơi 90 phút'] },
    { ten: 'Đồng hành', icon: 'refresh', dong: ['Hỏi thăm sau buổi, gợi ý buổi tiếp theo, ưu đãi khách quen qua FB và Zalo'] },
  ] },
  panels: {
    tag: { av: 'PT', ten: 'Trần Phương Thảo', sub: 'Messenger · từ quảng cáo Massage thảo mộc + giác hơi',
      nhom: [['Thẻ từ hashtag bài quảng cáo', [['#spadongy', 'qt hot'], ['#giachoi', 'qt hot'], ['#covaigay', 'ng']]],
             ['Thẻ từ cuộc chat', [['#hoigia', 'ht'], ['#TeTay', 'qt']]]],
      im: 'Khách im từ 20:18, chưa để lại SĐT',
      rule: { lb: 'Bám đuổi theo thẻ #covaigay', tieuDe: 'Bám đuổi bằng 5 tin ngắn',
              dong: [['15 phút', 'Ảnh không gian thật'], ['1 ngày', 'Buổi 90 phút gồm gì'], ['1 ngày', 'Khách văn phòng kể'],
                     ['1 ngày', 'Kỹ thuật viên, lương y'], ['2 ngày', 'Mời giữ suất sau giờ làm']] },
      reply: 'Khách hẹn buổi trải nghiệm · dừng bám đuổi' },
    sale: { tieuDe: 'Báo khách mới cho Lễ tân', ntTieuDe: 'Khách mới vừa để lại SĐT', khNhan: 'Khách · Số điện thoại', lichNhan: 'Hẹn trải nghiệm',
      nguon: 'Quảng cáo Massage thảo mộc + giác hơi → Messenger', ten: 'Trần Phương Thảo', sdt: '0938 472 615',
      nhuCau: 'Mỏi cổ vai gáy gần 1 năm, ngồi máy tính cả ngày; hay tê tay, chưa đi khám; hỏi giác hơi có chữa dứt thoát vị', lich: 'Cơ sở Phú Nhuận · 19:00 thứ Năm 10/12 · buổi trải nghiệm 90 phút',
      the: [['#covaigay', 'qt'], ['#TeTay', 'qt'], ['Đã cho SĐT', 'ok']],
      sale: { av: 'BV', ten: 'Bảo Vy · Lễ tân', sub: 'Đang trực · nhận khách tự động' }, ok: 'Bảo Vy đã nhận, gọi xác nhận ngay' },
    capi: { tieuDe: 'Gửi khách tiềm năng cho Facebook', event: 'Lead', nhan: 'SỰ KIỆN KHÁCH TIỀM NĂNG', giaTri: 'Có SĐT', pk: 'Lead · khách để lại SĐT',
      dong: [['Khách', 'Trần Phương Thảo · đã để lại SĐT'], ['Nguồn', 'Quảng cáo Massage thảo mộc + giác hơi → Messenger'], ['Nhu cầu', 'Buổi trải nghiệm massage thảo mộc'], ['Event ID', 'ML1012-LEAD (chống trùng)']],
      ok: 'Facebook đã nhận sự kiện Lead', khong: 'Không gửi tình trạng sức khỏe, triệu chứng hay bệnh nền lên Facebook.' },
  },
};
