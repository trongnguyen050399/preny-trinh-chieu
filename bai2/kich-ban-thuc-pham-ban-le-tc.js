/* Kịch bản video demo NGANG 16:9: THỰC PHẨM BÁN LẺ (nước tương, tương ớt, bán combo), nhóm thương mại điện tử, làm 03/12/2026
   theo yêu cầu "TMDT thực phẩm bán lẻ (nước tương, tương ớt, bán combo...)".
   Mạch tmdt (mẫu bánh su kem / yến chưng tươi): 1 cảnh. Quảng cáo combo nước tương + tương ớt → 2 bình luận
   (chị Hân hỏi giá combo; anh Khôi hỏi cay nhiều không, ship Cần Thơ) → "Mình check ib shop nha"
   → AI nhắn trước chị Hân: giá combo Bếp Nhà + đúng ảnh quảng cáo, hỏi cay vừa hay cay nồng
   → khách hỏi combo lớn hơn → AI gửi 4 lựa chọn → khách hỏi có chất bảo quản không, bé 3 tuổi ăn được không
   → AI chỉ nói thành phần in trên nhãn, dặn nêm nhạt cho bé, không cho bé ăn tương ớt; không hứa bừa
   → khách chọn combo Gia Đình cay vừa → AI hỏi mấy combo → 1 combo → xin SĐT + địa chỉ → im → thẻ + bám đuổi 3 tin
   → khách gửi SĐT thiếu 1 số → AI hỏi lại → tóm tắt đơn → Purchase → đơn tự động → nhân viên xác nhận → 5 món giảm giá
   → Zalo 3 tin → tổng kết → logo.
   AI chỉ báo giá, gửi ảnh, hỏi vị cay, hỏi số combo, xin SĐT + địa chỉ. Không có tin báo giao hàng, không nhắc trước giờ giao.
   Tên shop (Gia Vị Bếp Quê), mã, giá, khách, SĐT, địa chỉ là dữ liệu minh họa. Ảnh: Unsplash (ảnh thật, không có nhãn hiệu). */
window.VN_KB = {
  ten: 'Thực phẩm bán lẻ video ngang',
  ketSub: 'Để AI tư vấn combo gia vị và chốt đơn cho bạn',
  shop: { ten: 'Gia Vị Bếp Quê', av: 'BQ', mau: '#C2410C', sub: 'Thường trả lời ngay' },
  anh: {
    'quang-cao': '../assets/img/u/1692302756206-3dd7506cb8f0_800x800.jpg',     // hũ tương ớt cạnh chén ớt tươi (ảnh quảng cáo)
    'nuoc-tuong': '../assets/img/u/1499126167718-c87f5c1387e8_800x800.jpg',    // rót nước tương vào đĩa
    'cham': '../assets/img/u/1711915528610-8699564923e8_800x800.jpg',          // chén nước tương, đũa
    'binh-tuong': '../assets/img/u/1766752632455-8465aab4f4be_800x800.jpg',    // bình gốm + chai nước tương trên bàn
    'tuong-ot-thia': '../assets/img/u/1764312194474-5996b4c1a4ff_800x800.jpg', // muỗng gỗ múc tương ớt
    'tuong-ot-bat': '../assets/img/u/1764312899300-e680811f58fb_800x800.jpg',  // tương ớt trong chén trắng
    'sa-te': '../assets/img/u/1791321829876-d4c0bcb4391f_800x800.jpg',         // sa tế ớt trong hộp
    'ot-tuoi': '../assets/img/u/1757577244288-5ef1ec654d6c_800x800.jpg',       // ớt đỏ tươi
    'cham-chua-ngot': '../assets/img/u/1615810227931-4d9f62fd02aa_800x800.jpg',// chén nước chấm đỏ, ớt
    'cac-loai-sot': '../assets/img/u/1563599175592-c58dc214deff_800x800.jpg',  // 10 chén gia vị trên khay gỗ
    'dau-ot': '../assets/img/u/1791409700336-6ca5d8ffd5cb_800x800.jpg',        // dầu ớt giòn
    'cha-gio': '../assets/img/u/1515022376298-7333f33e704b_800x800.jpg',       // chả giò chiên
    'cham-soy': '../assets/img/u/1562158147-1b1bf404cba1_800x800.jpg',         // chấm nước tương
    'tuong-ot-toi': '../assets/img/u/1612192666439-e94eaf8083bd_800x800.jpg',  // chén tương ớt tỏi
    'goi-cuon': '../assets/img/u/1761315413785-0bf98364ceab_800x800.jpg',      // gỏi cuốn với nước chấm
    'nhieu-sot': '../assets/img/u/1734989435134-7e4885259231_800x800.jpg',     // 3 chén sốt
  },
  beats: [
    { k: 'intro', d: 4200 },

    /* ================= BÌNH LUẬN QUẢNG CÁO → INBOX (cảnh duy nhất) ================= */
    { k: 'canh', nhan: 'Bình luận quảng cáo → Inbox', gio: '14:46' },
    { k: 'ad', ad: {
        img: 'quang-cao', nhan: 'MESSENGER', tieuDe: 'Combo nước tương + tương ớt · giao toàn quốc', nut: 'Gửi tin nhắn',
        text: 'COMBO NƯỚC TƯƠNG + TƯƠNG ỚT NHÀ LÀM 🌶️ Nước tương lên men tự nhiên, tương ớt xay từ ớt tươi, có cay vừa và cay nồng. Combo Bếp Nhà 2 chai + 2 chai chỉ 129K. Giao nhanh toàn quốc. #nuoctuong #tuongot #combogiavi',
      }, d: 1500 },
    { k: 'cap', e: 'Bình luận hỏi mua', t: 'Khách hỏi giá combo nước tương + tương ớt', s: 'Một khách khác hỏi độ cay, ship tỉnh' },
    { k: 'cmt', i: 0, ten: 'Ngọc Hân', av: 'NH', text: 'Combo này giá sao shop?' },
    { k: 'cmt', i: 1, ten: 'Minh Khôi', av: 'MK', text: 'Tương ớt cay nhiều ko, ship Cần Thơ đc ko shop?' },
    { k: 'cap', e: 'Trả lời cả 2 bình luận', t: 'Trả lời ngắn gọn, mời khách vào inbox', s: 'Mỗi khách được tư vấn riêng trong tin nhắn' },
    { k: 'rep', i: 0, text: 'Mình check ib shop nha 💬' },
    { k: 'rep', i: 1, text: 'Mình check ib shop nha 💬' },
    { k: 'ms', ref: { loai: 'cmt', img: 'quang-cao', dong1: 'Bạn đã bình luận về quảng cáo của Gia Vị Bếp Quê', dong2: '"Combo này giá sao shop?"' }, gio: '14:47' },
    { k: 'cap', e: 'AI nhắn trước', t: 'Inbox trước: báo giá combo, đúng ảnh quảng cáo', s: 'Rồi hỏi nhà mình ăn cay cỡ nào' },
    { k: 'ai', text: 'Dạ chào chị Hân, **combo Bếp Nhà** gồm **2 chai nước tương 500ml + 2 chai tương ớt 250g**, giá **129.000đ** (mua lẻ 142.000đ) ạ.' },
    { k: 'ai', img: 'quang-cao' },
    { k: 'ai', text: 'Nhà mình ăn **cay vừa hay cay nồng** ạ, để em chọn tương ớt cho hợp?' },
    { k: 'cap', e: 'Gửi đúng các combo', t: 'Khách hỏi combo lớn hơn: AI gửi 4 lựa chọn', s: 'Ảnh, tên, giá từng loại' },
    { k: 'kh', text: 'cay vừa thôi e. có combo nào nhiều hơn ko, nhà c đông người' },
    { k: 'ai', text: 'Dạ bên em có mấy lựa chọn này ạ:' },
    { k: 'ai', menu: { tieuDe: '🌶️ Nước tương · tương ớt Bếp Quê', mon: [
        { img: 'tuong-ot-bat', ten: 'Combo Bếp Nhà (2 + 2)', gia: '129.000đ' },
        { img: 'cac-loai-sot', ten: 'Combo Gia Đình (4 + 4)', gia: '249.000đ' },
        { img: 'nuoc-tuong', ten: 'Nước tương 500ml (lẻ)', gia: '39.000đ' },
        { img: 'tuong-ot-thia', ten: 'Tương ớt 250g (lẻ)', gia: '32.000đ' },
      ] }, d: 3400 },
    { k: 'cap', e: 'Không hứa bừa', t: 'Hỏi chất bảo quản, cho bé ăn: AI nói đúng nhãn', s: 'Không hứa "ăn bao nhiêu cũng được"' },
    { k: 'kh', text: 'nước tương có chất bảo quản ko e? bé nhà c 3 tuổi ăn đc ko' },
    { k: 'ai', text: 'Dạ nước tương bên em lên men từ **đậu nành, muối, nước**, thành phần in đủ trên **nhãn chai** ạ. Bé nhỏ chị **nêm nhạt hơn người lớn**, còn tương ớt cay thì chị đừng cho bé ăn nha.' },
    { k: 'kh', text: 'ok, lấy combo gia đình, tương ớt cay vừa nha' },
    { k: 'ai', text: 'Dạ combo Gia Đình **4 nước tương + 4 tương ớt cay vừa**, giá **249.000đ**, **miễn ship** ạ. Chị lấy **mấy combo** ạ?' },
    { k: 'kh', text: '1 combo thôi e' },
    { k: 'cap', e: 'Xin thông tin giao', t: 'AI xin SĐT và địa chỉ để lên đơn' },
    { k: 'ai', text: 'Dạ em ghi cho chị:\n– 1 combo Gia Đình: 4 nước tương 500ml + 4 tương ớt cay vừa\n– Giá: 249.000đ, miễn ship\nChị gửi em **SĐT và địa chỉ** để em lên đơn nha.', d: 3000 },

    // Khách im sau khi được xin SĐT, địa chỉ → màn hình phụ: gắn thẻ (3 hashtag quảng cáo + thẻ từ cuộc chat), bám đuổi 3 tin
    { k: 'seen', d: 1200 },
    { k: 'cap', e: 'Khách im', t: 'Chưa gửi SĐT: Preny tự gắn thẻ khách', s: 'Hashtag của bài quảng cáo thành thẻ của khách' },
    { k: 'panel', v: 'tag', d: 900 },
    { k: 'p', a: 'tag1', d: 450 }, { k: 'p', a: 'tag2', d: 450 }, { k: 'p', a: 'tag3', d: 750 }, { k: 'p', a: 'tag4', d: 650 }, { k: 'p', a: 'tag5', d: 900 },
    { k: 'p', a: 'im', d: 1300 },
    { k: 'p', a: 'rule', d: 2600 },
    { k: 'cap', e: 'Bám đuổi theo thẻ', t: '3 tin ngắn: 15 phút, 3 tiếng, 20 tiếng', s: 'Chỉ nói về đúng combo khách đã chọn' },
    { k: 'time', nhan: '15 phút sau', gio: '15:04', ngay: 'T5 03/12/2026', d: 700 },
    { k: 'ai', text: 'Chị Hân ơi, em giữ cho chị **combo Gia Đình, tương ớt cay vừa** rồi ạ. Chị gửi em SĐT, địa chỉ để em lên đơn nha 😊' },
    { k: 'p', a: 'r1', d: 900 },
    { k: 'time', nhan: '3 tiếng sau', gio: '17:49', ngay: 'T5 03/12/2026', d: 700 },
    { k: 'ai', text: 'Em gửi chị ảnh thật tương ớt cay vừa bên em nha 🌶️ Chấm chả giò, gỏi cuốn hay kho cá đều hợp, nước tương rót ra **màu nâu cánh gián**, thơm mùi đậu ạ.' },
    { k: 'ai', imgs: ['tuong-ot-thia', 'cha-gio', 'cham'] },
    { k: 'p', a: 'r2', d: 900 },
    { k: 'time', nhan: '20 tiếng sau', gio: '10:49', ngay: 'T6 04/12/2026', d: 700 },
    { k: 'ai', text: 'Chị gửi **SĐT, địa chỉ** trước **12h trưa nay** là em đi đơn trong chiều, **tặng thêm 1 hũ sa tế mini** ạ 🎁' },
    { k: 'p', a: 'r3', d: 1000 },
    { k: 'cap', e: 'Khách quay lại', t: 'Sau tin thứ 3, khách gửi SĐT và địa chỉ', s: 'AI kiểm tra thông tin trước khi lên đơn' },
    { k: 'kh', text: 'Ngọc Hân 090 718 245, 52 Lê Văn Sỹ P.11 Phú Nhuận nha' },
    { k: 'p', a: 'reply', d: 1600 },
    { k: 'panel', v: null, d: 500 },
    { k: 'cap', e: 'Kiểm tra dữ liệu', t: 'SĐT thiếu 1 số: AI hỏi lại trước khi lên đơn' },
    { k: 'ai', text: 'Dạ em ghi địa chỉ rồi ạ. SĐT chị gửi mới có **9 số**, chị kiểm tra lại giúp em để shipper gọi được nha 😊' },
    { k: 'kh', text: 'à 0907 182 456 nha e, c gõ thiếu' },
    { k: 'cap', e: 'Chốt đơn', t: 'Tự tổng hợp đơn: combo, vị cay, SĐT, địa chỉ' },
    { k: 'ai', text: 'Dạ chị kiểm tra lại đơn giúp em nha:\n– 1 combo Gia Đình: 4 nước tương 500ml + 4 tương ớt cay vừa\n– Quà tặng: 1 hũ sa tế mini\n– Phí ship: **miễn phí**\n– Tổng: **249.000đ**\n– Người nhận: Ngọc Hân · 0907 182 456\n– 52 Lê Văn Sỹ, P.11, Q. Phú Nhuận\nChị xác nhận giúp em đơn này nha.', nut: 'Quản lý đơn hàng', d: 3400 },
    { k: 'cap', e: 'Xong', t: 'Khách chỉ cần nói "Ok"' },
    { k: 'kh', text: 'Ok e' },
    { k: 'ai', text: 'Dạ em lên đơn liền, chiều nay đi hàng cho chị ạ 🌶️', d: 1300 },

    // Chốt đơn → màn hình phụ: gửi đơn hàng cho Facebook → đơn tự động → nhân viên xác nhận
    { k: 'cap', e: 'Gửi đơn về Facebook', t: 'Sự kiện mua hàng gửi ngay lên Facebook', s: 'Quảng cáo tối ưu theo đơn thật' },
    { k: 'panel', v: 'capi', d: 900 },
    { k: 'p', a: 'flow', d: 1500 }, { k: 'p', a: 'event', d: 1300 }, { k: 'p', a: 'ok', d: 2200 },
    { k: 'cap', e: 'Đơn hàng tự động', t: 'Đơn tự lên trên Preny, ghi sẵn combo và vị cay. Shop chỉ việc gói hàng.' },
    { k: 'panel', v: 'don', d: 900 },
    { k: 'p', a: 'f1', d: 550 }, { k: 'p', a: 'f2', d: 550 }, { k: 'p', a: 'f3', d: 550 }, { k: 'p', a: 'f4', d: 550 },
    { k: 'p', a: 'cho', d: 900 },
    { k: 'cap', e: 'Nhân viên xác nhận', t: 'Báo nhân viên: bấm 1 lần là đơn lên', s: 'Người thật kiểm tra lại trước khi giao' },
    { k: 'p', a: 'nv', d: 1700 }, { k: 'p', a: 'bam', d: 1100 },
    { k: 'p', a: 'xn', d: 3000 },
    { k: 'panel', v: null, d: 500 },

    // Mua xong: tin cảm ơn kèm 5 sản phẩm đang giảm giá
    { k: 'cap', e: 'Bán thêm sau mua', t: 'Cảm ơn khách, gửi kèm 5 món đang giảm giá', s: 'Khách bấm "Mua ngay" ngay trong Messenger' },
    { k: 'ai', text: 'Dạ cảm ơn chị Hân nha 💛 Đơn đã được xác nhận. Bếp Quê đang giảm giá mấy món khách hay lấy thêm, chị xem thử nha:' },
    { k: 'car', sp: [
        { img: 'sa-te', ten: 'Sa tế tôm hũ 200g', gia: '36.000đ', cu: '40.000đ', giam: '-10%' },
        { img: 'dau-ot', ten: 'Dầu ớt giòn hũ 250g', gia: '45.000đ', cu: '50.000đ', giam: '-10%' },
        { img: 'cham-chua-ngot', ten: 'Nước chấm chua ngọt 500ml', gia: '27.000đ', cu: '30.000đ', giam: '-10%' },
        { img: 'tuong-ot-toi', ten: 'Tương ớt tỏi hũ 500g', gia: '54.000đ', cu: '60.000đ', giam: '-10%' },
        { img: 'cac-loai-sot', ten: 'Hộp quà 6 lọ gia vị', gia: '162.000đ', cu: '180.000đ', giam: '-10%' },
      ], d: 5200 },

    // Chăm sóc sau bán qua Zalo
    { k: 'zalo', gio: '19:30', ngay: 'T2 07/12/2026', chip: '2 ngày sau khi khách nhận hàng', d: 1500 },
    { k: 'cap', e: 'Chăm sóc sau bán qua Zalo', t: 'Khách đã nhận hàng: AI hỏi gia vị có vừa miệng', s: 'Dặn cách cất tương ớt đã mở, mời nhắn shop' },
    { k: 'zns', zns: {
        img: 'nuoc-tuong', tieuDe: 'Chị Hân ơi, nước tương, tương ớt dùng vừa miệng nhà mình không ạ?',
        noiDung: 'Gia Vị Bếp Quê cảm ơn chị đã đặt đơn **#BQ26125**. Chị lưu ý giúp em cách cất gia vị nha:',
        dong: ['Đậy kín nắp sau khi dùng, để **nơi khô mát**', 'Tương ớt đã mở nắp nên **cất ngăn mát**', 'Có gì chưa ưng, chị **nhắn shop** để em xử lý ạ'],
        nut: 'Nhắn shop',
      }, d: 5000 },
    { k: 'cap', e: 'ZBS · Món bán chạy', t: '1 tuần sau: gửi món bán chạy qua Zalo', s: 'Khách không cần trả lời' },
    { k: 'zstamp', gio: '19:30', ngay: 'T2 14/12/2026', chip: '1 tuần sau', d: 800 },
    { k: 'zns', zns: {
        banner: ['quang-cao', 'sa-te', 'dau-ot', 'nuoc-tuong'], nhan: 'TOP BÁN CHẠY TUẦN NÀY', mau: '#F97316',
        tieuDe: '🔥 Top gia vị bán chạy tuần này tại Bếp Quê',
        noiDung: '**Tương ớt cay nồng**, **sa tế tôm** và **dầu ớt giòn** đang được khách đặt nhiều nhất tuần qua.',
        nut: 'Xem ngay',
      }, d: 4600 },
    { k: 'cap', e: 'ZBS · Hộp quà Tết', t: '1 tuần sau nữa: ưu đãi hộp quà gia vị Tết', s: 'Kéo khách quay lại đặt tiếp, không cần khách nhắn' },
    { k: 'zstamp', gio: '19:30', ngay: 'T2 21/12/2026', chip: '1 tuần sau', d: 800 },
    { k: 'zns', zns: {
        banner: ['cac-loai-sot', 'nhieu-sot', 'tuong-ot-bat', 'binh-tuong'], nhan: 'HỘP QUÀ GIA VỊ TẾT',
        tieuDe: 'Hộp quà gia vị Tết giảm 15%',
        noiDung: '**Hộp quà 6 lọ** nước tương, tương ớt, sa tế, dầu ớt để biếu Tết. Giảm **15%** cho khách đã mua, giao toàn quốc. Áp dụng đến hết 31/12/2026.',
        nut: 'Đặt hộp quà',
      }, d: 4800 },

    { k: 'tongket', d: 8500 },
    { k: 'outro', d: 5200 },
  ],
  // Slide tổng kết cuối video (theo slide "Chốt lại 5 ô" nhóm thương mại điện tử; bám đuổi = 5 tin trong 7 ngày)
  tongKet: { tieuDe: 'Quy trình Preny AI giúp', em: 'tăng tỷ lệ chốt đơn', cot: [
    { ten: 'Khách hàng', icon: 'users', dong: ['Data thô', 'Sự kiện', 'Ads', 'Giới thiệu', 'Tự tìm đến'] },
    { ten: 'AI Chatbot', icon: 'bot', dong: ['Phản hồi nhanh tức thì', 'Gửi combo, hỏi vị cay, số lượng', 'Lấy thông tin và chốt đơn'] },
    { ten: 'Bám đuổi', icon: 'bell', dong: ['Gửi 5 tin nhắn trong 7 ngày để bám đuổi khách hàng'] },
    { ten: 'Chốt đơn', icon: 'check', dong: ['Lên đơn', 'Gửi sự kiện mua hàng lên Facebook'] },
    { ten: 'Mua lại', icon: 'refresh', dong: ['Tự động gửi 1 tin nhắn mỗi tuần qua FB và Zalo', 'Sản phẩm bán chạy, giảm giá, sản phẩm mới'] },
  ] },
  panels: {
    tag: { av: 'NH', ten: 'Ngọc Hân', sub: 'Messenger · bình luận quảng cáo Combo nước tương + tương ớt',
      nhom: [['Thẻ từ hashtag bài quảng cáo', [['#nuoctuong', 'qt hot'], ['#tuongot', 'qt hot'], ['#combogiavi', 'ng']]],
             ['Thẻ từ cuộc chat', [['#baogia', 'ht'], ['#ComboGiaDinh_CayVua', 'qt']]]],
      im: 'Khách im từ 14:49, sau khi được xin SĐT, địa chỉ',
      rule: { lb: 'Bám đuổi theo thẻ #combogiavi', tieuDe: '3 tin ngắn về đúng combo khách đã chọn',
              dong: [['15 phút', 'Đã giữ combo Gia Đình cay vừa'], ['3 tiếng', 'Gửi ảnh thật tương ớt, nước tương'], ['20 tiếng', 'Gửi trước 12h, tặng sa tế mini']] },
      reply: 'Khách gửi SĐT, địa chỉ · dừng bám đuổi' },
    capi: { tieuDe: 'Gửi đơn hàng cho Facebook', event: 'Purchase', nhan: 'SỰ KIỆN MUA HÀNG', giaTri: '249.000đ', pk: 'Purchase · 249.000đ',
      dong: [['Đơn hàng', '#BQ26125 · Combo Gia Đình cay vừa'], ['Nguồn khách', 'Bình luận quảng cáo Combo nước tương + tương ớt → Messenger'], ['Giá trị', '249.000 VND'], ['Event ID', 'BQ26125-PURCHASE (chống trùng)']],
      ok: 'Facebook đã nhận sự kiện mua hàng' },
  },
  donHang: {
    ma: '#BQ26125', sp: 'Combo Gia Đình · 4 nước tương 500ml + 4 tương ớt 250g', bien: '1 combo · tương ớt cay vừa · tặng 1 hũ sa tế mini', img: 'cac-loai-sot', gia: '249.000đ',
    nv: { ten: 'Nhân viên Thư', av: 'NT' },
    ten: 'Ngọc Hân', sdt: '0907 182 456', dc: '52 Lê Văn Sỹ, P.11, Q. Phú Nhuận, TP.HCM', gio: '10:58 · 04/12/2026',
  },
};
