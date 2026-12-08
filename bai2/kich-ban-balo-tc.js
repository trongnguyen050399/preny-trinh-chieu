/* Kịch bản video demo NGANG 16:9: BALO (balo laptop, công tác, du lịch, bán online), nhóm thương mại điện tử, làm 08/12/2026
   theo yêu cầu "bán balo TMDT" (không kèm link shop nên sản phẩm, giá là dữ liệu tự đặt để minh họa).
   Mạch tmdt: 1 cảnh. Quảng cáo balo laptop chống nước → 2 bình luận (anh Bảo hỏi vừa laptop 16 inch không;
   chị Vy hỏi màu xám, ship Hà Nội) → "Mình check ib shop nha" → AI nhắn trước anh Bảo: giá + đúng ảnh quảng cáo,
   nói thật ngăn laptop chỉ vừa tới 15,6 inch, hỏi đi làm hay công tác → AI gửi 4 mẫu vừa máy 16 inch
   → khách hỏi đi mưa to có ướt máy không → AI không nói chống nước tuyệt đối, tặng áo mưa trùm balo
   → khách chọn balo công tác màu đen → AI hỏi mấy cái → xin SĐT + địa chỉ → im → thẻ + bám đuổi 3 tin
   → khách gửi địa chỉ nhưng quên SĐT → AI xin lại → tóm tắt đơn → Purchase → đơn tự động → nhân viên xác nhận
   → 5 món giảm giá → Zalo 3 tin → tổng kết → logo.
   AI chỉ báo giá, gửi ảnh, hỏi nhu cầu, hỏi số lượng, xin SĐT + địa chỉ. Không có tin báo giao hàng.
   Tên shop (Balo Hành Trình), sản phẩm, mã, giá, khách, SĐT, địa chỉ là dữ liệu minh họa, không dùng tên hãng thật.
   Ảnh: Unsplash (ảnh thật, không có logo, nhãn hiệu). */
window.VN_KB = {
  ten: 'Balo video ngang',
  ketSub: 'Để AI tư vấn đúng mẫu balo và chốt đơn cho bạn',
  shop: { ten: 'Balo Hành Trình', av: 'HT', mau: '#0F766E', sub: 'Thường trả lời ngay' },
  anh: {
    'quang-cao': '../assets/img/u/1594299447935-e5b840f54b9b_800x800.jpg',   // balo laptop xám đen trên bục trắng (ảnh quảng cáo)
    'ngan-laptop': '../assets/img/u/1667411425122-8b6be5da1c48_800x800.jpg', // bên trong balo nhiều ngăn
    'deo-vai': '../assets/img/u/1673505705697-763b670e9afd_800x800.jpg',     // người đeo balo cứng
    'cong-tac': '../assets/img/u/1794843620088-129563260938_800x800.jpg',    // balo đen trơn nền trắng
    'cong-tac-2': '../assets/img/u/1794843620071-e8491620cb04_800x800.jpg',  // 2 balo đen nền trắng
    'du-lich': '../assets/img/u/1603920347917-d16487c88db4_800x800.jpg',     // balo du lịch màu rêu
    'mini': '../assets/img/u/1680039211156-66c721b87625_800x800.jpg',        // balo mini da đen nền vàng
    'canvas': '../assets/img/u/1577733966973-d680bffd2e80_800x800.jpg',      // balo canvas viền da
    'xam': '../assets/img/u/1591534577302-1696205bb2bc_800x800.jpg',         // balo vải xám
    'tui-chong-soc': '../assets/img/u/1789540137980-a2baca8ddbbf_800x800.jpg', // túi chống sốc laptop xám
    'deo-cheo': '../assets/img/u/1620786514684-ff35b5aae55e_800x800.jpg',    // túi đeo chéo đen
    'deo-cheo-2': '../assets/img/u/1620786514669-06e2340fce71_800x800.jpg',  // túi đeo chéo đen dây dài
    'di-mua': '../assets/img/u/1664391812953-bce16176d993_800x800.jpg',      // người đeo balo đi đường ướt
    'di-bo': '../assets/img/u/1536562833330-a59dc2305a5c_800x800.jpg',       // người đeo balo xám
    'pho': '../assets/img/u/1527631746610-bca00a040d60_800x800.jpg',         // đeo balo đi phố cổ
    'cam-tay': '../assets/img/u/1581605405669-fcdf81165afa_800x800.jpg',     // tay xách balo đen
    'da-den': '../assets/img/u/1541267732407-8f72c182cf11_800x800.jpg',      // balo da đen treo tường
    'cuon': '../assets/img/u/1555825243-51b2b5931946_800x800.jpg',           // balo cuộn đen
    'canvas-2': '../assets/img/u/1577733975197-3b950ca5cabe_800x800.jpg',    // balo canvas trên vỉa hè
  },
  beats: [
    { k: 'intro', d: 4200 },

    /* ================= BÌNH LUẬN QUẢNG CÁO → INBOX (cảnh duy nhất) ================= */
    { k: 'canh', nhan: 'Bình luận quảng cáo → Inbox', gio: '15:20' },
    { k: 'ad', ad: {
        img: 'quang-cao', nhan: 'MESSENGER', tieuDe: 'Balo laptop chống nước · đi làm, đi học', nut: 'Gửi tin nhắn',
        text: 'BALO LAPTOP CHỐNG NƯỚC 🎒 Ngăn laptop lót chống sốc, vải phủ chống thấm, quai đệm thoáng khí. Màu đen, xám, rêu. Giá 459K, đơn từ 500K miễn ship, bảo hành khóa kéo 12 tháng. #balolaptop #balochongnuoc #balocongso',
      }, d: 1500 },
    { k: 'cap', e: 'Bình luận hỏi mua', t: 'Khách hỏi balo có vừa laptop 16 inch', s: 'Một khách khác hỏi màu xám, ship Hà Nội' },
    { k: 'cmt', i: 0, ten: 'Gia Bảo', av: 'GB', text: 'Balo này bỏ vừa laptop 16 inch ko shop?' },
    { k: 'cmt', i: 1, ten: 'Thảo Vy', av: 'TV', text: 'Có màu xám không shop, ship Hà Nội mấy ngày?' },
    { k: 'cap', e: 'Trả lời cả 2 bình luận', t: 'Trả lời ngắn gọn, mời khách vào inbox', s: 'Mỗi khách được tư vấn riêng trong tin nhắn' },
    { k: 'rep', i: 0, text: 'Mình check ib shop nha 💬' },
    { k: 'rep', i: 1, text: 'Mình check ib shop nha 💬' },
    { k: 'ms', ref: { loai: 'cmt', img: 'quang-cao', dong1: 'Bạn đã bình luận về quảng cáo của Balo Hành Trình', dong2: '"Balo này bỏ vừa laptop 16 inch ko shop?"' }, gio: '15:21' },
    { k: 'cap', e: 'AI nhắn trước', t: 'Inbox trước: giá, đúng ảnh quảng cáo, nói thật cỡ máy', s: 'Rồi hỏi khách dùng để đi làm hay đi công tác' },
    { k: 'ai', text: 'Dạ chào anh Bảo, **balo laptop chống nước** này giá **459.000đ**, ngăn laptop chống sốc vừa máy **tới 15,6 inch** ạ.' },
    { k: 'ai', img: 'quang-cao' },
    { k: 'ai', text: 'Máy anh **16 inch** thì ngăn này **không vừa** ạ. Anh dùng balo để **đi làm hằng ngày hay đi công tác** ạ, để em gợi ý mẫu vừa máy?' },
    { k: 'cap', e: 'Tư vấn đúng nhu cầu', t: 'Đi làm, đôi khi công tác: AI gửi 4 mẫu vừa máy 16 inch', s: 'Ảnh, tên, giá từng mẫu' },
    { k: 'kh', text: 'đi làm hằng ngày e, tháng đi công tác 2-3 ngày 1 lần' },
    { k: 'ai', text: 'Dạ mấy mẫu này vừa máy 16 inch, đi làm hay đi công tác đều tiện ạ:' },
    { k: 'ai', menu: { tieuDe: '🎒 Balo vừa laptop 16 inch', mon: [
        { img: 'cong-tac', ten: 'Balo công tác mở rộng 30→38L · vừa máy 17"', gia: '589.000đ' },
        { img: 'du-lich', ten: 'Balo du lịch 40L · ngăn giày riêng', gia: '649.000đ' },
        { img: 'xam', ten: 'Balo vải gọn nhẹ · vừa máy 16"', gia: '389.000đ' },
        { img: 'tui-chong-soc', ten: 'Túi chống sốc laptop 16"', gia: '129.000đ' },
      ] }, d: 3400 },
    { k: 'cap', e: 'Không nói bừa', t: 'Hỏi "đi mưa to có ướt máy": AI nói đúng dữ liệu', s: 'Không hứa chống nước tuyệt đối' },
    { k: 'kh', text: 'balo công tác có chống nước ko e, đi mưa to có ướt máy ko' },
    { k: 'ai', text: 'Dạ vải balo **phủ chống thấm**, đi **mưa nhỏ** anh yên tâm ạ. Mưa to lâu thì em **không dám nói** không thấm, anh trùm **áo mưa balo** bên em **tặng kèm** là máy khô ráo nha ☔' },
    { k: 'kh', text: 'ok lấy balo công tác màu đen nha' },
    { k: 'ai', text: 'Dạ balo công tác mở rộng **màu đen** giá **589.000đ**, đơn từ 500K **miễn ship**, tặng **áo mưa trùm balo** ạ. Anh lấy **mấy cái** ạ?' },
    { k: 'kh', text: '1 cái thôi e' },
    { k: 'cap', e: 'Xin thông tin giao', t: 'AI xin SĐT và địa chỉ để lên đơn' },
    { k: 'ai', text: 'Dạ em ghi cho anh:\n– 1 balo công tác mở rộng màu đen, vừa máy 17 inch\n– Giá: 589.000đ, miễn ship, tặng áo mưa trùm balo\nAnh gửi em **SĐT và địa chỉ** để em lên đơn nha.', d: 3000 },

    // Khách im sau khi được xin SĐT, địa chỉ → màn hình phụ: gắn thẻ (3 hashtag quảng cáo + thẻ từ cuộc chat), bám đuổi 3 tin
    { k: 'seen', d: 1200 },
    { k: 'cap', e: 'Khách im', t: 'Chưa gửi SĐT: Preny tự gắn thẻ khách', s: 'Hashtag của bài quảng cáo thành thẻ của khách' },
    { k: 'panel', v: 'tag', d: 900 },
    { k: 'p', a: 'tag1', d: 450 }, { k: 'p', a: 'tag2', d: 450 }, { k: 'p', a: 'tag3', d: 750 }, { k: 'p', a: 'tag4', d: 650 }, { k: 'p', a: 'tag5', d: 900 },
    { k: 'p', a: 'im', d: 1300 },
    { k: 'p', a: 'rule', d: 2600 },
    { k: 'cap', e: 'Bám đuổi theo thẻ', t: '3 tin ngắn: 15 phút, 3 tiếng, 20 tiếng', s: 'Chỉ nói về đúng mẫu balo khách đã chọn' },
    { k: 'time', nhan: '15 phút sau', gio: '15:38', ngay: 'T3 08/12/2026', d: 700 },
    { k: 'ai', text: 'Anh Bảo ơi, em giữ cho anh **balo công tác màu đen** rồi ạ. Anh gửi em SĐT, địa chỉ để em lên đơn nha 🎒' },
    { k: 'p', a: 'r1', d: 900 },
    { k: 'time', nhan: '3 tiếng sau', gio: '18:23', ngay: 'T3 08/12/2026', d: 700 },
    { k: 'ai', text: 'Em gửi anh ảnh thật nha: ngăn laptop **lót chống sốc**, khóa kéo **mở rộng thêm 8 lít** khi đi công tác, quai đeo có **đệm thoáng khí** ạ.' },
    { k: 'ai', imgs: ['cong-tac', 'ngan-laptop', 'di-bo'] },
    { k: 'p', a: 'r2', d: 900 },
    { k: 'time', nhan: '20 tiếng sau', gio: '11:23', ngay: 'T4 09/12/2026', d: 700 },
    { k: 'ai', text: 'Anh gửi **SĐT, địa chỉ** trước **12h trưa nay** là em đi đơn trong chiều, **tặng thêm túi đựng sạc, cáp** ạ 🎁' },
    { k: 'p', a: 'r3', d: 1000 },
    { k: 'cap', e: 'Khách quay lại', t: 'Sau tin thứ 3, khách gửi tên và địa chỉ', s: 'AI kiểm tra thông tin trước khi lên đơn' },
    { k: 'kh', text: 'Gia Bảo, 48 Nguyễn Văn Linh, P. Hải Châu, Đà Nẵng' },
    { k: 'p', a: 'reply', d: 1600 },
    { k: 'panel', v: null, d: 500 },
    { k: 'cap', e: 'Kiểm tra dữ liệu', t: 'Khách quên SĐT: AI xin lại trước khi lên đơn' },
    { k: 'ai', text: 'Dạ em ghi địa chỉ rồi ạ. Anh cho em xin thêm **SĐT** để shipper liên hệ giao hàng nha 😊' },
    { k: 'kh', text: '0905 284 619 e' },
    { k: 'cap', e: 'Chốt đơn', t: 'Tự tổng hợp đơn: mẫu, màu, quà tặng, SĐT, địa chỉ' },
    { k: 'ai', text: 'Dạ anh kiểm tra lại đơn giúp em nha:\n– 1 balo công tác mở rộng màu đen, vừa máy 17 inch\n– Quà tặng: áo mưa trùm balo + túi đựng sạc, cáp\n– Phí ship: **miễn phí**\n– Tổng: **589.000đ**, thanh toán khi nhận hàng\n– Người nhận: Gia Bảo · 0905 284 619\n– 48 Nguyễn Văn Linh, P. Hải Châu, Đà Nẵng\nAnh xác nhận giúp em đơn này nha.', nut: 'Quản lý đơn hàng', d: 3400 },
    { k: 'cap', e: 'Xong', t: 'Khách chỉ cần nói "Ok"' },
    { k: 'kh', text: 'Ok e' },
    { k: 'ai', text: 'Dạ em lên đơn liền, chiều nay đi hàng cho anh ạ 🎒', d: 1300 },

    // Chốt đơn → màn hình phụ: gửi đơn hàng cho Facebook → đơn tự động → nhân viên xác nhận
    { k: 'cap', e: 'Gửi đơn về Facebook', t: 'Sự kiện mua hàng gửi ngay lên Facebook', s: 'Quảng cáo tối ưu theo đơn thật' },
    { k: 'panel', v: 'capi', d: 900 },
    { k: 'p', a: 'flow', d: 1500 }, { k: 'p', a: 'event', d: 1300 }, { k: 'p', a: 'ok', d: 2200 },
    { k: 'cap', e: 'Đơn hàng tự động', t: 'Đơn tự lên trên Preny, ghi sẵn mẫu, màu, quà tặng. Shop chỉ việc đóng gói.' },
    { k: 'panel', v: 'don', d: 900 },
    { k: 'p', a: 'f1', d: 550 }, { k: 'p', a: 'f2', d: 550 }, { k: 'p', a: 'f3', d: 550 }, { k: 'p', a: 'f4', d: 550 },
    { k: 'p', a: 'cho', d: 900 },
    { k: 'cap', e: 'Nhân viên xác nhận', t: 'Báo nhân viên: bấm 1 lần là đơn lên', s: 'Người thật kiểm tra lại trước khi giao' },
    { k: 'p', a: 'nv', d: 1700 }, { k: 'p', a: 'bam', d: 1100 },
    { k: 'p', a: 'xn', d: 3000 },
    { k: 'panel', v: null, d: 500 },

    // Mua xong: tin cảm ơn kèm 5 sản phẩm đang giảm giá
    { k: 'cap', e: 'Bán thêm sau mua', t: 'Cảm ơn khách, gửi kèm 5 món đang giảm giá', s: 'Khách bấm "Mua ngay" ngay trong Messenger' },
    { k: 'ai', text: 'Dạ cảm ơn anh Bảo nha 🎒 Đơn đã được xác nhận. Hành Trình đang giảm giá mấy món khách hay lấy thêm, anh xem thử nha:' },
    { k: 'car', sp: [
        { img: 'tui-chong-soc', ten: 'Túi chống sốc laptop 16"', gia: '116.000đ', cu: '129.000đ', giam: '-10%' },
        { img: 'deo-cheo', ten: 'Túi đeo chéo chống nước', gia: '224.000đ', cu: '249.000đ', giam: '-10%' },
        { img: 'du-lich', ten: 'Balo du lịch 40L · ngăn giày riêng', gia: '584.000đ', cu: '649.000đ', giam: '-10%' },
        { img: 'canvas', ten: 'Balo canvas viền da vintage', gia: '539.000đ', cu: '599.000đ', giam: '-10%' },
        { img: 'mini', ten: 'Balo mini da nữ · vừa iPad', gia: '359.000đ', cu: '399.000đ', giam: '-10%' },
      ], d: 5200 },

    // Chăm sóc sau bán qua Zalo
    { k: 'zalo', gio: '19:30', ngay: 'T2 14/12/2026', chip: '2 ngày sau khi khách nhận hàng', d: 1500 },
    { k: 'cap', e: 'Chăm sóc sau bán qua Zalo', t: 'Khách đã nhận hàng: AI hỏi balo dùng có ổn', s: 'Dặn cách vệ sinh để balo bền lâu' },
    { k: 'zns', zns: {
        img: 'di-bo', tieuDe: 'Anh Bảo ơi, balo công tác dùng đi làm ổn không ạ?',
        noiDung: 'Balo Hành Trình cảm ơn anh đã đặt đơn **#HT26128**. Anh lưu ý giúp em để balo bền lâu nha:',
        dong: ['Vệ sinh bằng **khăn ẩm**, giặt tay nước lạnh, **không giặt máy**', 'Phơi nơi **thoáng mát**, tránh nắng gắt', 'Khóa kéo được **bảo hành 12 tháng**'],
        nut: 'Nhắn shop',
      }, d: 5000 },
    { k: 'cap', e: 'ZBS · Mẫu mới về', t: '1 tuần sau: gửi mẫu balo mới về qua Zalo', s: 'Khách không cần trả lời' },
    { k: 'zstamp', gio: '19:30', ngay: 'T2 21/12/2026', chip: '1 tuần sau', d: 800 },
    { k: 'zns', zns: {
        banner: ['du-lich', 'canvas', 'mini', 'deo-cheo'], nhan: 'MẪU MỚI VỀ TUẦN NÀY', mau: '#F59E0B',
        tieuDe: '🎒 Mẫu balo mới về tại Hành Trình',
        noiDung: '**Balo du lịch 40L**, **balo canvas vintage** và **túi đeo chéo chống nước** vừa về, đủ màu đen, xám, rêu.',
        nut: 'Xem ngay',
      }, d: 4600 },
    { k: 'cap', e: 'ZBS · Đi chơi Tết', t: '1 tuần sau nữa: ưu đãi balo đi chơi Tết', s: 'Kéo khách quay lại mua tiếp, không cần khách nhắn' },
    { k: 'zstamp', gio: '19:30', ngay: 'T2 28/12/2026', chip: '1 tuần sau', d: 800 },
    { k: 'zns', zns: {
        banner: ['du-lich', 'pho', 'cuon', 'xam'], nhan: 'ĐI CHƠI TẾT',
        tieuDe: 'Balo đi chơi Tết giảm 10%',
        noiDung: 'Balo du lịch, balo mini giảm **10%** cho khách đã mua, miễn ship. Áp dụng đến hết **15/01/2027**.',
        nut: 'Chọn balo Tết',
      }, d: 4800 },

    { k: 'tongket', d: 8500 },
    { k: 'outro', d: 5200 },
  ],
  // Slide tổng kết cuối video (theo slide "Chốt lại 5 ô" nhóm thương mại điện tử; bám đuổi = 5 tin trong 7 ngày)
  tongKet: { tieuDe: 'Quy trình Preny AI giúp', em: 'tăng tỷ lệ chốt đơn', cot: [
    { ten: 'Khách hàng', icon: 'users', dong: ['Data thô', 'Sự kiện', 'Ads', 'Giới thiệu', 'Tự tìm đến'] },
    { ten: 'AI Chatbot', icon: 'bot', dong: ['Phản hồi nhanh tức thì', 'Gửi đúng mẫu vừa máy, màu, giá', 'Lấy thông tin và chốt đơn'] },
    { ten: 'Bám đuổi', icon: 'bell', dong: ['Gửi 5 tin nhắn trong 7 ngày để bám đuổi khách hàng'] },
    { ten: 'Chốt đơn', icon: 'check', dong: ['Lên đơn', 'Gửi sự kiện mua hàng lên Facebook'] },
    { ten: 'Mua lại', icon: 'refresh', dong: ['Tự động gửi 1 tin nhắn mỗi tuần qua FB và Zalo', 'Mẫu mới, giảm giá, balo đi Tết'] },
  ] },
  panels: {
    tag: { av: 'GB', ten: 'Gia Bảo', sub: 'Messenger · bình luận quảng cáo Balo laptop chống nước',
      nhom: [['Thẻ từ hashtag bài quảng cáo', [['#balolaptop', 'qt hot'], ['#balochongnuoc', 'qt hot'], ['#balocongso', 'ng']]],
             ['Thẻ từ cuộc chat', [['#baogia', 'ht'], ['#CongTac_Den', 'qt']]]],
      im: 'Khách im từ 15:23, sau khi được xin SĐT, địa chỉ',
      rule: { lb: 'Bám đuổi theo thẻ #balolaptop', tieuDe: '3 tin ngắn về đúng mẫu khách đã chọn',
              dong: [['15 phút', 'Đã giữ balo công tác màu đen'], ['3 tiếng', 'Gửi ảnh thật ngăn laptop, quai đeo'], ['20 tiếng', 'Gửi trước 12h, tặng túi đựng sạc']] },
      reply: 'Khách gửi địa chỉ · dừng bám đuổi' },
    capi: { tieuDe: 'Gửi đơn hàng cho Facebook', event: 'Purchase', nhan: 'SỰ KIỆN MUA HÀNG', giaTri: '589.000đ', pk: 'Purchase · 589.000đ',
      dong: [['Đơn hàng', '#HT26128 · Balo công tác mở rộng màu đen'], ['Nguồn khách', 'Bình luận quảng cáo Balo laptop chống nước → Messenger'], ['Giá trị', '589.000 VND'], ['Event ID', 'HT26128-PURCHASE (chống trùng)']],
      ok: 'Facebook đã nhận sự kiện mua hàng' },
  },
  donHang: {
    ma: '#HT26128', sp: 'Balo công tác mở rộng 30→38L · màu đen', bien: 'Vừa máy 17" · tặng áo mưa balo, túi đựng sạc', img: 'cong-tac', gia: '589.000đ',
    nv: { ten: 'Nhân viên Phúc', av: 'NP' },
    ten: 'Gia Bảo', sdt: '0905 284 619', dc: '48 Nguyễn Văn Linh, P. Hải Châu, Đà Nẵng', gio: '11:31 · 09/12/2026',
  },
};
