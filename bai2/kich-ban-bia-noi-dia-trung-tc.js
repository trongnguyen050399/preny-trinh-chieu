/* Kịch bản video demo NGANG 16:9: BIA NỘI ĐỊA TRUNG (bán lẻ online), nhóm thương mại điện tử, làm 04/12/2026
   theo yêu cầu "làm TMDT ngành bán bia nội địa trung" (kèm link trang Facebook; trang bị khóa 18+, phải đăng nhập mới xem
   nên sản phẩm, giá là dữ liệu tự đặt để minh họa).
   Mạch tmdt (mẫu thực phẩm bán lẻ): 1 cảnh. Quảng cáo bia lon 500ml → 2 bình luận (anh Tuấn hỏi giá thùng lúa mạch;
   anh Việt hỏi ship Hà Nội, hạn dùng) → "Mình check ib shop nha" → AI nhắn trước anh Tuấn: giá + đúng ảnh quảng cáo, hỏi thích êm hay đậm
   → khách hỏi loại khác → AI gửi 4 lựa chọn → khách hỏi nhãn phụ tiếng Việt, "bia lúa mì uống mát gan"
   → AI nói nhãn phụ, hạn dùng theo dữ liệu shop; không nói bia tốt cho sức khỏe → khách chọn combo 2 thùng → AI hỏi mấy combo
   → xin SĐT + địa chỉ → im → thẻ + bám đuổi 3 tin → khách gửi địa chỉ thiếu số nhà → AI hỏi lại → tóm tắt đơn → Purchase
   → đơn tự động → nhân viên xác nhận → 5 món giảm giá → Zalo 3 tin → tổng kết → logo.
   Đồ uống có cồn: quảng cáo ghi "Chỉ bán cho khách từ 18 tuổi", tin Zalo dặn "Đã uống rượu bia, không lái xe".
   AI chỉ báo giá, gửi ảnh, hỏi vị, hỏi số combo, xin SĐT + địa chỉ. Không có tin báo giao hàng.
   Tên shop (Bia Nhập Phương Bắc), sản phẩm, mã, giá, khách, SĐT, địa chỉ là dữ liệu minh họa, không dùng tên hãng bia thật.
   Ảnh: Unsplash (ảnh thật, không có nhãn hiệu). */
window.VN_KB = {
  ten: 'Bia nội địa Trung video ngang',
  ketSub: 'Để AI tư vấn từng loại bia và chốt đơn thùng cho bạn',
  shop: { ten: 'Bia Nhập Phương Bắc', av: 'PB', mau: '#B45309', sub: 'Thường trả lời ngay' },
  anh: {
    'quang-cao': '../assets/img/u/1618162803775-cd146ebac4c5_800x800.jpg', // ly bia vàng cạnh đá lạnh (ảnh quảng cáo)
    'lua-mach': '../assets/img/u/1579065436839-f2bb127c5606_800x800.jpg',  // ly bia vàng trong
    'lua-mi': '../assets/img/u/1630446070374-df1ec648ac65_800x800.jpg',    // ly bia lúa mì bọt dày
    'tulip': '../assets/img/u/1725148029785-397acd3c1be3_800x800.jpg',     // ly bia chân tulip
    'bia-den': '../assets/img/u/1786034760030-ebb73ae68099_800x800.jpg',   // ly bia đen bọt dày
    'combo': '../assets/img/u/1643005499783-e1548452f68a_800x800.jpg',     // khay 4 ly bia nhiều màu
    'lon-bac': '../assets/img/u/1777991642395-84d980dcb733_800x800.jpg',   // lon nhôm trơn
    'lon-vang': '../assets/img/u/1699107026490-28826be799d8_800x800.jpg',  // nắp lon vàng
    'rot': '../assets/img/u/1566633806327-68e152aaf26d_800x800.jpg',       // rót bia vào ly
    'cung-ly': '../assets/img/u/1698925724585-80e161c60a9a_800x800.jpg',   // cụng ly
    'bia-coc': '../assets/img/u/1504502350688-00f5d59bbdeb_800x800.jpg',   // cốc bia đỏ hổ phách
    'trai-cay': '../assets/img/u/1564821479981-9e8d06e2ec47_800x800.jpg',  // 2 ly bia đỏ và vàng
    'dau-phong': '../assets/img/u/1575399872095-9363bf262e64_800x800.jpg', // đậu phộng
    'dau-phong-2': '../assets/img/u/1574706052773-943579c15a01_800x800.jpg', // đậu phộng rang
    'muc': '../assets/img/u/1578235715566-31c576410ae1_800x800.jpg',       // mực khô
    'bot': '../assets/img/u/1709010454595-1e8328c9f3c3_800x800.jpg',       // bọt bia cận cảnh
    'ly-cao': '../assets/img/u/1618183479302-1e0aa382c36b_800x800.jpg',    // ly bia cao nền tối
  },
  beats: [
    { k: 'intro', d: 4200 },

    /* ================= BÌNH LUẬN QUẢNG CÁO → INBOX (cảnh duy nhất) ================= */
    { k: 'canh', nhan: 'Bình luận quảng cáo → Inbox', gio: '15:20' },
    { k: 'ad', ad: {
        img: 'quang-cao', nhan: 'MESSENGER', tieuDe: 'Bia nội địa Trung lon 500ml · thùng từ 199K', nut: 'Gửi tin nhắn',
        text: 'BIA NỘI ĐỊA TRUNG LON 500ML 🍺 Lúa mạch êm, lúa mì thơm, bia đen đậm vị. Hàng nhập có nhãn phụ tiếng Việt, hạn dùng in dưới đáy lon. Thùng 12 lon từ 199K, combo 2 thùng miễn ship. Chỉ bán cho khách từ 18 tuổi. #bianoidiatrung #bialon #combobia',
      }, d: 1500 },
    { k: 'cap', e: 'Bình luận hỏi mua', t: 'Khách hỏi giá thùng bia lúa mạch', s: 'Một khách khác hỏi ship Hà Nội, hạn dùng' },
    { k: 'cmt', i: 0, ten: 'Đức Tuấn', av: 'ĐT', text: 'Thùng lúa mạch giá sao shop?' },
    { k: 'cmt', i: 1, ten: 'Quốc Việt', av: 'QV', text: 'Ship Hà Nội mấy ngày, hạn dùng tới khi nào shop?' },
    { k: 'cap', e: 'Trả lời cả 2 bình luận', t: 'Trả lời ngắn gọn, mời khách vào inbox', s: 'Mỗi khách được tư vấn riêng trong tin nhắn' },
    { k: 'rep', i: 0, text: 'Mình check ib shop nha 💬' },
    { k: 'rep', i: 1, text: 'Mình check ib shop nha 💬' },
    { k: 'ms', ref: { loai: 'cmt', img: 'quang-cao', dong1: 'Bạn đã bình luận về quảng cáo của Bia Nhập Phương Bắc', dong2: '"Thùng lúa mạch giá sao shop?"' }, gio: '15:21' },
    { k: 'cap', e: 'AI nhắn trước', t: 'Inbox trước: báo giá thùng, đúng ảnh quảng cáo', s: 'Rồi hỏi khách thích vị êm hay đậm' },
    { k: 'ai', text: 'Dạ chào anh Tuấn, **bia lúa mạch lon 500ml** thùng **12 lon** giá **199.000đ** ạ.' },
    { k: 'ai', img: 'quang-cao' },
    { k: 'ai', text: 'Anh thích vị **êm nhẹ hay đậm** ạ, để em gợi ý loại hợp?' },
    { k: 'cap', e: 'Gửi đúng các loại', t: 'Khách muốn vị đậm hơn: AI gửi 4 lựa chọn', s: 'Ảnh, tên, giá từng loại' },
    { k: 'kh', text: 'a thích đậm chút. có loại nào khác ko e, cuối tuần nhậu với anh em' },
    { k: 'ai', text: 'Dạ bên em có mấy lựa chọn này ạ:' },
    { k: 'ai', menu: { tieuDe: '🍺 Bia nội địa Trung · lon 500ml', mon: [
        { img: 'lua-mach', ten: 'Lúa mạch · thùng 12 lon', gia: '199.000đ' },
        { img: 'lua-mi', ten: 'Lúa mì (bia trắng) · thùng 12 lon', gia: '239.000đ' },
        { img: 'bia-den', ten: 'Bia đen · thùng 12 lon', gia: '259.000đ' },
        { img: 'combo', ten: 'Combo 2 thùng tự chọn, miễn ship', gia: '419.000đ' },
      ] }, d: 3400 },
    { k: 'cap', e: 'Không nói bừa', t: 'Hỏi nhãn phụ, "uống mát gan": AI nói đúng dữ liệu', s: 'Không nói bia tốt cho sức khỏe' },
    { k: 'kh', text: 'bia có nhãn phụ tiếng Việt ko e? nghe nói bia lúa mì uống mát gan hả' },
    { k: 'ai', text: 'Dạ mỗi lon đều có **nhãn phụ tiếng Việt** ghi nhà nhập khẩu, **hạn dùng in dưới đáy lon**, lô này hạn tới **09/2027** ạ. Còn mát gan thì em **không dám nói** ạ, bia vẫn là đồ uống có cồn, anh em mình uống vừa phải nha 🍺' },
    { k: 'kh', text: 'ok lấy combo 2 thùng: 1 lúa mì, 1 bia đen nha' },
    { k: 'ai', text: 'Dạ combo 2 thùng: **1 thùng lúa mì + 1 thùng bia đen**, giá **419.000đ**, **miễn ship** ạ. Anh lấy **mấy combo** ạ?' },
    { k: 'kh', text: '1 combo thôi e' },
    { k: 'cap', e: 'Xin thông tin giao', t: 'AI xin SĐT và địa chỉ để lên đơn' },
    { k: 'ai', text: 'Dạ em ghi cho anh:\n– 1 combo 2 thùng: 1 thùng lúa mì + 1 thùng bia đen (24 lon 500ml)\n– Giá: 419.000đ, miễn ship\nAnh gửi em **SĐT và địa chỉ** để em lên đơn nha.', d: 3000 },

    // Khách im sau khi được xin SĐT, địa chỉ → màn hình phụ: gắn thẻ (3 hashtag quảng cáo + thẻ từ cuộc chat), bám đuổi 3 tin
    { k: 'seen', d: 1200 },
    { k: 'cap', e: 'Khách im', t: 'Chưa gửi SĐT: Preny tự gắn thẻ khách', s: 'Hashtag của bài quảng cáo thành thẻ của khách' },
    { k: 'panel', v: 'tag', d: 900 },
    { k: 'p', a: 'tag1', d: 450 }, { k: 'p', a: 'tag2', d: 450 }, { k: 'p', a: 'tag3', d: 750 }, { k: 'p', a: 'tag4', d: 650 }, { k: 'p', a: 'tag5', d: 900 },
    { k: 'p', a: 'im', d: 1300 },
    { k: 'p', a: 'rule', d: 2600 },
    { k: 'cap', e: 'Bám đuổi theo thẻ', t: '3 tin ngắn: 15 phút, 3 tiếng, 20 tiếng', s: 'Chỉ nói về đúng combo khách đã chọn' },
    { k: 'time', nhan: '15 phút sau', gio: '15:38', ngay: 'T6 04/12/2026', d: 700 },
    { k: 'ai', text: 'Anh Tuấn ơi, em giữ cho anh **combo 1 thùng lúa mì + 1 thùng bia đen** rồi ạ. Anh gửi em SĐT, địa chỉ để kịp cho cuối tuần nha 🍺' },
    { k: 'p', a: 'r1', d: 900 },
    { k: 'time', nhan: '3 tiếng sau', gio: '18:23', ngay: 'T6 04/12/2026', d: 700 },
    { k: 'ai', text: 'Em gửi anh ảnh thật 2 loại anh chọn nha: **lúa mì** rót ra vàng đục, bọt dày; **bia đen** màu nâu sẫm, thơm mạch nha rang. Ngon nhất khi **ướp lạnh 4–6°C** ạ.' },
    { k: 'ai', imgs: ['lua-mi', 'bia-den', 'rot'] },
    { k: 'p', a: 'r2', d: 900 },
    { k: 'time', nhan: '20 tiếng sau', gio: '11:23', ngay: 'T7 05/12/2026', d: 700 },
    { k: 'ai', text: 'Anh gửi **SĐT, địa chỉ** trước **12h trưa nay** là em đi đơn trong chiều, **tặng thêm 1 hũ đậu phộng rang** để nhắm ạ 🎁' },
    { k: 'p', a: 'r3', d: 1000 },
    { k: 'cap', e: 'Khách quay lại', t: 'Sau tin thứ 3, khách gửi SĐT và địa chỉ', s: 'AI kiểm tra thông tin trước khi lên đơn' },
    { k: 'kh', text: 'Đức Tuấn 0983 417 265, ngõ 58 Trần Bình, Mai Dịch, Cầu Giấy HN' },
    { k: 'p', a: 'reply', d: 1600 },
    { k: 'panel', v: null, d: 500 },
    { k: 'cap', e: 'Kiểm tra dữ liệu', t: 'Địa chỉ thiếu số nhà: AI hỏi lại trước khi lên đơn' },
    { k: 'ai', text: 'Dạ em ghi SĐT rồi ạ. Địa chỉ anh gửi **chưa có số nhà** trong ngõ 58, anh bổ sung giúp em để shipper giao đúng nha 😊' },
    { k: 'kh', text: 'số 12 nha e' },
    { k: 'cap', e: 'Chốt đơn', t: 'Tự tổng hợp đơn: combo, loại bia, SĐT, địa chỉ' },
    { k: 'ai', text: 'Dạ anh kiểm tra lại đơn giúp em nha:\n– 1 combo 2 thùng: 1 thùng lúa mì + 1 thùng bia đen\n– Quà tặng: 1 hũ đậu phộng rang\n– Phí ship: **miễn phí**\n– Tổng: **419.000đ**\n– Người nhận: Đức Tuấn · 0983 417 265\n– Số 12 ngõ 58 Trần Bình, Mai Dịch, Cầu Giấy, Hà Nội\nAnh xác nhận giúp em đơn này nha.', nut: 'Quản lý đơn hàng', d: 3400 },
    { k: 'cap', e: 'Xong', t: 'Khách chỉ cần nói "Ok"' },
    { k: 'kh', text: 'Ok e' },
    { k: 'ai', text: 'Dạ em lên đơn liền, chiều nay đi hàng cho anh ạ 🍺', d: 1300 },

    // Chốt đơn → màn hình phụ: gửi đơn hàng cho Facebook → đơn tự động → nhân viên xác nhận
    { k: 'cap', e: 'Gửi đơn về Facebook', t: 'Sự kiện mua hàng gửi ngay lên Facebook', s: 'Quảng cáo tối ưu theo đơn thật' },
    { k: 'panel', v: 'capi', d: 900 },
    { k: 'p', a: 'flow', d: 1500 }, { k: 'p', a: 'event', d: 1300 }, { k: 'p', a: 'ok', d: 2200 },
    { k: 'cap', e: 'Đơn hàng tự động', t: 'Đơn tự lên trên Preny, ghi sẵn từng loại bia. Shop chỉ việc đóng thùng.' },
    { k: 'panel', v: 'don', d: 900 },
    { k: 'p', a: 'f1', d: 550 }, { k: 'p', a: 'f2', d: 550 }, { k: 'p', a: 'f3', d: 550 }, { k: 'p', a: 'f4', d: 550 },
    { k: 'p', a: 'cho', d: 900 },
    { k: 'cap', e: 'Nhân viên xác nhận', t: 'Báo nhân viên: bấm 1 lần là đơn lên', s: 'Người thật kiểm tra lại trước khi giao' },
    { k: 'p', a: 'nv', d: 1700 }, { k: 'p', a: 'bam', d: 1100 },
    { k: 'p', a: 'xn', d: 3000 },
    { k: 'panel', v: null, d: 500 },

    // Mua xong: tin cảm ơn kèm 5 sản phẩm đang giảm giá
    { k: 'cap', e: 'Bán thêm sau mua', t: 'Cảm ơn khách, gửi kèm 5 món đang giảm giá', s: 'Khách bấm "Mua ngay" ngay trong Messenger' },
    { k: 'ai', text: 'Dạ cảm ơn anh Tuấn nha 🍺 Đơn đã được xác nhận. Phương Bắc đang giảm giá mấy món khách hay lấy thêm, anh xem thử nha:' },
    { k: 'car', sp: [
        { img: 'trai-cay', ten: 'Bia trái cây vị đào · thùng 24 lon 330ml', gia: '251.000đ', cu: '279.000đ', giam: '-10%' },
        { img: 'lua-mach', ten: 'Bia lúa mạch · thùng 12 lon 500ml', gia: '179.000đ', cu: '199.000đ', giam: '-10%' },
        { img: 'dau-phong-2', ten: 'Đậu phộng rang tỏi ớt hũ 500g', gia: '54.000đ', cu: '60.000đ', giam: '-10%' },
        { img: 'muc', ten: 'Mực khô nướng xé 200g', gia: '207.000đ', cu: '230.000đ', giam: '-10%' },
        { img: 'combo', ten: 'Hộp 6 lon 3 vị uống thử', gia: '108.000đ', cu: '120.000đ', giam: '-10%' },
      ], d: 5200 },

    // Chăm sóc sau bán qua Zalo
    { k: 'zalo', gio: '19:30', ngay: 'T3 08/12/2026', chip: '2 ngày sau khi khách nhận hàng', d: 1500 },
    { k: 'cap', e: 'Chăm sóc sau bán qua Zalo', t: 'Khách đã nhận hàng: AI hỏi bia có hợp vị', s: 'Dặn cách bảo quản, uống có trách nhiệm' },
    { k: 'zns', zns: {
        img: 'cung-ly', tieuDe: 'Anh Tuấn ơi, bia lúa mì với bia đen hợp vị anh em mình không ạ?',
        noiDung: 'Bia Nhập Phương Bắc cảm ơn anh đã đặt đơn **#PB26125**. Anh lưu ý giúp em nha:',
        dong: ['Cất bia **nơi khô mát**, tránh nắng', 'Ngon nhất khi **ướp lạnh 4–6°C**', '**Đã uống rượu bia, không lái xe** nha anh'],
        nut: 'Nhắn shop',
      }, d: 5000 },
    { k: 'cap', e: 'ZBS · Món bán chạy', t: '1 tuần sau: gửi loại bia bán chạy qua Zalo', s: 'Khách không cần trả lời' },
    { k: 'zstamp', gio: '19:30', ngay: 'T3 15/12/2026', chip: '1 tuần sau', d: 800 },
    { k: 'zns', zns: {
        banner: ['quang-cao', 'bia-den', 'trai-cay', 'muc'], nhan: 'TOP BÁN CHẠY TUẦN NÀY', mau: '#F59E0B',
        tieuDe: '🔥 Top bán chạy tuần này tại Phương Bắc',
        noiDung: '**Bia đen lon 500ml**, **bia trái cây vị đào** và **mực khô nướng xé** đang được khách đặt nhiều nhất tuần qua.',
        nut: 'Xem ngay',
      }, d: 4600 },
    { k: 'cap', e: 'ZBS · Bia Tết', t: '1 tuần sau nữa: ưu đãi thùng bia Tết', s: 'Kéo khách quay lại đặt tiếp, không cần khách nhắn' },
    { k: 'zstamp', gio: '19:30', ngay: 'T3 22/12/2026', chip: '1 tuần sau', d: 800 },
    { k: 'zns', zns: {
        banner: ['combo', 'cung-ly', 'lua-mi', 'ly-cao'], nhan: 'BIA TẾT · ĐẶT SỚM',
        tieuDe: 'Đặt bia Tết sớm giảm 10%',
        noiDung: 'Combo **3 thùng tự chọn** giảm **10%** cho khách đã mua, miễn ship, giao trước 25 tháng Chạp. Áp dụng đến hết **31/12/2026**.',
        nut: 'Đặt bia Tết',
      }, d: 4800 },

    { k: 'tongket', d: 8500 },
    { k: 'outro', d: 5200 },
  ],
  // Slide tổng kết cuối video (theo slide "Chốt lại 5 ô" nhóm thương mại điện tử; bám đuổi = 5 tin trong 7 ngày)
  tongKet: { tieuDe: 'Quy trình Preny AI giúp', em: 'tăng tỷ lệ chốt đơn', cot: [
    { ten: 'Khách hàng', icon: 'users', dong: ['Data thô', 'Sự kiện', 'Ads', 'Giới thiệu', 'Tự tìm đến'] },
    { ten: 'AI Chatbot', icon: 'bot', dong: ['Phản hồi nhanh tức thì', 'Gửi từng loại bia, hỏi vị, số lượng', 'Lấy thông tin và chốt đơn'] },
    { ten: 'Bám đuổi', icon: 'bell', dong: ['Gửi 5 tin nhắn trong 7 ngày để bám đuổi khách hàng'] },
    { ten: 'Chốt đơn', icon: 'check', dong: ['Lên đơn', 'Gửi sự kiện mua hàng lên Facebook'] },
    { ten: 'Mua lại', icon: 'refresh', dong: ['Tự động gửi 1 tin nhắn mỗi tuần qua FB và Zalo', 'Loại bán chạy, giảm giá, bia Tết'] },
  ] },
  panels: {
    tag: { av: 'ĐT', ten: 'Đức Tuấn', sub: 'Messenger · bình luận quảng cáo Bia nội địa Trung lon 500ml',
      nhom: [['Thẻ từ hashtag bài quảng cáo', [['#bianoidiatrung', 'qt hot'], ['#bialon', 'qt hot'], ['#combobia', 'ng']]],
             ['Thẻ từ cuộc chat', [['#baogia', 'ht'], ['#Combo_LuaMi_BiaDen', 'qt']]]],
      im: 'Khách im từ 15:23, sau khi được xin SĐT, địa chỉ',
      rule: { lb: 'Bám đuổi theo thẻ #combobia', tieuDe: '3 tin ngắn về đúng combo khách đã chọn',
              dong: [['15 phút', 'Đã giữ combo lúa mì + bia đen'], ['3 tiếng', 'Gửi ảnh thật 2 loại bia'], ['20 tiếng', 'Gửi trước 12h, tặng đậu phộng']] },
      reply: 'Khách gửi SĐT, địa chỉ · dừng bám đuổi' },
    capi: { tieuDe: 'Gửi đơn hàng cho Facebook', event: 'Purchase', nhan: 'SỰ KIỆN MUA HÀNG', giaTri: '419.000đ', pk: 'Purchase · 419.000đ',
      dong: [['Đơn hàng', '#PB26125 · Combo 2 thùng lúa mì + bia đen'], ['Nguồn khách', 'Bình luận quảng cáo Bia nội địa Trung → Messenger'], ['Giá trị', '419.000 VND'], ['Event ID', 'PB26125-PURCHASE (chống trùng)']],
      ok: 'Facebook đã nhận sự kiện mua hàng' },
  },
  donHang: {
    ma: '#PB26125', sp: 'Combo 2 thùng · 1 thùng lúa mì + 1 thùng bia đen (lon 500ml)', bien: '24 lon · tặng 1 hũ đậu phộng rang', img: 'combo', gia: '419.000đ',
    nv: { ten: 'Nhân viên Hòa', av: 'NH' },
    ten: 'Đức Tuấn', sdt: '0983 417 265', dc: 'Số 12 ngõ 58 Trần Bình, Mai Dịch, Cầu Giấy, Hà Nội', gio: '11:31 · 05/12/2026',
  },
};
