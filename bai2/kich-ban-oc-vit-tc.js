/* Bài 2 (video demo ngang tự chạy): CƠ KHÍ, ỐC VÍT CÁC KIỂU (bán online nhiều mã), nhóm thương mại điện tử.
   Làm 11/12/2026 theo yêu cầu "thêm ngành cơ khí TMDT bán ốc vít các kiểu".
   Không có link trang: mã hàng, giá là minh họa (khớp bài 1 demo/kich-ban/oc-vit-tc.js).
   - 1 cảnh duy nhất: bài quảng cáo vít gỗ inox 304 túi 500 con, 2 khách bình luận (giá vít, có bulong bắt khung sắt không)
     → trả lời cả 2 "Mình check ib shop nha" → AI nhắn inbox trước: báo giá 2 mức, gửi đúng ảnh quảng cáo, hỏi lấy mấy túi
     → khách hỏi ngoài trời có gỉ không, gỗ cứng có toét đầu không → AI nói ngắn theo dữ liệu shop, hỏi cỡ → khách lấy 2 túi cỡ 4cm
     → AI xin SĐT + địa chỉ → khách im → gắn thẻ → bám đuổi 3 tin 15 phút, 3 tiếng, 20 tiếng → khách gửi SĐT + địa chỉ
     → SĐT thiếu số, AI hỏi lại → tóm tắt đơn → Purchase lên Facebook → đơn tự động, nhân viên xác nhận → cảm ơn + 5 sản phẩm giảm giá
     → Zalo: hỏi thăm, bán chạy, combo cho thợ cuối năm → tổng kết → logo.
   - Theo quy tắc 25/11/2026: AI chỉ báo giá, gửi ảnh, hỏi số lượng, xin SĐT + địa chỉ; không check khách cũ/mới, không tự tính số vít.
   - Không tin cập nhật vận chuyển. Tên shop (Ốc Vít Hưng Thịnh), khách, SĐT, địa chỉ: minh họa. Ảnh Unsplash, dùng chung với bài 1. */
window.VN_KB = {
  ten: 'Ốc vít video ngang',
  ketSub: 'Để AI trả lời quảng cáo, báo giá và chốt đơn ốc vít cho shop của bạn',
  shop: { ten: 'Ốc Vít Hưng Thịnh', av: 'HT', mau: '#334155', sub: 'Thường trả lời ngay' },
  anh: {
    'vit-inox': '../assets/img/u/1703868671123-3deab40f66c4_800x800.jpg',
    'vit-dong': '../assets/img/u/1562936291-bfe45093d49c_800x800.jpg',
    'bulong': '../assets/img/u/1605701249987-f0bb9b505d06_800x800.jpg',
    'bulong-nhieu': '../assets/img/u/1607733067403-a0396fa4d3d0_800x800.jpg',
    'ecu': '../assets/img/u/1597066157837-5084c251fa34_800x800.jpg',
    'vit-ton': '../assets/img/u/1614424428282-b2b1e72c6a4e_800x800.jpg',
    'vit-den': '../assets/img/u/1617123623686-2b7b339785da_800x800.jpg',
    'vit-vang': '../assets/img/u/1640958899295-957d780644e7_800x800.jpg',
    'tua-vit': '../assets/img/u/1524224313114-ebd9c49dde82_800x800.jpg',
    'luc-giac': '../assets/img/u/1596812783270-8552cb0b16ab_800x800.jpg',
    'tong-hop': '../assets/img/u/1769971361558-3e32ddc52388_800x800.jpg',
    'bulong-cu': '../assets/img/u/1773213589005-5e2083137637_800x800.jpg',
    'bulong-dai': '../assets/img/u/1645462478540-48da832a8e16_800x800.jpg',
    'vit-may': '../assets/img/u/1613945831677-383c19ad7721_800x800.jpg',
    'vit-to': '../assets/img/u/1647427060142-c18ea9536019_800x800.jpg',
    'tho-han': '../assets/img/u/1608126842524-7e10c3b18453_800x800.jpg',
    'khoan': '../assets/img/u/1562052579-b30d05e1ec93_800x800.jpg',
    'tho-moc': '../assets/img/u/1769353086138-19ee65291a04_800x800.jpg',
    'lap-san': '../assets/img/u/1773430273016-630960da6aa7_800x800.jpg',
  },
  beats: [
    { k: 'intro', d: 4200 },

    /* ================= BÌNH LUẬN QUẢNG CÁO → INBOX (cảnh duy nhất) ================= */
    { k: 'canh', nhan: 'Bình luận quảng cáo → Inbox', gio: '15:20' },
    { k: 'ad', ad: {
        img: 'vit-inox', nhan: 'MESSENGER', tieuDe: 'Vít gỗ inox 304 đầu bằng', nut: 'Gửi tin nhắn',
        text: 'VÍT GỖ INOX 304 ĐẦU BẰNG 🔩 Đủ cỡ 3cm, 4cm, 5cm. Túi 500 con: 1 túi 245K, 2 túi 470K, tặng mũi bắn vít, miễn phí ship toàn quốc. Shop có đủ ốc vít, bulong, ê cu các loại. #ocvit #vitinox304 #cokhi',
      }, d: 1500 },
    { k: 'cap', e: 'Quảng cáo ra bình luận', t: 'Khách hỏi giá ngay dưới bài quảng cáo', s: 'Shop có rất nhiều mã ốc vít, AI biết hết giá từng mã' },
    { k: 'cmt', i: 0, ten: 'Văn Dũng', av: 'VD', text: 'Vít này giá sao shop?' },
    { k: 'cmt', i: 1, ten: 'Thành Nam', av: 'TN', text: 'Có bulong bắt khung sắt không shop?' },
    { k: 'cap', e: 'Trả lời cả 2 bình luận', t: 'Trả lời ngắn gọn, mời khách vào inbox', s: 'Báo giá chi tiết trong tin nhắn riêng' },
    { k: 'rep', i: 0, text: 'Mình check ib shop nha 💬' },
    { k: 'rep', i: 1, text: 'Mình check ib shop nha 💬' },
    { k: 'ms', ref: { loai: 'cmt', img: 'vit-inox', dong1: 'Bạn đã bình luận về quảng cáo của Ốc Vít Hưng Thịnh', dong2: '"Vít này giá sao shop?"' }, gio: '15:21' },
    { k: 'cap', e: 'AI nhắn trước', t: 'Inbox trước: báo giá, gửi đúng ảnh quảng cáo', s: 'Rồi hỏi khách lấy mấy túi' },
    { k: 'ai', text: 'Dạ chào anh Dũng, vít gỗ inox 304 đầu bằng túi 500 con bên em: **1 túi 245.000đ**, **2 túi 470.000đ**, tặng mũi bắn vít, miễn phí ship ạ.' },
    { k: 'ai', img: 'vit-inox' },
    { k: 'ai', text: 'Anh muốn lấy **mấy túi** ạ?' },
    { k: 'cap', e: 'Khách hỏi thêm', t: 'Khách hỏi ngoài trời có gỉ không', s: 'AI trả lời đúng thông tin shop cung cấp' },
    { k: 'kh', text: 'a làm sàn gỗ ngoài trời, vít này có gỉ ko e? gỗ cứng bắn có toét đầu ko' },
    { k: 'ai', text: 'Dạ **inox 304 chống gỉ tốt**, dùng ngoài trời được ạ. Gỗ cứng anh **khoan mồi trước** rồi bắn là không toét đầu. Bên em có cỡ **3cm, 4cm, 5cm**, anh cần cỡ nào ạ?' },
    { k: 'ai', imgs: ['vit-dong', 'lap-san', 'vit-to'] },
    { k: 'cap', e: 'Khách chọn cỡ, số lượng', t: 'Khách tự nói cỡ nào, lấy mấy túi', s: 'AI ghi đúng cỡ, đúng số túi khách đặt' },
    { k: 'kh', text: 'cỡ 4cm, lấy a 2 túi' },
    { k: 'cap', e: 'Xin thông tin lên đơn', t: 'Có số lượng: AI xin SĐT, địa chỉ' },
    { k: 'ai', text: 'Dạ em ghi **2 túi vít inox 304 cỡ 4cm**, **470.000đ**, tặng mũi bắn vít, miễn phí ship ạ. Anh gửi em **SĐT và địa chỉ** để em lên đơn nha.' },

    // Khách im sau khi được xin SĐT, địa chỉ → màn hình phụ: gắn thẻ (3 hashtag quảng cáo + thẻ từ cuộc chat), bám đuổi 3 tin
    { k: 'seen', d: 1200 },
    { k: 'cap', e: 'Khách im', t: 'Chưa gửi SĐT: Preny tự gắn thẻ khách', s: 'Hashtag của bài quảng cáo thành thẻ của khách' },
    { k: 'panel', v: 'tag', d: 900 },
    { k: 'p', a: 'tag1', d: 450 }, { k: 'p', a: 'tag2', d: 450 }, { k: 'p', a: 'tag3', d: 750 }, { k: 'p', a: 'tag4', d: 650 }, { k: 'p', a: 'tag5', d: 900 },
    { k: 'p', a: 'im', d: 1300 },
    { k: 'p', a: 'rule', d: 2600 },
    { k: 'cap', e: 'Bám đuổi theo thẻ', t: '3 tin ngắn: 15 phút, 3 tiếng, 20 tiếng', s: 'Chỉ nói về đúng loại vít khách đã chọn' },
    { k: 'time', nhan: '15 phút sau', gio: '15:38', ngay: 'T6 11/12/2026', d: 700 },
    { k: 'ai', text: 'Anh Dũng ơi, em giữ cho anh **2 túi vít inox 304 cỡ 4cm** kèm mũi bắn vít rồi ạ. Anh gửi em SĐT, địa chỉ để em đóng hàng gửi anh luôn nha 🔩' },
    { k: 'p', a: 'r1', d: 900 },
    { k: 'time', nhan: '3 tiếng sau', gio: '18:23', ngay: 'T6 11/12/2026', d: 700 },
    { k: 'ai', text: 'Em gửi anh ảnh thợ vừa lắp sàn gỗ ngoài trời bằng đúng loại vít này tuần rồi nha. Nhận hàng lỡ nhầm cỡ, anh **đổi trong 7 ngày** ạ 🔩' },
    { k: 'ai', imgs: ['lap-san', 'tho-moc', 'vit-dong'] },
    { k: 'p', a: 'r2', d: 900 },
    { k: 'time', nhan: '20 tiếng sau', gio: '11:23', ngay: 'T7 12/12/2026', d: 700 },
    { k: 'ai', text: 'Anh chỉ cần gửi **SĐT và địa chỉ** trước 12h là em gửi hàng trong hôm nay, kịp cho anh làm công trình ạ 🎁' },
    { k: 'p', a: 'r3', d: 1000 },
    { k: 'cap', e: 'Khách quay lại', t: 'Sau tin thứ 3, khách gửi SĐT, địa chỉ', s: 'AI kiểm tra thông tin trước khi lên đơn' },
    { k: 'kh', text: 'Dũng 097835216, 45 nguyễn trãi p võ cường bắc ninh' },
    { k: 'p', a: 'reply', d: 1600 },
    { k: 'panel', v: null, d: 500 },
    { k: 'cap', e: 'Kiểm tra dữ liệu', t: 'SĐT thiếu 1 số: AI hỏi lại trước khi lên đơn' },
    { k: 'ai', text: 'Dạ SĐT anh gửi mới có **9 số**, anh kiểm tra lại giúp em để shipper gọi được nha 😊' },
    { k: 'kh', text: 'à 0978352160 e' },
    { k: 'cap', e: 'Chốt đơn', t: 'Tự tổng hợp đơn: sản phẩm, SĐT, địa chỉ' },
    { k: 'ai', text: 'Dạ anh kiểm tra lại đơn giúp em nha:\n– 2 túi vít gỗ inox 304 đầu bằng, cỡ 4cm\n– Tặng mũi bắn vít\n– Tổng: **470.000đ** (miễn phí ship)\n– Người nhận: Dũng · 0978352160\n– 45 Nguyễn Trãi, P. Võ Cường, Bắc Ninh\nAnh xác nhận giúp em đơn này nha.', nut: 'Quản lý đơn hàng', d: 3400 },
    { k: 'cap', e: 'Xong', t: 'Khách chỉ cần nói "Ok e"' },
    { k: 'kh', text: 'Ok e' },
    { k: 'ai', text: 'Dạ em lên đơn, gửi hàng cho anh trong hôm nay nha 🔩', d: 1300 },

    // Chốt đơn → màn hình phụ: gửi đơn hàng cho Facebook → đơn tự động → nhân viên xác nhận
    { k: 'cap', e: 'Gửi đơn về Facebook', t: 'Sự kiện mua hàng gửi ngay lên Facebook', s: 'Quảng cáo tối ưu theo đơn thật, tìm đúng thợ cần ốc vít' },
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
    { k: 'ai', text: 'Dạ cảm ơn anh Dũng nha 🔩 Đơn đã được xác nhận, shop gửi hàng trong hôm nay. Bên em đang giảm giá mấy món khách hay lấy kèm, anh xem thử nha:' },
    { k: 'car', sp: [
        { img: 'bulong', ten: 'Bulong ê cu M8, 100 bộ', gia: '162.000đ', cu: '180.000đ', giam: '-10%' },
        { img: 'ecu', ten: 'Ê cu inox M8, 200 con', gia: '126.000đ', cu: '140.000đ', giam: '-10%' },
        { img: 'vit-ton', ten: 'Vít bắn tôn túi 500 con', gia: '148.500đ', cu: '165.000đ', giam: '-10%' },
        { img: 'vit-vang', ten: 'Vít gỗ mạ vàng túi 500 con', gia: '108.000đ', cu: '120.000đ', giam: '-10%' },
        { img: 'luc-giac', ten: 'Bộ 9 khóa lục giác', gia: '76.500đ', cu: '85.000đ', giam: '-10%' },
      ], d: 5200 },

    // Chăm sóc sau bán qua Zalo
    { k: 'zalo', gio: '19:30', ngay: 'T4 16/12/2026', chip: '2 ngày sau khi khách nhận hàng', d: 1500 },
    { k: 'cap', e: 'Chăm sóc sau bán qua Zalo', t: 'Khách nhận hàng: AI hỏi dùng vít thấy sao', s: 'Dặn khoan mồi, xin đánh giá trong tin Zalo OA' },
    { k: 'zns', zns: {
        img: 'lap-san', tieuDe: 'Anh Dũng ơi, vít dùng ổn không ạ?',
        noiDung: 'Ốc Vít Hưng Thịnh cảm ơn anh đã nhận đơn **#HT26141** (2 túi). Gỗ cứng anh nhớ **khoan mồi trước** khi bắn, nhầm cỡ thì nhắn shop đổi trong 7 ngày nha anh!',
        nut: 'Đánh giá sản phẩm',
      }, d: 4200 },
    { k: 'cap', e: 'ZBS · Sản phẩm bán chạy', t: '1 tuần sau: gửi sản phẩm bán chạy qua Zalo', s: 'Khách không cần trả lời' },
    { k: 'zstamp', gio: '19:30', ngay: 'T4 23/12/2026', chip: '1 tuần sau', d: 800 },
    { k: 'zns', zns: {
        banner: ['bulong-nhieu', 'ecu', 'vit-den', 'vit-vang'], nhan: 'TOP BÁN CHẠY TUẦN NÀY', mau: '#F97316',
        tieuDe: '🔥 Top bán chạy tuần này tại Hưng Thịnh',
        noiDung: '**Bulong ê cu M8**, **vít thạch cao** và **vít gỗ mạ vàng** đang được khách chọn nhiều nhất tuần qua.',
        nut: 'Xem ngay',
      }, d: 4600 },
    { k: 'cap', e: 'ZBS · Cuối năm', t: '1 tuần sau nữa: gợi ý combo ốc vít cho thợ', s: 'Kéo khách quay lại mua tiếp, không cần khách nhắn' },
    { k: 'zstamp', gio: '19:30', ngay: 'T4 30/12/2026', chip: '1 tuần sau', d: 800 },
    { k: 'zns', zns: {
        banner: ['tong-hop', 'bulong-dai', 'vit-may', 'tho-han'], nhan: 'COMBO CHO THỢ',
        tieuDe: 'Combo ốc vít đủ cỡ, sẵn đồ cho công trình cuối năm',
        noiDung: 'Vít, bulong, ê cu đủ cỡ trong một bộ. Khách cũ đặt trước giảm **10%**, áp dụng đến hết 15/01/2027.',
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
    tag: { av: 'VD', ten: 'Nguyễn Văn Dũng', sub: 'Messenger · bình luận quảng cáo Vít gỗ inox 304',
      nhom: [['Thẻ từ hashtag bài quảng cáo', [['#ocvit', 'qt hot'], ['#vitinox304', 'qt hot'], ['#cokhi', 'ng']]],
             ['Thẻ từ cuộc chat', [['#baogia', 'ht'], ['#Co4cm', 'qt']]]],
      im: 'Khách im từ 15:23, sau khi được xin SĐT, địa chỉ',
      rule: { lb: 'Bám đuổi theo thẻ #vitinox304', tieuDe: '3 tin ngắn về đúng loại vít khách đã chọn',
              dong: [['15 phút', 'Đã giữ 2 túi cỡ 4cm cho khách'], ['3 tiếng', 'Gửi ảnh thợ đã lắp, đổi cỡ 7 ngày'], ['20 tiếng', 'Gửi SĐT trước 12h, gửi hàng luôn']] },
      reply: 'Khách gửi SĐT, địa chỉ · dừng bám đuổi' },
    capi: { tieuDe: 'Gửi đơn hàng cho Facebook', event: 'Purchase', nhan: 'SỰ KIỆN MUA HÀNG', giaTri: '470.000đ', pk: 'Purchase · 470.000đ',
      dong: [['Đơn hàng', '#HT26141 · 2 túi vít gỗ inox 304 cỡ 4cm'], ['Nguồn khách', 'Bình luận quảng cáo → Messenger'], ['Giá trị', '470.000 VND'], ['Event ID', 'HT26141-PURCHASE (chống trùng)']],
      ok: 'Facebook đã nhận sự kiện mua hàng' },
  },
  donHang: {
    ma: '#HT26141', sp: 'Vít gỗ inox 304 đầu bằng túi 500 con', bien: '2 túi · cỡ 4cm · tặng mũi bắn vít', img: 'vit-inox', gia: '470.000đ',
    nv: { ten: 'Nhân viên Hoa', av: 'NH' },
    ten: 'Nguyễn Văn Dũng', sdt: '0978352160', dc: '45 Nguyễn Trãi, P. Võ Cường, Bắc Ninh', gio: '11:36 · 12/12/2026',
  },
};
