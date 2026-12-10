/* Bài 2 (video demo ngang tự chạy): ĐÔNG TRÙNG HẠ THẢO (fanpage chạy quảng cáo), nhóm thương mại điện tử.
   Làm 10/12/2026 theo yêu cầu "kinh doanh đông trùng hạ thảo có page đang chạy quảng cáo". Giá là minh họa, khớp bài 1 (demo/kich-ban/dong-trung-ha-thao-tc.js).
   - 1 cảnh duy nhất: bài quảng cáo đông trùng sấy thăng hoa hũ 10g, 2 khách bình luận (giá hũ, có loại tươi không)
     → trả lời cả 2 "Mình check ib shop nha" → AI nhắn inbox trước: báo giá 2 mức, gửi đúng ảnh quảng cáo, hỏi lấy mấy hũ
     → khách mua biếu mẹ đang uống thuốc huyết áp, hỏi pha sao → AI nói là thực phẩm không phải thuốc, nhắc hỏi bác sĩ, chỉ cách pha
     → khách lấy combo 3 hũ → AI xin SĐT + địa chỉ → khách im → gắn thẻ → bám đuổi 3 tin 15 phút, 3 tiếng, 20 tiếng
     → khách gửi SĐT thiếu số, AI hỏi lại → tóm tắt đơn → Purchase lên Facebook → đơn tự động, nhân viên xác nhận → cảm ơn + 5 sản phẩm giảm giá
     → Zalo: hỏi thăm + nhắc cách pha, bán chạy, hộp quà Tết → tổng kết → logo.
   - Theo quy tắc 25/11/2026: AI chỉ báo giá, gửi ảnh, hỏi số lượng, xin SĐT + địa chỉ. Không nói chữa bệnh.
   - Tên shop (Đông Trùng Mộc Tâm), khách, SĐT, địa chỉ: minh họa. Ảnh Unsplash + ảnh CC0, dùng chung với bài 1. */
window.VN_KB = {
  ten: 'Đông trùng hạ thảo video ngang',
  ketSub: 'Để AI trả lời quảng cáo, báo giá và chốt đơn đông trùng hạ thảo cho shop của bạn',
  shop: { ten: 'Đông Trùng Mộc Tâm', av: 'MT', mau: '#C2410C', sub: 'Thường trả lời ngay' },
  anh: {
    'kho': '../assets/img/u/1630623093190-166d69e55f41_800x800.jpg',
    'kho-2': '../assets/img/u/wm-dong-trung-kho-1_800x800.jpg',
    'kho-3': '../assets/img/u/wm-dong-trung-kho-2_800x800.jpg',
    'tuoi': '../assets/img/u/1791408842453-892cd589c5cb_800x800.jpg',
    'tuoi-2': '../assets/img/u/wm-dong-trung-tuoi_800x800.jpg',
    'tra': '../assets/img/u/1617191880520-c6a69e04fa75_800x800.jpg',
    'am-tra': '../assets/img/u/1596379911863-cb84943764f6_800x800.jpg',
    'tra-tui': '../assets/img/u/1585849835129-0c1e392d0f0d_800x800.jpg',
    'ky-tu': '../assets/img/u/1683264037769-305f7eea6e37_800x800.jpg',
    'tao-do': '../assets/img/u/1652419536137-8a79e30e4600_800x800.jpg',
    'mat-ong': '../assets/img/u/1622448559300-6df8495a1574_800x800.jpg',
    'sam-cu': '../assets/img/u/1630623092021-5033ec198e4e_800x800.jpg',
    'sam-lat': '../assets/img/u/1699415513957-b39988293583_800x800.jpg',
    'ong-ba': '../assets/img/u/1758691031152-2a727e97e6b6_800x800.jpg',
    'tay-me': '../assets/img/u/1525336778665-96f9a12c5c4f_800x800.jpg',
    'canh': '../assets/img/u/1652088079703-38f4a8d6b981_800x800.jpg',
    'hat-say': '../assets/img/u/1654600870472-7c4afe2f70e1_800x800.jpg',
    'ly-tra': '../assets/img/u/1605724841466-4b59296daf23_800x800.jpg',
    'hop-qua': '../assets/img/u/1704727591509-14afa99f3410_800x800.jpg',
  },
  beats: [
    { k: 'intro', d: 4200 },

    /* ================= BÌNH LUẬN QUẢNG CÁO → INBOX (cảnh duy nhất) ================= */
    { k: 'canh', nhan: 'Bình luận quảng cáo → Inbox', gio: '13:40' },
    { k: 'ad', ad: {
        img: 'kho', nhan: 'MESSENGER', tieuDe: 'Đông trùng hạ thảo sấy thăng hoa', nut: 'Gửi tin nhắn',
        text: 'ĐÔNG TRÙNG HẠ THẢO SẤY THĂNG HOA 🍂 Sợi vàng cam, nuôi trồng tại trại. 1 hũ 10g 290K, combo 3 hũ 790K, tặng hộp quà, miễn phí ship toàn quốc. Thực phẩm này không phải là thuốc. #dongtrunghathao #quabieubame #dongtrungkho',
      }, d: 1500 },
    { k: 'cap', e: 'Quảng cáo ra bình luận', t: 'Khách hỏi giá ngay dưới bài quảng cáo', s: 'Shop có nhiều loại đông trùng, AI biết giá từng loại' },
    { k: 'cmt', i: 0, ten: 'Thu Lan', av: 'TL', text: 'Hũ này giá sao shop?' },
    { k: 'cmt', i: 1, ten: 'Quang Huy', av: 'QH', text: 'Có loại tươi không shop?' },
    { k: 'cap', e: 'Trả lời cả 2 bình luận', t: 'Trả lời ngắn gọn, mời khách vào inbox', s: 'Báo giá chi tiết trong tin nhắn riêng' },
    { k: 'rep', i: 0, text: 'Mình check ib shop nha 💬' },
    { k: 'rep', i: 1, text: 'Mình check ib shop nha 💬' },
    { k: 'ms', ref: { loai: 'cmt', img: 'kho', dong1: 'Bạn đã bình luận về quảng cáo của Đông Trùng Mộc Tâm', dong2: '"Hũ này giá sao shop?"' }, gio: '13:41' },
    { k: 'cap', e: 'AI nhắn trước', t: 'Inbox trước: báo giá, gửi đúng ảnh quảng cáo', s: 'Rồi hỏi khách lấy mấy hũ' },
    { k: 'ai', text: 'Dạ chào chị Lan, đông trùng hạ thảo sấy thăng hoa hũ 10g bên em: **1 hũ 290.000đ**, **combo 3 hũ 790.000đ**, tặng hộp quà, miễn phí ship ạ.' },
    { k: 'ai', img: 'kho' },
    { k: 'ai', text: 'Chị muốn lấy **mấy hũ** ạ?' },
    { k: 'cap', e: 'Khách hỏi thêm', t: 'Khách hỏi mẹ đang uống thuốc dùng được không', s: 'AI nói đúng: là thực phẩm, không phải thuốc' },
    { k: 'kh', text: 'c mua biếu mẹ, mẹ đang uống thuốc huyết áp dùng đc ko e? pha sao' },
    { k: 'ai', text: 'Dạ đông trùng là **thực phẩm, không phải thuốc**, mẹ đang uống thuốc thì chị **hỏi bác sĩ trước** giúp em nha. Cách pha: mỗi lần **5–7 sợi hãm nước nóng 10–15 phút**, uống nước ăn luôn sợi ạ.' },
    { k: 'ai', imgs: ['kho-2', 'tra', 'tay-me'] },
    { k: 'cap', e: 'Khách chọn số lượng', t: 'Khách tự nói lấy mấy hũ', s: 'AI ghi đúng số hũ khách đặt' },
    { k: 'kh', text: 'để c hỏi bs. lấy c combo 3 hũ nha' },
    { k: 'cap', e: 'Xin thông tin lên đơn', t: 'Có số lượng: AI xin SĐT, địa chỉ' },
    { k: 'ai', text: 'Dạ em ghi **combo 3 hũ đông trùng sấy thăng hoa**, **790.000đ**, tặng hộp quà, miễn phí ship ạ. Chị gửi em **SĐT và địa chỉ** để em lên đơn nha.' },

    // Khách im sau khi được xin SĐT, địa chỉ → màn hình phụ: gắn thẻ (3 hashtag quảng cáo + thẻ từ cuộc chat), bám đuổi 3 tin
    { k: 'seen', d: 1200 },
    { k: 'cap', e: 'Khách im', t: 'Chưa gửi SĐT: Preny tự gắn thẻ khách', s: 'Hashtag của bài quảng cáo thành thẻ của khách' },
    { k: 'panel', v: 'tag', d: 900 },
    { k: 'p', a: 'tag1', d: 450 }, { k: 'p', a: 'tag2', d: 450 }, { k: 'p', a: 'tag3', d: 750 }, { k: 'p', a: 'tag4', d: 650 }, { k: 'p', a: 'tag5', d: 900 },
    { k: 'p', a: 'im', d: 1300 },
    { k: 'p', a: 'rule', d: 2600 },
    { k: 'cap', e: 'Bám đuổi theo thẻ', t: '3 tin ngắn: 15 phút, 3 tiếng, 20 tiếng', s: 'Chỉ nói về đúng loại khách đã chọn' },
    { k: 'time', nhan: '15 phút sau', gio: '14:00', ngay: 'T6 11/12/2026', d: 700 },
    { k: 'ai', text: 'Chị Lan ơi, em giữ cho chị **combo 3 hũ đông trùng** kèm hộp quà rồi ạ. Chị gửi em SĐT, địa chỉ để em đóng hàng gửi chị luôn nha 🍂' },
    { k: 'p', a: 'r1', d: 900 },
    { k: 'time', nhan: '3 tiếng sau', gio: '16:45', ngay: 'T6 11/12/2026', d: 700 },
    { k: 'ai', text: 'Em gửi chị ảnh thật mẻ đông trùng bên em vừa thu và sấy tuần này nha, sợi khô giòn, giữ màu vàng cam tự nhiên ạ 🍂' },
    { k: 'ai', imgs: ['tuoi', 'kho-3', 'tuoi-2'] },
    { k: 'p', a: 'r2', d: 900 },
    { k: 'time', nhan: '20 tiếng sau', gio: '09:45', ngay: 'T7 12/12/2026', d: 700 },
    { k: 'ai', text: 'Chị chỉ cần gửi **SĐT và địa chỉ** trước 12h là em gói hộp quà, gửi hàng trong hôm nay cho mẹ ạ 🎁' },
    { k: 'p', a: 'r3', d: 1000 },
    { k: 'cap', e: 'Khách quay lại', t: 'Sau tin thứ 3, khách gửi SĐT, địa chỉ', s: 'AI kiểm tra thông tin trước khi lên đơn' },
    { k: 'kh', text: 'Lan 098734261, 32 nguyễn trãi thanh xuân hà nội' },
    { k: 'p', a: 'reply', d: 1600 },
    { k: 'panel', v: null, d: 500 },
    { k: 'cap', e: 'Kiểm tra dữ liệu', t: 'SĐT thiếu 1 số: AI hỏi lại trước khi lên đơn' },
    { k: 'ai', text: 'Dạ SĐT chị gửi mới có **9 số**, chị kiểm tra lại giúp em để shipper gọi được nha 😊' },
    { k: 'kh', text: 'à 0987342615 e' },
    { k: 'cap', e: 'Chốt đơn', t: 'Tự tổng hợp đơn: sản phẩm, SĐT, địa chỉ' },
    { k: 'ai', text: 'Dạ chị kiểm tra lại đơn giúp em nha:\n– Combo 3 hũ đông trùng hạ thảo sấy thăng hoa 10g\n– Tặng hộp quà\n– Tổng: **790.000đ** (miễn phí ship)\n– Người nhận: Lan · 0987342615\n– 32 Nguyễn Trãi, P. Thanh Xuân, Hà Nội\nChị xác nhận giúp em đơn này nha.', nut: 'Quản lý đơn hàng', d: 3400 },
    { k: 'cap', e: 'Xong', t: 'Khách chỉ cần nói "Ok e"' },
    { k: 'kh', text: 'Ok e' },
    { k: 'ai', text: 'Dạ em lên đơn, gửi hàng cho chị trong hôm nay nha 🍂', d: 1300 },

    // Chốt đơn → màn hình phụ: gửi đơn hàng cho Facebook → đơn tự động → nhân viên xác nhận
    { k: 'cap', e: 'Gửi đơn về Facebook', t: 'Sự kiện mua hàng gửi ngay lên Facebook', s: 'Quảng cáo tối ưu theo đơn thật, tìm đúng người mua' },
    { k: 'panel', v: 'capi', d: 900 },
    { k: 'p', a: 'flow', d: 1500 }, { k: 'p', a: 'event', d: 1300 }, { k: 'p', a: 'ok', d: 2200 },
    { k: 'cap', e: 'Đơn hàng tự động', t: 'Đơn tự lên trên Preny. Shop chỉ việc đóng hàng.' },
    { k: 'panel', v: 'don', d: 900 },
    { k: 'p', a: 'f1', d: 550 }, { k: 'p', a: 'f2', d: 550 }, { k: 'p', a: 'f3', d: 550 }, { k: 'p', a: 'f4', d: 550 },
    { k: 'p', a: 'cho', d: 900 },
    { k: 'cap', e: 'Nhân viên xác nhận', t: 'Báo nhân viên: bấm 1 lần là đơn lên', s: 'Người thật kiểm tra lại trước khi gửi' },
    { k: 'p', a: 'nv', d: 1700 }, { k: 'p', a: 'bam', d: 1100 },
    { k: 'p', a: 'xn', d: 3000 },
    { k: 'panel', v: null, d: 500 },

    // Mua xong: tin cảm ơn kèm 5 sản phẩm đang giảm giá
    { k: 'cap', e: 'Bán thêm sau mua', t: 'Cảm ơn khách, gửi kèm 5 sản phẩm đang giảm giá', s: 'Khách bấm "Mua ngay" ngay trong Messenger' },
    { k: 'ai', text: 'Dạ cảm ơn chị Lan nha 🍂 Đơn đã được xác nhận, shop gửi hàng trong hôm nay. Bên em đang giảm giá mấy món khách hay lấy kèm, chị xem thử nha:' },
    { k: 'car', sp: [
        { img: 'tuoi', ten: 'Đông trùng tươi hộp 100g', gia: '315.000đ', cu: '350.000đ', giam: '-10%' },
        { img: 'tra-tui', ten: 'Trà đông trùng túi lọc', gia: '162.000đ', cu: '180.000đ', giam: '-10%' },
        { img: 'mat-ong', ten: 'Mật ong đông trùng 250ml', gia: '225.000đ', cu: '250.000đ', giam: '-10%' },
        { img: 'tao-do', ten: 'Set táo đỏ, kỷ tử 500g', gia: '144.000đ', cu: '160.000đ', giam: '-10%' },
        { img: 'sam-lat', ten: 'Sâm lát sấy 50g', gia: '288.000đ', cu: '320.000đ', giam: '-10%' },
      ], d: 5200 },

    // Chăm sóc sau bán qua Zalo
    { k: 'zalo', gio: '19:30', ngay: 'T4 16/12/2026', chip: '2 ngày sau khi khách nhận hàng', d: 1500 },
    { k: 'cap', e: 'Chăm sóc sau bán qua Zalo', t: 'Khách nhận hàng: AI hỏi dùng thấy sao', s: 'Nhắc cách pha, xin đánh giá trong tin Zalo OA' },
    { k: 'zns', zns: {
        img: 'ly-tra', tieuDe: 'Chị Lan ơi, mẹ dùng đông trùng thấy sao ạ?',
        noiDung: 'Đông Trùng Mộc Tâm cảm ơn chị đã nhận đơn **#MT26142** (combo 3 hũ). Mỗi lần chị lấy **5–7 sợi hãm nước nóng 10–15 phút**, đậy kín hũ, để nơi khô mát nha chị!',
        nut: 'Đánh giá sản phẩm',
      }, d: 4200 },
    { k: 'cap', e: 'ZBS · Sản phẩm bán chạy', t: '1 tuần sau: gửi sản phẩm bán chạy qua Zalo', s: 'Khách không cần trả lời' },
    { k: 'zstamp', gio: '19:30', ngay: 'T4 23/12/2026', chip: '1 tuần sau', d: 800 },
    { k: 'zns', zns: {
        banner: ['tuoi', 'mat-ong', 'tao-do', 'tra-tui'], nhan: 'TOP BÁN CHẠY TUẦN NÀY', mau: '#16A34A',
        tieuDe: '🔥 Top bán chạy tuần này tại Mộc Tâm',
        noiDung: '**Đông trùng tươi**, **mật ong đông trùng** và **set táo đỏ, kỷ tử** đang được khách chọn nhiều nhất tuần qua.',
        nut: 'Xem ngay',
      }, d: 4600 },
    { k: 'cap', e: 'ZBS · Quà Tết', t: '1 tuần sau nữa: gợi ý hộp quà Tết biếu ba mẹ', s: 'Kéo khách quay lại mua tiếp, không cần khách nhắn' },
    { k: 'zstamp', gio: '19:30', ngay: 'T4 30/12/2026', chip: '1 tuần sau', d: 800 },
    { k: 'zns', zns: {
        banner: ['hop-qua', 'sam-cu', 'am-tra', 'ong-ba'], nhan: 'QUÀ TẾT 2027',
        tieuDe: 'Hộp quà Tết đông trùng biếu ba mẹ',
        noiDung: 'Hộp quà đông trùng kèm **thiệp viết tay**. Khách cũ đặt trước giảm **10%**, áp dụng đến hết 15/01/2027.',
        nut: 'Xem sản phẩm',
      }, d: 4800 },

    { k: 'tongket', d: 8500 },
    { k: 'outro', d: 5200 },
  ],
  // Slide tổng kết cuối video (theo slide "Chốt lại 5 ô" nhóm thương mại điện tử; bám đuổi = 5 tin trong 7 ngày)
  tongKet: { tieuDe: 'Quy trình Preny AI giúp', em: 'tăng tỷ lệ chốt đơn', cot: [
    { ten: 'Khách hàng', icon: 'users', dong: ['Data thô', 'Sự kiện', 'Ads', 'Giới thiệu', 'Tự tìm đến'] },
    { ten: 'AI Chatbot', icon: 'bot', dong: ['Phản hồi nhanh tức thì', 'Kêu gọi khách hàng mua hàng', 'Lấy thông tin và chốt đơn'] },
    { ten: 'Bám đuổi', icon: 'bell', dong: ['Gửi 5 tin nhắn trong 7 ngày để bám đuổi khách hàng'] },
    { ten: 'Chốt đơn', icon: 'check', dong: ['Lên đơn', 'Gửi sự kiện mua hàng lên Facebook'] },
    { ten: 'Mua lại', icon: 'refresh', dong: ['Tự động gửi 1 tin nhắn mỗi tuần qua FB và Zalo', 'Sản phẩm bán chạy, giảm giá, sản phẩm mới'] },
  ] },
  panels: {
    tag: { av: 'TL', ten: 'Nguyễn Thu Lan', sub: 'Messenger · bình luận quảng cáo Đông trùng hạ thảo',
      nhom: [['Thẻ từ hashtag bài quảng cáo', [['#dongtrunghathao', 'qt hot'], ['#quabieubame', 'qt hot'], ['#dongtrungkho', 'ng']]],
             ['Thẻ từ cuộc chat', [['#baogia', 'ht'], ['#Combo3Hu', 'qt']]]],
      im: 'Khách im từ 13:45, sau khi được xin SĐT, địa chỉ',
      rule: { lb: 'Bám đuổi theo thẻ #dongtrunghathao', tieuDe: '3 tin ngắn về đúng loại khách đã chọn',
              dong: [['15 phút', 'Đã giữ combo 3 hũ kèm hộp quà'], ['3 tiếng', 'Gửi ảnh thật mẻ đông trùng mới'], ['20 tiếng', 'Gửi SĐT trước 12h, gửi hàng trong ngày']] },
      reply: 'Khách gửi SĐT, địa chỉ · dừng bám đuổi' },
    capi: { tieuDe: 'Gửi đơn hàng cho Facebook', event: 'Purchase', nhan: 'SỰ KIỆN MUA HÀNG', giaTri: '790.000đ', pk: 'Purchase · 790.000đ',
      dong: [['Đơn hàng', '#MT26142 · combo 3 hũ đông trùng'], ['Nguồn khách', 'Bình luận quảng cáo → Messenger'], ['Giá trị', '790.000 VND'], ['Event ID', 'MT26142-PURCHASE (chống trùng)']],
      ok: 'Facebook đã nhận sự kiện mua hàng' },
  },
  donHang: {
    ma: '#MT26142', sp: 'Đông trùng hạ thảo sấy thăng hoa 10g', bien: 'Combo 3 hũ · tặng hộp quà', img: 'kho', gia: '790.000đ',
    nv: { ten: 'Nhân viên Vy', av: 'NV' },
    ten: 'Nguyễn Thu Lan', sdt: '0987342615', dc: '32 Nguyễn Trãi, P. Thanh Xuân, Hà Nội', gio: '09:58 · 12/12/2026',
  },
};
