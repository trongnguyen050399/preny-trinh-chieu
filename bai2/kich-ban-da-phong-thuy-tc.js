/* Bài 2 (video demo ngang tự chạy): ĐÁ PHONG THỦY (hốc thạch anh tím để bàn; fanpage chạy quảng cáo), nhóm thương mại điện tử.
   Làm 10/12/2026 theo yêu cầu "kinh doanh đá phong thủy có page có chạy quảng cáo". Giá là minh họa, khớp bài 1 (demo/kich-ban/da-phong-thuy-tc.js).
   - 1 cảnh duy nhất: bài quảng cáo hốc thạch anh tím để bàn, 2 khách bình luận (giá hốc đá, có quả cầu thạch anh hồng không)
     → trả lời cả 2 "Mình check ib shop nha" → AI nhắn inbox trước: báo giá 2 size, gửi đúng ảnh quảng cáo, hỏi lấy size nào
     → khách hỏi mệnh Hỏa hợp không, gửi xa có vỡ không → AI nói theo quan niệm phong thủy (không hứa tài lộc), nói cách đóng hàng
     → khách lấy size lớn → AI xin SĐT + địa chỉ → khách im → gắn thẻ → bám đuổi 3 tin 15 phút, 3 tiếng, 20 tiếng
     → khách gửi SĐT thiếu số, AI hỏi lại → tóm tắt đơn → Purchase lên Facebook → đơn tự động, nhân viên xác nhận → cảm ơn + 5 sản phẩm giảm giá
     → Zalo: hỏi thăm + dặn tránh nắng gắt, bán chạy, quà Tết → tổng kết → logo.
   - Theo quy tắc 25/11/2026: AI chỉ báo giá, gửi ảnh, hỏi khách lấy loại nào, xin SĐT + địa chỉ.
   - Tên shop (Đá Phong Thủy Thiên Phúc), khách, SĐT, địa chỉ: minh họa. Ảnh Unsplash, dùng chung với bài 1. */
window.VN_KB = {
  ten: 'Đá phong thủy video ngang',
  ketSub: 'Để AI trả lời quảng cáo, báo giá và chốt đơn đá phong thủy cho shop của bạn',
  shop: { ten: 'Đá Phong Thủy Thiên Phúc', av: 'TP', mau: '#6D28D9', sub: 'Thường trả lời ngay' },
  anh: {
    'hoc-tim': '../assets/img/u/1630189174104-b6ddd0c885be_800x800.jpg',
    'hoc-vien': '../assets/img/u/1679395283817-39f56e249ea6_800x800.jpg',
    'cum-nghieng': '../assets/img/u/1616087423194-a12fbacb3951_800x800.jpg',
    'cum-tim': '../assets/img/u/1643787158001-e31302634246_800x800.jpg',
    'cum-nhat': '../assets/img/u/1626470408813-f0059745d58b_800x800.jpg',
    'tay-cam': '../assets/img/u/1579206593127-8ccc44dc661c_800x800.jpg',
    'can-canh': '../assets/img/u/1609216970211-cc9814865e93_800x800.jpg',
    'cum-sang': '../assets/img/u/1548357194-9e1aace4e94d_800x800.jpg',
    'cau-hong': '../assets/img/u/1660911703450-adf2d67b4659_800x800.jpg',
    'bo-cau': '../assets/img/u/1660911866937-9399bf71af1e_800x800.jpg',
    'ke-da': '../assets/img/u/1768569446032-c4879ed52963_800x800.jpg',
    'cau-trong': '../assets/img/u/1601674957874-1284f5996fea_800x800.jpg',
    'di-lac': '../assets/img/u/1788067598674-cacaf17b6e1d_800x800.jpg',
    'di-lac-xanh': '../assets/img/u/1616158235578-11cf1f427f0f_800x800.jpg',
    'khong-tuoc': '../assets/img/u/1534882974931-c092f1562251_800x800.jpg',
    'tru-tim': '../assets/img/u/1586658066617-501acf76eafc_800x800.jpg',
    'vong-tim': '../assets/img/u/1743127671067-62af70aa67c2_800x800.jpg',
    'vong-khoi': '../assets/img/u/1632670549675-952dca613fe6_800x800.jpg',
    'hoc-xanh': '../assets/img/u/1667680468347-a2911303a6b4_800x800.jpg',
    'hop-qua': '../assets/img/u/1704727591509-14afa99f3410_800x800.jpg',
  },
  beats: [
    { k: 'intro', d: 4200 },

    /* ================= BÌNH LUẬN QUẢNG CÁO → INBOX (cảnh duy nhất) ================= */
    { k: 'canh', nhan: 'Bình luận quảng cáo → Inbox', gio: '14:08' },
    { k: 'ad', ad: {
        img: 'hoc-tim', nhan: 'MESSENGER', tieuDe: 'Hốc thạch anh tím để bàn', nut: 'Gửi tin nhắn',
        text: 'HỐC THẠCH ANH TÍM ĐỂ BÀN 💜 Đá tự nhiên nguyên khối, không nhuộm màu. Size 2–3kg 1.450K, size 4–5kg 2.650K, tặng đế gỗ, đóng thùng gỗ, vỡ đổi cục mới, miễn phí ship toàn quốc. #thachanhtim #daphongthuy #quatangphongthuy',
      }, d: 1500 },
    { k: 'cap', e: 'Quảng cáo ra bình luận', t: 'Khách hỏi giá ngay dưới bài quảng cáo', s: 'Shop có nhiều mẫu đá, AI biết giá từng mẫu' },
    { k: 'cmt', i: 0, ten: 'Quốc Dũng', av: 'QD', text: 'Hốc đá này giá sao shop?' },
    { k: 'cmt', i: 1, ten: 'Thanh Thủy', av: 'TT', text: 'Có quả cầu thạch anh hồng không shop?' },
    { k: 'cap', e: 'Trả lời cả 2 bình luận', t: 'Trả lời ngắn gọn, mời khách vào inbox', s: 'Báo giá chi tiết trong tin nhắn riêng' },
    { k: 'rep', i: 0, text: 'Mình check ib shop nha 💬' },
    { k: 'rep', i: 1, text: 'Mình check ib shop nha 💬' },
    { k: 'ms', ref: { loai: 'cmt', img: 'hoc-tim', dong1: 'Bạn đã bình luận về quảng cáo của Đá Phong Thủy Thiên Phúc', dong2: '"Hốc đá này giá sao shop?"' }, gio: '14:09' },
    { k: 'cap', e: 'AI nhắn trước', t: 'Inbox trước: báo giá, gửi đúng ảnh quảng cáo', s: 'Rồi hỏi khách lấy size nào' },
    { k: 'ai', text: 'Dạ chào anh Dũng, hốc thạch anh tím tự nhiên bên em có **size 2–3kg 1.450.000đ**, **size 4–5kg 2.650.000đ**, tặng đế gỗ, miễn phí ship ạ.' },
    { k: 'ai', img: 'hoc-tim' },
    { k: 'ai', text: 'Anh muốn lấy **size nào** ạ?' },
    { k: 'cap', e: 'Khách hỏi thêm', t: 'Khách hỏi hợp mệnh không, gửi xa có vỡ không', s: 'AI trả lời đúng thông tin, không hứa quá' },
    { k: 'kh', text: 'a mệnh hỏa để bàn làm việc hợp ko e? ship đà nẵng có vỡ ko' },
    { k: 'ai', text: 'Dạ theo quan niệm phong thủy, đá màu tím hay được người **mệnh Hỏa, mệnh Thổ** chọn ạ. Còn tài lộc thì em không dám hứa, mình bày cho đẹp, cho an tâm thôi ạ. Gửi xa bên em đóng **thùng gỗ**, vỡ là **đổi cục mới**.' },
    { k: 'ai', imgs: ['tay-cam', 'can-canh', 'cum-nghieng'] },
    { k: 'cap', e: 'Khách chọn size', t: 'Khách tự nói lấy size nào', s: 'AI ghi đúng size khách đặt' },
    { k: 'kh', text: 'ok lấy a 1 cục size lớn' },
    { k: 'cap', e: 'Xin thông tin lên đơn', t: 'Có size: AI xin SĐT, địa chỉ' },
    { k: 'ai', text: 'Dạ em ghi **1 hốc thạch anh tím size 4–5kg**, **2.650.000đ**, tặng đế gỗ, miễn phí ship ạ. Anh gửi em **SĐT và địa chỉ** để em lên đơn nha.' },

    // Khách im sau khi được xin SĐT, địa chỉ → màn hình phụ: gắn thẻ (3 hashtag quảng cáo + thẻ từ cuộc chat), bám đuổi 3 tin
    { k: 'seen', d: 1200 },
    { k: 'cap', e: 'Khách im', t: 'Chưa gửi SĐT: Preny tự gắn thẻ khách', s: 'Hashtag của bài quảng cáo thành thẻ của khách' },
    { k: 'panel', v: 'tag', d: 900 },
    { k: 'p', a: 'tag1', d: 450 }, { k: 'p', a: 'tag2', d: 450 }, { k: 'p', a: 'tag3', d: 750 }, { k: 'p', a: 'tag4', d: 650 }, { k: 'p', a: 'tag5', d: 900 },
    { k: 'p', a: 'im', d: 1300 },
    { k: 'p', a: 'rule', d: 2600 },
    { k: 'cap', e: 'Bám đuổi theo thẻ', t: '3 tin ngắn: 15 phút, 3 tiếng, 20 tiếng', s: 'Chỉ nói về đúng mẫu đá khách đã chọn' },
    { k: 'time', nhan: '15 phút sau', gio: '14:28', ngay: 'T6 11/12/2026', d: 700 },
    { k: 'ai', text: 'Anh Dũng ơi, em giữ cho anh **hốc thạch anh tím size 4–5kg** kèm đế gỗ rồi ạ. Anh gửi em SĐT, địa chỉ để em đóng thùng gửi anh luôn nha 💜' },
    { k: 'p', a: 'r1', d: 900 },
    { k: 'time', nhan: '3 tiếng sau', gio: '17:13', ngay: 'T6 11/12/2026', d: 700 },
    { k: 'ai', text: 'Em gửi anh ảnh thật chụp dưới ánh sáng tự nhiên nha: tinh thể tím đậm, bóng, viền đá còn nguyên ạ 💜' },
    { k: 'ai', imgs: ['hoc-vien', 'cum-sang', 'cum-nhat'] },
    { k: 'p', a: 'r2', d: 900 },
    { k: 'time', nhan: '20 tiếng sau', gio: '10:13', ngay: 'T7 12/12/2026', d: 700 },
    { k: 'ai', text: 'Anh chỉ cần gửi **SĐT và địa chỉ** trước 12h là em đóng thùng gỗ, gửi hàng trong hôm nay ạ 🎁' },
    { k: 'p', a: 'r3', d: 1000 },
    { k: 'cap', e: 'Khách quay lại', t: 'Sau tin thứ 3, khách gửi SĐT, địa chỉ', s: 'AI kiểm tra thông tin trước khi lên đơn' },
    { k: 'kh', text: 'Dũng 093651728, 45 trần phú p hải châu đà nẵng' },
    { k: 'p', a: 'reply', d: 1600 },
    { k: 'panel', v: null, d: 500 },
    { k: 'cap', e: 'Kiểm tra dữ liệu', t: 'SĐT thiếu 1 số: AI hỏi lại trước khi lên đơn' },
    { k: 'ai', text: 'Dạ SĐT anh gửi mới có **9 số**, anh kiểm tra lại giúp em để shipper gọi được nha 😊' },
    { k: 'kh', text: 'à 0936517284 e' },
    { k: 'cap', e: 'Chốt đơn', t: 'Tự tổng hợp đơn: sản phẩm, SĐT, địa chỉ' },
    { k: 'ai', text: 'Dạ anh kiểm tra lại đơn giúp em nha:\n– 1 hốc thạch anh tím để bàn, size 4–5kg\n– Tặng đế gỗ, đóng thùng gỗ\n– Tổng: **2.650.000đ** (miễn phí ship)\n– Người nhận: Dũng · 0936517284\n– 45 Trần Phú, P. Hải Châu, Đà Nẵng\nAnh xác nhận giúp em đơn này nha.', nut: 'Quản lý đơn hàng', d: 3400 },
    { k: 'cap', e: 'Xong', t: 'Khách chỉ cần nói "Ok e"' },
    { k: 'kh', text: 'Ok e' },
    { k: 'ai', text: 'Dạ em lên đơn, gửi hàng cho anh trong hôm nay nha 💜', d: 1300 },

    // Chốt đơn → màn hình phụ: gửi đơn hàng cho Facebook → đơn tự động → nhân viên xác nhận
    { k: 'cap', e: 'Gửi đơn về Facebook', t: 'Sự kiện mua hàng gửi ngay lên Facebook', s: 'Quảng cáo tối ưu theo đơn thật, tìm đúng người mê đá' },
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
    { k: 'ai', text: 'Dạ cảm ơn anh Dũng nha 💜 Đơn đã được xác nhận, shop gửi hàng trong hôm nay. Bên em đang giảm giá mấy món khách hay chọn thêm, anh xem thử nha:' },
    { k: 'car', sp: [
        { img: 'cau-hong', ten: 'Quả cầu thạch anh hồng 8cm', gia: '801.000đ', cu: '890.000đ', giam: '-10%' },
        { img: 'vong-tim', ten: 'Vòng tay thạch anh tím', gia: '432.000đ', cu: '480.000đ', giam: '-10%' },
        { img: 'tru-tim', ten: 'Trụ thạch anh tím 10cm', gia: '315.000đ', cu: '350.000đ', giam: '-10%' },
        { img: 'khong-tuoc', ten: 'Đá khổng tước để bàn', gia: '585.000đ', cu: '650.000đ', giam: '-10%' },
        { img: 'di-lac', ten: 'Tượng Di Lặc đá trắng 15cm', gia: '1.215.000đ', cu: '1.350.000đ', giam: '-10%' },
      ], d: 5200 },

    // Chăm sóc sau bán qua Zalo
    { k: 'zalo', gio: '19:30', ngay: 'T4 16/12/2026', chip: '2 ngày sau khi nhận · khách đã bày đá', d: 1500 },
    { k: 'cap', e: 'Chăm sóc sau bán qua Zalo', t: 'Khách nhận hàng: AI hỏi bày đá thấy sao', s: 'Dặn cách giữ màu đá, xin đánh giá trong Zalo OA' },
    { k: 'zns', zns: {
        img: 'hoc-tim', tieuDe: 'Anh Dũng ơi, hốc đá bày trên bàn ổn không ạ?',
        noiDung: 'Đá Phong Thủy Thiên Phúc cảm ơn anh đã nhận đơn **#TP26141** (hốc thạch anh tím size 4–5kg). Anh lau bụi bằng cọ mềm và **tránh nắng gắt** để đá giữ màu tím lâu ạ!',
        nut: 'Đánh giá sản phẩm',
      }, d: 4200 },
    { k: 'cap', e: 'ZBS · Sản phẩm bán chạy', t: '1 tuần sau: gửi sản phẩm bán chạy qua Zalo', s: 'Khách không cần trả lời' },
    { k: 'zstamp', gio: '19:30', ngay: 'T4 23/12/2026', chip: '1 tuần sau', d: 800 },
    { k: 'zns', zns: {
        banner: ['cau-hong', 'vong-tim', 'khong-tuoc', 'di-lac'], nhan: 'TOP BÁN CHẠY TUẦN NÀY', mau: '#F97316',
        tieuDe: '🔥 Top bán chạy tuần này tại Thiên Phúc',
        noiDung: '**Quả cầu thạch anh hồng**, **vòng tay thạch anh tím** và **đá khổng tước** đang được khách chọn nhiều nhất tuần qua.',
        nut: 'Xem ngay',
      }, d: 4600 },
    { k: 'cap', e: 'ZBS · Quà Tết', t: '1 tuần sau nữa: gợi ý đá làm quà Tết', s: 'Kéo khách quay lại mua tiếp, không cần khách nhắn' },
    { k: 'zstamp', gio: '19:30', ngay: 'T4 30/12/2026', chip: '1 tuần sau', d: 800 },
    { k: 'zns', zns: {
        banner: ['hop-qua', 'di-lac-xanh', 'bo-cau', 'cau-trong'], nhan: 'QUÀ TẾT 2027',
        tieuDe: 'Đá để bàn kèm hộp quà Tết',
        noiDung: 'Mẫu đá để bàn làm quà Tết kèm **hộp quà và thiệp**. Khách cũ đặt trước giảm **10%**, áp dụng đến hết 15/01/2027.',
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
    tag: { av: 'QD', ten: 'Trần Quốc Dũng', sub: 'Messenger · bình luận quảng cáo Hốc thạch anh tím',
      nhom: [['Thẻ từ hashtag bài quảng cáo', [['#thachanhtim', 'qt hot'], ['#daphongthuy', 'qt hot'], ['#quatangphongthuy', 'ng']]],
             ['Thẻ từ cuộc chat', [['#baogia', 'ht'], ['#SizeLon', 'qt']]]],
      im: 'Khách im từ 14:13, sau khi được xin SĐT, địa chỉ',
      rule: { lb: 'Bám đuổi theo thẻ #thachanhtim', tieuDe: '3 tin ngắn về đúng mẫu đá khách đã chọn',
              dong: [['15 phút', 'Đã giữ cục đá kèm đế gỗ cho khách'], ['3 tiếng', 'Gửi ảnh đá chụp ánh sáng tự nhiên'], ['20 tiếng', 'Gửi SĐT trước 12h, gửi hàng trong ngày']] },
      reply: 'Khách gửi SĐT, địa chỉ · dừng bám đuổi' },
    capi: { tieuDe: 'Gửi đơn hàng cho Facebook', event: 'Purchase', nhan: 'SỰ KIỆN MUA HÀNG', giaTri: '2.650.000đ', pk: 'Purchase · 2.650.000đ',
      dong: [['Đơn hàng', '#TP26141 · 1 hốc thạch anh tím size 4–5kg'], ['Nguồn khách', 'Bình luận quảng cáo → Messenger'], ['Giá trị', '2.650.000 VND'], ['Event ID', 'TP26141-PURCHASE (chống trùng)']],
      ok: 'Facebook đã nhận sự kiện mua hàng' },
  },
  donHang: {
    ma: '#TP26141', sp: 'Hốc thạch anh tím để bàn', bien: 'Size 4–5kg · tặng đế gỗ', img: 'hoc-tim', gia: '2.650.000đ',
    nv: { ten: 'Nhân viên Ngọc', av: 'NN' },
    ten: 'Trần Quốc Dũng', sdt: '0936517284', dc: '45 Trần Phú, P. Hải Châu, Đà Nẵng', gio: '10:26 · 12/12/2026',
  },
};
