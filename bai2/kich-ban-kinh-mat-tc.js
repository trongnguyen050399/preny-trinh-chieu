/* Kịch bản video demo NGANG 16:9: KÍNH MẮT NHIỀU MÃ SẢN PHẨM (nhóm thương mại điện tử), làm 01/12/2026 theo yêu cầu
   "làm ngành Kinh doanh kính mắt nhiều mã sản phẩm TMĐT".
   Mạch tmdt (mẫu thú y / hạt giống): 1 cảnh. Quảng cáo hơn 300 mã gọng → 2 bình luận (chị Lan hỏi giá mã GK08,
   anh Tuấn hỏi gọng nam mặt to) → trả lời "Mình check ib shop nha" → AI nhắn trước: giá đúng mã GK08 + ảnh 3 màu + hỏi đeo cận không, mặt to hay nhỏ
   → chị Lan cận, mặt nhỏ, muốn gọng mảnh → AI gửi danh sách 4 mã gọng mảnh (ảnh + mã + giá) → khách chọn KL03, hỏi cắt tròng cận
   → AI báo giá tròng, xin độ theo đơn đo mắt (không tự đoán độ) → khách gõ độ → AI tóm giá, xin SĐT + địa chỉ → im → gắn thẻ + bám đuổi 3 tin
   → khách gửi tên, SĐT nhưng thiếu số nhà → AI hỏi lại → tóm tắt đơn → Purchase → đơn tự động → nhân viên xác nhận
   → 5 sản phẩm giảm giá → Zalo 3 tin → tổng kết → logo.
   AI chỉ báo giá, gửi ảnh, hỏi mã và độ, xin SĐT + địa chỉ; không đoán độ, không hứa tròng làm giảm cận.
   Không có tin báo giao hàng. Tên shop, mã, giá, khách, SĐT, địa chỉ là dữ liệu minh họa. Ảnh: Unsplash (ảnh thật, không có nhãn hiệu). */
window.VN_KB = {
  ten: 'Kính mắt nhiều mã video ngang',
  ketSub: 'Để AI gửi đúng mã kính và chốt đơn cho bạn',
  shop: { ten: 'Kính Mắt Minh Quang', av: 'MQ', mau: '#0E7490', sub: 'Thường trả lời ngay' },
  anh: {
    'khay-gong': '../assets/img/u/1608539733377-5557e02926b5_800x800.jpg',  // khay trưng bày nhiều mã gọng (ảnh quảng cáo)
    'tuong-kinh': '../assets/img/u/1486250944723-86bca2b15b06_800x800.jpg', // tường gọng nhiều màu
    'lo-gong': '../assets/img/u/1534078477103-9f6a18b3a5e2_800x800.jpg',    // rất nhiều gọng xếp hàng
    'gk-den': '../assets/img/u/1483412468200-72182dbbc544_800x800.jpg',     // GK08 gọng tròn nhựa đen
    'gk-trong': '../assets/img/u/1625591339971-4c9a87a66871_800x800.jpg',   // GK08 gọng nhựa xám trong
    'gk-nau': '../assets/img/u/1450027179084-b3ff1fce4bb5_800x800.jpg',     // GK08 gọng nâu trà trên bàn gỗ
    'kl03': '../assets/img/u/1602703522866-fb486308da5d_800x800.jpg',       // KL03 tròn mảnh viền đen càng vàng
    'kl05': '../assets/img/u/1614715838608-dd527c46231d_800x800.jpg',       // KL05 tròn bạc
    'kl07': '../assets/img/u/1652328072963-ac78af63cb78_800x800.jpg',       // KL07 tròn mảnh bạc nhạt
    'kl09': '../assets/img/u/1755869980879-1cc345f1980c_800x800.jpg',       // KL09 vuông gọng vàng
    'browline': '../assets/img/u/1574258495973-f010dfbb5371_800x800.jpg',   // GK17 gọng browline
    'doi-moi': '../assets/img/u/1760446031441-65f456460d59_800x800.jpg',    // GK21 mắt mèo đồi mồi
    'deo-cuoi': '../assets/img/u/1525786210598-d527194d3e9a_800x800.jpg',   // khách nữ đeo kính cười
    'deo-manh': '../assets/img/u/1485875437342-9b39470b3d95_800x800.jpg',   // khách nữ mặt nhỏ đeo gọng tròn mảnh
    'thu-kinh': '../assets/img/u/1604781099561-c70393a38a6d_800x800.jpg',   // khách thử kính trước tường gọng
    'hop-kinh': '../assets/img/u/1632986636900-a57d247122a2_800x800.jpg',   // kính trong hộp trắng
    'hop-den': '../assets/img/u/1632986636968-04958bfbbf3f_800x800.jpg',    // hộp kính cứng
    'kr-tron': '../assets/img/u/1511499767150-a48a237f0083_800x800.jpg',    // kính râm tròn gọng vàng
    'kr-trong': '../assets/img/u/1577803645773-f96470509666_800x800.jpg',   // kính râm gọng trong tròng nâu
    'kr-den': '../assets/img/u/1610136649349-0f646f318053_800x800.jpg',     // kính râm đen
    'ke-kinh-ram': '../assets/img/u/1611012595366-18cf16280487_800x800.jpg', // kệ kính râm nhiều màu
    'nam-deo': '../assets/img/u/1568602471122-7832951cc4c5_800x800.jpg',    // khách nam đeo kính
  },
  beats: [
    { k: 'intro', d: 4200 },

    /* ================= BÌNH LUẬN QUẢNG CÁO → INBOX (cảnh duy nhất) ================= */
    { k: 'canh', nhan: 'Bình luận quảng cáo → Inbox', gio: '14:46' },
    { k: 'ad', ad: {
        img: 'khay-gong', nhan: 'MESSENGER', tieuDe: 'Hơn 300 mã gọng kính · cắt tròng cận lấy nhanh', nut: 'Gửi tin nhắn',
        text: '300+ MÃ GỌNG KÍNH MỚI VỀ 👓 Gọng nhựa dẻo, gọng kim loại mảnh, gọng tròn, gọng vuông, mỗi mã 3–5 màu. Gọng chỉ từ 199K, cắt tròng cận, loạn theo đơn đo mắt, giao toàn quốc. #gongkinh #kinhcan #matkinh',
      }, d: 1500 },
    { k: 'cap', e: 'Bình luận hỏi giá', t: 'Khách hỏi giá đúng mã GK08 trong hình', s: 'Một khách khác hỏi gọng nam cho mặt to' },
    { k: 'cmt', i: 0, ten: 'Lan Phạm', av: 'LP', text: 'Mã GK08 giá sao shop?' },
    { k: 'cmt', i: 1, ten: 'Tuấn Võ', av: 'TV', text: 'Có gọng nam mặt to ko shop' },
    { k: 'cap', e: 'Trả lời cả 2 bình luận', t: 'Trả lời ngắn gọn, mời khách vào inbox', s: 'Báo giá chi tiết trong tin nhắn riêng' },
    { k: 'rep', i: 0, text: 'Mình check ib shop nha 💬' },
    { k: 'rep', i: 1, text: 'Mình check ib shop nha 💬' },
    { k: 'ms', ref: { loai: 'cmt', img: 'khay-gong', dong1: 'Bạn đã bình luận về quảng cáo của Kính Mắt Minh Quang', dong2: '"Mã GK08 giá sao shop?"' }, gio: '14:47' },
    { k: 'cap', e: 'AI nhắn trước', t: 'Inbox trước: báo giá đúng mã GK08 khách hỏi', s: 'Gửi ảnh đủ 3 màu của mã đó' },
    { k: 'ai', text: 'Dạ chào chị Lan, mã **GK08 gọng tròn nhựa dẻo** giá **259.000đ**, có 3 màu **đen, xám trong, nâu trà** ạ.' },
    { k: 'ai', imgs: ['gk-den', 'gk-trong', 'gk-nau'] },
    { k: 'ai', text: 'Chị đeo **kính cận** hay đeo thời trang, mặt mình **to hay nhỏ** để em gợi ý thêm mã hợp ạ?' },
    { k: 'cap', e: 'Nhiều mã sản phẩm', t: 'Khách chưa ưng: AI gửi danh sách mã khác', s: 'Mỗi mã có ảnh, tên mã, giá. Khách chọn trong chat' },
    { k: 'kh', text: 'c bị cận. mặt c nhỏ, gọng này hơi to. có mẫu nào gọng mảnh ko e' },
    { k: 'ai', text: 'Dạ gọng mảnh cho mặt nhỏ bên em có mấy mã khách hay chọn nè chị:' },
    { k: 'ai', menu: { tieuDe: '👓 Gọng kim loại mảnh · mặt nhỏ', mon: [
        { img: 'kl03', ten: 'KL03 · Tròn mảnh viền đen, càng vàng', gia: '289.000đ' },
        { img: 'kl05', ten: 'KL05 · Tròn bạc', gia: '279.000đ' },
        { img: 'kl07', ten: 'KL07 · Tròn siêu mảnh bạc nhạt', gia: '299.000đ' },
        { img: 'kl09', ten: 'KL09 · Vuông gọng vàng', gia: '319.000đ' },
      ] }, d: 3400 },
    { k: 'cap', e: 'Cắt tròng theo độ', t: 'Khách chọn KL03, hỏi cắt tròng cận', s: 'AI xin độ theo đơn đo mắt, không tự đoán độ' },
    { k: 'kh', text: 'lấy KL03 nha. cắt tròng cận luôn đc ko e' },
    { k: 'ai', text: 'Dạ được ạ. Tròng cận **chống ánh sáng xanh** bên em **250.000đ/cặp**, cắt đúng theo **đơn đo mắt** của chị. Chị gõ giúp em **độ 2 mắt** trong đơn đo gần nhất nha, em không tự đoán độ ạ.' },
    { k: 'kh', text: 'trái 2.0, phải 2.25. đo hồi tháng 9' },
    { k: 'ai', text: 'Dạ em ghi cho chị:\n– Gọng KL03 tròn mảnh: 289.000đ\n– Tròng cận chống ánh sáng xanh (trái 2.0 · phải 2.25): 250.000đ\nTổng **539.000đ**, miễn phí giao, tặng hộp và khăn lau. Chị gửi em **SĐT và địa chỉ** để em lên đơn cắt kính nha.', d: 3200 },

    // Khách im sau khi được xin SĐT, địa chỉ → màn hình phụ: gắn thẻ (3 hashtag quảng cáo + thẻ từ cuộc chat), bám đuổi 3 tin
    { k: 'seen', d: 1200 },
    { k: 'cap', e: 'Khách im', t: 'Chưa gửi SĐT: Preny tự gắn thẻ khách', s: 'Hashtag của bài quảng cáo thành thẻ của khách' },
    { k: 'panel', v: 'tag', d: 900 },
    { k: 'p', a: 'tag1', d: 450 }, { k: 'p', a: 'tag2', d: 450 }, { k: 'p', a: 'tag3', d: 750 }, { k: 'p', a: 'tag4', d: 650 }, { k: 'p', a: 'tag5', d: 900 },
    { k: 'p', a: 'im', d: 1300 },
    { k: 'p', a: 'rule', d: 2600 },
    { k: 'cap', e: 'Bám đuổi theo thẻ', t: '3 tin ngắn: 15 phút, 3 tiếng, 20 tiếng', s: 'Chỉ nói về đúng mã KL03 và độ khách đã gửi' },
    { k: 'time', nhan: '15 phút sau', gio: '15:07', ngay: 'T3 01/12/2026', d: 700 },
    { k: 'ai', text: 'Chị Lan ơi, em giữ **gọng KL03** và ghi sẵn độ **trái 2.0 · phải 2.25** cho chị rồi ạ. Chị gửi em SĐT, địa chỉ là bên em cắt tròng luôn nha 😊' },
    { k: 'p', a: 'r1', d: 900 },
    { k: 'time', nhan: '3 tiếng sau', gio: '17:52', ngay: 'T3 01/12/2026', d: 700 },
    { k: 'ai', text: 'Em gửi chị ảnh gọng KL03 thật và khách mặt nhỏ đang đeo nha 👓 Gọng nặng khoảng **10g**, có **đệm mũi chỉnh được**, đeo cả ngày không hằn ạ.' },
    { k: 'ai', imgs: ['kl03', 'deo-manh', 'hop-kinh'] },
    { k: 'p', a: 'r2', d: 900 },
    { k: 'time', nhan: '20 tiếng sau', gio: '10:52', ngay: 'T4 02/12/2026', d: 700 },
    { k: 'ai', text: 'Chị gửi **SĐT và địa chỉ** trước 12h là em cắt kính và giao ngày mai, **tặng chị thêm 1 chai nước rửa kính** ạ 🎁' },
    { k: 'p', a: 'r3', d: 1000 },
    { k: 'cap', e: 'Khách quay lại', t: 'Sau tin thứ 3, khách gửi tên và SĐT', s: 'AI kiểm tra thông tin trước khi lên đơn' },
    { k: 'kh', text: 'Phạm Ngọc Lan, 0907318264. giao về Bình Thạnh nha e' },
    { k: 'p', a: 'reply', d: 1600 },
    { k: 'panel', v: null, d: 500 },
    { k: 'cap', e: 'Kiểm tra dữ liệu', t: 'Thiếu số nhà: AI hỏi lại trước khi lên đơn' },
    { k: 'ai', text: 'Dạ chị cho em xin **số nhà, tên đường và phường** để shipper giao đúng tận nơi nha 😊' },
    { k: 'kh', text: '45/12 Nguyễn Gia Trí, P. Thạnh Mỹ Tây' },
    { k: 'cap', e: 'Chốt đơn', t: 'Tự tổng hợp đơn: mã gọng, độ tròng, quà tặng, SĐT, địa chỉ' },
    { k: 'ai', text: 'Dạ chị kiểm tra lại đơn giúp em nha:\n– Gọng KL03 tròn mảnh viền đen, càng vàng\n– Tròng cận chống ánh sáng xanh: trái 2.0 · phải 2.25\n– Tặng hộp kính, khăn lau, nước rửa kính\n– Tổng: **539.000đ** (miễn phí giao)\n– Người nhận: Phạm Ngọc Lan · 0907318264\n– 45/12 Nguyễn Gia Trí, P. Thạnh Mỹ Tây, TP.HCM\nChị xác nhận giúp em đơn này nha.', nut: 'Quản lý đơn hàng', d: 3400 },
    { k: 'cap', e: 'Xong', t: 'Khách chỉ cần nói "Ok"' },
    { k: 'kh', text: 'Ok e' },
    { k: 'ai', text: 'Dạ em lên đơn, bên em cắt tròng trong hôm nay và giao chiều mai cho chị ạ 👓', d: 1300 },

    // Chốt đơn → màn hình phụ: gửi đơn hàng cho Facebook → đơn tự động → nhân viên xác nhận
    { k: 'cap', e: 'Gửi đơn về Facebook', t: 'Sự kiện mua hàng gửi ngay lên Facebook', s: 'Quảng cáo tối ưu theo đơn thật' },
    { k: 'panel', v: 'capi', d: 900 },
    { k: 'p', a: 'flow', d: 1500 }, { k: 'p', a: 'event', d: 1300 }, { k: 'p', a: 'ok', d: 2200 },
    { k: 'cap', e: 'Đơn hàng tự động', t: 'Đơn tự lên trên Preny, ghi sẵn mã gọng và độ. Shop chỉ việc cắt kính, giao.' },
    { k: 'panel', v: 'don', d: 900 },
    { k: 'p', a: 'f1', d: 550 }, { k: 'p', a: 'f2', d: 550 }, { k: 'p', a: 'f3', d: 550 }, { k: 'p', a: 'f4', d: 550 },
    { k: 'p', a: 'cho', d: 900 },
    { k: 'cap', e: 'Nhân viên xác nhận', t: 'Báo nhân viên: bấm 1 lần là đơn lên', s: 'Người thật kiểm tra lại độ trước khi cắt tròng' },
    { k: 'p', a: 'nv', d: 1700 }, { k: 'p', a: 'bam', d: 1100 },
    { k: 'p', a: 'xn', d: 3000 },
    { k: 'panel', v: null, d: 500 },

    // Mua xong: tin cảm ơn kèm 5 sản phẩm đang giảm giá
    { k: 'cap', e: 'Bán thêm sau mua', t: 'Cảm ơn khách, gửi kèm 5 mã đang giảm giá', s: 'Khách bấm "Mua ngay" ngay trong Messenger' },
    { k: 'ai', text: 'Dạ cảm ơn chị Lan nha 💛 Đơn đã được xác nhận, bên em giao chiều mai. Shop đang giảm giá mấy mã khách hay lấy thêm, chị xem thử nha:' },
    { k: 'car', sp: [
        { img: 'kr-tron', ten: 'Kính râm tròn gọng vàng KR02', gia: '225.000đ', cu: '250.000đ', giam: '-10%' },
        { img: 'kr-trong', ten: 'Kính râm gọng trong KR05', gia: '243.000đ', cu: '270.000đ', giam: '-10%' },
        { img: 'doi-moi', ten: 'Gọng mắt mèo đồi mồi GK21', gia: '251.000đ', cu: '279.000đ', giam: '-10%' },
        { img: 'browline', ten: 'Gọng browline nửa viền GK17', gia: '233.000đ', cu: '259.000đ', giam: '-10%' },
        { img: 'hop-den', ten: 'Hộp kính cứng chống móp', gia: '54.000đ', cu: '60.000đ', giam: '-10%' },
      ], d: 5200 },

    // Chăm sóc sau bán qua Zalo
    { k: 'zalo', gio: '19:30', ngay: 'T7 05/12/2026', chip: '2 ngày sau khi nhận · đã đeo kính mới', d: 1500 },
    { k: 'cap', e: 'Chăm sóc sau bán qua Zalo', t: 'Khách đã nhận kính: AI hỏi đeo quen chưa', s: 'Dặn cách giữ kính, mời nhắn shop chỉnh gọng miễn phí' },
    { k: 'zns', zns: {
        img: 'deo-cuoi', tieuDe: 'Chị Lan ơi, chị đeo kính mới quen chưa ạ?',
        noiDung: 'Kính Mắt Minh Quang cảm ơn chị đã nhận đơn **#MQ26127**. Chị lưu ý giúp em để kính bền đẹp nha:',
        dong: ['Tháo kính **bằng 2 tay**, không kéo 1 bên càng', 'Lau tròng bằng **khăn kèm theo**, không dùng giấy ăn', 'Gọng lỏng, lệch thì **nhắn shop chỉnh miễn phí**'],
        nut: 'Nhắn shop chỉnh gọng',
      }, d: 5000 },
    { k: 'cap', e: 'ZBS · Mã bán chạy', t: '1 tuần sau: gửi các mã bán chạy qua Zalo', s: 'Khách không cần trả lời' },
    { k: 'zstamp', gio: '19:30', ngay: 'T7 12/12/2026', chip: '1 tuần sau', d: 800 },
    { k: 'zns', zns: {
        banner: ['gk-den', 'doi-moi', 'kl05', 'browline'], nhan: 'TOP MÃ BÁN CHẠY TUẦN NÀY', mau: '#F97316',
        tieuDe: '🔥 Top mã bán chạy tuần này tại Kính Mắt Minh Quang',
        noiDung: '**Gọng tròn GK08**, **gọng mắt mèo GK21** và **gọng kim loại KL05** đang được khách chọn nhiều nhất tuần qua.',
        nut: 'Xem ngay',
      }, d: 4600 },
    { k: 'cap', e: 'ZBS · Kính râm đi chơi Tết', t: '1 tuần sau nữa: ưu đãi kính râm cho chuyến đi Tết', s: 'Kéo khách quay lại mua tiếp, không cần khách nhắn' },
    { k: 'zstamp', gio: '19:30', ngay: 'T7 19/12/2026', chip: '1 tuần sau', d: 800 },
    { k: 'zns', zns: {
        banner: ['kr-tron', 'kr-trong', 'kr-den', 'ke-kinh-ram'], nhan: 'KÍNH RÂM ĐI CHƠI TẾT',
        tieuDe: 'Hơn 80 mã kính râm giảm 15%',
        noiDung: '**Kính râm gọng tròn, gọng vuông, gọng trong** cho chuyến đi chơi Tết, cắt được tròng râm có độ. Giảm **15%** cho khách đã mua, miễn phí giao. Áp dụng đến hết 31/12/2026.',
        nut: 'Xem ưu đãi',
      }, d: 4800 },

    { k: 'tongket', d: 8500 },
    { k: 'outro', d: 5200 },
  ],
  // Slide tổng kết cuối video (theo slide "Chốt lại 5 ô" nhóm thương mại điện tử; bám đuổi = 5 tin trong 7 ngày)
  tongKet: { tieuDe: 'Quy trình Preny AI giúp', em: 'tăng tỷ lệ chốt đơn', cot: [
    { ten: 'Khách hàng', icon: 'users', dong: ['Data thô', 'Sự kiện', 'Ads', 'Giới thiệu', 'Tự tìm đến'] },
    { ten: 'AI Chatbot', icon: 'bot', dong: ['Phản hồi nhanh tức thì', 'Gửi đúng mã, gợi ý mã khác khi khách chưa ưng', 'Lấy độ, thông tin và chốt đơn'] },
    { ten: 'Bám đuổi', icon: 'bell', dong: ['Gửi 5 tin nhắn trong 7 ngày để bám đuổi khách hàng'] },
    { ten: 'Chốt đơn', icon: 'check', dong: ['Lên đơn', 'Gửi sự kiện mua hàng lên Facebook'] },
    { ten: 'Mua lại', icon: 'refresh', dong: ['Tự động gửi 1 tin nhắn mỗi tuần qua FB và Zalo', 'Mã bán chạy, giảm giá, mã mới về'] },
  ] },
  panels: {
    tag: { av: 'LP', ten: 'Phạm Ngọc Lan', sub: 'Messenger · bình luận quảng cáo Hơn 300 mã gọng kính',
      nhom: [['Thẻ từ hashtag bài quảng cáo', [['#gongkinh', 'qt hot'], ['#kinhcan', 'qt hot'], ['#matkinh', 'ng']]],
             ['Thẻ từ cuộc chat', [['#baogia', 'ht'], ['#KL03_TrongCan', 'qt']]]],
      im: 'Khách im từ 14:52, sau khi được xin SĐT, địa chỉ',
      rule: { lb: 'Bám đuổi theo thẻ #kinhcan', tieuDe: '3 tin ngắn về đúng mã KL03 và độ khách đã gửi',
              dong: [['15 phút', 'Đã giữ gọng KL03, ghi sẵn độ'], ['3 tiếng', 'Gửi ảnh gọng thật, khách đang đeo'], ['20 tiếng', 'Gửi SĐT trước 12h, tặng nước rửa kính']] },
      reply: 'Khách gửi tên, SĐT · dừng bám đuổi' },
    capi: { tieuDe: 'Gửi đơn hàng cho Facebook', event: 'Purchase', nhan: 'SỰ KIỆN MUA HÀNG', giaTri: '539.000đ', pk: 'Purchase · 539.000đ',
      dong: [['Đơn hàng', '#MQ26127 · gọng KL03 + tròng cận'], ['Nguồn khách', 'Bình luận quảng cáo Hơn 300 mã gọng → Messenger'], ['Giá trị', '539.000 VND'], ['Event ID', 'MQ26127-PURCHASE (chống trùng)']],
      ok: 'Facebook đã nhận sự kiện mua hàng' },
  },
  donHang: {
    ma: '#MQ26127', sp: 'Gọng KL03 + tròng cận chống ánh sáng xanh', bien: 'KL03 viền đen càng vàng · trái 2.0 · phải 2.25', img: 'kl03', gia: '539.000đ',
    nv: { ten: 'Nhân viên Thảo', av: 'NT' },
    ten: 'Phạm Ngọc Lan', sdt: '0907318264', dc: '45/12 Nguyễn Gia Trí, P. Thạnh Mỹ Tây, TP.HCM', gio: '11:06 · 02/12/2026',
  },
};
