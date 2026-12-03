/* Kịch bản video demo NGANG 16:9: ĐỒ CHƠI TRẺ EM (nhóm thương mại điện tử), làm 03/12/2026 theo yêu cầu "TMDT đồ chơi trẻ em".
   Mạch tmdt (mẫu bánh su kem / yến chưng tươi): 1 cảnh, 1 sản phẩm: bộ xếp hình gỗ 100 khối.
   Quảng cáo bộ xếp hình gỗ → 2 bình luận (chị Hân hỏi giá; anh Quân hỏi ship Cần Thơ) → trả lời "Mình check ib shop nha"
   → AI nhắn trước chị Hân: giá bản màu / gỗ mộc + đúng ảnh quảng cáo, hỏi bé mấy tuổi → bé 4 tuổi → gửi 4 lựa chọn
   → ca khó: em bé 1 tuổi hay cho đồ vào miệng → AI nói đúng nhãn (từ 3 tuổi, khối nhỏ không dành cho bé dưới 3 tuổi, có người lớn trông),
     không hứa "an toàn tuyệt đối" → khách chọn bản màu kèm giỏ vải → AI hỏi mấy bộ → 2 bộ → xin SĐT + địa chỉ → im
   → gắn thẻ + bám đuổi 3 tin → khách gửi SĐT thiếu 1 số → AI hỏi lại → tóm tắt đơn → Purchase → đơn tự động
   → nhân viên xác nhận → 5 món giảm giá → Zalo 3 tin → tổng kết → logo.
   AI chỉ báo giá, gửi ảnh, hỏi lựa chọn, hỏi số bộ, xin SĐT + địa chỉ. Không có tin báo giao hàng, không nhắc trước giờ giao.
   Tên shop (Nhà Gỗ Tí Hon), mã, giá, khách, SĐT, địa chỉ là dữ liệu minh họa. Ảnh: Unsplash (ảnh thật, không nhãn hiệu, không nhân vật hoạt hình). */
window.VN_KB = {
  ten: 'Đồ chơi trẻ em video ngang',
  ketSub: 'Để AI tư vấn đồ chơi và chốt đơn cho bạn',
  shop: { ten: 'Nhà Gỗ Tí Hon', av: 'TH', mau: '#0891B2', sub: 'Thường trả lời ngay' },
  anh: {
    'quang-cao': '../assets/img/u/1575364289437-fb1479d52732_800x800.jpg',  // khối gỗ màu, tay bé đang xếp (ảnh quảng cáo)
    'gio-vai': '../assets/img/u/1777351396220-9a3801de44df_800x800.jpg',    // giỏ vải đựng khối gỗ màu
    'thap-mau': '../assets/img/u/1638802538115-041e14d28d6a_800x800.jpg',   // tháp xếp bằng thanh gỗ màu
    'go-moc': '../assets/img/u/1730382625230-3756013c515c_800x800.jpg',     // khối gỗ mộc xếp thành tường
    'go-moc-2': '../assets/img/u/1784116740430-8a5ebc57cddf_800x800.jpg',   // cận cảnh khối gỗ mộc chà nhẵn
    'be-xep': '../assets/img/u/1575881737088-a5a2bbf44e85_800x800.jpg',     // tay bé xếp khối màu trên bàn
    'hai-be': '../assets/img/u/1765314399224-9e8e85df2951_800x800.jpg',     // 2 bé gái chơi khối gỗ
    'bo-con': '../assets/img/u/1764616676739-57db6e5c00ee_800x800.jpg',     // bố và bé xếp khối gỗ
    'be-san': '../assets/img/u/1759147893749-7c92a92cd9d1_800x800.jpg',     // bé chơi khối màu trên sàn gỗ
    'be-tap-trung': '../assets/img/u/1763679677841-c5cd0c12b3aa_800x800.jpg', // bé tập trung xếp khối
    'chu-cai': '../assets/img/u/1535572290543-960a8046f5af_800x800.jpg',    // khối chữ cái
    'chu-so': '../assets/img/u/1568828668638-b1b4014d91a2_800x800.jpg',     // khối chữ số
    'tau-chu': '../assets/img/u/1769072385024-c962e061c523_800x800.jpg',    // tàu gỗ chữ cái
    'tha-hinh': '../assets/img/u/1774464593838-85b320eb7453_800x800.jpg',   // bộ thả hình khối gỗ
    'ban-tinh': '../assets/img/u/1611957082126-061f655ef1fb_800x800.jpg',   // bàn tính gỗ
    'thuyen-go': '../assets/img/u/1560859251-d563a49c5e4a_800x800.jpg',     // xe thuyền gỗ
    'noel': '../assets/img/u/1546512347-b93b3f59e231_800x800.jpg',          // quà dưới cây thông Noel
    'bup-be-go': '../assets/img/u/1790426538913-cd1b73a8cb3c_800x800.jpg',  // búp bê gỗ lồng nhau
  },
  beats: [
    { k: 'intro', d: 4200 },

    /* ================= BÌNH LUẬN QUẢNG CÁO → INBOX (cảnh duy nhất) ================= */
    { k: 'canh', nhan: 'Bình luận quảng cáo → Inbox', gio: '14:46' },
    { k: 'ad', ad: {
        img: 'quang-cao', nhan: 'MESSENGER', tieuDe: 'Bộ xếp hình gỗ 100 khối · bé 3–6 tuổi', nut: 'Gửi tin nhắn',
        text: 'BỘ XẾP HÌNH GỖ 100 KHỐI CHO BÉ 3–6 TUỔI 🧱 Gỗ chà nhẵn, bo cạnh, sơn màu gốc nước. Bé xếp nhà, xếp tháp, tập đếm và nhận màu. Bản màu 289K, bản gỗ mộc 259K. Ship toàn quốc. #xephinhgo #dochoigo #quachobe',
      }, d: 1500 },
    { k: 'cap', e: 'Bình luận hỏi mua', t: 'Khách hỏi giá bộ 100 khối', s: 'Một khách khác hỏi ship Cần Thơ' },
    { k: 'cmt', i: 0, ten: 'Ngọc Hân', av: 'NH', text: 'Bộ 100 khối giá sao shop?' },
    { k: 'cmt', i: 1, ten: 'Minh Quân', av: 'MQ', text: 'Ship Cần Thơ đc ko shop?' },
    { k: 'cap', e: 'Trả lời cả 2 bình luận', t: 'Trả lời ngắn gọn, mời khách vào inbox' },
    { k: 'rep', i: 0, text: 'Mình check ib shop nha 💬' },
    { k: 'rep', i: 1, text: 'Mình check ib shop nha 💬' },
    { k: 'ms', ref: { loai: 'cmt', img: 'quang-cao', dong1: 'Bạn đã bình luận về quảng cáo của Nhà Gỗ Tí Hon', dong2: '"Bộ 100 khối giá sao shop?"' }, gio: '14:47' },
    { k: 'cap', e: 'AI nhắn trước', t: 'Inbox trước: báo giá, gửi đúng ảnh quảng cáo', s: 'Rồi hỏi bé mấy tuổi' },
    { k: 'ai', text: 'Dạ chào chị Hân, bộ xếp hình gỗ 100 khối bên em bản màu **289.000đ**, bản gỗ mộc **259.000đ** ạ.' },
    { k: 'ai', img: 'quang-cao' },
    { k: 'ai', text: 'Bé nhà mình **mấy tuổi** rồi chị ạ?' },
    { k: 'cap', e: 'Gửi đúng lựa chọn', t: 'Bé 4 tuổi: AI gửi 4 lựa chọn của bộ xếp hình', s: 'Ảnh, tên, giá từng bộ' },
    { k: 'kh', text: 'bé 4 tuổi, c mua làm quà sinh nhật' },
    { k: 'ai', text: 'Dạ bé 4 tuổi chơi bộ 100 khối là vừa ạ. Bên em có 4 lựa chọn:' },
    { k: 'ai', menu: { tieuDe: '🧱 Bộ xếp hình gỗ · 4 lựa chọn', mon: [
        { img: 'quang-cao', ten: '100 khối màu', gia: '289.000đ' },
        { img: 'go-moc', ten: '100 khối gỗ mộc', gia: '259.000đ' },
        { img: 'gio-vai', ten: '100 khối màu + giỏ vải', gia: '329.000đ' },
        { img: 'thap-mau', ten: '200 khối màu', gia: '489.000đ' },
      ] }, d: 3400 },
    { k: 'cap', e: 'Không hứa bừa', t: 'Hỏi có an toàn không: AI nói đúng thông tin trên nhãn', s: 'Không hứa "an toàn tuyệt đối"' },
    { k: 'kh', text: 'đồ chơi có an toàn ko e? nhà c còn em bé 1 tuổi hay bỏ đồ vô miệng' },
    { k: 'ai', text: 'Dạ nhãn bộ này ghi **dành cho bé từ 3 tuổi**, gỗ chà nhẵn, sơn màu gốc nước ạ. Khối nhỏ **không dành cho bé dưới 3 tuổi**, chị cất xa tầm tay em bé và có **người lớn trông** khi các bé chơi nha.' },
    { k: 'kh', text: 'ok e, lấy bản màu có giỏ vải' },
    { k: 'ai', text: 'Dạ bản 100 khối màu kèm giỏ vải giá **329.000đ/bộ** ạ. Chị lấy **mấy bộ** ạ?' },
    { k: 'kh', text: '2 bộ, 1 bộ tặng bé nhà bạn' },
    { k: 'cap', e: 'Xin thông tin giao', t: 'AI xin SĐT và địa chỉ để lên đơn' },
    { k: 'ai', text: 'Dạ em ghi cho chị:\n– 2 bộ xếp hình 100 khối màu + giỏ vải: 658.000đ\n– Gói quà, kèm thiệp: miễn phí\n– Phí ship: 25.000đ\nChị gửi em **SĐT và địa chỉ** để em lên đơn nha.', d: 3200 },

    // Khách im sau khi được xin SĐT, địa chỉ → màn hình phụ: gắn thẻ (3 hashtag quảng cáo + thẻ từ cuộc chat), bám đuổi 3 tin
    { k: 'seen', d: 1200 },
    { k: 'cap', e: 'Khách im', t: 'Chưa gửi SĐT: Preny tự gắn thẻ khách', s: 'Hashtag của bài quảng cáo thành thẻ của khách' },
    { k: 'panel', v: 'tag', d: 900 },
    { k: 'p', a: 'tag1', d: 450 }, { k: 'p', a: 'tag2', d: 450 }, { k: 'p', a: 'tag3', d: 750 }, { k: 'p', a: 'tag4', d: 650 }, { k: 'p', a: 'tag5', d: 900 },
    { k: 'p', a: 'im', d: 1300 },
    { k: 'p', a: 'rule', d: 2600 },
    { k: 'cap', e: 'Bám đuổi theo thẻ', t: '3 tin ngắn: 15 phút, 3 tiếng, 20 tiếng', s: 'Chỉ nói về đúng 2 bộ khách đã chọn' },
    { k: 'time', nhan: '15 phút sau', gio: '15:04', ngay: 'T5 03/12/2026', d: 700 },
    { k: 'ai', text: 'Chị Hân ơi, em giữ cho chị **2 bộ xếp hình màu kèm giỏ vải**, gói quà sẵn rồi ạ. Chị gửi em SĐT, địa chỉ để em lên đơn nha 😊' },
    { k: 'p', a: 'r1', d: 900 },
    { k: 'time', nhan: '3 tiếng sau', gio: '17:49', ngay: 'T5 03/12/2026', d: 700 },
    { k: 'ai', text: 'Em gửi chị ảnh thật bộ xếp hình bên em nha 🧱 Khối gỗ **chà nhẵn, bo cạnh**, cất gọn vào **giỏ vải** sau khi chơi ạ.' },
    { k: 'ai', imgs: ['gio-vai', 'go-moc-2', 'be-san'] },
    { k: 'p', a: 'r2', d: 900 },
    { k: 'time', nhan: '20 tiếng sau', gio: '10:49', ngay: 'T6 04/12/2026', d: 700 },
    { k: 'ai', text: 'Chị gửi **SĐT, địa chỉ** trước **12h trưa nay** là em đi đơn trong ngày, **miễn phí ship 25.000đ** ạ 🎁' },
    { k: 'p', a: 'r3', d: 1000 },
    { k: 'cap', e: 'Khách quay lại', t: 'Sau tin thứ 3, khách gửi SĐT và địa chỉ', s: 'AI kiểm tra thông tin trước khi lên đơn' },
    { k: 'kh', text: 'Ngọc Hân 090 715 238, 18 Trần Quốc Thảo, P. Võ Thị Sáu, Q3' },
    { k: 'p', a: 'reply', d: 1600 },
    { k: 'panel', v: null, d: 500 },
    { k: 'cap', e: 'Kiểm tra dữ liệu', t: 'SĐT thiếu 1 số: AI hỏi lại trước khi lên đơn' },
    { k: 'ai', text: 'Dạ SĐT chị gửi mới có **9 số** ạ. Chị kiểm tra lại giúp em để shipper gọi được chị nha 😊' },
    { k: 'kh', text: 'à 0907 152 386 nha e' },
    { k: 'cap', e: 'Chốt đơn', t: 'Tự tổng hợp đơn: bộ đồ chơi, số bộ, SĐT, địa chỉ' },
    { k: 'ai', text: 'Dạ chị kiểm tra lại đơn giúp em nha:\n– 2 bộ xếp hình gỗ 100 khối màu + giỏ vải\n– Gói quà, kèm thiệp: miễn phí\n– Phí ship: **miễn phí**\n– Tổng: **658.000đ**\n– Người nhận: Ngọc Hân · 0907 152 386\n– 18 Trần Quốc Thảo, P. Võ Thị Sáu, Q.3\nChị xác nhận giúp em đơn này nha.', nut: 'Quản lý đơn hàng', d: 3400 },
    { k: 'cap', e: 'Xong', t: 'Khách chỉ cần nói "Ok"' },
    { k: 'kh', text: 'Ok e' },
    { k: 'ai', text: 'Dạ em lên đơn, gói quà cho chị liền ạ 🎁', d: 1300 },

    // Chốt đơn → màn hình phụ: gửi đơn hàng cho Facebook → đơn tự động → nhân viên xác nhận
    { k: 'cap', e: 'Gửi đơn về Facebook', t: 'Sự kiện mua hàng gửi ngay lên Facebook', s: 'Quảng cáo tối ưu theo đơn thật' },
    { k: 'panel', v: 'capi', d: 900 },
    { k: 'p', a: 'flow', d: 1500 }, { k: 'p', a: 'event', d: 1300 }, { k: 'p', a: 'ok', d: 2200 },
    { k: 'cap', e: 'Đơn hàng tự động', t: 'Đơn tự lên trên Preny, ghi sẵn mẫu, số bộ, gói quà. Shop chỉ việc giao.' },
    { k: 'panel', v: 'don', d: 900 },
    { k: 'p', a: 'f1', d: 550 }, { k: 'p', a: 'f2', d: 550 }, { k: 'p', a: 'f3', d: 550 }, { k: 'p', a: 'f4', d: 550 },
    { k: 'p', a: 'cho', d: 900 },
    { k: 'cap', e: 'Nhân viên xác nhận', t: 'Báo nhân viên: bấm 1 lần là đơn lên', s: 'Người thật kiểm tra lại trước khi giao' },
    { k: 'p', a: 'nv', d: 1700 }, { k: 'p', a: 'bam', d: 1100 },
    { k: 'p', a: 'xn', d: 3000 },
    { k: 'panel', v: null, d: 500 },

    // Mua xong: tin cảm ơn kèm 5 sản phẩm đang giảm giá
    { k: 'cap', e: 'Bán thêm sau mua', t: 'Cảm ơn khách, gửi kèm 5 món đang giảm giá', s: 'Khách bấm "Mua ngay" ngay trong Messenger' },
    { k: 'ai', text: 'Dạ cảm ơn chị Hân nha 💛 Đơn đã được xác nhận. Shop đang giảm giá mấy món đồ chơi gỗ cho bé 3–6 tuổi, chị xem thử nha:' },
    { k: 'car', sp: [
        { img: 'tau-chu', ten: 'Tàu gỗ chữ cái 26 toa', gia: '351.000đ', cu: '390.000đ', giam: '-10%' },
        { img: 'tha-hinh', ten: 'Bộ thả hình khối gỗ', gia: '162.000đ', cu: '180.000đ', giam: '-10%' },
        { img: 'ban-tinh', ten: 'Bàn tính gỗ 100 hạt', gia: '135.000đ', cu: '150.000đ', giam: '-10%' },
        { img: 'chu-cai', ten: 'Khối gỗ chữ cái 30 khối', gia: '171.000đ', cu: '190.000đ', giam: '-10%' },
        { img: 'thuyen-go', ten: 'Bộ xe thuyền gỗ 3 chiếc', gia: '198.000đ', cu: '220.000đ', giam: '-10%' },
      ], d: 5200 },

    // Chăm sóc sau bán qua Zalo
    { k: 'zalo', gio: '19:30', ngay: 'T7 05/12/2026', chip: 'Khách đã nhận hàng', d: 1500 },
    { k: 'cap', e: 'Chăm sóc sau bán qua Zalo', t: 'Hàng đã giao: AI hỏi bé chơi có thích không', s: 'Dặn cách cất, vệ sinh đồ chơi gỗ, mời nhắn shop' },
    { k: 'zns', zns: {
        img: 'be-tap-trung', tieuDe: 'Chị Hân ơi, bé có thích bộ xếp hình không ạ?',
        noiDung: 'Nhà Gỗ Tí Hon cảm ơn chị đã đặt đơn **#TH26125**. Chị lưu ý giúp em khi cho bé chơi nha:',
        dong: ['Khối nhỏ: **cất xa tầm tay bé dưới 3 tuổi**', 'Lau bằng **khăn ẩm**, không ngâm nước', 'Có gì chưa ưng, chị **nhắn shop** để em xử lý ạ'],
        nut: 'Nhắn shop',
      }, d: 5000 },
    { k: 'cap', e: 'ZBS · Món bán chạy', t: '1 tuần sau: gửi đồ chơi bán chạy qua Zalo', s: 'Khách không cần trả lời' },
    { k: 'zstamp', gio: '19:30', ngay: 'T7 12/12/2026', chip: '1 tuần sau', d: 800 },
    { k: 'zns', zns: {
        banner: ['tau-chu', 'ban-tinh', 'tha-hinh', 'chu-cai'], nhan: 'TOP BÁN CHẠY TUẦN NÀY', mau: '#F97316',
        tieuDe: '🔥 Top đồ chơi gỗ bán chạy tuần này',
        noiDung: '**Tàu gỗ chữ cái**, **bàn tính gỗ** và **bộ thả hình khối** đang được ba mẹ chọn nhiều nhất tuần qua.',
        nut: 'Xem ngay',
      }, d: 4600 },
    { k: 'cap', e: 'ZBS · Quà Noel', t: '1 tuần sau nữa: ưu đãi quà Noel cho bé', s: 'Kéo khách quay lại mua tiếp, không cần khách nhắn' },
    { k: 'zstamp', gio: '19:30', ngay: 'T7 19/12/2026', chip: '1 tuần sau', d: 800 },
    { k: 'zns', zns: {
        banner: ['noel', 'thap-mau', 'thuyen-go', 'bup-be-go'], nhan: 'QUÀ NOEL CHO BÉ',
        tieuDe: 'Đồ chơi gỗ quà Noel giảm 15%',
        noiDung: '**Bộ xếp hình 200 khối**, **xe thuyền gỗ** và **búp bê gỗ** gói quà Noel miễn phí. Giảm **15%** cho khách đã mua. Áp dụng đến hết 25/12/2026.',
        nut: 'Chọn quà Noel',
      }, d: 4800 },

    { k: 'tongket', d: 8500 },
    { k: 'outro', d: 5200 },
  ],
  // Slide tổng kết cuối video (theo slide "Chốt lại 5 ô" nhóm thương mại điện tử; bám đuổi = 5 tin trong 7 ngày)
  tongKet: { tieuDe: 'Quy trình Preny AI giúp', em: 'tăng tỷ lệ chốt đơn', cot: [
    { ten: 'Khách hàng', icon: 'users', dong: ['Data thô', 'Sự kiện', 'Ads', 'Giới thiệu', 'Tự tìm đến'] },
    { ten: 'AI Chatbot', icon: 'bot', dong: ['Phản hồi nhanh tức thì', 'Hỏi tuổi bé, mẫu, số bộ', 'Lấy thông tin và chốt đơn'] },
    { ten: 'Bám đuổi', icon: 'bell', dong: ['Gửi 5 tin nhắn trong 7 ngày để bám đuổi khách hàng'] },
    { ten: 'Chốt đơn', icon: 'check', dong: ['Lên đơn', 'Gửi sự kiện mua hàng lên Facebook'] },
    { ten: 'Mua lại', icon: 'refresh', dong: ['Tự động gửi 1 tin nhắn mỗi tuần qua FB và Zalo', 'Sản phẩm bán chạy, giảm giá, sản phẩm mới'] },
  ] },
  panels: {
    tag: { av: 'NH', ten: 'Ngọc Hân', sub: 'Messenger · bình luận quảng cáo Bộ xếp hình gỗ',
      nhom: [['Thẻ từ hashtag bài quảng cáo', [['#xephinhgo', 'qt hot'], ['#dochoigo', 'qt hot'], ['#quachobe', 'ng']]],
             ['Thẻ từ cuộc chat', [['#baogia', 'ht'], ['#100Khoi_GioVai', 'qt']]]],
      im: 'Khách im từ 14:49, sau khi được xin SĐT, địa chỉ',
      rule: { lb: 'Bám đuổi theo thẻ #xephinhgo', tieuDe: '3 tin ngắn về đúng 2 bộ khách đã chọn',
              dong: [['15 phút', 'Đã giữ 2 bộ, gói quà sẵn'], ['3 tiếng', 'Gửi ảnh thật khối gỗ, giỏ vải'], ['20 tiếng', 'Gửi trước 12h, miễn phí ship']] },
      reply: 'Khách gửi SĐT, địa chỉ · dừng bám đuổi' },
    capi: { tieuDe: 'Gửi đơn hàng cho Facebook', event: 'Purchase', nhan: 'SỰ KIỆN MUA HÀNG', giaTri: '658.000đ', pk: 'Purchase · 658.000đ',
      dong: [['Đơn hàng', '#TH26125 · 2 bộ xếp hình gỗ 100 khối'], ['Nguồn khách', 'Bình luận quảng cáo Bộ xếp hình gỗ → Messenger'], ['Giá trị', '658.000 VND'], ['Event ID', 'TH26125-PURCHASE (chống trùng)']],
      ok: 'Facebook đã nhận sự kiện mua hàng' },
  },
  donHang: {
    ma: '#TH26125', sp: 'Bộ xếp hình gỗ 100 khối màu + giỏ vải', bien: '2 bộ · gói quà, kèm thiệp', img: 'gio-vai', gia: '658.000đ',
    nv: { ten: 'Nhân viên Thư', av: 'NT' },
    ten: 'Ngọc Hân', sdt: '0907 152 386', dc: '18 Trần Quốc Thảo, P. Võ Thị Sáu, Q.3, TP.HCM', gio: '10:58 · 04/12/2026',
  },
};
