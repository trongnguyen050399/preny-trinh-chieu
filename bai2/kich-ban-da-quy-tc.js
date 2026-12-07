/* Kịch bản video demo NGANG 16:9: ĐÁ QUÝ (mặt thạch anh tóc tự nhiên, bán online), nhóm thương mại điện tử, làm 07/12/2026
   theo yêu cầu "bán đá quý, tư vấn về đá, xong xin sđt và địa chỉ để lên đơn luôn" (kèm link 1 sản phẩm trên web-store của shop).
   Dữ liệu sản phẩm lấy theo trang shop gửi: mặt thạch anh tóc vàng 2.400.000đ, 1,4 × 3,6 × 1 cm, đá tự nhiên Việt Nam,
   không xử lý nhiệt, không nhuộm, không tẩy acid, có kèm tóc xanh, kèm móc bạc, đánh bóng lại miễn phí sau 2 năm,
   chuyển khoản trước tặng dây + free ship; mỗi mẫu chỉ 1 viên. Giá các mẫu khác theo danh sách sản phẩm của shop.
   Mạch tmdt: 1 cảnh. Quảng cáo mặt tóc vàng → 2 bình luận (chị Hân hỏi giá; anh Khôi hỏi đá thật không, có nhuộm không)
   → "Mình check ib shop nha" → AI nhắn trước chị Hân: giá + kích thước + đúng ảnh quảng cáo, hỏi tự đeo hay làm quà
   → khách hỏi mệnh Kim đeo được không, có mẫu rẻ hơn không → AI nói theo quan niệm phong thủy, gửi 4 mẫu
   → khách hỏi đá có nhuộm không, đeo có giúp làm ăn khá lên không → AI nói đúng dữ liệu shop, không hứa tài lộc
   → khách chọn mặt 2.400.000đ → AI báo chỉ 1 viên, chuyển khoản trước tặng dây + miễn ship → xin SĐT + địa chỉ
   → im → thẻ + bám đuổi 3 tin → khách gửi SĐT thiếu 1 số → AI hỏi lại → tóm tắt đơn → Purchase → đơn tự động
   → nhân viên xác nhận, gửi số tài khoản → 5 mẫu giảm giá → Zalo 3 tin → tổng kết → logo.
   AI chỉ báo giá, gửi ảnh, hỏi nhu cầu, xin SĐT + địa chỉ; không hứa đá chữa bệnh, mang tài lộc; không tự xử lý tiền.
   Tên shop (Đá Quý Ngọc Lâm), khách, SĐT, địa chỉ, mã đơn là dữ liệu minh họa.
   Ảnh: Unsplash (ảnh thật, không có nhãn hiệu), dùng minh họa cho các mẫu đá. */
window.VN_KB = {
  ten: 'Đá quý video ngang',
  ketSub: 'Để AI tư vấn từng viên đá và chốt đơn cho bạn',
  shop: { ten: 'Đá Quý Ngọc Lâm', av: 'NL', mau: '#A16207', sub: 'Thường trả lời ngay' },
  anh: {
    'quang-cao': '../assets/img/u/1780432035181-012cf1fbef69_800x800.jpg',   // trụ thạch anh vàng có tóc bên trong (ảnh quảng cáo)
    'toc-vang-nho': '../assets/img/u/1780432035201-3093b2ce7bc8_800x800.jpg', // thạch anh vàng mài giác
    'vang-van-may': '../assets/img/u/1780432036901-a3a3e64c5a31_800x800.jpg', // đá vàng mài tròn
    'vang-vien': '../assets/img/u/1780432036859-6d7e96126458_800x800.jpg',   // đá vàng mài bóng nền trắng
    'vang-trong': '../assets/img/u/1743448111530-3654e7b66f26_800x800.jpg',  // thạch anh trong ánh vàng nhạt
    'toc-xanh': '../assets/img/u/1780432036419-b642b8b03bc5_800x800.jpg',    // thạch anh có tóc xanh, nâu bên trong
    'xanh-bong-ma': '../assets/img/u/1780432036623-73f23f6ec31d_800x800.jpg', // trụ thạch anh có vân xanh
    'khoi-trong': '../assets/img/u/1584714552935-e93f485608e5_800x800.jpg',  // thạch anh khói nền đen
    'trang-van-may': '../assets/img/u/1780432036646-7e4b68ef99d0_800x800.jpg', // thạch anh trắng có vân mây
    'toc-den': '../assets/img/u/1611377247946-ae36f1d725f4_800x800.jpg',     // cụm thạch anh trắng lẫn đen
    'mat-day': '../assets/img/u/1778869160931-8f3af91d7d79_800x800.jpg',     // mặt đá trong treo dây
    'day-bac': '../assets/img/u/1617071380442-97e4d5a711e6_800x800.jpg',     // dây bạc mắt xích
    'day-bac-2': '../assets/img/u/1605884878538-6468614df578_800x800.jpg',   // dây bạc mắt xích to
    'hop-qua': '../assets/img/u/1680200256120-8ac04eb6f01d_800x800.jpg',     // hộp trang sức có dây chuyền
    'cum-vang': '../assets/img/u/1784662193205-9b3402aeab27_800x800.jpg',    // cụm tinh thể ánh vàng nền tối
    'tru-trang': '../assets/img/u/1652118845347-ca085010a5e1_800x800.jpg',   // trụ thạch anh trắng nền đen
    'cum-trong': '../assets/img/u/1562162115-54cc44600875_800x800.jpg',      // cụm tinh thể trong suốt
    'ke-da': '../assets/img/u/1676721681490-9690e275a62e_800x800.jpg',       // kệ trưng bày nhiều loại đá
    'tay-cam': '../assets/img/u/1501693063149-98378d901d82_800x800.jpg',     // tay cầm viên thạch anh
    'deo': '../assets/img/u/1585506172580-9564a524231f_800x800.jpg',         // dây bạc mặt đá
    'deo-2': '../assets/img/u/1763256614589-199db7a3bd51_800x800.jpg',       // dây chuyền mặt đá nền đỏ
    'cum-lon': '../assets/img/u/1726925998496-55604c88910b_800x800.jpg',     // cụm tinh thể lớn
  },
  beats: [
    { k: 'intro', d: 4200 },

    /* ================= BÌNH LUẬN QUẢNG CÁO → INBOX (cảnh duy nhất) ================= */
    { k: 'canh', nhan: 'Bình luận quảng cáo → Inbox', gio: '15:20' },
    { k: 'ad', ad: {
        img: 'quang-cao', nhan: 'MESSENGER', tieuDe: 'Mặt thạch anh tóc vàng tự nhiên · kèm móc bạc', nut: 'Gửi tin nhắn',
        text: 'THẠCH ANH TÓC VÀNG TỰ NHIÊN 💛 Mặt 1,4 × 3,6 × 1 cm, tóc vàng óng kèm tóc xanh. Đá tự nhiên Việt Nam: không xử lý nhiệt, không nhuộm màu, không tẩy acid, không phai màu. Kèm móc bạc, đánh bóng lại miễn phí sau 2 năm. Chuyển khoản trước tặng dây + free ship. #thachanhtoc #thachanhtocvang #daquytunhien',
      }, d: 1500 },
    { k: 'cap', e: 'Bình luận hỏi mua', t: 'Khách hỏi giá mặt thạch anh tóc vàng', s: 'Một khách khác hỏi đá thật không, có nhuộm không' },
    { k: 'cmt', i: 0, ten: 'Ngọc Hân', av: 'NH', text: 'Mặt này giá bao nhiêu shop?' },
    { k: 'cmt', i: 1, ten: 'Minh Khôi', av: 'MK', text: 'Đá thật không shop, có nhuộm màu không?' },
    { k: 'cap', e: 'Trả lời cả 2 bình luận', t: 'Trả lời ngắn gọn, mời khách vào inbox', s: 'Mỗi khách được tư vấn riêng trong tin nhắn' },
    { k: 'rep', i: 0, text: 'Mình check ib shop nha 💬' },
    { k: 'rep', i: 1, text: 'Mình check ib shop nha 💬' },
    { k: 'ms', ref: { loai: 'cmt', img: 'quang-cao', dong1: 'Bạn đã bình luận về quảng cáo của Đá Quý Ngọc Lâm', dong2: '"Mặt này giá bao nhiêu shop?"' }, gio: '15:21' },
    { k: 'cap', e: 'AI nhắn trước', t: 'Inbox trước: giá, kích thước, đúng ảnh quảng cáo', s: 'Rồi hỏi khách mua tự đeo hay làm quà' },
    { k: 'ai', text: 'Dạ chào chị Hân, mặt **thạch anh tóc vàng** này kích thước **1,4 × 3,6 × 1 cm**, giá **2.400.000đ**, kèm **móc bạc** ạ.' },
    { k: 'ai', img: 'quang-cao' },
    { k: 'ai', text: 'Chị mua để **tự đeo hay làm quà** ạ, để em gợi ý mẫu hợp?' },
    { k: 'cap', e: 'Tư vấn đúng nhu cầu', t: 'Khách hỏi mệnh, hỏi mẫu rẻ hơn: AI gửi 4 mẫu', s: 'Ảnh, tên, giá từng viên' },
    { k: 'kh', text: 'c mua tự đeo. c mệnh Kim đeo được ko e, có mẫu nào rẻ hơn ko' },
    { k: 'ai', text: 'Dạ theo quan niệm phong thủy, thạch anh tóc vàng hay được người **mệnh Kim, mệnh Thổ** chọn đeo ạ. Bên em còn mấy mẫu này, **mỗi mẫu chỉ 1 viên**:' },
    { k: 'ai', menu: { tieuDe: '💎 Thạch anh tự nhiên · mặt dây chuyền', mon: [
        { img: 'quang-cao', ten: 'TA tóc vàng kèm tóc xanh · 1,4 × 3,6 cm', gia: '2.400.000đ' },
        { img: 'toc-vang-nho', ten: 'TA tóc vàng · mặt nhỏ', gia: '1.600.000đ' },
        { img: 'vang-van-may', ten: 'TA vàng vân mây', gia: '1.300.000đ' },
        { img: 'vang-trong', ten: 'TA vàng trong', gia: '650.000đ' },
      ] }, d: 3400 },
    { k: 'cap', e: 'Không nói bừa', t: 'Hỏi đá nhuộm, hỏi "đeo có làm ăn khá lên": AI nói đúng dữ liệu', s: 'Không hứa đá mang tài lộc, chữa bệnh' },
    { k: 'kh', text: 'đá này có nhuộm ko e? đeo vào có giúp làm ăn khá lên ko' },
    { k: 'ai', text: 'Dạ đá bên em là **đá tự nhiên Việt Nam**, **không xử lý nhiệt, không nhuộm màu, không tẩy acid**, nên màu **không phai** theo thời gian ạ. Còn làm ăn khá lên thì em **không dám hứa** ạ, đá là món trang sức để chị đeo cho đẹp, cho an tâm thôi 😊' },
    { k: 'kh', text: 'ok c lấy mặt 2tr4 như quảng cáo nha' },
    { k: 'ai', text: 'Dạ mặt **thạch anh tóc vàng 2.400.000đ** này shop **chỉ có 1 viên** ạ. Chị **chuyển khoản trước** thì được **tặng dây và miễn ship** nha.' },
    { k: 'cap', e: 'Xin thông tin giao', t: 'AI xin SĐT và địa chỉ để giữ đá, lên đơn' },
    { k: 'ai', text: 'Dạ em ghi cho chị:\n– 1 mặt thạch anh tóc vàng kèm tóc xanh, 1,4 × 3,6 × 1 cm\n– Kèm móc bạc, giá 2.400.000đ\nChị gửi em **SĐT và địa chỉ** để em giữ viên này và lên đơn nha.', d: 3000 },

    // Khách im sau khi được xin SĐT, địa chỉ → màn hình phụ: gắn thẻ (3 hashtag quảng cáo + thẻ từ cuộc chat), bám đuổi 3 tin
    { k: 'seen', d: 1200 },
    { k: 'cap', e: 'Khách im', t: 'Chưa gửi SĐT: Preny tự gắn thẻ khách', s: 'Hashtag của bài quảng cáo thành thẻ của khách' },
    { k: 'panel', v: 'tag', d: 900 },
    { k: 'p', a: 'tag1', d: 450 }, { k: 'p', a: 'tag2', d: 450 }, { k: 'p', a: 'tag3', d: 750 }, { k: 'p', a: 'tag4', d: 650 }, { k: 'p', a: 'tag5', d: 900 },
    { k: 'p', a: 'im', d: 1300 },
    { k: 'p', a: 'rule', d: 2600 },
    { k: 'cap', e: 'Bám đuổi theo thẻ', t: '3 tin ngắn: 15 phút, 3 tiếng, 20 tiếng', s: 'Chỉ nói về đúng viên đá khách đã chọn' },
    { k: 'time', nhan: '15 phút sau', gio: '15:38', ngay: 'T2 07/12/2026', d: 700 },
    { k: 'ai', text: 'Chị Hân ơi, viên **tóc vàng 2.400.000đ** shop chỉ có 1 viên, em đang **giữ cho chị** ạ. Chị gửi em SĐT, địa chỉ để em lên đơn nha 💛' },
    { k: 'p', a: 'r1', d: 900 },
    { k: 'time', nhan: '3 tiếng sau', gio: '18:23', ngay: 'T2 07/12/2026', d: 700 },
    { k: 'ai', text: 'Em gửi chị ảnh thật viên đá chụp dưới **ánh sáng tự nhiên** nha: tóc vàng óng, có điểm **tóc xanh** bên trong, đá trong, mặt đánh bóng không xước ạ.' },
    { k: 'ai', imgs: ['quang-cao', 'toc-xanh', 'tay-cam'] },
    { k: 'p', a: 'r2', d: 900 },
    { k: 'time', nhan: '20 tiếng sau', gio: '11:23', ngay: 'T3 08/12/2026', d: 700 },
    { k: 'ai', text: 'Chị gửi **SĐT, địa chỉ** trước **12h trưa nay** là em giữ viên này và đi đơn trong chiều ạ. Chuyển khoản trước vẫn được **tặng dây, miễn ship** nha chị 🎁' },
    { k: 'p', a: 'r3', d: 1000 },
    { k: 'cap', e: 'Khách quay lại', t: 'Sau tin thứ 3, khách gửi SĐT và địa chỉ', s: 'AI kiểm tra thông tin trước khi lên đơn' },
    { k: 'kh', text: 'Ngọc Hân 097 815 236, số 25 Hoa Lan, P. Phú Nhuận, TP.HCM. c ck trước nha' },
    { k: 'p', a: 'reply', d: 1600 },
    { k: 'panel', v: null, d: 500 },
    { k: 'cap', e: 'Kiểm tra dữ liệu', t: 'SĐT mới có 9 số: AI hỏi lại trước khi lên đơn' },
    { k: 'ai', text: 'Dạ em ghi địa chỉ rồi ạ. SĐT chị gửi **mới có 9 số**, chị kiểm tra lại giúp em để shipper gọi được nha 😊' },
    { k: 'kh', text: '0978 152 364 nha e, c gõ thiếu' },
    { k: 'cap', e: 'Chốt đơn', t: 'Tự tổng hợp đơn: viên đá, quà tặng, SĐT, địa chỉ' },
    { k: 'ai', text: 'Dạ chị kiểm tra lại đơn giúp em nha:\n– 1 mặt thạch anh tóc vàng kèm tóc xanh, 1,4 × 3,6 × 1 cm, kèm móc bạc\n– Quà chuyển khoản trước: **dây đeo**\n– Phí ship: **miễn phí**\n– Tổng: **2.400.000đ**\n– Người nhận: Ngọc Hân · 0978 152 364\n– Số 25 Hoa Lan, P. Phú Nhuận, TP.HCM\nChị xác nhận giúp em đơn này nha.', nut: 'Quản lý đơn hàng', d: 3400 },
    { k: 'cap', e: 'Xong', t: 'Khách chỉ cần nói "Ok"' },
    { k: 'kh', text: 'Ok e' },
    { k: 'ai', text: 'Dạ em lên đơn liền, nhân viên bên em nhắn chị **số tài khoản** ngay ạ 💛', d: 1300 },

    // Chốt đơn → màn hình phụ: gửi đơn hàng cho Facebook → đơn tự động → nhân viên xác nhận
    { k: 'cap', e: 'Gửi đơn về Facebook', t: 'Sự kiện mua hàng gửi ngay lên Facebook', s: 'Quảng cáo tối ưu theo đơn thật' },
    { k: 'panel', v: 'capi', d: 900 },
    { k: 'p', a: 'flow', d: 1500 }, { k: 'p', a: 'event', d: 1300 }, { k: 'p', a: 'ok', d: 2200 },
    { k: 'cap', e: 'Đơn hàng tự động', t: 'Đơn tự lên trên Preny, ghi rõ viên đá và quà tặng. Shop chỉ việc đóng hộp.' },
    { k: 'panel', v: 'don', d: 900 },
    { k: 'p', a: 'f1', d: 550 }, { k: 'p', a: 'f2', d: 550 }, { k: 'p', a: 'f3', d: 550 }, { k: 'p', a: 'f4', d: 550 },
    { k: 'p', a: 'cho', d: 900 },
    { k: 'cap', e: 'Nhân viên xác nhận', t: 'Báo nhân viên: bấm 1 lần là đơn lên', s: 'Người thật gửi số tài khoản, kiểm tra trước khi giao' },
    { k: 'p', a: 'nv', d: 1700 }, { k: 'p', a: 'bam', d: 1100 },
    { k: 'p', a: 'xn', d: 3000 },
    { k: 'panel', v: null, d: 500 },

    // Mua xong: tin cảm ơn kèm 5 sản phẩm đang giảm giá
    { k: 'cap', e: 'Bán thêm sau mua', t: 'Cảm ơn khách, gửi kèm 5 mẫu đang giảm giá', s: 'Khách bấm "Mua ngay" ngay trong Messenger' },
    { k: 'ai', text: 'Dạ cảm ơn chị Hân nha 💛 Đơn đã được xác nhận. Ngọc Lâm đang giảm giá mấy mẫu khách hay chọn thêm, chị xem thử nha:' },
    { k: 'car', sp: [
        { img: 'day-bac', ten: 'Dây bạc 925 mắt xích · dài 45cm', gia: '315.000đ', cu: '350.000đ', giam: '-10%' },
        { img: 'khoi-trong', ten: 'TA khói trong · mặt dây chuyền', gia: '1.260.000đ', cu: '1.400.000đ', giam: '-10%' },
        { img: 'trang-van-may', ten: 'TA trắng vân mây · mặt dây chuyền', gia: '1.170.000đ', cu: '1.300.000đ', giam: '-10%' },
        { img: 'toc-den', ten: 'TA tóc đen · mặt dây chuyền', gia: '990.000đ', cu: '1.100.000đ', giam: '-10%' },
        { img: 'vang-trong', ten: 'TA vàng trong · mặt nhỏ', gia: '585.000đ', cu: '650.000đ', giam: '-10%' },
      ], d: 5200 },

    // Chăm sóc sau bán qua Zalo
    { k: 'zalo', gio: '19:30', ngay: 'T6 11/12/2026', chip: '2 ngày sau khi khách nhận hàng', d: 1500 },
    { k: 'cap', e: 'Chăm sóc sau bán qua Zalo', t: 'Khách đã nhận hàng: AI hỏi đeo có hợp', s: 'Dặn cách giữ đá luôn trong, bóng' },
    { k: 'zns', zns: {
        img: 'deo', tieuDe: 'Chị Hân ơi, mặt tóc vàng đeo lên hợp chị không ạ?',
        noiDung: 'Đá Quý Ngọc Lâm cảm ơn chị đã đặt đơn **#NL26127**. Chị lưu ý giúp em để đá luôn trong, bóng nha:',
        dong: ['**Tháo ra** khi tắm biển, dùng hóa chất tẩy rửa', 'Lau bằng **khăn mềm**, cất riêng tránh va đập', 'Đá được **đánh bóng lại miễn phí sau 2 năm**'],
        nut: 'Nhắn shop',
      }, d: 5000 },
    { k: 'cap', e: 'ZBS · Đá mới về', t: '1 tuần sau: gửi lô đá mới về qua Zalo', s: 'Khách không cần trả lời' },
    { k: 'zstamp', gio: '19:30', ngay: 'T6 18/12/2026', chip: '1 tuần sau', d: 800 },
    { k: 'zns', zns: {
        banner: ['cum-vang', 'khoi-trong', 'trang-van-may', 'toc-xanh'], nhan: 'ĐÁ MỚI VỀ TUẦN NÀY', mau: '#F59E0B',
        tieuDe: '💎 Lô thạch anh tóc mới về tại Ngọc Lâm',
        noiDung: '**Thạch anh tóc vàng**, **khói trong** và **trắng vân mây** mới về, **mỗi mẫu chỉ 1 viên**. Chị xem trước khi có khách chọn nha.',
        nut: 'Xem đá mới',
      }, d: 4600 },
    { k: 'cap', e: 'ZBS · Quà Tết', t: '1 tuần sau nữa: ưu đãi mặt đá làm quà Tết', s: 'Kéo khách quay lại mua tiếp, không cần khách nhắn' },
    { k: 'zstamp', gio: '19:30', ngay: 'T6 25/12/2026', chip: '1 tuần sau', d: 800 },
    { k: 'zns', zns: {
        banner: ['hop-qua', 'deo-2', 'quang-cao', 'day-bac'], nhan: 'QUÀ TẾT · ĐẶT SỚM',
        tieuDe: 'Quà Tết bằng đá tự nhiên giảm 10%',
        noiDung: 'Mặt đá **kèm hộp quà và thiệp** giảm **10%** cho khách đã mua, miễn ship. Áp dụng đến hết **15/01/2027**.',
        nut: 'Chọn quà Tết',
      }, d: 4800 },

    { k: 'tongket', d: 8500 },
    { k: 'outro', d: 5200 },
  ],
  // Slide tổng kết cuối video (theo slide "Chốt lại 5 ô" nhóm thương mại điện tử; bám đuổi = 5 tin trong 7 ngày)
  tongKet: { tieuDe: 'Quy trình Preny AI giúp', em: 'tăng tỷ lệ chốt đơn', cot: [
    { ten: 'Khách hàng', icon: 'users', dong: ['Data thô', 'Sự kiện', 'Ads', 'Giới thiệu', 'Tự tìm đến'] },
    { ten: 'AI Chatbot', icon: 'bot', dong: ['Phản hồi nhanh tức thì', 'Gửi ảnh từng viên đá, kích thước, giá', 'Lấy thông tin và chốt đơn'] },
    { ten: 'Bám đuổi', icon: 'bell', dong: ['Gửi 5 tin nhắn trong 7 ngày để bám đuổi khách hàng'] },
    { ten: 'Chốt đơn', icon: 'check', dong: ['Lên đơn', 'Gửi sự kiện mua hàng lên Facebook'] },
    { ten: 'Mua lại', icon: 'refresh', dong: ['Tự động gửi 1 tin nhắn mỗi tuần qua FB và Zalo', 'Đá mới về, giảm giá, quà Tết'] },
  ] },
  panels: {
    tag: { av: 'NH', ten: 'Ngọc Hân', sub: 'Messenger · bình luận quảng cáo Mặt thạch anh tóc vàng',
      nhom: [['Thẻ từ hashtag bài quảng cáo', [['#thachanhtoc', 'qt hot'], ['#thachanhtocvang', 'qt hot'], ['#daquytunhien', 'ng']]],
             ['Thẻ từ cuộc chat', [['#baogia', 'ht'], ['#TocVang_2tr4', 'qt']]]],
      im: 'Khách im từ 15:23, sau khi được xin SĐT, địa chỉ',
      rule: { lb: 'Bám đuổi theo thẻ #thachanhtocvang', tieuDe: '3 tin ngắn về đúng viên đá khách đã chọn',
              dong: [['15 phút', 'Đang giữ viên tóc vàng 2tr4 cho chị'], ['3 tiếng', 'Gửi ảnh thật dưới ánh sáng tự nhiên'], ['20 tiếng', 'Gửi trước 12h, tặng dây, miễn ship']] },
      reply: 'Khách gửi SĐT, địa chỉ · dừng bám đuổi' },
    capi: { tieuDe: 'Gửi đơn hàng cho Facebook', event: 'Purchase', nhan: 'SỰ KIỆN MUA HÀNG', giaTri: '2.400.000đ', pk: 'Purchase · 2.400.000đ',
      dong: [['Đơn hàng', '#NL26127 · Mặt thạch anh tóc vàng'], ['Nguồn khách', 'Bình luận quảng cáo Thạch anh tóc vàng → Messenger'], ['Giá trị', '2.400.000 VND'], ['Event ID', 'NL26127-PURCHASE (chống trùng)']],
      ok: 'Facebook đã nhận sự kiện mua hàng' },
  },
  donHang: {
    ma: '#NL26127', sp: 'Mặt thạch anh tóc vàng kèm tóc xanh · 1,4 × 3,6 × 1 cm', bien: 'Kèm móc bạc · tặng dây · chuyển khoản trước', img: 'quang-cao', gia: '2.400.000đ',
    nv: { ten: 'Nhân viên Thảo', av: 'NT' },
    ten: 'Ngọc Hân', sdt: '0978 152 364', dc: 'Số 25 Hoa Lan, P. Phú Nhuận, TP.HCM', gio: '11:31 · 08/12/2026',
  },
};
