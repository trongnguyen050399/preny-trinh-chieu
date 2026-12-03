/* Kịch bản video demo NGANG 16:9: BÁNH SU KEM GIAO TẬN NƠI (nhóm thương mại điện tử), làm 03/12/2026 theo yêu cầu đồng nghiệp
   "thêm kịch bản bánh kem, có thể chia ra trường hợp, đặt ship giao đi, xin sđt và địa chỉ" (tiệm bánh su kem Singapore ở TP.HCM).
   Mạch tmdt (mẫu quạt trần / yến chưng tươi): 1 cảnh. Quảng cáo su kem Singapore → 2 bình luận chia 2 trường hợp
   (chị My hỏi hộp 12 cái ship Q7; anh Bảo hỏi đặt tháp su sinh nhật 40 cái) → trả lời "Mình check ib shop nha"
   → AI nhắn trước chị My: giá hộp 6 / hộp 12 + phí ship + đúng ảnh quảng cáo, hỏi vị → gửi 4 lựa chọn hộp 12 cái
   → khách hỏi bánh để được bao lâu, tặng sinh nhật đồng nghiệp chiều mai → AI nói đúng cách bảo quản (ngăn mát, 24 giờ),
     không hứa để ngoài cả ngày vẫn ngon; làm mẻ sáng mai, giao 14h → khách chọn mix 3 vị → AI hỏi mấy hộp → 2 hộp
   → xin SĐT + địa chỉ → im → gắn thẻ + bám đuổi 3 tin → khách gửi địa chỉ thiếu số nhà → AI hỏi lại → tóm tắt đơn
   → Purchase → đơn tự động → nhân viên xác nhận → 5 món giảm giá → Zalo 3 tin → tổng kết → logo.
   Trường hợp 2 (tháp su sinh nhật, tối thiểu 25 cái) nằm ở bình luận thứ 2 và ở slide "Bình luận" của bài 1.
   AI chỉ báo giá, gửi ảnh, hỏi vị, hỏi số hộp, xin SĐT + địa chỉ. Không có tin báo giao hàng, không nhắc trước giờ giao.
   Tên shop (Su Kem Bông Mây), mã, giá, khách, SĐT, địa chỉ là dữ liệu minh họa. Ảnh: Unsplash (ảnh thật, không có nhãn hiệu). */
window.VN_KB = {
  ten: 'Bánh su kem video ngang',
  ketSub: 'Để AI tư vấn bánh và chốt đơn giao tận nơi cho bạn',
  shop: { ten: 'Su Kem Bông Mây', av: 'BM', mau: '#D97706', sub: 'Thường trả lời ngay' },
  anh: {
    'quang-cao': '../assets/img/u/1791968858286-9582a3d1556d_800x800.jpg',  // su kem trên khay gỗ (ảnh quảng cáo)
    'me-banh': '../assets/img/u/1719637953713-c7230b621487_800x800.jpg',    // mẻ vỏ su vừa nướng trên vỉ
    'can-canh': '../assets/img/u/1786918467116-045c0f772b1f_800x800.jpg',   // cận cảnh su kem
    'vani': '../assets/img/u/1653941614335-6ff2e9cd459d_800x800.jpg',       // su kem nhân vani
    'socola': '../assets/img/u/1606163050754-05a6a7530815_800x800.jpg',     // su kem phủ socola
    'socola-2': '../assets/img/u/1606163050616-538bc0360157_800x800.jpg',   // su socola nhân kem trắng
    'cat-doi': '../assets/img/u/1566760376180-761e3e2c6c98_800x800.jpg',    // su kem cắt đôi thấy nhân
    'lam-banh': '../assets/img/u/1625489461079-bcfdfe726d51_800x800.jpg',   // thợ bánh bơm kem
    'thap-su': '../assets/img/u/1786918466306-74a80ea8f3ab_800x800.jpg',    // tháp su kem trên đế bạc
    'thap-su-2': '../assets/img/u/1786918466787-9b2b740ee6d9_800x800.jpg',  // tháp su kem tiệc
    'eclair': '../assets/img/u/1582217308209-2207886c55bd_800x800.jpg',     // eclair socola
    'eclair-2': '../assets/img/u/1552598827-ea6f80fcbcfc_800x800.jpg',      // eclair trên đĩa
    'su-dau': '../assets/img/u/1617026061250-62b474264442_800x800.jpg',     // su kem dâu tây
    'su-socola-chay': '../assets/img/u/1602903489862-1fe54b1f5ff2_800x800.jpg', // su nhân custard phủ socola
    'tra-xanh': '../assets/img/u/1783141101164-595ee59bbb25_800x800.jpg',   // su kem nhân trà xanh
    'tra-xanh-2': '../assets/img/u/1626685214164-23330202e175_800x800.jpg', // su trà xanh trên đĩa đá
    'tart-trung': '../assets/img/u/1591107576521-87091dc07797_800x800.jpg', // bánh tart trứng
    'cuon': '../assets/img/u/1694449052833-57aebb388474_800x800.jpg',       // bông lan cuộn kem
    'hop': '../assets/img/u/1622071726728-c32575ae96a3_800x800.jpg',        // hộp giấy đựng su kem nhiều vị
    'tiec': '../assets/img/u/1621857524725-fdfeae3465dc_800x800.jpg',       // bàn tiệc bánh ngọt
    'sinh-nhat': '../assets/img/u/1631857455684-a54a2f03665f_800x800.jpg',  // tiệc sinh nhật ngoài trời
    'noel': '../assets/img/u/1606589121315-122f5983c394_800x800.jpg',       // bánh Noel
    'noel-2': '../assets/img/u/1574352529920-f763ca416c58_800x800.jpg',     // bánh trên đế, trang trí Noel
  },
  beats: [
    { k: 'intro', d: 4200 },

    /* ================= BÌNH LUẬN QUẢNG CÁO → INBOX (cảnh duy nhất) ================= */
    { k: 'canh', nhan: 'Bình luận quảng cáo → Inbox', gio: '14:46' },
    { k: 'ad', ad: {
        img: 'quang-cao', nhan: 'MESSENGER', tieuDe: 'Su kem Singapore · giao nhanh nội thành', nut: 'Gửi tin nhắn',
        text: 'SU KEM SINGAPORE, NHÂN KEM TƯƠI MÁT LẠNH 🧁 Vỏ giòn, kem không ngấy, làm mới mỗi sáng. Hộp 6 cái 58K, hộp 12 cái 115K. Có vani, socola, trà xanh. Giao nhanh nội thành TP.HCM. #sukem #banhsukem #anvatsaigon',
      }, d: 1500 },
    { k: 'cap', e: 'Bình luận hỏi mua', t: 'Khách hỏi hộp 12 cái ship Quận 7', s: 'Một khách khác hỏi đặt tháp su sinh nhật' },
    { k: 'cmt', i: 0, ten: 'Thảo My', av: 'TM', text: 'Hộp 12 cái ship Q7 đc ko shop?' },
    { k: 'cmt', i: 1, ten: 'Gia Bảo', av: 'GB', text: 'Đặt tháp su sinh nhật 40 cái đc ko shop?' },
    { k: 'cap', e: 'Trả lời cả 2 bình luận', t: 'Trả lời ngắn gọn, mời khách vào inbox', s: 'Mỗi trường hợp tư vấn riêng trong tin nhắn' },
    { k: 'rep', i: 0, text: 'Mình check ib shop nha 💬' },
    { k: 'rep', i: 1, text: 'Mình check ib shop nha 💬' },
    { k: 'ms', ref: { loai: 'cmt', img: 'quang-cao', dong1: 'Bạn đã bình luận về quảng cáo của Su Kem Bông Mây', dong2: '"Hộp 12 cái ship Q7 đc ko shop?"' }, gio: '14:47' },
    { k: 'cap', e: 'AI nhắn trước', t: 'Inbox trước: báo giá, phí ship, đúng ảnh quảng cáo', s: 'Rồi hỏi khách muốn vị nào' },
    { k: 'ai', text: 'Dạ chào chị My, su kem Singapore bên em hộp **6 cái 58.000đ**, hộp **12 cái 115.000đ** ạ. Ship Q7 được chị nha, phí ship **25.000đ**.' },
    { k: 'ai', img: 'quang-cao' },
    { k: 'ai', text: 'Chị muốn lấy **vị nào** ạ: vani, socola, trà xanh hay hộp mix 3 vị?' },
    { k: 'cap', e: 'Gửi đúng các vị', t: 'Khách hỏi có vị gì: AI gửi 4 lựa chọn hộp 12 cái', s: 'Ảnh, tên, giá từng hộp' },
    { k: 'kh', text: 'có mấy vị e, gửi c xem' },
    { k: 'ai', text: 'Dạ hộp 12 cái bên em có 4 lựa chọn ạ:' },
    { k: 'ai', menu: { tieuDe: '🧁 Su kem Singapore · hộp 12 cái', mon: [
        { img: 'vani', ten: 'Hộp vani', gia: '115.000đ' },
        { img: 'socola', ten: 'Hộp socola', gia: '125.000đ' },
        { img: 'tra-xanh', ten: 'Hộp trà xanh', gia: '125.000đ' },
        { img: 'hop', ten: 'Hộp mix 3 vị', gia: '125.000đ' },
      ] }, d: 3400 },
    { k: 'cap', e: 'Không hứa bừa', t: 'Hỏi bánh để được bao lâu: AI nói đúng cách bảo quản', s: 'Không hứa để ngoài cả ngày vẫn ngon' },
    { k: 'kh', text: 'bánh để đc bao lâu e? c mua tặng sinh nhật đồng nghiệp chiều mai' },
    { k: 'ai', text: 'Dạ su kem ngon nhất **trong ngày**, để **ngăn mát tủ lạnh** dùng trong **24 giờ**, không để ngoài nắng lâu chị nha. Chị tặng chiều mai thì em làm **mẻ sáng mai**, giao **14h T6 04/12**, kèm túi giữ lạnh cho bánh tươi nhất ạ.' },
    { k: 'kh', text: 'ok e, lấy hộp mix 3 vị' },
    { k: 'ai', text: 'Dạ hộp mix vani, socola, trà xanh giá **125.000đ/hộp** ạ. Chị lấy **mấy hộp** ạ?' },
    { k: 'kh', text: '2 hộp nha' },
    { k: 'cap', e: 'Xin thông tin giao', t: 'AI xin SĐT và địa chỉ để lên đơn' },
    { k: 'ai', text: 'Dạ em ghi cho chị:\n– 2 hộp su kem 12 cái, mix 3 vị: 250.000đ\n– Phí ship Q7: 25.000đ\n– Giao 14h T6 04/12, kèm túi giữ lạnh\nChị gửi em **SĐT và địa chỉ** để em lên đơn nha.', d: 3200 },

    // Khách im sau khi được xin SĐT, địa chỉ → màn hình phụ: gắn thẻ (3 hashtag quảng cáo + thẻ từ cuộc chat), bám đuổi 3 tin
    { k: 'seen', d: 1200 },
    { k: 'cap', e: 'Khách im', t: 'Chưa gửi SĐT: Preny tự gắn thẻ khách', s: 'Hashtag của bài quảng cáo thành thẻ của khách' },
    { k: 'panel', v: 'tag', d: 900 },
    { k: 'p', a: 'tag1', d: 450 }, { k: 'p', a: 'tag2', d: 450 }, { k: 'p', a: 'tag3', d: 750 }, { k: 'p', a: 'tag4', d: 650 }, { k: 'p', a: 'tag5', d: 900 },
    { k: 'p', a: 'im', d: 1300 },
    { k: 'p', a: 'rule', d: 2600 },
    { k: 'cap', e: 'Bám đuổi theo thẻ', t: '3 tin ngắn: 15 phút, 3 tiếng, 20 tiếng', s: 'Chỉ nói về đúng 2 hộp mix khách đã chọn' },
    { k: 'time', nhan: '15 phút sau', gio: '15:04', ngay: 'T5 03/12/2026', d: 700 },
    { k: 'ai', text: 'Chị My ơi, em giữ cho chị **2 hộp su kem mix 3 vị**, giao 14h chiều mai rồi ạ. Chị gửi em SĐT, địa chỉ để em lên đơn nha 😊' },
    { k: 'p', a: 'r1', d: 900 },
    { k: 'time', nhan: '3 tiếng sau', gio: '17:49', ngay: 'T5 03/12/2026', d: 700 },
    { k: 'ai', text: 'Em gửi chị ảnh thật mẻ su kem bên em nha 🧁 Vỏ giòn, nhân kem tươi, đóng **hộp giấy kèm túi giữ lạnh** ạ.' },
    { k: 'ai', imgs: ['me-banh', 'cat-doi', 'hop'] },
    { k: 'p', a: 'r2', d: 900 },
    { k: 'time', nhan: '20 tiếng sau', gio: '10:49', ngay: 'T6 04/12/2026', d: 700 },
    { k: 'ai', text: 'Chị gửi **SĐT, địa chỉ** trước **12h trưa nay** là em kịp giao 14h, **miễn phí ship 25.000đ** ạ 🎁' },
    { k: 'p', a: 'r3', d: 1000 },
    { k: 'cap', e: 'Khách quay lại', t: 'Sau tin thứ 3, khách gửi SĐT và địa chỉ', s: 'AI kiểm tra thông tin trước khi lên đơn' },
    { k: 'kh', text: 'Thảo My 0907 238 516, giao cty c ở Tân Phong Q7 nha' },
    { k: 'p', a: 'reply', d: 1600 },
    { k: 'panel', v: null, d: 500 },
    { k: 'cap', e: 'Kiểm tra dữ liệu', t: 'Địa chỉ thiếu số nhà: AI hỏi lại trước khi lên đơn' },
    { k: 'ai', text: 'Dạ em ghi SĐT rồi ạ. Chị cho em xin **số nhà, tên đường** và **tầng** của công ty để shipper giao đúng giờ nha 😊' },
    { k: 'kh', text: '23 Nguyễn Lương Bằng, tầng 5 e' },
    { k: 'cap', e: 'Chốt đơn', t: 'Tự tổng hợp đơn: số hộp, vị, giờ giao, SĐT, địa chỉ' },
    { k: 'ai', text: 'Dạ chị kiểm tra lại đơn giúp em nha:\n– 2 hộp su kem 12 cái, mix vani · socola · trà xanh\n– Phí ship: **miễn phí**\n– Tổng: **250.000đ**\n– Giao: 14h T6 04/12, kèm túi giữ lạnh\n– Người nhận: Thảo My · 0907 238 516\n– Tầng 5, số 23 Nguyễn Lương Bằng, P. Tân Phong, Q.7\nChị xác nhận giúp em đơn này nha.', nut: 'Quản lý đơn hàng', d: 3400 },
    { k: 'cap', e: 'Xong', t: 'Khách chỉ cần nói "Ok"' },
    { k: 'kh', text: 'Ok e' },
    { k: 'ai', text: 'Dạ em lên đơn, bếp làm bánh cho chị liền, 14h shipper giao tới ạ 🧁', d: 1300 },

    // Chốt đơn → màn hình phụ: gửi đơn hàng cho Facebook → đơn tự động → nhân viên xác nhận
    { k: 'cap', e: 'Gửi đơn về Facebook', t: 'Sự kiện mua hàng gửi ngay lên Facebook', s: 'Quảng cáo tối ưu theo đơn thật' },
    { k: 'panel', v: 'capi', d: 900 },
    { k: 'p', a: 'flow', d: 1500 }, { k: 'p', a: 'event', d: 1300 }, { k: 'p', a: 'ok', d: 2200 },
    { k: 'cap', e: 'Đơn hàng tự động', t: 'Đơn tự lên trên Preny, ghi sẵn vị bánh và giờ giao. Shop chỉ việc giao.' },
    { k: 'panel', v: 'don', d: 900 },
    { k: 'p', a: 'f1', d: 550 }, { k: 'p', a: 'f2', d: 550 }, { k: 'p', a: 'f3', d: 550 }, { k: 'p', a: 'f4', d: 550 },
    { k: 'p', a: 'cho', d: 900 },
    { k: 'cap', e: 'Nhân viên xác nhận', t: 'Báo nhân viên: bấm 1 lần là đơn lên', s: 'Người thật kiểm tra lại trước khi giao' },
    { k: 'p', a: 'nv', d: 1700 }, { k: 'p', a: 'bam', d: 1100 },
    { k: 'p', a: 'xn', d: 3000 },
    { k: 'panel', v: null, d: 500 },

    // Mua xong: tin cảm ơn kèm 5 sản phẩm đang giảm giá
    { k: 'cap', e: 'Bán thêm sau mua', t: 'Cảm ơn khách, gửi kèm 5 món đang giảm giá', s: 'Khách bấm "Mua ngay" ngay trong Messenger' },
    { k: 'ai', text: 'Dạ cảm ơn chị My nha 💛 Đơn đã được xác nhận, 14h bánh tới công ty chị. Tiệm đang giảm giá mấy món khách hay đặt thêm cho tiệc, chị xem thử nha:' },
    { k: 'car', sp: [
        { img: 'thap-su', ten: 'Tháp su kem sinh nhật 25 cái', gia: '270.000đ', cu: '300.000đ', giam: '-10%' },
        { img: 'eclair', ten: 'Eclair socola hộp 4 cái', gia: '72.000đ', cu: '80.000đ', giam: '-10%' },
        { img: 'su-dau', ten: 'Su kem dâu tây hộp 6 cái', gia: '63.000đ', cu: '70.000đ', giam: '-10%' },
        { img: 'tart-trung', ten: 'Bánh tart trứng hộp 6 cái', gia: '54.000đ', cu: '60.000đ', giam: '-10%' },
        { img: 'cuon', ten: 'Bông lan cuộn kem tươi', gia: '81.000đ', cu: '90.000đ', giam: '-10%' },
      ], d: 5200 },

    // Chăm sóc sau bán qua Zalo
    { k: 'zalo', gio: '19:30', ngay: 'T6 04/12/2026', chip: 'Tối hôm giao · khách đã nhận bánh', d: 1500 },
    { k: 'cap', e: 'Chăm sóc sau bán qua Zalo', t: 'Bánh đã giao: AI hỏi tiệc có vui không', s: 'Dặn cách cất bánh dư, mời nhắn shop trong tin Zalo OA' },
    { k: 'zns', zns: {
        img: 'vani', tieuDe: 'Chị My ơi, bánh su tới kịp tiệc chiều nay không ạ?',
        noiDung: 'Su Kem Bông Mây cảm ơn chị đã đặt đơn **#BM26124**. Bánh còn dư thì chị lưu ý giúp em nha:',
        dong: ['Cất **ngăn mát tủ lạnh**, dùng trong 24 giờ', '**Không để ngăn đá**, vỏ bánh sẽ bị mềm', 'Bánh có gì chưa ưng, chị **nhắn shop** để em xử lý ạ'],
        nut: 'Nhắn shop',
      }, d: 5000 },
    { k: 'cap', e: 'ZBS · Món bán chạy', t: '1 tuần sau: gửi món bán chạy qua Zalo', s: 'Khách không cần trả lời' },
    { k: 'zstamp', gio: '19:30', ngay: 'T6 11/12/2026', chip: '1 tuần sau', d: 800 },
    { k: 'zns', zns: {
        banner: ['thap-su', 'socola', 'tra-xanh', 'eclair'], nhan: 'TOP BÁN CHẠY TUẦN NÀY', mau: '#F97316',
        tieuDe: '🔥 Top bánh bán chạy tuần này tại Bông Mây',
        noiDung: '**Tháp su kem sinh nhật**, **su kem socola** và **su kem trà xanh** đang được khách đặt nhiều nhất tuần qua.',
        nut: 'Xem ngay',
      }, d: 4600 },
    { k: 'cap', e: 'ZBS · Tiệc Noel', t: '1 tuần sau nữa: ưu đãi tháp su kem Noel', s: 'Kéo khách quay lại đặt tiếp, không cần khách nhắn' },
    { k: 'zstamp', gio: '19:30', ngay: 'T6 18/12/2026', chip: '1 tuần sau', d: 800 },
    { k: 'zns', zns: {
        banner: ['noel', 'thap-su-2', 'su-dau', 'noel-2'], nhan: 'TIỆC NOEL CÙNG SU KEM',
        tieuDe: 'Tháp su kem Noel giảm 15%',
        noiDung: '**Tháp su kem 25 cái** trang trí Noel cho tiệc công ty, tiệc gia đình. Giảm **15%** cho khách đã đặt, giao tận nơi nội thành. Áp dụng đến hết 25/12/2026.',
        nut: 'Đặt tháp su',
      }, d: 4800 },

    { k: 'tongket', d: 8500 },
    { k: 'outro', d: 5200 },
  ],
  // Slide tổng kết cuối video (theo slide "Chốt lại 5 ô" nhóm thương mại điện tử; bám đuổi = 5 tin trong 7 ngày)
  tongKet: { tieuDe: 'Quy trình Preny AI giúp', em: 'tăng tỷ lệ chốt đơn', cot: [
    { ten: 'Khách hàng', icon: 'users', dong: ['Data thô', 'Sự kiện', 'Ads', 'Giới thiệu', 'Tự tìm đến'] },
    { ten: 'AI Chatbot', icon: 'bot', dong: ['Phản hồi nhanh tức thì', 'Hỏi vị bánh, số hộp, giờ giao', 'Lấy thông tin và chốt đơn'] },
    { ten: 'Bám đuổi', icon: 'bell', dong: ['Gửi 5 tin nhắn trong 7 ngày để bám đuổi khách hàng'] },
    { ten: 'Chốt đơn', icon: 'check', dong: ['Lên đơn', 'Gửi sự kiện mua hàng lên Facebook'] },
    { ten: 'Mua lại', icon: 'refresh', dong: ['Tự động gửi 1 tin nhắn mỗi tuần qua FB và Zalo', 'Sản phẩm bán chạy, giảm giá, sản phẩm mới'] },
  ] },
  panels: {
    tag: { av: 'TM', ten: 'Thảo My', sub: 'Messenger · bình luận quảng cáo Su kem Singapore',
      nhom: [['Thẻ từ hashtag bài quảng cáo', [['#sukem', 'qt hot'], ['#banhsukem', 'qt hot'], ['#anvatsaigon', 'ng']]],
             ['Thẻ từ cuộc chat', [['#baogia', 'ht'], ['#Hop12_Mix3Vi', 'qt']]]],
      im: 'Khách im từ 14:49, sau khi được xin SĐT, địa chỉ',
      rule: { lb: 'Bám đuổi theo thẻ #sukem', tieuDe: '3 tin ngắn về đúng 2 hộp mix khách đã chọn',
              dong: [['15 phút', 'Đã giữ 2 hộp mix, giao 14h mai'], ['3 tiếng', 'Gửi ảnh thật mẻ bánh, hộp giao'], ['20 tiếng', 'Gửi trước 12h, miễn phí ship']] },
      reply: 'Khách gửi SĐT, địa chỉ · dừng bám đuổi' },
    capi: { tieuDe: 'Gửi đơn hàng cho Facebook', event: 'Purchase', nhan: 'SỰ KIỆN MUA HÀNG', giaTri: '250.000đ', pk: 'Purchase · 250.000đ',
      dong: [['Đơn hàng', '#BM26124 · 2 hộp su kem mix 3 vị'], ['Nguồn khách', 'Bình luận quảng cáo Su kem Singapore → Messenger'], ['Giá trị', '250.000 VND'], ['Event ID', 'BM26124-PURCHASE (chống trùng)']],
      ok: 'Facebook đã nhận sự kiện mua hàng' },
  },
  donHang: {
    ma: '#BM26124', sp: 'Su kem Singapore hộp 12 cái · mix 3 vị', bien: '2 hộp · vani, socola, trà xanh · giao 14h T6 04/12', img: 'hop', gia: '250.000đ',
    nv: { ten: 'Nhân viên Hằng', av: 'NH' },
    ten: 'Thảo My', sdt: '0907 238 516', dc: 'Tầng 5, số 23 Nguyễn Lương Bằng, P. Tân Phong, Q.7, TP.HCM', gio: '10:58 · 04/12/2026',
  },
};
