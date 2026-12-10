/* Bài 2 (video demo ngang tự chạy): SƠN CHỐNG THẤM (khoảng 10 mã sản phẩm, fanpage chạy quảng cáo), nhóm thương mại điện tử.
   Làm 10/12/2026 theo đồng nghiệp: "kinh doanh sơn chống thấm tầm 10 mã sản phẩm, có page FB chạy quảng cáo, TMĐT".
   Không có link trang: sản phẩm, giá là minh họa (khớp bài 1 demo/kich-ban/son-chong-tham-tc.js).
   - 1 cảnh duy nhất: bài quảng cáo sơn chống thấm sân thượng gốc PU 5kg, 2 khách bình luận (giá thùng, ban công thấm qua ron dùng loại nào)
     → trả lời cả 2 "Mình check ib shop nha" → AI nhắn inbox trước: báo giá 2 mức, gửi đúng ảnh quảng cáo, hỏi lấy mấy thùng
     → khách hỏi có phải cạo gạch cũ không, sân thượng thấm xuống trần → AI nói ngắn theo dữ liệu shop → khách lấy 2 thùng
     → AI xin SĐT + địa chỉ → khách im → gắn thẻ → bám đuổi 3 tin 15 phút, 3 tiếng, 20 tiếng → khách gửi SĐT + địa chỉ
     → SĐT thiếu số, AI hỏi lại → tóm tắt đơn → Purchase lên Facebook → đơn tự động, nhân viên xác nhận → cảm ơn + 5 sản phẩm giảm giá
     → Zalo: hỏi thăm + dặn chờ khô, bán chạy, chống thấm tường ngoài trước mùa mưa → tổng kết → logo.
   - Theo quy tắc 25/11/2026: AI chỉ báo giá, gửi ảnh, hỏi số lượng, xin SĐT + địa chỉ; không check khách cũ/mới, không tự tính số thùng.
   - Không tin cập nhật vận chuyển. Tên shop (Sơn Chống Thấm An Gia), khách, SĐT, địa chỉ: minh họa. Ảnh Unsplash, dùng chung với bài 1. */
window.VN_KB = {
  ten: 'Sơn chống thấm video ngang',
  ketSub: 'Để AI trả lời quảng cáo, báo giá và chốt đơn sơn chống thấm cho shop của bạn',
  shop: { ten: 'Sơn Chống Thấm An Gia', av: 'AG', mau: '#1D4ED8', sub: 'Thường trả lời ngay' },
  anh: {
    'thung': '../assets/img/u/1671538131768-15af1e3de10b_800x800.jpg',
    'lon-bac': '../assets/img/u/1629397545188-cf2da30db99b_800x800.jpg',
    'son-trang': '../assets/img/u/1621685682093-3b8016dcb57d_800x800.jpg',
    'khay-lan': '../assets/img/u/1652829069968-4ded3e30f411_800x800.jpg',
    'co-quet': '../assets/img/u/1652829069839-f77dd553dee5_800x800.jpg',
    'lan-tuong': '../assets/img/u/1693985120993-e9b203ce7631_800x800.jpg',
    'phun-san': '../assets/img/u/1674485169641-bcb2bf6f1df9_800x800.jpg',
    'phun-san-2': '../assets/img/u/1674485117944-08d58861b2ba_800x800.jpg',
    'giot-nuoc': '../assets/img/u/1604073337682-49380351f3ad_800x800.jpg',
    'giot-xanh': '../assets/img/u/1697206863113-556e71b9f955_800x800.jpg',
    'giot-gach': '../assets/img/u/1767607657840-638e329506b8_800x800.jpg',
    'tran-tham': '../assets/img/u/1770385589589-30cbe109a6dd_800x800.jpg',
    'mua-mai': '../assets/img/u/1669295359711-6c0c464ce3e8_800x800.jpg',
    'san-uot': '../assets/img/u/1593981211728-41e4e796ec96_800x800.jpg',
    'san-thuong': '../assets/img/u/1613891186868-eebda780cc8a_800x800.jpg',
    'lan-tuong-2': '../assets/img/u/1789841417999-67a24a247c90_800x800.jpg',
    'khay': '../assets/img/u/1652829069862-87874e119527_800x800.jpg',
    'bon-tam': '../assets/img/u/1580398562556-d33329a0f29b_800x800.jpg',
    'mai-ngoi': '../assets/img/u/1563174499-c1a4e1aa55ee_800x800.jpg',
  },
  beats: [
    { k: 'intro', d: 4200 },

    /* ================= BÌNH LUẬN QUẢNG CÁO → INBOX (cảnh duy nhất) ================= */
    { k: 'canh', nhan: 'Bình luận quảng cáo → Inbox', gio: '15:20' },
    { k: 'ad', ad: {
        img: 'thung', nhan: 'MESSENGER', tieuDe: 'Sơn chống thấm sân thượng gốc PU', nut: 'Gửi tin nhắn',
        text: 'SƠN CHỐNG THẤM SÂN THƯỢNG GỐC PU 💧 Quét thẳng lên nền gạch, bê tông cũ, không cần đục. Thùng 5kg: 1 thùng 520K, 2 thùng 990K, tặng bộ con lăn, miễn phí ship toàn quốc. #chongtham #santhuong #sonchongtham',
      }, d: 1500 },
    { k: 'cap', e: 'Quảng cáo ra bình luận', t: 'Khách hỏi giá ngay dưới bài quảng cáo', s: 'Shop có khoảng 10 mã sơn, AI biết hết giá từng mã' },
    { k: 'cmt', i: 0, ten: 'Văn Tuấn', av: 'VT', text: 'Thùng này giá sao shop?' },
    { k: 'cmt', i: 1, ten: 'Minh Hằng', av: 'MH', text: 'Ban công lát gạch bị thấm qua ron thì dùng loại nào shop?' },
    { k: 'cap', e: 'Trả lời cả 2 bình luận', t: 'Trả lời ngắn gọn, mời khách vào inbox', s: 'Báo giá chi tiết trong tin nhắn riêng' },
    { k: 'rep', i: 0, text: 'Mình check ib shop nha 💬' },
    { k: 'rep', i: 1, text: 'Mình check ib shop nha 💬' },
    { k: 'ms', ref: { loai: 'cmt', img: 'thung', dong1: 'Bạn đã bình luận về quảng cáo của Sơn Chống Thấm An Gia', dong2: '"Thùng này giá sao shop?"' }, gio: '15:21' },
    { k: 'cap', e: 'AI nhắn trước', t: 'Inbox trước: báo giá, gửi đúng ảnh quảng cáo', s: 'Rồi hỏi khách lấy mấy thùng' },
    { k: 'ai', text: 'Dạ chào anh Tuấn, sơn chống thấm sân thượng gốc PU thùng 5kg bên em: **1 thùng 520.000đ**, **2 thùng 990.000đ**, tặng bộ con lăn, miễn phí ship ạ.' },
    { k: 'ai', img: 'thung' },
    { k: 'ai', text: 'Anh muốn lấy **mấy thùng** ạ?' },
    { k: 'cap', e: 'Khách hỏi thêm', t: 'Khách hỏi có phải cạo gạch cũ không', s: 'AI trả lời đúng thông tin shop cung cấp' },
    { k: 'kh', text: 'sân thượng nhà a thấm xuống trần, có phải cạo hết gạch cũ ko e?' },
    { k: 'ai', text: 'Dạ **không cần cạo gạch** ạ. Anh vệ sinh sạch, để nền khô rồi **quét 2 lớp**, mỗi lớp cách nhau 4–6 tiếng. Sơn **bảo hành chống thấm 5 năm** ạ.' },
    { k: 'ai', imgs: ['phun-san', 'giot-nuoc', 'khay-lan'] },
    { k: 'cap', e: 'Khách chọn số lượng', t: 'Khách tự nói lấy mấy thùng', s: 'AI ghi đúng số thùng khách đặt' },
    { k: 'kh', text: 'vậy lấy 2 thùng' },
    { k: 'cap', e: 'Xin thông tin lên đơn', t: 'Có số lượng: AI xin SĐT, địa chỉ' },
    { k: 'ai', text: 'Dạ em ghi **2 thùng sơn chống thấm sân thượng 5kg**, **990.000đ**, tặng bộ con lăn, miễn phí ship ạ. Anh gửi em **SĐT và địa chỉ** để em lên đơn nha.' },

    // Khách im sau khi được xin SĐT, địa chỉ → màn hình phụ: gắn thẻ (3 hashtag quảng cáo + thẻ từ cuộc chat), bám đuổi 3 tin
    { k: 'seen', d: 1200 },
    { k: 'cap', e: 'Khách im', t: 'Chưa gửi SĐT: Preny tự gắn thẻ khách', s: 'Hashtag của bài quảng cáo thành thẻ của khách' },
    { k: 'panel', v: 'tag', d: 900 },
    { k: 'p', a: 'tag1', d: 450 }, { k: 'p', a: 'tag2', d: 450 }, { k: 'p', a: 'tag3', d: 750 }, { k: 'p', a: 'tag4', d: 650 }, { k: 'p', a: 'tag5', d: 900 },
    { k: 'p', a: 'im', d: 1300 },
    { k: 'p', a: 'rule', d: 2600 },
    { k: 'cap', e: 'Bám đuổi theo thẻ', t: '3 tin ngắn: 15 phút, 3 tiếng, 20 tiếng', s: 'Chỉ nói về đúng loại sơn khách đã chọn' },
    { k: 'time', nhan: '15 phút sau', gio: '15:38', ngay: 'T5 10/12/2026', d: 700 },
    { k: 'ai', text: 'Anh Tuấn ơi, em giữ cho anh **2 thùng sơn chống thấm sân thượng** kèm bộ con lăn rồi ạ. Anh gửi em SĐT, địa chỉ để em đóng hàng gửi anh luôn nha 💧' },
    { k: 'p', a: 'r1', d: 900 },
    { k: 'time', nhan: '3 tiếng sau', gio: '18:23', ngay: 'T5 10/12/2026', d: 700 },
    { k: 'ai', text: 'Em gửi anh ảnh sân thượng khách quét đúng loại sơn này tuần rồi nha. Quét xong nước đọng thành giọt trên mặt sơn, không thấm xuống trần nữa ạ 💧' },
    { k: 'ai', imgs: ['phun-san-2', 'giot-xanh', 'san-thuong'] },
    { k: 'p', a: 'r2', d: 900 },
    { k: 'time', nhan: '20 tiếng sau', gio: '11:23', ngay: 'T6 11/12/2026', d: 700 },
    { k: 'ai', text: 'Anh chỉ cần gửi **SĐT và địa chỉ** trước 12h là em gửi hàng trong hôm nay, kịp anh quét trước đợt mưa tới ạ 🎁' },
    { k: 'p', a: 'r3', d: 1000 },
    { k: 'cap', e: 'Khách quay lại', t: 'Sau tin thứ 3, khách gửi SĐT, địa chỉ', s: 'AI kiểm tra thông tin trước khi lên đơn' },
    { k: 'kh', text: 'Tuấn 091246820, 18 lê lợi p hạc thành thanh hóa' },
    { k: 'p', a: 'reply', d: 1600 },
    { k: 'panel', v: null, d: 500 },
    { k: 'cap', e: 'Kiểm tra dữ liệu', t: 'SĐT thiếu 1 số: AI hỏi lại trước khi lên đơn' },
    { k: 'ai', text: 'Dạ SĐT anh gửi mới có **9 số**, anh kiểm tra lại giúp em để shipper gọi được nha 😊' },
    { k: 'kh', text: 'à 0912468205 e' },
    { k: 'cap', e: 'Chốt đơn', t: 'Tự tổng hợp đơn: sản phẩm, SĐT, địa chỉ' },
    { k: 'ai', text: 'Dạ anh kiểm tra lại đơn giúp em nha:\n– 2 thùng sơn chống thấm sân thượng gốc PU 5kg\n– Tặng bộ con lăn\n– Tổng: **990.000đ** (miễn phí ship)\n– Người nhận: Tuấn · 0912468205\n– 18 Lê Lợi, P. Hạc Thành, Thanh Hóa\nAnh xác nhận giúp em đơn này nha.', nut: 'Quản lý đơn hàng', d: 3400 },
    { k: 'cap', e: 'Xong', t: 'Khách chỉ cần nói "Ok e"' },
    { k: 'kh', text: 'Ok e' },
    { k: 'ai', text: 'Dạ em lên đơn, gửi hàng cho anh trong hôm nay nha 💧', d: 1300 },

    // Chốt đơn → màn hình phụ: gửi đơn hàng cho Facebook → đơn tự động → nhân viên xác nhận
    { k: 'cap', e: 'Gửi đơn về Facebook', t: 'Sự kiện mua hàng gửi ngay lên Facebook', s: 'Quảng cáo tối ưu theo đơn thật, tìm đúng người cần chống thấm' },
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
    { k: 'ai', text: 'Dạ cảm ơn anh Tuấn nha 💧 Đơn đã được xác nhận, shop gửi hàng trong hôm nay. Bên em đang giảm giá mấy món khách hay lấy kèm, anh xem thử nha:' },
    { k: 'car', sp: [
        { img: 'giot-gach', ten: 'Keo chống thấm trong suốt 1 lít', gia: '198.000đ', cu: '220.000đ', giam: '-10%' },
        { img: 'lan-tuong', ten: 'Sơn chống thấm tường ngoài 5kg', gia: '405.000đ', cu: '450.000đ', giam: '-10%' },
        { img: 'lon-bac', ten: 'Sơn lót chống kiềm 4 lít', gia: '288.000đ', cu: '320.000đ', giam: '-10%' },
        { img: 'bon-tam', ten: 'Chống thấm nhà vệ sinh 4kg', gia: '315.000đ', cu: '350.000đ', giam: '-10%' },
        { img: 'co-quet', ten: 'Bộ 3 cọ quét sơn', gia: '45.000đ', cu: '50.000đ', giam: '-10%' },
      ], d: 5200 },

    // Chăm sóc sau bán qua Zalo
    { k: 'zalo', gio: '19:30', ngay: 'T2 14/12/2026', chip: '2 ngày sau khi nhận · khách đã quét xong', d: 1500 },
    { k: 'cap', e: 'Chăm sóc sau bán qua Zalo', t: 'Khách nhận hàng: AI hỏi quét sơn thấy sao', s: 'Dặn chờ sơn khô, xin đánh giá trong tin Zalo OA' },
    { k: 'zns', zns: {
        img: 'phun-san', tieuDe: 'Anh Tuấn ơi, sân thượng quét xong ổn không ạ?',
        noiDung: 'Sơn Chống Thấm An Gia cảm ơn anh đã nhận đơn **#AG26140** (2 thùng). Quét xong lớp 2, anh để sơn khô **24 tiếng** rồi mới đi lại, xả nước thử là thấy nước đọng thành giọt ạ!',
        nut: 'Đánh giá sản phẩm',
      }, d: 4200 },
    { k: 'cap', e: 'ZBS · Sản phẩm bán chạy', t: '1 tuần sau: gửi sản phẩm bán chạy qua Zalo', s: 'Khách không cần trả lời' },
    { k: 'zstamp', gio: '19:30', ngay: 'T2 21/12/2026', chip: '1 tuần sau', d: 800 },
    { k: 'zns', zns: {
        banner: ['giot-gach', 'lan-tuong', 'khay-lan', 'bon-tam'], nhan: 'TOP BÁN CHẠY TUẦN NÀY', mau: '#F97316',
        tieuDe: '🔥 Top bán chạy tuần này tại An Gia',
        noiDung: '**Keo chống thấm trong suốt**, **sơn chống thấm tường ngoài** và **chống thấm nhà vệ sinh** đang được khách chọn nhiều nhất tuần qua.',
        nut: 'Xem ngay',
      }, d: 4600 },
    { k: 'cap', e: 'ZBS · Trước mùa mưa', t: '1 tuần sau nữa: gợi ý chống thấm tường ngoài', s: 'Kéo khách quay lại mua tiếp, không cần khách nhắn' },
    { k: 'zstamp', gio: '19:30', ngay: 'T2 28/12/2026', chip: '1 tuần sau', d: 800 },
    { k: 'zns', zns: {
        banner: ['lan-tuong-2', 'mai-ngoi', 'mua-mai', 'giot-xanh'], nhan: 'TRƯỚC MÙA MƯA',
        tieuDe: 'Chống thấm tường ngoài trước mùa mưa',
        noiDung: 'Mặt tường hướng mưa hay bị thấm, ố mốc. Khách cũ đặt trước giảm **10%** sơn chống thấm tường ngoài, áp dụng đến hết 15/01/2027.',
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
    tag: { av: 'VT', ten: 'Lê Văn Tuấn', sub: 'Messenger · bình luận quảng cáo Sơn chống thấm sân thượng',
      nhom: [['Thẻ từ hashtag bài quảng cáo', [['#chongtham', 'qt hot'], ['#santhuong', 'qt hot'], ['#sonchongtham', 'ng']]],
             ['Thẻ từ cuộc chat', [['#baogia', 'ht'], ['#Lay2Thung', 'qt']]]],
      im: 'Khách im từ 15:23, sau khi được xin SĐT, địa chỉ',
      rule: { lb: 'Bám đuổi theo thẻ #santhuong', tieuDe: '3 tin ngắn về đúng loại sơn khách đã chọn',
              dong: [['15 phút', 'Đã giữ 2 thùng kèm con lăn cho khách'], ['3 tiếng', 'Gửi ảnh sân thượng khách đã quét'], ['20 tiếng', 'Gửi SĐT trước 12h, giao trong ngày']] },
      reply: 'Khách gửi SĐT, địa chỉ · dừng bám đuổi' },
    capi: { tieuDe: 'Gửi đơn hàng cho Facebook', event: 'Purchase', nhan: 'SỰ KIỆN MUA HÀNG', giaTri: '990.000đ', pk: 'Purchase · 990.000đ',
      dong: [['Đơn hàng', '#AG26140 · 2 thùng sơn chống thấm sân thượng'], ['Nguồn khách', 'Bình luận quảng cáo → Messenger'], ['Giá trị', '990.000 VND'], ['Event ID', 'AG26140-PURCHASE (chống trùng)']],
      ok: 'Facebook đã nhận sự kiện mua hàng' },
  },
  donHang: {
    ma: '#AG26140', sp: 'Sơn chống thấm sân thượng gốc PU 5kg', bien: '2 thùng · tặng bộ con lăn', img: 'thung', gia: '990.000đ',
    nv: { ten: 'Nhân viên Hoa', av: 'NH' },
    ten: 'Lê Văn Tuấn', sdt: '0912468205', dc: '18 Lê Lợi, P. Hạc Thành, Thanh Hóa', gio: '11:36 · 11/12/2026',
  },
};
