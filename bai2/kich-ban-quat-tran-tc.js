/* Kịch bản video demo NGANG 16:9: QUẠT TRẦN (nhóm thương mại điện tử), làm 01/12/2026 theo yêu cầu
   "làm nhanh ngành lĩnh vực quạt trần, cần AI hỗ trợ tư vấn và chốt đơn TMĐT".
   Mạch tmdt (mẫu kính mắt / thú y): 1 cảnh. Quảng cáo quạt trần đèn 5 cánh → 2 bình luận (anh Đức hỏi phòng 20m² dùng loại nào,
   chị Hà hỏi trần thạch cao lắp được không) → trả lời "Mình check ib shop nha" → AI nhắn trước: giá + đúng ảnh quảng cáo + hỏi phòng nào, trần cao bao nhiêu
   → phòng khách 20m², trần 3m → AI tư vấn sải cánh 132cm theo bảng của shop, gửi danh sách 4 mẫu cùng cỡ
   → khách hỏi trần thạch cao, chọn cánh gỗ → AI: thợ kiểm tra trần, bắt móc treo vào sàn bê tông, không hứa lắp thẳng vào tấm thạch cao; hỏi lấy mấy bộ
   → 1 bộ + công lắp → xin SĐT + địa chỉ → im → gắn thẻ + bám đuổi 3 tin → SĐT thiếu 1 số → AI hỏi lại → tóm tắt đơn
   → Purchase → đơn tự động → nhân viên xác nhận → 5 sản phẩm giảm giá → Zalo 3 tin → tổng kết → logo.
   AI chỉ báo giá, gửi ảnh, tư vấn cỡ theo bảng của shop, hỏi số bộ, xin SĐT + địa chỉ. Không có tin báo giao hàng, không nhắc trước ngày lắp.
   Tên shop, mã, giá, khách, SĐT, địa chỉ là dữ liệu minh họa. Ảnh: Unsplash (ảnh thật, không có nhãn hiệu). */
window.VN_KB = {
  ten: 'Quạt trần video ngang',
  ketSub: 'Để AI tư vấn quạt trần và chốt đơn cho bạn',
  shop: { ten: 'Quạt Trần Gia Phát', av: 'GP', mau: '#15803D', sub: 'Thường trả lời ngay' },
  anh: {
    'phong-khach': '../assets/img/u/1762529716272-b316f61502e7_800x800.jpg',  // phòng khách có quạt trần đen (ảnh quảng cáo)
    'phong-khach-2': '../assets/img/u/1788396408394-b8e46d19272c_800x800.jpg', // phòng khách sáng có quạt trần
    'phong-khach-3': '../assets/img/u/1666001379694-4c823ec58810_800x800.jpg', // phòng khách sofa xám, quạt 5 cánh đèn
    'phong-ngu': '../assets/img/u/1718717621302-a359be21a111_800x800.jpg',    // phòng ngủ có quạt trần đen
    'phong-ngu-2': '../assets/img/u/1649083048819-3fcd37423f45_800x800.jpg',  // phòng ngủ trắng, quạt cánh gỗ có đèn
    'phong-trong': '../assets/img/u/1792630862015-bd24d208796d_800x800.jpg',  // phòng trống vừa lắp quạt
    'canh-go': '../assets/img/u/1758118680010-8dedc15a9542_800x800.jpg',      // QT52G quạt 5 cánh gỗ
    'canh-trang': '../assets/img/u/1677959098115-1aafeb9313c0_800x800.jpg',   // QT52T cánh trắng có đèn
    'la-co': '../assets/img/u/1587495480520-4ed6c3129a76_800x800.jpg',        // QT52L cánh lá cọ
    'co-dien': '../assets/img/u/1720204835658-ceb6c3e4df6d_800x800.jpg',      // QT52C cổ điển đèn chùm
    'kem-5-canh': '../assets/img/u/1609519479841-5fd3b2884e17_800x800.jpg',   // quạt 5 cánh màu kem
    'ba-canh': '../assets/img/u/1576503963299-fcd31822b523_800x800.jpg',      // quạt 3 cánh trắng
    'ba-canh-2': '../assets/img/u/1581153691064-8d0ec09725b9_800x800.jpg',    // quạt 3 cánh trắng cận cảnh
    'tam-canh': '../assets/img/u/1632394128474-b8c3dca00f83_800x800.jpg',     // quạt 8 cánh công suất lớn
    'den-led': '../assets/img/u/1646840299746-0be3a2604eb0_800x800.jpg',      // quạt có đèn LED tròn sáng
    'xa-go': '../assets/img/u/1706973320036-b5049d93b580_800x800.jpg',        // quạt trắng dưới xà gỗ
    'quan-cafe': '../assets/img/u/1720572782478-0d48f9778b89_800x800.jpg',    // quạt cánh gỗ trong quán
    'quat-dung': '../assets/img/u/1656428005715-74cbf05fdefb_800x800.jpg',    // quạt đứng viền đèn
    'tho-lap': '../assets/img/u/1788855745756-94fce2addc69_800x800.jpg',      // thợ trên thang lắp trên trần
    'tho-lap-2': '../assets/img/u/1788855865596-6507bff9fa8b_800x800.jpg',    // thợ chỉnh đèn trên trần
    'remote': '../assets/img/u/1761311984991-6da89c5e6740_800x800.jpg',       // tay cầm điều khiển từ xa
    'den-tha': '../assets/img/u/1540932239986-30128078f3c5_800x800.jpg',      // chùm đèn thả đồng
    'den-tha-don': '../assets/img/u/1565814329452-e1efa11c5b89_800x800.jpg',  // đèn thả đơn xám
  },
  beats: [
    { k: 'intro', d: 4200 },

    /* ================= BÌNH LUẬN QUẢNG CÁO → INBOX (cảnh duy nhất) ================= */
    { k: 'canh', nhan: 'Bình luận quảng cáo → Inbox', gio: '14:46' },
    { k: 'ad', ad: {
        img: 'phong-khach', nhan: 'MESSENGER', tieuDe: 'Quạt trần đèn 5 cánh · lắp đặt tận nhà', nut: 'Gửi tin nhắn',
        text: 'QUẠT TRẦN ĐÈN 5 CÁNH, ĐIỀU KHIỂN TỪ XA 🌀 Chạy êm, 6 tốc độ, đèn LED 3 màu. Có cánh gỗ, cánh trắng, cánh lá cọ, cổ điển. Giá chỉ từ 1.890K, thợ lắp tận nhà nội thành Hà Nội. #quattran #quattranden #nhadep',
      }, d: 1500 },
    { k: 'cap', e: 'Bình luận hỏi tư vấn', t: 'Khách hỏi phòng 20m² dùng loại nào', s: 'Một khách khác hỏi trần thạch cao lắp được không' },
    { k: 'cmt', i: 0, ten: 'Minh Đức', av: 'MĐ', text: 'Phòng 20m2 dùng loại nào shop?' },
    { k: 'cmt', i: 1, ten: 'Thu Hà', av: 'TH', text: 'Trần thạch cao lắp đc ko shop' },
    { k: 'cap', e: 'Trả lời cả 2 bình luận', t: 'Trả lời ngắn gọn, mời khách vào inbox', s: 'Tư vấn chi tiết trong tin nhắn riêng' },
    { k: 'rep', i: 0, text: 'Mình check ib shop nha 💬' },
    { k: 'rep', i: 1, text: 'Mình check ib shop nha 💬' },
    { k: 'ms', ref: { loai: 'cmt', img: 'phong-khach', dong1: 'Bạn đã bình luận về quảng cáo của Quạt Trần Gia Phát', dong2: '"Phòng 20m2 dùng loại nào shop?"' }, gio: '14:47' },
    { k: 'cap', e: 'AI nhắn trước', t: 'Inbox trước: báo giá, gửi đúng ảnh quảng cáo', s: 'Rồi hỏi lắp phòng nào, trần cao bao nhiêu' },
    { k: 'ai', text: 'Dạ chào anh Đức, quạt trần đèn 5 cánh bên em giá chỉ từ **1.890.000đ**, có 4 kiểu: **cánh gỗ, cánh trắng, lá cọ, cổ điển** ạ.' },
    { k: 'ai', img: 'phong-khach' },
    { k: 'ai', text: 'Anh lắp ở **phòng nào**, trần nhà mình **cao khoảng mấy mét** để em gửi đúng cỡ quạt ạ?' },
    { k: 'cap', e: 'Tư vấn đúng cỡ', t: 'Phòng 20m², trần 3m: AI gợi ý sải cánh theo bảng của shop', s: 'Gửi danh sách 4 mẫu cùng cỡ: ảnh, mã, giá' },
    { k: 'kh', text: 'phòng khách 20m2, trần cao 3m' },
    { k: 'ai', text: 'Dạ phòng khoảng 20m², trần 3m thì bên em hay lắp **sải cánh 132cm**, ty treo 30cm để cánh cách sàn khoảng **2,5m** ạ. Cỡ này bên em có mấy mẫu:' },
    { k: 'ai', menu: { tieuDe: '🌀 Sải cánh 132cm · phòng 18–25m²', mon: [
        { img: 'canh-go', ten: 'QT52G · Cánh gỗ, đèn LED', gia: '2.290.000đ' },
        { img: 'canh-trang', ten: 'QT52T · Cánh trắng hiện đại', gia: '1.890.000đ' },
        { img: 'la-co', ten: 'QT52L · Cánh lá cọ', gia: '2.650.000đ' },
        { img: 'co-dien', ten: 'QT52C · Cổ điển đèn chùm', gia: '2.450.000đ' },
      ] }, d: 3400 },
    { k: 'cap', e: 'Không hứa bừa', t: 'Trần thạch cao: thợ kiểm tra trần trước khi lắp', s: 'AI không hứa lắp thẳng vào tấm thạch cao' },
    { k: 'kh', text: 'nhà a trần thạch cao lắp đc ko e. a thích mẫu cánh gỗ' },
    { k: 'ai', text: 'Dạ được ạ. Trần thạch cao thì thợ bên em **kiểm tra trần trước**, bắt móc treo vào **sàn bê tông phía trên**, em không hứa lắp thẳng vào tấm thạch cao ạ. Mẫu **QT52G cánh gỗ** giá **2.290.000đ**, kèm điều khiển từ xa, công lắp nội thành **150.000đ**. Anh lấy **mấy bộ** ạ?' },
    { k: 'kh', text: '1 bộ thôi e' },
    { k: 'ai', text: 'Dạ em ghi cho anh:\n– 1 quạt trần QT52G cánh gỗ, đèn LED: 2.290.000đ\n– Công lắp nội thành: 150.000đ\nTổng **2.440.000đ**. Anh gửi em **SĐT và địa chỉ** để em lên đơn, hẹn thợ tới lắp nha.', d: 3200 },

    // Khách im sau khi được xin SĐT, địa chỉ → màn hình phụ: gắn thẻ (3 hashtag quảng cáo + thẻ từ cuộc chat), bám đuổi 3 tin
    { k: 'seen', d: 1200 },
    { k: 'cap', e: 'Khách im', t: 'Chưa gửi SĐT: Preny tự gắn thẻ khách', s: 'Hashtag của bài quảng cáo thành thẻ của khách' },
    { k: 'panel', v: 'tag', d: 900 },
    { k: 'p', a: 'tag1', d: 450 }, { k: 'p', a: 'tag2', d: 450 }, { k: 'p', a: 'tag3', d: 750 }, { k: 'p', a: 'tag4', d: 650 }, { k: 'p', a: 'tag5', d: 900 },
    { k: 'p', a: 'im', d: 1300 },
    { k: 'p', a: 'rule', d: 2600 },
    { k: 'cap', e: 'Bám đuổi theo thẻ', t: '3 tin ngắn: 15 phút, 3 tiếng, 20 tiếng', s: 'Chỉ nói về đúng mẫu QT52G khách đã chọn' },
    { k: 'time', nhan: '15 phút sau', gio: '15:08', ngay: 'T3 01/12/2026', d: 700 },
    { k: 'ai', text: 'Anh Đức ơi, em giữ cho anh **1 bộ QT52G cánh gỗ** rồi ạ. Anh gửi em SĐT, địa chỉ để em xếp lịch thợ tới kiểm tra trần, lắp luôn nha 😊' },
    { k: 'p', a: 'r1', d: 900 },
    { k: 'time', nhan: '3 tiếng sau', gio: '17:53', ngay: 'T3 01/12/2026', d: 700 },
    { k: 'ai', text: 'Em gửi anh ảnh mẫu QT52G và thợ bên em lắp thực tế nha 🌀 Quạt có điều khiển từ xa, **6 tốc độ, hẹn giờ tắt**, đèn LED đổi 3 màu ạ.' },
    { k: 'ai', imgs: ['canh-go', 'tho-lap', 'remote'] },
    { k: 'p', a: 'r2', d: 900 },
    { k: 'time', nhan: '20 tiếng sau', gio: '10:53', ngay: 'T4 02/12/2026', d: 700 },
    { k: 'ai', text: 'Anh gửi **SĐT và địa chỉ** trước 12h hôm nay là thợ lắp cho anh sáng mai, **miễn phí công lắp 150.000đ** ạ 🎁' },
    { k: 'p', a: 'r3', d: 1000 },
    { k: 'cap', e: 'Khách quay lại', t: 'Sau tin thứ 3, khách gửi SĐT và địa chỉ', s: 'AI kiểm tra thông tin trước khi lên đơn' },
    { k: 'kh', text: 'Đức, 091255620. số 18 ngõ 72 Tôn Thất Tùng, Kim Liên, HN' },
    { k: 'p', a: 'reply', d: 1600 },
    { k: 'panel', v: null, d: 500 },
    { k: 'cap', e: 'Kiểm tra dữ liệu', t: 'SĐT mới có 9 số: AI hỏi lại trước khi lên đơn' },
    { k: 'ai', text: 'Dạ SĐT anh gửi mới có **9 số**, anh kiểm tra lại giúp em để thợ gọi trước khi tới nha 😊' },
    { k: 'kh', text: 'à 0912556204 nhé' },
    { k: 'cap', e: 'Chốt đơn', t: 'Tự tổng hợp đơn: mẫu quạt, lịch lắp, ưu đãi, SĐT, địa chỉ' },
    { k: 'ai', text: 'Dạ anh kiểm tra lại đơn giúp em nha:\n– 1 quạt trần QT52G cánh gỗ, đèn LED, điều khiển từ xa\n– Công lắp: **miễn phí** (thợ kiểm tra trần thạch cao trước khi lắp)\n– Tổng: **2.290.000đ**\n– Lịch lắp: sáng T5 03/12\n– Người nhận: Minh Đức · 0912556204\n– Số 18 ngõ 72 Tôn Thất Tùng, P. Kim Liên, Hà Nội\nAnh xác nhận giúp em đơn này nha.', nut: 'Quản lý đơn hàng', d: 3400 },
    { k: 'cap', e: 'Xong', t: 'Khách chỉ cần nói "Ok"' },
    { k: 'kh', text: 'Ok e' },
    { k: 'ai', text: 'Dạ em lên đơn, sáng mai thợ bên em gọi anh trước khi tới lắp ạ 🌀', d: 1300 },

    // Chốt đơn → màn hình phụ: gửi đơn hàng cho Facebook → đơn tự động → nhân viên xác nhận
    { k: 'cap', e: 'Gửi đơn về Facebook', t: 'Sự kiện mua hàng gửi ngay lên Facebook', s: 'Quảng cáo tối ưu theo đơn thật' },
    { k: 'panel', v: 'capi', d: 900 },
    { k: 'p', a: 'flow', d: 1500 }, { k: 'p', a: 'event', d: 1300 }, { k: 'p', a: 'ok', d: 2200 },
    { k: 'cap', e: 'Đơn hàng tự động', t: 'Đơn tự lên trên Preny, ghi sẵn mẫu quạt và lịch lắp. Shop chỉ việc cử thợ.' },
    { k: 'panel', v: 'don', d: 900 },
    { k: 'p', a: 'f1', d: 550 }, { k: 'p', a: 'f2', d: 550 }, { k: 'p', a: 'f3', d: 550 }, { k: 'p', a: 'f4', d: 550 },
    { k: 'p', a: 'cho', d: 900 },
    { k: 'cap', e: 'Nhân viên xác nhận', t: 'Báo nhân viên: bấm 1 lần là đơn lên', s: 'Người thật kiểm tra lại trước khi cử thợ' },
    { k: 'p', a: 'nv', d: 1700 }, { k: 'p', a: 'bam', d: 1100 },
    { k: 'p', a: 'xn', d: 3000 },
    { k: 'panel', v: null, d: 500 },

    // Mua xong: tin cảm ơn kèm 5 sản phẩm đang giảm giá
    { k: 'cap', e: 'Bán thêm sau mua', t: 'Cảm ơn khách, gửi kèm 5 sản phẩm đang giảm giá', s: 'Khách bấm "Mua ngay" ngay trong Messenger' },
    { k: 'ai', text: 'Dạ cảm ơn anh Đức nha 💛 Đơn đã được xác nhận, thợ lắp sáng mai. Shop đang giảm giá mấy món khách hay lấy thêm, anh xem thử nha:' },
    { k: 'car', sp: [
        { img: 'ba-canh', ten: 'Quạt trần 3 cánh phòng ngủ QT42T', gia: '1.521.000đ', cu: '1.690.000đ', giam: '-10%' },
        { img: 'den-tha', ten: 'Chùm đèn thả bàn ăn 3 bóng', gia: '1.080.000đ', cu: '1.200.000đ', giam: '-10%' },
        { img: 'den-tha-don', ten: 'Đèn thả đơn chao xám', gia: '405.000đ', cu: '450.000đ', giam: '-10%' },
        { img: 'quat-dung', ten: 'Quạt đứng điều khiển từ xa', gia: '981.000đ', cu: '1.090.000đ', giam: '-10%' },
        { img: 'remote', ten: 'Điều khiển quạt trần dự phòng', gia: '225.000đ', cu: '250.000đ', giam: '-10%' },
      ], d: 5200 },

    // Chăm sóc sau bán qua Zalo
    { k: 'zalo', gio: '19:30', ngay: 'T7 05/12/2026', chip: '2 ngày sau khi lắp · quạt đã chạy', d: 1500 },
    { k: 'cap', e: 'Chăm sóc sau bán qua Zalo', t: 'Quạt đã lắp: AI hỏi quạt chạy êm chưa', s: 'Dặn cách dùng, mời nhắn thợ trong tin Zalo OA' },
    { k: 'zns', zns: {
        img: 'phong-khach-3', tieuDe: 'Anh Đức ơi, quạt nhà mình chạy êm chưa ạ?',
        noiDung: 'Quạt Trần Gia Phát cảm ơn anh đã lắp đơn **#GP26127**. Anh lưu ý giúp em để quạt bền nha:',
        dong: ['**Tắt quạt** trước khi lau cánh, lau bằng khăn ẩm 1–2 tháng/lần', 'Mùa lạnh bấm **đảo chiều** trên điều khiển', 'Quạt rung, kêu thì **nhắn thợ**, bên em tới siết lại miễn phí trong 12 tháng'],
        nut: 'Nhắn thợ kỹ thuật',
      }, d: 5000 },
    { k: 'cap', e: 'ZBS · Mẫu bán chạy', t: '1 tuần sau: gửi mẫu quạt bán chạy qua Zalo', s: 'Khách không cần trả lời' },
    { k: 'zstamp', gio: '19:30', ngay: 'T7 12/12/2026', chip: '1 tuần sau', d: 800 },
    { k: 'zns', zns: {
        banner: ['canh-go', 'la-co', 'canh-trang', 'den-led'], nhan: 'TOP BÁN CHẠY TUẦN NÀY', mau: '#F97316',
        tieuDe: '🔥 Top quạt trần bán chạy tuần này tại Gia Phát',
        noiDung: '**Quạt cánh gỗ QT52G**, **quạt lá cọ QT52L** và **quạt 3 cánh phòng ngủ QT42T** đang được khách chọn nhiều nhất tuần qua.',
        nut: 'Xem ngay',
      }, d: 4600 },
    { k: 'cap', e: 'ZBS · Đèn trang trí Tết', t: '1 tuần sau nữa: ưu đãi đèn trang trí đón Tết', s: 'Kéo khách quay lại mua tiếp, không cần khách nhắn' },
    { k: 'zstamp', gio: '19:30', ngay: 'T7 19/12/2026', chip: '1 tuần sau', d: 800 },
    { k: 'zns', zns: {
        banner: ['den-tha', 'den-tha-don', 'phong-khach-2', 'phong-ngu'], nhan: 'ĐÈN TRANG TRÍ ĐÓN TẾT',
        tieuDe: 'Đèn thả, đèn chùm giảm 15%',
        noiDung: '**Đèn thả bàn ăn, đèn chùm phòng khách** làm mới nhà đón Tết. Giảm **15%** cho khách đã mua, thợ lắp tận nhà nội thành. Áp dụng đến hết 31/12/2026.',
        nut: 'Xem ưu đãi',
      }, d: 4800 },

    { k: 'tongket', d: 8500 },
    { k: 'outro', d: 5200 },
  ],
  // Slide tổng kết cuối video (theo slide "Chốt lại 5 ô" nhóm thương mại điện tử; bám đuổi = 5 tin trong 7 ngày)
  tongKet: { tieuDe: 'Quy trình Preny AI giúp', em: 'tăng tỷ lệ chốt đơn', cot: [
    { ten: 'Khách hàng', icon: 'users', dong: ['Data thô', 'Sự kiện', 'Ads', 'Giới thiệu', 'Tự tìm đến'] },
    { ten: 'AI Chatbot', icon: 'bot', dong: ['Phản hồi nhanh tức thì', 'Hỏi phòng, trần, gợi ý đúng cỡ quạt', 'Lấy thông tin và chốt đơn'] },
    { ten: 'Bám đuổi', icon: 'bell', dong: ['Gửi 5 tin nhắn trong 7 ngày để bám đuổi khách hàng'] },
    { ten: 'Chốt đơn', icon: 'check', dong: ['Lên đơn', 'Gửi sự kiện mua hàng lên Facebook'] },
    { ten: 'Mua lại', icon: 'refresh', dong: ['Tự động gửi 1 tin nhắn mỗi tuần qua FB và Zalo', 'Sản phẩm bán chạy, giảm giá, sản phẩm mới'] },
  ] },
  panels: {
    tag: { av: 'MĐ', ten: 'Minh Đức', sub: 'Messenger · bình luận quảng cáo Quạt trần đèn 5 cánh',
      nhom: [['Thẻ từ hashtag bài quảng cáo', [['#quattran', 'qt hot'], ['#quattranden', 'qt hot'], ['#nhadep', 'ng']]],
             ['Thẻ từ cuộc chat', [['#baogia', 'ht'], ['#QT52G_TranThachCao', 'qt']]]],
      im: 'Khách im từ 14:53, sau khi được xin SĐT, địa chỉ',
      rule: { lb: 'Bám đuổi theo thẻ #quattran', tieuDe: '3 tin ngắn về đúng mẫu QT52G khách đã chọn',
              dong: [['15 phút', 'Đã giữ 1 bộ QT52G cánh gỗ'], ['3 tiếng', 'Gửi ảnh quạt, thợ lắp, điều khiển'], ['20 tiếng', 'Gửi SĐT trước 12h, miễn phí công lắp']] },
      reply: 'Khách gửi SĐT, địa chỉ · dừng bám đuổi' },
    capi: { tieuDe: 'Gửi đơn hàng cho Facebook', event: 'Purchase', nhan: 'SỰ KIỆN MUA HÀNG', giaTri: '2.290.000đ', pk: 'Purchase · 2.290.000đ',
      dong: [['Đơn hàng', '#GP26127 · quạt trần QT52G cánh gỗ'], ['Nguồn khách', 'Bình luận quảng cáo Quạt trần đèn 5 cánh → Messenger'], ['Giá trị', '2.290.000 VND'], ['Event ID', 'GP26127-PURCHASE (chống trùng)']],
      ok: 'Facebook đã nhận sự kiện mua hàng' },
  },
  donHang: {
    ma: '#GP26127', sp: 'Quạt trần QT52G cánh gỗ, đèn LED', bien: '1 bộ · sải cánh 132cm · lắp sáng T5 03/12', img: 'canh-go', gia: '2.290.000đ',
    nv: { ten: 'Nhân viên Long', av: 'NL' },
    ten: 'Minh Đức', sdt: '0912556204', dc: 'Số 18 ngõ 72 Tôn Thất Tùng, P. Kim Liên, Hà Nội', gio: '11:07 · 02/12/2026',
  },
};
