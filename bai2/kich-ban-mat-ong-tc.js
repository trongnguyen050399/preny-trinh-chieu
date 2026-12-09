/* Bài 2 (video demo ngang tự chạy): MẬT ONG (mật ong hoa cà phê nguyên chất, 1 mã sản phẩm), nhóm thương mại điện tử.
   Làm 09/12/2026 theo đồng nghiệp: "kinh doanh mật ong đang chạy quảng cáo 1 mã sản phẩm, TMĐT", kèm trang Facebook một trại
   mật ong ở Buôn Ma Thuột (mật ong hoa cà phê, combo 3 lít 200K / 6 lít 400K, freeship, nhận hàng kiểm tra, dùng thử).
   - 1 cảnh duy nhất: bài quảng cáo, 2 khách bình luận (giá mật ong, có lấy sỉ cho quán không) → trả lời cả 2 "Mình check ib shop nha"
     → AI nhắn inbox trước: báo giá 2 combo, gửi đúng ảnh quảng cáo, hỏi khách lấy combo nào
     → khách hỏi có nguyên chất không → AI nói ngắn: nhận hàng kiểm tra, dùng thử, không đúng cam kết thì gửi trả → khách lấy combo 6 lít
     → AI xin SĐT + địa chỉ → khách im → gắn thẻ → bám đuổi 3 tin 15 phút, 3 tiếng, 20 tiếng → khách gửi SĐT + địa chỉ
     → SĐT thiếu số, AI hỏi lại → tóm tắt đơn → Purchase lên Facebook → đơn tự động, nhân viên xác nhận → cảm ơn + 5 sản phẩm giảm giá
     → Zalo: hỏi thăm + cách bảo quản, bán chạy, đặt trước quà Tết → tổng kết → logo.
   - Theo quy tắc 25/11/2026: AI chỉ báo giá, gửi ảnh, hỏi số lượng, xin SĐT + địa chỉ; không check khách cũ/mới, không tự tính số lượng.
   - Không hứa chữa bệnh. Không tin cập nhật vận chuyển.
     Tên trại (Mật Ong Cao Nguyên Xanh), khách, SĐT, địa chỉ: minh họa. Giá theo quảng cáo của khách. Ảnh Unsplash, dùng chung với bài 1. */
window.VN_KB = {
  ten: 'Mật ong video ngang',
  ketSub: 'Để AI báo giá, gửi ảnh và chốt đơn mật ong cho trại của bạn',
  shop: { ten: 'Mật Ong Cao Nguyên Xanh', av: 'CN', mau: '#B45309', sub: 'Thường trả lời ngay' },
  anh: {
    'mat-ong': '../assets/img/u/1587049352851-8d4e89133924_800x800.jpg',
    'rot-mat': '../assets/img/u/1654515722385-c684c5331c04_800x800.jpg',
    'mat-rot': '../assets/img/u/1613548058193-1cd24c1bebcf_800x800.jpg',
    'to-ong': '../assets/img/u/1642067958024-1a2d9f836920_800x800.jpg',
    'mat-sap': '../assets/img/u/1777306086149-48c4e11e28ee_800x800.jpg',
    'kho-mat': '../assets/img/u/1671548185843-3f50c6c1060b_800x800.jpg',
    'hoa-ca-phe': '../assets/img/u/1762004456257-168deb95c8ce_800x800.jpg',
    'ong-hoa': '../assets/img/u/1761784891650-f2d7cfcd2956_800x800.jpg',
    'nuoi-ong': '../assets/img/u/1760719562497-7b55ee9f7b1d_800x800.jpg',
    'cau-ong': '../assets/img/u/1586779161164-d89795b07b71_800x800.jpg',
    'hu-mat': '../assets/img/u/1605880980331-20a711b27338_800x800.jpg',
    'tra-chanh': '../assets/img/u/1604450655696-bdb0b1993bf7_800x800.jpg',
    'nghe': '../assets/img/u/1768729340164-7d83fe18384d_800x800.jpg',
    'mat-rung': '../assets/img/u/1558642452-9d2a7deb7f62_800x800.jpg',
    'hu-qua': '../assets/img/u/1572102329980-f9e3c4b955e1_800x800.jpg',
    'bo-hu': '../assets/img/u/1631447661435-b86ae5ecd564_800x800.jpg',
  },
  beats: [
    { k: 'intro', d: 4200 },

    /* ================= BÌNH LUẬN QUẢNG CÁO → INBOX (cảnh duy nhất) ================= */
    { k: 'canh', nhan: 'Bình luận quảng cáo → Inbox', gio: '14:46' },
    { k: 'ad', ad: {
        img: 'mat-ong', nhan: 'MESSENGER', tieuDe: 'Mật ong hoa cà phê nguyên chất', nut: 'Gửi tin nhắn',
        text: 'MẬT ONG HOA CÀ PHÊ NGUYÊN CHẤT 🍯 Combo 3 lít 200K, combo 6 lít 400K, miễn phí ship toàn quốc. Nhận hàng kiểm tra, dùng thử, không đúng cam kết gửi trả, shop chịu phí ship. #matong #hoacaphe #matongnguyenchat',
      }, d: 1500 },
    { k: 'cap', e: 'Bình luận hỏi giá', t: 'Khách hỏi giá mật ong dưới quảng cáo', s: 'Một khách khác hỏi có lấy sỉ cho quán không' },
    { k: 'cmt', i: 0, ten: 'Thu Trang', av: 'TT', text: 'Mật ong giá sao shop?' },
    { k: 'cmt', i: 1, ten: 'Minh Tuấn', av: 'MT', text: 'Quán trà chanh lấy sỉ ko shop?' },
    { k: 'cap', e: 'Trả lời cả 2 bình luận', t: 'Trả lời ngắn gọn, mời khách vào inbox', s: 'Báo giá chi tiết trong tin nhắn riêng' },
    { k: 'rep', i: 0, text: 'Mình check ib shop nha 💬' },
    { k: 'rep', i: 1, text: 'Mình check ib shop nha 💬' },
    { k: 'ms', ref: { loai: 'cmt', img: 'mat-ong', dong1: 'Bạn đã bình luận về quảng cáo của Mật Ong Cao Nguyên Xanh', dong2: '"Mật ong giá sao shop?"' }, gio: '14:47' },
    { k: 'cap', e: 'AI nhắn trước', t: 'Inbox trước: báo giá, gửi đúng ảnh quảng cáo', s: 'Rồi hỏi khách lấy combo nào' },
    { k: 'ai', text: 'Dạ chào chị Trang, mật ong hoa cà phê nguyên chất bên em có 2 combo: **3 lít 200.000đ**, **6 lít 400.000đ**, miễn phí ship toàn quốc ạ.' },
    { k: 'ai', img: 'mat-ong' },
    { k: 'ai', text: 'Chị muốn lấy **combo nào** ạ?' },
    { k: 'cap', e: 'Khách hỏi thêm', t: 'Khách hỏi mật có nguyên chất không', s: 'AI nói đúng chính sách của trại' },
    { k: 'kh', text: 'có nguyên chất ko e? mua online sợ mật pha lắm' },
    { k: 'ai', text: 'Dạ mật quay từ trại ong cạnh vườn cà phê ở Đắk Lắk ạ. Chị nhận hàng **kiểm tra, dùng thử**, không đúng cam kết thì gửi trả, **bên em chịu phí ship** ạ.' },
    { k: 'cap', e: 'Khách chọn combo', t: 'Khách tự nói lấy combo nào', s: 'AI ghi đúng combo khách đặt' },
    { k: 'kh', text: 'vậy lấy c combo 6 lít nha, nhà đông người' },
    { k: 'cap', e: 'Xin thông tin lên đơn', t: 'Có combo: AI xin SĐT, địa chỉ' },
    { k: 'ai', text: 'Dạ em ghi **combo 6 lít mật ong hoa cà phê**, **400.000đ**, miễn phí ship ạ. Chị gửi em **SĐT và địa chỉ** để em lên đơn nha.' },

    // Khách im sau khi được xin SĐT, địa chỉ → màn hình phụ: gắn thẻ (3 hashtag quảng cáo + thẻ từ cuộc chat), bám đuổi 3 tin
    { k: 'seen', d: 1200 },
    { k: 'cap', e: 'Khách im', t: 'Chưa gửi SĐT: Preny tự gắn thẻ khách', s: 'Hashtag của bài quảng cáo thành thẻ của khách' },
    { k: 'panel', v: 'tag', d: 900 },
    { k: 'p', a: 'tag1', d: 450 }, { k: 'p', a: 'tag2', d: 450 }, { k: 'p', a: 'tag3', d: 750 }, { k: 'p', a: 'tag4', d: 650 }, { k: 'p', a: 'tag5', d: 900 },
    { k: 'p', a: 'im', d: 1300 },
    { k: 'p', a: 'rule', d: 2600 },
    { k: 'cap', e: 'Bám đuổi theo thẻ', t: '3 tin ngắn: 15 phút, 3 tiếng, 20 tiếng', s: 'Chỉ nói về đúng combo khách đã chọn' },
    { k: 'time', nhan: '15 phút sau', gio: '15:04', ngay: 'T4 09/12/2026', d: 700 },
    { k: 'ai', text: 'Chị Trang ơi, em giữ cho chị **combo 6 lít mật ong hoa cà phê** rồi ạ. Chị gửi em SĐT, địa chỉ để em đóng hàng gửi chị luôn nha 😊' },
    { k: 'p', a: 'r1', d: 900 },
    { k: 'time', nhan: '3 tiếng sau', gio: '17:49', ngay: 'T4 09/12/2026', d: 700 },
    { k: 'ai', text: 'Em gửi chị ảnh thật ở trại nha 🍯 Ong lấy mật trên hoa cà phê, quay xong là đóng chai gửi đi.' },
    { k: 'ai', imgs: ['ong-hoa', 'nuoi-ong', 'kho-mat'] },
    { k: 'p', a: 'r2', d: 900 },
    { k: 'time', nhan: '20 tiếng sau', gio: '10:49', ngay: 'T5 10/12/2026', d: 700 },
    { k: 'ai', text: 'Chị chỉ cần gửi **SĐT và địa chỉ** trước 12h là em gửi hàng trong hôm nay ạ. Chị nhận hàng **kiểm tra, dùng thử** rồi mới trả tiền nha 🎁' },
    { k: 'p', a: 'r3', d: 1000 },
    { k: 'cap', e: 'Khách quay lại', t: 'Sau tin thứ 3, khách gửi SĐT, địa chỉ', s: 'AI kiểm tra thông tin trước khi lên đơn' },
    { k: 'kh', text: 'Trang 091246835, 18 ngõ 72 tôn thất tùng đống đa hn' },
    { k: 'p', a: 'reply', d: 1600 },
    { k: 'panel', v: null, d: 500 },
    { k: 'cap', e: 'Kiểm tra dữ liệu', t: 'SĐT thiếu 1 số: AI hỏi lại trước khi lên đơn' },
    { k: 'ai', text: 'Dạ SĐT chị gửi mới có **9 số**, chị kiểm tra lại giúp em để shipper gọi được nha 😊' },
    { k: 'kh', text: 'à 0912468357 e' },
    { k: 'cap', e: 'Chốt đơn', t: 'Tự tổng hợp đơn: sản phẩm, SĐT, địa chỉ' },
    { k: 'ai', text: 'Dạ chị kiểm tra lại đơn giúp em nha:\n– Combo 6 lít mật ong hoa cà phê\n– Tổng: **400.000đ** (miễn phí ship)\n– Nhận hàng kiểm tra, dùng thử rồi mới trả tiền\n– Người nhận: Trang · 0912468357\n– 18 ngõ 72 Tôn Thất Tùng, Đống Đa, Hà Nội\nChị xác nhận giúp em đơn này nha.', nut: 'Quản lý đơn hàng', d: 3400 },
    { k: 'cap', e: 'Xong', t: 'Khách chỉ cần nói "Ok e"' },
    { k: 'kh', text: 'Ok e' },
    { k: 'ai', text: 'Dạ em lên đơn, gửi hàng cho chị trong hôm nay nha 🍯', d: 1300 },

    // Chốt đơn → màn hình phụ: gửi đơn hàng cho Facebook → đơn tự động → nhân viên xác nhận
    { k: 'cap', e: 'Gửi đơn về Facebook', t: 'Sự kiện mua hàng gửi ngay lên Facebook', s: 'Quảng cáo tối ưu theo đơn thật' },
    { k: 'panel', v: 'capi', d: 900 },
    { k: 'p', a: 'flow', d: 1500 }, { k: 'p', a: 'event', d: 1300 }, { k: 'p', a: 'ok', d: 2200 },
    { k: 'cap', e: 'Đơn hàng tự động', t: 'Đơn tự lên trên Preny. Trại chỉ việc đóng hàng.' },
    { k: 'panel', v: 'don', d: 900 },
    { k: 'p', a: 'f1', d: 550 }, { k: 'p', a: 'f2', d: 550 }, { k: 'p', a: 'f3', d: 550 }, { k: 'p', a: 'f4', d: 550 },
    { k: 'p', a: 'cho', d: 900 },
    { k: 'cap', e: 'Nhân viên xác nhận', t: 'Báo nhân viên: bấm 1 lần là đơn lên', s: 'Người thật kiểm tra lại trước khi gửi' },
    { k: 'p', a: 'nv', d: 1700 }, { k: 'p', a: 'bam', d: 1100 },
    { k: 'p', a: 'xn', d: 3000 },
    { k: 'panel', v: null, d: 500 },

    // Mua xong: tin cảm ơn kèm 5 sản phẩm đang giảm giá
    { k: 'cap', e: 'Bán thêm sau mua', t: 'Cảm ơn khách, gửi kèm 5 sản phẩm đang giảm giá', s: 'Khách bấm "Mua ngay" ngay trong Messenger' },
    { k: 'ai', text: 'Dạ cảm ơn chị Trang nha 💛 Đơn đã được xác nhận, trại gửi hàng trong hôm nay. Bên em đang giảm giá mấy món khách hay lấy kèm, chị xem thử nha:' },
    { k: 'car', sp: [
        { img: 'mat-sap', ten: 'Mật ong sáp nguyên tổ 500g', gia: '162.000đ', cu: '180.000đ', giam: '-10%' },
        { img: 'nghe', ten: 'Tinh bột nghệ 500g', gia: '135.000đ', cu: '150.000đ', giam: '-10%' },
        { img: 'mat-rung', ten: 'Mật ong rừng 1 lít', gia: '225.000đ', cu: '250.000đ', giam: '-10%' },
        { img: 'hu-qua', ten: 'Bộ hũ mật ong quà tặng', gia: '199.000đ', cu: '230.000đ', giam: '-13%' },
        { img: 'hu-mat', ten: 'Mật ong hoa cà phê 1 lít', gia: '72.000đ', cu: '80.000đ', giam: '-10%' },
      ], d: 5200 },

    // Chăm sóc sau bán qua Zalo
    { k: 'zalo', gio: '19:30', ngay: 'T2 14/12/2026', chip: '2 ngày sau khi nhận · khách đã dùng thử', d: 1500 },
    { k: 'cap', e: 'Chăm sóc sau bán qua Zalo', t: 'Khách nhận hàng: AI hỏi mật có hợp vị không', s: 'Dặn cách bảo quản, xin đánh giá trong tin Zalo OA' },
    { k: 'zns', zns: {
        img: 'tra-chanh', tieuDe: 'Chị Trang ơi, mật ong có hợp vị cả nhà không ạ?',
        noiDung: 'Mật Ong Cao Nguyên Xanh cảm ơn chị đã nhận đơn **#CN26129** (combo 6 lít). Chị đậy kín nắp, để nơi thoáng mát; trời lạnh mật kết tinh là tự nhiên, ngâm chai vào nước ấm là tan ạ!',
        nut: 'Đánh giá sản phẩm',
      }, d: 4200 },
    { k: 'cap', e: 'ZBS · Sản phẩm bán chạy', t: '1 tuần sau: gửi sản phẩm bán chạy qua Zalo', s: 'Khách không cần trả lời' },
    { k: 'zstamp', gio: '19:30', ngay: 'T2 21/12/2026', chip: '1 tuần sau', d: 800 },
    { k: 'zns', zns: {
        banner: ['mat-sap', 'nghe', 'mat-rung', 'to-ong'], nhan: 'TOP BÁN CHẠY TUẦN NÀY', mau: '#F97316',
        tieuDe: '🔥 Top bán chạy tuần này tại Mật Ong Cao Nguyên Xanh',
        noiDung: '**Mật ong sáp nguyên tổ**, **tinh bột nghệ** và **mật ong rừng** đang được khách chọn nhiều nhất tuần qua.',
        nut: 'Xem ngay',
      }, d: 4600 },
    { k: 'cap', e: 'ZBS · Quà Tết mật ong', t: '1 tuần sau nữa: mời khách đặt trước quà Tết', s: 'Kéo khách quay lại mua tiếp, không cần khách nhắn' },
    { k: 'zstamp', gio: '19:30', ngay: 'T2 28/12/2026', chip: '1 tuần sau', d: 800 },
    { k: 'zns', zns: {
        banner: ['bo-hu', 'hu-qua', 'mat-ong', 'hoa-ca-phe'], nhan: 'QUÀ TẾT MẬT ONG',
        tieuDe: 'Đặt trước hộp quà mật ong cho Tết Đinh Mùi',
        noiDung: 'Đặt trước hộp quà mật ong hoa cà phê cho Tết giảm **10%**, giao đúng ngày chị hẹn. Nhận đặt đến hết 20/01/2027.',
        nut: 'Đặt trước',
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
    tag: { av: 'TT', ten: 'Nguyễn Thu Trang', sub: 'Messenger · bình luận quảng cáo Mật ong hoa cà phê',
      nhom: [['Thẻ từ hashtag bài quảng cáo', [['#matong', 'qt hot'], ['#hoacaphe', 'qt hot'], ['#matongnguyenchat', 'ng']]],
             ['Thẻ từ cuộc chat', [['#baogia', 'ht'], ['#Combo6Lit', 'qt']]]],
      im: 'Khách im từ 14:49, sau khi được xin SĐT, địa chỉ',
      rule: { lb: 'Bám đuổi theo thẻ #matong', tieuDe: '3 tin ngắn về đúng combo khách đã chọn',
              dong: [['15 phút', 'Đã giữ combo 6 lít cho khách'], ['3 tiếng', 'Gửi ảnh thật ở trại ong'], ['20 tiếng', 'Gửi SĐT trước 12h, giao trong ngày']] },
      reply: 'Khách gửi SĐT, địa chỉ · dừng bám đuổi' },
    capi: { tieuDe: 'Gửi đơn hàng cho Facebook', event: 'Purchase', nhan: 'SỰ KIỆN MUA HÀNG', giaTri: '400.000đ', pk: 'Purchase · 400.000đ',
      dong: [['Đơn hàng', '#CN26129 · combo 6 lít mật ong'], ['Nguồn khách', 'Bình luận quảng cáo Mật ong hoa cà phê → Messenger'], ['Giá trị', '400.000 VND'], ['Event ID', 'CN26129-PURCHASE (chống trùng)']],
      ok: 'Facebook đã nhận sự kiện mua hàng' },
  },
  donHang: {
    ma: '#CN26129', sp: 'Mật ong hoa cà phê nguyên chất', bien: 'Combo 6 lít · x1 · nhận hàng kiểm tra', img: 'mat-ong', gia: '400.000đ',
    nv: { ten: 'Nhân viên Hoa', av: 'NH' },
    ten: 'Nguyễn Thu Trang', sdt: '0912468357', dc: '18 ngõ 72 Tôn Thất Tùng, Q. Đống Đa, Hà Nội', gio: '11:03 · 10/12/2026',
  },
};
