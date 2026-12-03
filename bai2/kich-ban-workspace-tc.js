/* Kịch bản video demo NGANG 16:9: QUÁN WORKSPACE (chỗ ngồi làm việc: đặt chỗ, hỏi thông tin, thẻ thành viên), nhóm thương mại điện tử,
   làm 03/12/2026 theo yêu cầu "TMDT quán work space để làm việc (đặt lịch, hỏi thông tin, thẻ thành viên....)".
   Mạch tmdt dạng ĐẶT CHỖ (mẫu bánh su kem + homestay): 1 cảnh. Quảng cáo thẻ thành viên 10 buổi → 2 bình luận
   (chị Linh hỏi giá thẻ thành viên; anh Đức Anh hỏi mở cửa mấy giờ, có phòng họp không) → "Mình check ib nha"
   → AI nhắn trước chị Linh: giá vé ngày + thẻ 10 buổi + đúng ảnh quảng cáo, hỏi làm theo ngày hay đi thường xuyên
   → khách hỏi wifi, ổ cắm, yên tĩnh → AI trả lời đúng thông tin quán, gửi 4 gói
   → khách hỏi cho bạn dùng chung thẻ, giữ chỗ cửa sổ → AI nói đúng: thẻ 1 người, không hứa giữ chỗ cửa sổ chắc chắn
   → khách chọn thẻ 10 buổi, bắt đầu T2 tuần sau → AI xin tên, SĐT, giờ tới → im → thẻ + bám đuổi 3 tin
   → khách gửi SĐT thiếu 1 số → AI hỏi lại → tóm tắt đơn đặt → Purchase → đơn tự động → lễ tân xác nhận
   → 5 món giảm giá → Zalo 3 tin (hỏi thăm sau buổi đầu, món bán chạy, ưu đãi gia hạn thẻ) → tổng kết → logo.
   AI chỉ báo giá, gửi ảnh, hỏi lựa chọn, xin thông tin để đặt chỗ. Không nhắc trước giờ hẹn.
   Tên quán (Nhà Mây Workspace), giá, khách, SĐT là dữ liệu minh họa. Ảnh: Unsplash (ảnh thật, không có thương hiệu). */
window.VN_KB = {
  ten: 'Quán workspace video ngang',
  ketSub: 'Để AI tư vấn gói, giữ chỗ và bán thẻ thành viên cho bạn',
  shop: { ten: 'Nhà Mây Workspace', av: 'NM', mau: '#0F766E', sub: 'Thường trả lời ngay' },
  anh: {
    'quang-cao': '../assets/img/u/1604328727766-a151d1045ab4_800x800.jpg',     // góc làm việc sáng, ghế lounge (ảnh quảng cáo)
    'khu-chung': '../assets/img/u/1527192491265-7e15c55b1ed2_800x800.jpg',     // khu bàn chung đông người làm việc
    'khu-yen-tinh': '../assets/img/u/1793496946097-570fb99bccd9_800x800.jpg',  // bàn dài khu yên tĩnh nhìn từ trên
    'yen-tinh-2': '../assets/img/u/1787761366295-3cfeb2577dfa_800x800.jpg',    // góc kệ sách, bàn nhỏ yên tĩnh
    'cua-so': '../assets/img/u/1765729003706-355ca161736d_800x800.jpg',        // bàn cạnh cửa kính nhìn ra phố
    'cua-so-2': '../assets/img/u/1774979517595-87ba8a988d1b_800x800.jpg',      // khách ngồi cạnh cửa sổ
    'phong-hop': '../assets/img/u/1764810815228-b7f9432eec5c_800x800.jpg',     // phòng họp gỗ có màn hình
    'phong-hop-2': '../assets/img/u/1517502884422-41eaead166d4_800x800.jpg',   // phòng họp bàn gỗ dài
    'o-cam': '../assets/img/u/1772083709870-b76dad7d765e_800x800.jpg',         // ổ cắm điện + USB gắn dưới bàn
    'lam-viec': '../assets/img/u/1581387490232-2181c3736353_800x800.jpg',      // tay gõ laptop cạnh ly latte
    'laptop-ca-phe': '../assets/img/u/1743389412243-7dbfdf6c48dd_800x800.jpg', // laptop và ly cà phê
    'ca-phe': '../assets/img/u/1444418776041-9c7e33cc5a9c_800x800.jpg',        // latte trên bàn gỗ
    'ca-phe-da': '../assets/img/u/1461023058943-07fcbe16d735_800x800.jpg',     // ly cà phê sữa đá
    'cold-brew': '../assets/img/u/1759259639356-6eee63241869_800x800.jpg',     // cold brew trong hũ thủy tinh
    'bac-xiu': '../assets/img/u/1562447457-579fc34967fb_800x800.jpg',          // rót sữa vào cà phê đá
    'banh': '../assets/img/u/1761637604809-735817ea2bd2_800x800.jpg',          // bánh ngọt nhiều lớp
    'cheesecake': '../assets/img/u/1533134242443-d4fd215305ad_800x800.jpg',    // cheesecake việt quất
    'banh-socola': '../assets/img/u/1517427294546-5aa121f68e8a_800x800.jpg',   // bánh socola
    'locker': '../assets/img/u/1711346254167-95dbfeeefe3f_800x800.jpg',        // dãy tủ locker trắng
    'nhom': '../assets/img/u/1553028826-f4804a6dba3b_800x800.jpg',             // nhóm làm việc bàn gỗ dài
    'lounge': '../assets/img/u/1759301495186-d3787210df5b_800x800.jpg',        // góc lounge cây xanh, đèn vàng
    'quan': '../assets/img/u/1606836576983-8b458e75221d_800x800.jpg',          // không gian quán nhiều bàn
    'goc-cua-so': '../assets/img/u/1778855400144-2cceefcfa940_800x800.jpg',    // góc bàn tròn, đèn bàn, cửa sổ
  },
  beats: [
    { k: 'intro', d: 4200 },

    /* ================= BÌNH LUẬN QUẢNG CÁO → INBOX (cảnh duy nhất) ================= */
    { k: 'canh', nhan: 'Bình luận quảng cáo → Inbox', gio: '14:46' },
    { k: 'ad', ad: {
        img: 'quang-cao', nhan: 'MESSENGER', tieuDe: 'Chỗ ngồi làm việc yên tĩnh · Quận 3', nut: 'Gửi tin nhắn',
        text: 'CHỖ NGỒI LÀM VIỆC YÊN TĨNH GIỮA QUẬN 3 💻 Wifi mạnh, mỗi bàn có ổ cắm, khu yên tĩnh riêng, có phòng họp nhỏ. Vé ngày 79K, thẻ thành viên 10 buổi chỉ 690K. Mở cửa 8h–22h mỗi ngày. #workspace #nhamay #lamviecyentinh',
      }, d: 1500 },
    { k: 'cap', e: 'Bình luận hỏi giá', t: 'Khách hỏi giá thẻ thành viên', s: 'Một khách khác hỏi giờ mở cửa, phòng họp' },
    { k: 'cmt', i: 0, ten: 'Khánh Linh', av: 'KL', text: 'Thẻ thành viên giá sao quán?' },
    { k: 'cmt', i: 1, ten: 'Đức Anh', av: 'ĐA', text: 'Mở tới mấy giờ, có phòng họp cho 5 người ko?' },
    { k: 'cap', e: 'Trả lời cả 2 bình luận', t: 'Trả lời ngắn gọn, mời khách vào inbox', s: 'Mỗi khách được tư vấn riêng trong tin nhắn' },
    { k: 'rep', i: 0, text: 'Mình check ib nha 💬' },
    { k: 'rep', i: 1, text: 'Mình check ib nha 💬' },
    { k: 'ms', ref: { loai: 'cmt', img: 'quang-cao', dong1: 'Bạn đã bình luận về quảng cáo của Nhà Mây Workspace', dong2: '"Thẻ thành viên giá sao quán?"' }, gio: '14:47' },
    { k: 'cap', e: 'AI nhắn trước', t: 'Inbox trước: báo giá, gửi đúng ảnh quảng cáo', s: 'Rồi hỏi khách làm theo ngày hay đi thường xuyên' },
    { k: 'ai', text: 'Dạ chào chị Linh, Nhà Mây có **vé ngày 79.000đ** (8h–22h, kèm 1 ly nước) và **thẻ thành viên 10 buổi 690.000đ**, dùng trong **60 ngày** ạ.' },
    { k: 'ai', img: 'quang-cao' },
    { k: 'ai', text: 'Chị định **ghé làm theo ngày** hay **đi thường xuyên** trong tuần ạ?' },
    { k: 'cap', e: 'Hỏi thông tin quán', t: 'Khách hỏi wifi, ổ cắm, yên tĩnh: AI trả lời đúng', s: 'Rồi gửi 4 gói kèm ảnh để khách chọn' },
    { k: 'kh', text: 'c làm freelance, tuần đi 3-4 buổi. wifi mạnh ko e, bàn có ổ cắm ko, có yên tĩnh ko' },
    { k: 'ai', text: 'Dạ wifi cáp quang **300Mbps**, mỗi bàn có **ổ cắm và cổng USB** ạ. Tầng 2 là **khu yên tĩnh**, không nghe điện thoại, gọi video thì chị qua phòng họp. Quầy có cà phê, trà, nước ép và bánh ngọt ạ.' },
    { k: 'ai', text: 'Bên em có các gói này, chị xem nha:' },
    { k: 'ai', menu: { tieuDe: '💻 Nhà Mây Workspace · các gói', mon: [
        { img: 'khu-chung', ten: 'Vé ngày (8h–22h)', gia: '79.000đ' },
        { img: 'khu-yen-tinh', ten: 'Thẻ 10 buổi · 60 ngày', gia: '690.000đ' },
        { img: 'nhom', ten: 'Thẻ tháng · 30 ngày', gia: '1.290.000đ' },
        { img: 'phong-hop', ten: 'Phòng họp 6 người', gia: '150.000đ/giờ' },
      ] }, d: 3400 },
    { k: 'cap', e: 'Không hứa bừa', t: 'Hỏi cho bạn dùng chung, giữ chỗ cửa sổ: AI nói đúng', s: 'Không hứa "dùng chung thoải mái, luôn còn chỗ"' },
    { k: 'kh', text: 'thẻ 10 buổi c cho bạn dùng chung đc ko? giữ luôn chỗ cửa sổ cho c đc ko e' },
    { k: 'ai', text: 'Dạ thẻ 10 buổi dùng **cho 1 người** chị nha, bạn chị đi cùng thì lấy vé ngày riêng ạ. Chỗ cửa sổ thì ai tới trước ngồi trước, em **không giữ chắc** được; chị báo trước giờ tới thì em giữ **1 chỗ ở khu yên tĩnh** cho chị ạ.' },
    { k: 'kh', text: 'ok, lấy thẻ 10 buổi. T2 tuần sau c bắt đầu đi' },
    { k: 'cap', e: 'Xin thông tin đặt chỗ', t: 'AI xin tên, SĐT và giờ tới buổi đầu' },
    { k: 'ai', text: 'Dạ em ghi cho chị:\n– Thẻ thành viên 10 buổi, dùng trong 60 ngày: **690.000đ**\n– Buổi đầu: **T2 07/12**, giữ 1 chỗ khu yên tĩnh\nChị gửi em **họ tên, SĐT** và **giờ chị tới** để em kích hoạt thẻ, giữ chỗ nha.', d: 3200 },

    // Khách im sau khi được xin tên, SĐT, giờ tới → màn hình phụ: gắn thẻ (3 hashtag quảng cáo + thẻ từ cuộc chat), bám đuổi 3 tin
    { k: 'seen', d: 1200 },
    { k: 'cap', e: 'Khách im', t: 'Chưa gửi SĐT: Preny tự gắn thẻ khách', s: 'Hashtag của bài quảng cáo thành thẻ của khách' },
    { k: 'panel', v: 'tag', d: 900 },
    { k: 'p', a: 'tag1', d: 450 }, { k: 'p', a: 'tag2', d: 450 }, { k: 'p', a: 'tag3', d: 750 }, { k: 'p', a: 'tag4', d: 650 }, { k: 'p', a: 'tag5', d: 900 },
    { k: 'p', a: 'im', d: 1300 },
    { k: 'p', a: 'rule', d: 2600 },
    { k: 'cap', e: 'Bám đuổi theo thẻ', t: '3 tin ngắn: 15 phút, 3 tiếng, 20 tiếng', s: 'Chỉ nói về đúng thẻ 10 buổi khách đã chọn' },
    { k: 'time', nhan: '15 phút sau', gio: '15:04', ngay: 'T5 03/12/2026', d: 700 },
    { k: 'ai', text: 'Chị Linh ơi, em **giữ tạm 1 chỗ khu yên tĩnh** sáng T2 07/12 cho chị rồi ạ. Chị gửi em tên, SĐT, giờ tới để em kích hoạt **thẻ 10 buổi** nha 😊' },
    { k: 'p', a: 'r1', d: 900 },
    { k: 'time', nhan: '3 tiếng sau', gio: '17:49', ngay: 'T5 03/12/2026', d: 700 },
    { k: 'ai', text: 'Em gửi chị ảnh thật **khu yên tĩnh tầng 2** chụp chiều nay nha 💻 Bàn rộng, có ổ cắm sát chỗ ngồi, ánh sáng tự nhiên ạ.' },
    { k: 'ai', imgs: ['khu-yen-tinh', 'o-cam', 'goc-cua-so'] },
    { k: 'p', a: 'r2', d: 900 },
    { k: 'time', nhan: '20 tiếng sau', gio: '10:49', ngay: 'T6 04/12/2026', d: 700 },
    { k: 'ai', text: 'Chị gửi **tên, SĐT** trong **hôm nay** là em kích hoạt thẻ, **tặng thêm 1 buổi** (thành 11 buổi) cho chị ạ 🎁' },
    { k: 'p', a: 'r3', d: 1000 },
    { k: 'cap', e: 'Khách quay lại', t: 'Sau tin thứ 3, khách gửi tên, SĐT, giờ tới', s: 'AI kiểm tra thông tin trước khi lên đơn' },
    { k: 'kh', text: 'Khánh Linh 0938 517 62, T2 c tới 8h30 nha' },
    { k: 'p', a: 'reply', d: 1600 },
    { k: 'panel', v: null, d: 500 },
    { k: 'cap', e: 'Kiểm tra dữ liệu', t: 'SĐT thiếu 1 số: AI hỏi lại trước khi lên đơn' },
    { k: 'ai', text: 'Dạ em ghi giờ tới rồi ạ. SĐT chị gửi mới có **9 số**, chị kiểm tra lại giúp em để thẻ gắn đúng số của chị nha 😊' },
    { k: 'kh', text: 'à 0938 517 624 nha e' },
    { k: 'cap', e: 'Chốt đơn đặt chỗ', t: 'Tự tổng hợp đơn: gói, buổi đầu, giờ tới, SĐT' },
    { k: 'ai', text: 'Dạ chị kiểm tra lại đơn giúp em nha:\n– Thẻ thành viên 10 buổi + **tặng 1 buổi**, dùng trong 60 ngày\n– Buổi đầu: **T2 07/12**, tới 8h30\n– Giữ 1 chỗ khu yên tĩnh tầng 2\n– Tổng: **690.000đ**, thanh toán tại quầy buổi đầu\n– Khách: Khánh Linh · 0938 517 624\nChị xác nhận giúp em đơn này nha.', nut: 'Quản lý đơn hàng', d: 3400 },
    { k: 'cap', e: 'Xong', t: 'Khách chỉ cần nói "Ok"' },
    { k: 'kh', text: 'Ok e' },
    { k: 'ai', text: 'Dạ em lên đơn, kích hoạt thẻ cho chị liền ạ 💻', d: 1300 },

    // Chốt đơn → màn hình phụ: gửi đơn cho Facebook → đơn đặt chỗ tự động → lễ tân xác nhận
    { k: 'cap', e: 'Gửi đơn về Facebook', t: 'Sự kiện mua hàng gửi ngay lên Facebook', s: 'Quảng cáo tối ưu theo đơn thật' },
    { k: 'panel', v: 'capi', d: 900 },
    { k: 'p', a: 'flow', d: 1500 }, { k: 'p', a: 'event', d: 1300 }, { k: 'p', a: 'ok', d: 2200 },
    { k: 'cap', e: 'Đơn đặt chỗ tự động', t: 'Đơn tự lên Preny, ghi sẵn gói, buổi đầu, giờ tới. Không cần ghi tay.' },
    { k: 'panel', v: 'don', d: 900 },
    { k: 'p', a: 'f1', d: 550 }, { k: 'p', a: 'f2', d: 550 }, { k: 'p', a: 'f3', d: 550 }, { k: 'p', a: 'f4', d: 550 },
    { k: 'p', a: 'cho', d: 900 },
    { k: 'cap', e: 'Lễ tân xác nhận', t: 'Báo lễ tân: bấm 1 lần là đơn lên', s: 'Người thật kiểm tra lại chỗ ngồi, giờ tới' },
    { k: 'p', a: 'nv', d: 1700 }, { k: 'p', a: 'bam', d: 1100 },
    { k: 'p', a: 'xn', d: 3000 },
    { k: 'panel', v: null, d: 500 },

    // Đặt xong: tin cảm ơn kèm 5 món / dịch vụ đang giảm giá
    { k: 'cap', e: 'Bán thêm sau mua', t: 'Cảm ơn khách, gửi kèm 5 món đang giảm giá', s: 'Khách bấm đặt thêm ngay trong Messenger' },
    { k: 'ai', text: 'Dạ cảm ơn chị Linh nha 💚 Thẻ đã được xác nhận. Mấy món này đang giảm giá cho thành viên, chị xem thử nha:' },
    { k: 'car', sp: [
        { img: 'bac-xiu', ten: 'Combo bạc xỉu + bánh ngọt', gia: '54.000đ', cu: '60.000đ', giam: '-10%' },
        { img: 'cold-brew', ten: 'Cold brew cam sả', gia: '36.000đ', cu: '40.000đ', giam: '-10%' },
        { img: 'cheesecake', ten: 'Cheesecake việt quất', gia: '40.500đ', cu: '45.000đ', giam: '-10%' },
        { img: 'phong-hop', ten: 'Phòng họp 6 người · 2 giờ', gia: '270.000đ', cu: '300.000đ', giam: '-10%' },
        { img: 'locker', ten: 'Thuê tủ locker 1 tháng', gia: '90.000đ', cu: '100.000đ', giam: '-10%' },
      ], d: 5200 },

    // Chăm sóc sau bán qua Zalo: sau buổi đầu (T2 07/12). Không có tin nhắc trước giờ tới.
    { k: 'zalo', gio: '19:30', ngay: 'T2 07/12/2026', chip: 'Tối sau buổi làm việc đầu tiên', d: 1500 },
    { k: 'cap', e: 'Chăm sóc sau bán qua Zalo', t: 'Sau buổi đầu: AI hỏi chỗ ngồi có ổn không', s: 'Dặn cách dùng thẻ, mời nhắn quán trong tin Zalo OA' },
    { k: 'zns', zns: {
        img: 'khu-yen-tinh', tieuDe: 'Chị Linh ơi, buổi làm việc đầu ở Nhà Mây ổn không ạ?',
        noiDung: 'Nhà Mây Workspace cảm ơn chị đã đăng ký thẻ **#NM26127**. Chị lưu ý giúp em cách dùng thẻ nha:',
        dong: ['Mỗi buổi chị báo lễ tân **quẹt thẻ** khi tới', 'Muốn ngồi khu yên tĩnh, chị **nhắn trước** cho quán', 'Có gì chưa ưng, chị **nhắn quán** để em xử lý ạ'],
        nut: 'Nhắn quán',
      }, d: 5000 },
    { k: 'cap', e: 'ZBS · Món bán chạy', t: '1 tuần sau: gửi món được gọi nhiều qua Zalo', s: 'Khách không cần trả lời' },
    { k: 'zstamp', gio: '19:30', ngay: 'T2 14/12/2026', chip: '1 tuần sau', d: 800 },
    { k: 'zns', zns: {
        banner: ['ca-phe-da', 'cold-brew', 'banh', 'ca-phe'], nhan: 'ĐƯỢC GỌI NHIỀU TUẦN NÀY', mau: '#F97316',
        tieuDe: '🔥 Món được gọi nhiều nhất tại Nhà Mây',
        noiDung: '**Cà phê sữa đá**, **cold brew cam sả** và **bánh ngọt nhiều lớp** đang được thành viên gọi nhiều nhất tuần qua.',
        nut: 'Xem menu',
      }, d: 4600 },
    { k: 'cap', e: 'ZBS · Gia hạn thẻ', t: '1 tuần sau nữa: ưu đãi gia hạn thẻ thành viên', s: 'Kéo khách quay lại mua tiếp, không cần khách nhắn' },
    { k: 'zstamp', gio: '19:30', ngay: 'T2 21/12/2026', chip: '1 tuần sau', d: 800 },
    { k: 'zns', zns: {
        banner: ['quang-cao', 'cua-so', 'lounge', 'yen-tinh-2'], nhan: 'GIA HẠN THẺ · TẶNG 2 BUỔI',
        tieuDe: 'Gia hạn thẻ 10 buổi, tặng thêm 2 buổi',
        noiDung: 'Thành viên gia hạn **thẻ 10 buổi** trước 31/12/2026 được **tặng 2 buổi** và **1 giờ phòng họp**. Áp dụng tại quầy hoặc nhắn quán.',
        nut: 'Gia hạn thẻ',
      }, d: 4800 },

    { k: 'tongket', d: 8500 },
    { k: 'outro', d: 5200 },
  ],
  // Slide tổng kết cuối video (theo slide "Chốt lại 5 ô" nhóm thương mại điện tử; bám đuổi = 5 tin trong 7 ngày)
  tongKet: { tieuDe: 'Quy trình Preny AI giúp', em: 'tăng tỷ lệ chốt đơn', cot: [
    { ten: 'Khách hàng', icon: 'users', dong: ['Data thô', 'Sự kiện', 'Ads', 'Giới thiệu', 'Tự tìm đến'] },
    { ten: 'AI Chatbot', icon: 'bot', dong: ['Phản hồi nhanh tức thì', 'Trả lời thông tin, gửi các gói', 'Lấy thông tin và giữ chỗ'] },
    { ten: 'Bám đuổi', icon: 'bell', dong: ['Gửi 5 tin nhắn trong 7 ngày để bám đuổi khách hàng'] },
    { ten: 'Chốt đơn', icon: 'check', dong: ['Lên đơn đặt chỗ, thẻ thành viên', 'Gửi sự kiện mua hàng lên Facebook'] },
    { ten: 'Mua lại', icon: 'refresh', dong: ['Tự động gửi 1 tin nhắn mỗi tuần qua FB và Zalo', 'Món bán chạy, ưu đãi gia hạn thẻ'] },
  ] },
  panels: {
    tag: { av: 'KL', ten: 'Khánh Linh', sub: 'Messenger · bình luận quảng cáo Chỗ ngồi làm việc Quận 3',
      nhom: [['Thẻ từ hashtag bài quảng cáo', [['#workspace', 'qt hot'], ['#nhamay', 'qt hot'], ['#lamviecyentinh', 'ng']]],
             ['Thẻ từ cuộc chat', [['#baogia', 'ht'], ['#The10Buoi', 'qt']]]],
      im: 'Khách im từ 14:50, sau khi được xin tên, SĐT, giờ tới',
      rule: { lb: 'Bám đuổi theo thẻ #workspace', tieuDe: '3 tin ngắn về đúng thẻ 10 buổi khách đã chọn',
              dong: [['15 phút', 'Đã giữ tạm chỗ khu yên tĩnh T2'], ['3 tiếng', 'Gửi ảnh thật khu yên tĩnh, ổ cắm'], ['20 tiếng', 'Gửi trong hôm nay, tặng 1 buổi']] },
      reply: 'Khách gửi tên, SĐT, giờ tới · dừng bám đuổi' },
    capi: { tieuDe: 'Gửi đơn đặt chỗ cho Facebook', event: 'Purchase', nhan: 'SỰ KIỆN MUA HÀNG', giaTri: '690.000đ', pk: 'Purchase · 690.000đ',
      dong: [['Đơn đặt chỗ', '#NM26127 · Thẻ thành viên 10 buổi'], ['Nguồn khách', 'Bình luận quảng cáo Chỗ ngồi làm việc Quận 3 → Messenger'], ['Giá trị', '690.000 VND'], ['Event ID', 'NM26127-PURCHASE (chống trùng)']],
      ok: 'Facebook đã nhận sự kiện mua hàng' },
  },
  donHang: {
    loai: 'Đơn đặt chỗ', ma: '#NM26127', spNhan: 'Gói',
    sp: 'Thẻ thành viên 10 buổi', bien: '10 buổi + tặng 1 buổi · dùng trong 60 ngày', img: 'khu-yen-tinh', gia: '690.000đ',
    phi: ['Thanh toán', 'tại quầy buổi đầu'], nguoiNhan: 'Khách đặt · Số điện thoại', dcNhan: 'Buổi đầu · Giờ tới',
    nv: { ten: 'Lễ tân Quỳnh', av: 'LQ' },
    ten: 'Khánh Linh', sdt: '0938 517 624', dc: 'T2 07/12/2026 · tới 8:30 · giữ 1 chỗ khu yên tĩnh tầng 2', gio: '11:02 · 04/12/2026',
  },
};
