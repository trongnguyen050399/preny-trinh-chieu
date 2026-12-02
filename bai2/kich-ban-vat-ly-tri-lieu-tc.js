/* Kịch bản video demo NGANG 16:9: VẬT LÝ TRỊ LIỆU (nhóm cân nhắc nhiều), làm 02/12/2026 theo người dùng: "tạo ngành vạt lý trị liệu cân nhắc nhiều."
   Mạch cnn (mẫu trường liên cấp / phòng khám): 1 cảnh, không có bình luận, 1 khách từ đầu tới cuối.
   Mạch: logo → quảng cáo vật lý trị liệu cột sống → anh Huy bấm "Gửi tin nhắn", hỏi giá 1 buổi → AI báo giá buổi lẻ, liệu trình, buổi đánh giá + đúng ảnh quảng cáo
   → hỏi đau bao lâu, đã chụp phim chưa → đau lưng 3 tháng, ngồi máy tính, MRI phồng đĩa đệm L4-L5, hơi tê chân; hỏi bao nhiêu buổi thì hết, có phải mổ không
   → AI không hứa số buổi, không nói thay bác sĩ (bác sĩ xem phim + khám trực tiếp), dặn tê chân tăng hoặc yếu chân thì đi khám ngay,
     mời buổi đánh giá đầu tiên sau giờ làm, xin tên + SĐT
   → khách im → gắn thẻ + bám đuổi 5 tin → khách hẹn 18h30 thứ Năm 10/12 → xin SĐT → dặn mang phim MRI → gửi địa chỉ + Google Maps
   → báo lễ tân gọi xác nhận → Lead lên Facebook (không gửi triệu chứng, thông tin sức khỏe)
   → sau buổi đánh giá, Zalo 3 tin (hỏi thăm + dặn theo kỹ thuật viên, mẹo tư thế ngồi, ưu đãi người nhà) → tổng kết → logo.
   Không hứa kết quả, không chẩn đoán qua tin nhắn. Không có tin nhắc trước giờ hẹn.
   Tên cơ sở, giá, khách, SĐT, địa chỉ, ưu đãi là dữ liệu minh họa. Ảnh: Unsplash (ảnh thật, không có logo). */
window.VN_KB = {
  ten: 'Vật lý trị liệu video ngang',
  ketSub: 'Để AI tư vấn vật lý trị liệu và mời khách tới buổi đánh giá đầu tiên',
  shop: { ten: 'Vật lý trị liệu An Nhiên', av: 'AN', mau: '#0F766E', sub: 'Thường trả lời ngay' },
  anh: {
    'quang-cao': '../assets/img/u/1768507423533-b87b62769758_800x800.jpg',  // kỹ thuật viên trị liệu lưng trên (ảnh quảng cáo)
    'song-xung': '../assets/img/u/1772122028843-9139d23af4fb_800x800.jpg',  // máy trị liệu trên cánh tay
    'xoa-lung': '../assets/img/u/1519823551278-64ac92734fb1_800x800.jpg',   // tay trị liệu vùng lưng
    'day-khang-luc': '../assets/img/u/1645005512942-a17817fb7c11_800x800.jpg', // tập với dây kháng lực
    'gian-co': '../assets/img/u/1540205895360-4ad4cffb3aa8_800x800.jpg',    // kỹ thuật viên giúp giãn cơ lưng
    'vai': '../assets/img/u/1645005512968-0c1fe99f0093_800x800.jpg',        // trị liệu khớp vai
    'dau-co': '../assets/img/u/1615997380705-504484cd99c4_800x800.jpg',     // người đưa tay ôm cổ vì mỏi
    'tap-tay': '../assets/img/u/1645005513709-77336f075dc8_800x800.jpg',    // tập tay với thanh kháng lực
    'cot-song': '../assets/img/u/1772122028898-1640a4dd2d7f_800x800.jpg',   // mô hình cột sống, đĩa đệm
    'van-phong': '../assets/img/u/1690384058153-09d5cfe13690_800x800.jpg',  // người ngồi máy tính văn phòng
    'pilates': '../assets/img/u/1747239069226-55382c570116_800x800.jpg',    // tập trên máy pilates
    'phong-tap': '../assets/img/u/1783841193384-4269c68aa050_800x800.jpg',  // phòng tập có máy
    'lung': '../assets/img/u/1668422550557-f096364b72b4_800x800.jpg',       // trị liệu vùng thắt lưng
    'tap-di': '../assets/img/u/1709880754472-be89c13abc52_800x800.jpg',     // tập đi với thanh song song
    'sanh': '../assets/img/u/1629909614456-6b1c5c94cecc_800x800.jpg',       // sảnh chờ, ghế xanh
    'ghe': '../assets/img/u/1688578735427-994ecdea3ea4_800x800.jpg',        // ghế công thái học bên bàn làm việc
    'phim': '../assets/img/u/1763198302249-db661c45bf7d_800x800.jpg',       // phim X-quang cột sống cổ
    'kham': '../assets/img/u/1758691461990-03b49d969495_800x800.jpg',       // bác sĩ ghi phiếu khám
    'tap-bong': '../assets/img/u/1666979289446-6e9ebb257091_800x800.jpg',   // tập plank trên bóng
    'keo-gian': '../assets/img/u/1645005513751-e22717a66ae6_800x800.jpg',   // kỹ thuật viên hướng dẫn giãn tay
    'dau-vai': '../assets/img/u/1767972463825-96eaa9e0766b_800x800.jpg',    // vùng cổ vai đau
    'xoa-vai': '../assets/img/u/1519824145371-296894a0daa9_800x800.jpg',    // trị liệu vai gáy
    'ta-tay': '../assets/img/u/1586401100295-7a8096fd231a_800x800.jpg',     // tập tạ tay nhẹ
  },
  beats: [
    { k: 'intro', d: 4200 },

    /* ================= QUẢNG CÁO → MESSENGER (1 cảnh, không có bình luận) ================= */
    { k: 'canh', nhan: 'Khách từ quảng cáo → Messenger', gio: '20:14' },
    { k: 'ad', ad: {
        img: 'quang-cao', nhan: 'MESSENGER', tieuDe: 'Vật lý trị liệu cột sống · Buổi đánh giá 199K', nut: 'Gửi tin nhắn',
        text: 'ĐAU LƯNG, CỔ VAI GÁY VÌ NGỒI MÁY TÍNH? 💆 Bác sĩ khám và đánh giá cột sống trước, kỹ thuật viên lên bài tập riêng cho từng người. Buổi đánh giá đầu tiên chỉ 199.000đ. Mở cửa tới 20h, có khung giờ sau giờ làm. #vatlytrilieu #daulung #daucovaigay',
      }, d: 1500 },
    { k: 'cap', e: 'Quảng cáo Facebook', t: 'Khách bấm "Gửi tin nhắn" từ quảng cáo', s: 'Hỏi gì, AI trả lời ngay lập tức' },
    { k: 'tap', d: 1100 },
    { k: 'ms', ref: { loai: 'ad', img: 'quang-cao', dong1: 'Quốc Huy đã trả lời một quảng cáo', dong2: 'Vật lý trị liệu cột sống · Buổi đánh giá 199K' }, gio: '20:15', d: 900 },
    { k: 'kh', text: 'đau lưng lâu r, trị liệu 1 buổi bn tiền e' },
    { k: 'cap', e: 'Khách hỏi giá', t: 'AI gửi đúng ảnh trên quảng cáo kèm giá', s: 'Buổi lẻ, liệu trình, buổi đánh giá đầu tiên' },
    { k: 'ai', text: 'Dạ chào anh Huy, buổi trị liệu lẻ bên em **350.000đ/buổi** (khoảng 60 phút), **liệu trình 10 buổi 3.000.000đ**. Buổi đầu tiên bác sĩ khám và đánh giá chỉ **199.000đ** ạ.' },
    { k: 'ai', img: 'quang-cao' },
    { k: 'cap', e: 'Hỏi đúng tình trạng', t: 'Hỏi đau bao lâu, đã chụp phim chưa', s: 'Không đoán bệnh qua tin nhắn' },
    { k: 'ai', text: 'Anh đau lưng **bao lâu rồi**, đã **chụp phim hay MRI** chưa ạ? Em báo trước để bác sĩ xem đúng tình trạng của anh.' },
    { k: 'kh', text: 'đau 3 tháng nay, ngồi máy tính cả ngày. có chụp MRI bs nói phồng đĩa đệm L4 L5, hơi tê xuống chân trái. tập bn buổi thì hết e, có phải mổ ko' },
    { k: 'cap', e: 'Mời bác sĩ đánh giá', t: 'Không hứa số buổi, không trả lời thay bác sĩ', s: 'Bác sĩ xem phim MRI, khám trực tiếp rồi mới lên phác đồ' },
    { k: 'ai', text: 'Dạ tập bao nhiêu buổi, có cần can thiệp khác hay không thì **bác sĩ phải xem phim MRI và khám trực tiếp** mới nói được ạ, em không dám đoán qua tin nhắn. Nếu tê chân **tăng lên** hoặc **yếu chân** thì anh đi khám ngay, đừng chờ nha.', d: 3000 },
    { k: 'ai', text: 'Buổi đầu bác sĩ khám, xem phim, kiểm tra tư thế; anh ưng phác đồ thì tập thử luôn với kỹ thuật viên. Bên em mở tới **20h**, có khung sau giờ làm. Anh cho em xin **tên và SĐT** để giữ lịch nha 💚', d: 3200 },

    // Khách im → màn hình phụ: gắn thẻ (hashtag quảng cáo + thẻ từ cuộc chat), bám đuổi 5 tin
    { k: 'seen', d: 1200 },
    { k: 'cap', e: 'Khách im', t: 'Preny tự gắn thẻ vùng đau khách quan tâm', s: 'Hashtag của bài quảng cáo thành thẻ của khách' },
    { k: 'panel', v: 'tag', d: 900 },
    { k: 'p', a: 'tag1', d: 450 }, { k: 'p', a: 'tag2', d: 450 }, { k: 'p', a: 'tag3', d: 750 }, { k: 'p', a: 'tag4', d: 650 }, { k: 'p', a: 'tag5', d: 900 },
    { k: 'p', a: 'im', d: 1300 },
    { k: 'p', a: 'rule', d: 2600 },
    { k: 'cap', e: 'Bám đuổi 5 tin', t: '5 tin: 15 phút, rồi cách 1 ngày, 1 ngày, 1 ngày, 2 ngày', s: 'Phòng tập thật, khách kể, buổi đầu gồm gì, quy trình, giữ suất' },
    { k: 'time', nhan: '15 phút sau', gio: '20:33', ngay: 'T4 02/12/2026', d: 700 },
    { k: 'ai', text: 'Anh Huy ơi, em gửi anh vài hình **phòng tập thật** bên em: khu trị liệu, khu tập phục hồi nha 💚' },
    { k: 'ai', imgs: ['phong-tap', 'tap-di', 'keo-gian'] },
    { k: 'p', a: 'r1', d: 800 },
    { k: 'time', nhan: '1 ngày sau', gio: '20:33', ngay: 'T5 03/12/2026', d: 700 },
    { k: 'ai', text: 'Đây là chia sẻ của một anh khách ngồi văn phòng, cũng phồng đĩa đệm như anh ạ 💬' },
    { k: 'ai', review: { av: 'TM', ten: 'Anh Tuấn Minh', sub: 'Khách tập liệu trình cột sống · An Nhiên', mau: '#F59E0B',
        text: 'Mình làm kế toán, ngồi cả ngày nên đau lưng, tê chân. Buổi đầu bác sĩ xem phim kỹ, nói rõ nên tập gì, không ép mua gói. Kỹ thuật viên chỉ thêm bài tập ở nhà, mình tập đều nên thấy dễ chịu hơn.',
        note: 'Mỗi người hồi phục một khác' } },
    { k: 'p', a: 'r2', d: 800 },
    { k: 'time', nhan: '1 ngày sau', gio: '20:33', ngay: 'T6 04/12/2026', d: 700 },
    { k: 'ai', img: 'kham' },
    { k: 'ai', checks: { tieuDe: 'Buổi đánh giá đầu tiên của anh gồm ạ:', dong: [
        'Bác sĩ **xem phim MRI**, khám cột sống', '**Kiểm tra tư thế ngồi**, độ linh hoạt của lưng', '**Tập thử** 1 bài với kỹ thuật viên, ưng mới làm liệu trình'] } },
    { k: 'p', a: 'r3', d: 800 },
    { k: 'time', nhan: '1 ngày sau', gio: '20:33', ngay: 'T7 05/12/2026', d: 700 },
    { k: 'ai', text: 'Quy trình bên em: **bác sĩ khám → lên phác đồ → báo chi phí trước**, anh đồng ý mới tập. Buổi đầu chưa mua gói cũng được ạ 😊' },
    { k: 'ai', img: 'cot-song' },
    { k: 'p', a: 'r4', d: 800 },
    { k: 'time', nhan: '2 ngày sau', gio: '20:33', ngay: 'T2 07/12/2026', d: 700 },
    { k: 'ai', text: 'Tuần này khung **18h30** sau giờ làm còn **3 suất** đánh giá 199K. Anh muốn em giữ cho anh 1 suất không ạ?' },
    { k: 'p', a: 'r5', d: 1000 },
    { k: 'cap', e: 'Khách quay lại', t: 'Sau tin thứ 5, khách hẹn buổi đánh giá', s: 'AI giữ suất, xin SĐT ngay' },
    { k: 'kh', text: 'T5 tuần này 6h30 tối e giữ giúp a nha' },
    { k: 'p', a: 'reply', d: 1600 },
    { k: 'panel', v: null, d: 500 },
    { k: 'ai', text: 'Dạ được ạ, em giữ lịch **18h30 thứ Năm 10/12** cho anh. Anh cho em xin **tên và SĐT** để lễ tân gọi xác nhận nha 💚' },
    { k: 'cap', e: 'Lấy SĐT', t: 'Khách để lại tên, SĐT', s: 'Đây là lúc AI chốt: chuyển khách cho người thật' },
    { k: 'kh', text: 'Lê Quốc Huy, 0905 318 742' },
    { k: 'ai', text: 'Dạ em ghi rồi ạ: **18h30 thứ Năm 10/12**, buổi đánh giá cột sống với bác sĩ. Anh nhớ mang theo **phim MRI** và mặc đồ thể thao thoải mái nha.', d: 2200 },
    { k: 'cap', e: 'Gửi địa chỉ cơ sở', t: 'AI gửi địa chỉ kèm Google Maps', s: 'Khách bấm là chỉ đường tới nơi' },
    { k: 'ai', map: { img: 'sanh', ten: 'Vật lý trị liệu An Nhiên – Hải Châu', nhan: 'Vật lý trị liệu An Nhiên', dc: '56 Nguyễn Văn Linh, Phường Hải Châu, Đà Nẵng' } },

    // Có SĐT → màn hình phụ: báo lễ tân gọi xác nhận (bác sĩ khám rồi mới lên phác đồ) → gửi Lead lên Facebook
    { k: 'cap', e: 'Báo ngay cho lễ tân', t: 'Có SĐT: báo lễ tân gọi xác nhận ngay', s: 'Không bán gói qua tin nhắn: bác sĩ khám rồi mới lên phác đồ' },
    { k: 'panel', v: 'sale', d: 800 },
    { k: 'p', a: 's1', d: 700 }, { k: 'p', a: 's2', d: 500 }, { k: 'p', a: 's3', d: 500 }, { k: 'p', a: 's4', d: 600 },
    { k: 'p', a: 's5', d: 1600 }, { k: 'p', a: 's6', d: 2600 },
    { k: 'cap', e: 'Gửi Lead về Facebook', t: 'Khách để lại SĐT: gửi sự kiện Lead lên Facebook', s: 'Không gửi triệu chứng, thông tin sức khỏe' },
    { k: 'panel', v: 'capi', d: 900 },
    { k: 'p', a: 'flow', d: 1500 }, { k: 'p', a: 'event', d: 1300 }, { k: 'p', a: 'ok', d: 3200 },
    { k: 'panel', v: null, d: 600 },

    // Sau buổi đánh giá, qua Zalo OA: 3 tin (hỏi thăm + dặn theo kỹ thuật viên, mẹo tư thế ngồi, ưu đãi người nhà)
    { k: 'cap', e: 'Chăm sóc qua Zalo', t: 'Sau buổi đánh giá: hỏi thăm, dặn theo kỹ thuật viên', s: 'Tin gửi qua Zalo OA của cơ sở' },
    { k: 'zalo', gio: '19:30', ngay: 'T6 11/12/2026', chip: 'Sau buổi đánh giá đầu tiên', d: 1500 },
    { k: 'zns', zns: { img: 'keo-gian', sao: false, tieuDe: 'Anh Huy ơi, sau buổi tập hôm qua anh thấy thế nào ạ?',
        noiDung: 'Vật lý trị liệu An Nhiên gửi anh vài lưu ý theo hướng dẫn của kỹ thuật viên nha:',
        dong: ['Tập **bài ở nhà** đúng số lần kỹ thuật viên dặn', 'Ngồi máy tính **50 phút** thì đứng dậy đi lại', 'Tê chân tăng hoặc đau hơn: **nhắn ngay** cho bên em'],
        nut: 'Nhắn kỹ thuật viên' }, d: 5000 },
    { k: 'cap', e: 'Mẹo tư thế làm việc', t: 'Gửi mẹo ngồi đúng tư thế, video giãn cơ', s: 'Khách xem ngay tại bàn làm việc' },
    { k: 'zstamp', gio: '19:30', ngay: 'T6 25/12/2026', chip: '2 tuần sau', d: 800 },
    { k: 'zns', zns: { img: 'ghe', sao: false, tieuDe: 'Chỉnh góc làm việc cho đỡ mỏi lưng',
        noiDung: 'Màn hình ngang tầm mắt, lưng tựa sát ghế, bàn chân đặt phẳng xuống sàn. Anh bấm xem **3 bài giãn cơ 5 phút** ngay tại bàn làm việc nha 💚',
        nut: 'Xem video giãn cơ' }, d: 4400 },
    { k: 'cap', e: 'Ưu đãi người nhà', t: 'Gửi ưu đãi buổi đánh giá cho người nhà khách', s: 'Khách không cần trả lời' },
    { k: 'zstamp', gio: '19:30', ngay: 'T6 08/01/2027', chip: 'Ưu đãi cho người nhà', d: 800 },
    { k: 'zns', zns: { banner: ['dau-co', 'xoa-vai', 'pilates', 'tap-tay'], nhan: 'ƯU ĐÃI NGƯỜI NHÀ', mau: '#0F766E',
        tieuDe: 'Người nhà anh Huy được giảm 20% buổi đánh giá',
        noiDung: 'Ba mẹ hay đồng nghiệp hay đau **cổ vai gáy**, đau gối? Người nhà khách đang tập tại An Nhiên được giảm **20% buổi đánh giá đầu tiên** tới hết **31/01/2027**.',
        nut: 'Đặt lịch cho người nhà' }, d: 4800 },

    { k: 'tongket', d: 8500 },
    { k: 'outro', d: 5200 },
  ],
  // Slide tổng kết cuối video: theo mẫu trường liên cấp (cột 3 là "Bám đuổi", 5 tin trong 7 ngày)
  tongKet: { tieuDe: 'Quy trình Preny AI giúp', em: 'tăng số khách tới buổi đánh giá', cot: [
    { ten: 'Khách hàng', icon: 'users', dong: ['Data thô', 'Sự kiện', 'Ads', 'Giới thiệu', 'Tự tìm đến'] },
    { ten: 'AI Chatbot', icon: 'bot', dong: ['Phản hồi nhanh tức thì', 'Giá buổi lẻ, liệu trình, buổi đánh giá', 'Không đoán bệnh, mời bác sĩ đánh giá', 'Lấy SĐT, giữ lịch sau giờ làm'] },
    { ten: 'Bám đuổi', icon: 'heart', dong: ['Gửi 5 tin nhắn trong 7 ngày: phòng tập thật, khách kể, buổi đầu gồm gì, quy trình'] },
    { ten: 'Tới đánh giá', icon: 'calendar', dong: ['Bác sĩ khám, xem phim', 'Kỹ thuật viên lên bài tập riêng'] },
    { ten: 'Đồng hành', icon: 'refresh', dong: ['Hỏi thăm sau buổi tập, mẹo tư thế, ưu đãi người nhà qua FB và Zalo'] },
  ] },
  panels: {
    tag: { av: 'QH', ten: 'Lê Quốc Huy', sub: 'Messenger · từ quảng cáo Vật lý trị liệu cột sống',
      nhom: [['Thẻ từ hashtag bài quảng cáo', [['#vatlytrilieu', 'qt hot'], ['#daulung', 'qt hot'], ['#daucovaigay', 'ng']]],
             ['Thẻ từ cuộc chat', [['#hoigia', 'ht'], ['#PhongDiaDem', 'qt']]]],
      im: 'Khách im từ 20:18, chưa để lại SĐT',
      rule: { lb: 'Bám đuổi theo thẻ #daulung', tieuDe: 'Bám đuổi bằng 5 tin ngắn',
              dong: [['15 phút', 'Ảnh phòng tập thật'], ['1 ngày', 'Khách ngồi văn phòng kể'], ['1 ngày', 'Buổi đánh giá gồm gì'],
                     ['1 ngày', 'Quy trình, báo chi phí trước'], ['2 ngày', 'Mời giữ suất sau giờ làm']] },
      reply: 'Khách hẹn buổi đánh giá · dừng bám đuổi' },
    sale: { tieuDe: 'Báo khách mới cho Lễ tân', ntTieuDe: 'Khách mới vừa để lại SĐT', khNhan: 'Khách · Số điện thoại', lichNhan: 'Hẹn đánh giá',
      nguon: 'Quảng cáo Vật lý trị liệu cột sống → Messenger', ten: 'Lê Quốc Huy', sdt: '0905 318 742',
      nhuCau: 'Đau lưng 3 tháng, ngồi máy tính cả ngày; có MRI phồng đĩa đệm L4-L5, hơi tê chân trái; hỏi số buổi', lich: 'Cơ sở Hải Châu · 18:30 thứ Năm 10/12 · mang phim MRI',
      the: [['#daulung', 'qt'], ['#PhongDiaDem', 'qt'], ['Đã cho SĐT', 'ok']],
      sale: { av: 'LT', ten: 'Linh Trang · Lễ tân', sub: 'Đang trực · nhận khách tự động' }, ok: 'Linh Trang đã nhận, gọi xác nhận ngay' },
    capi: { tieuDe: 'Gửi khách tiềm năng cho Facebook', event: 'Lead', nhan: 'SỰ KIỆN KHÁCH TIỀM NĂNG', giaTri: 'Có SĐT', pk: 'Lead · khách để lại SĐT',
      dong: [['Khách', 'Lê Quốc Huy · đã để lại SĐT'], ['Nguồn', 'Quảng cáo Vật lý trị liệu cột sống → Messenger'], ['Nhu cầu', 'Buổi đánh giá vật lý trị liệu'], ['Event ID', 'AN1012-LEAD (chống trùng)']],
      ok: 'Facebook đã nhận sự kiện Lead', khong: 'Không gửi triệu chứng, phim chụp hay thông tin sức khỏe lên Facebook.' },
  },
};
