/* Kịch bản video demo NGANG 16:9: NƯỚC SÚC MIỆNG THẢO MỘC (bán lẻ, nhóm thương mại điện tử), làm 03/12/2026
   theo yêu cầu "TMDT bán lẻ thuốc súc miệng răng miệng thảo mộc" (trang Facebook khách gửi không xem được: dựng sản phẩm minh họa).
   Mạch tmdt (mẫu thực phẩm bán lẻ / yến chưng tươi): 1 cảnh. Quảng cáo nước súc miệng thảo mộc → 2 bình luận
   (chị Trang hỏi giá; anh Huy hỏi bé 5 tuổi dùng được không) → "Mình check ib shop nha"
   → AI nhắn trước chị Trang: giá chai 500ml + combo + đúng ảnh quảng cáo, hỏi thích vị the mát hay dịu nhẹ
   → khách hỏi thành phần → AI nói đúng nhãn, gửi 4 lựa chọn
   → ca khó (ngành sức khỏe): khách hay chảy máu chân răng, hỏi dùng có khỏi không → AI nói đây không phải thuốc chữa bệnh,
     chỉ hỗ trợ làm sạch như nhãn ghi, chảy máu kéo dài nên đi nha sĩ khám; không hứa kết quả
   → khách chọn dịu nhẹ → AI hỏi mấy chai → 3 chai (combo) → xin SĐT + địa chỉ → im → thẻ + bám đuổi 3 tin
   → khách gửi địa chỉ thiếu số nhà → AI hỏi lại → tóm tắt đơn → Purchase → đơn tự động → nhân viên xác nhận → 5 món giảm giá
   → Zalo 3 tin → tổng kết → logo.
   AI chỉ báo giá, gửi ảnh, hỏi vị, hỏi số chai, xin SĐT + địa chỉ. Không chẩn đoán, không hứa hết hôi miệng / khỏi viêm lợi.
   Không có tin báo giao hàng. Tên shop (Thảo Mộc An Nhiên), mã, giá, khách, SĐT, địa chỉ là dữ liệu minh họa.
   Ảnh: Unsplash (ảnh thật, không có nhãn hiệu). */
window.VN_KB = {
  ten: 'Nước súc miệng thảo mộc video ngang',
  ketSub: 'Để AI tư vấn đúng nhãn và chốt đơn cho bạn',
  shop: { ten: 'Thảo Mộc An Nhiên', av: 'AN', mau: '#15803D', sub: 'Thường trả lời ngay' },
  anh: {
    'quang-cao': '../assets/img/u/1574670700790-fa314ab37787_800x800.jpg',   // chai thủy tinh nâu nhãn trơn (ảnh quảng cáo)
    'rot-nap': '../assets/img/u/1626006864160-aa21716d0204_800x800.jpg',     // rót nước súc miệng ra nắp
    'the-mat': '../assets/img/u/1671493235081-5842463637cd_800x800.jpg',     // chai nâu trên vải (vị the mát)
    'diu-nhe': '../assets/img/u/1671493234254-15fc6c91aa87_800x800.jpg',     // chai nâu trên vải (vị dịu nhẹ)
    'combo': '../assets/img/u/1671493229048-4dddd00ca84a_800x800.jpg',       // 2 chai nâu cạnh nhau
    'mini': '../assets/img/u/1778036086682-3c2cb6e05a41_800x800.jpg',        // chai nâu nhỏ nắp gỗ
    'mini-2': '../assets/img/u/1671493234884-b1611bcf3e69_800x800.jpg',      // 2 chai nhỏ
    'dinh-huong': '../assets/img/u/1701191310584-3f319e0e6c59_800x800.jpg',  // đinh hương đổ từ lọ
    'la-trau': '../assets/img/u/1715163544606-815bd429042e_800x800.jpg',     // lá trầu không
    'bac-ha': '../assets/img/u/1618130070080-91f4d55a2383_800x800.jpg',      // lá bạc hà
    'que-hoi': '../assets/img/u/1765118433463-93af73bc8ff9_800x800.jpg',     // quế, hồi, đinh hương
    'ban-chai-tre': '../assets/img/u/1777446523856-e7acffa844a7_800x800.jpg',// bàn chải tre trong lọ thủy tinh
    'ban-chai-tre-2': '../assets/img/u/1553691475-f38e4026275b_800x800.jpg', // 2 bàn chải tre
    'kem-danh-rang': '../assets/img/u/1676897288522-e8a081e71430_800x800.jpg',// bàn chải tre có kem
    'chai-ke': '../assets/img/u/1676897296672-2bb21aacb342_800x800.jpg',     // bàn chải kẽ răng
    'cuoi': '../assets/img/u/1758273239858-e2090a60b45d_800x800.jpg',        // cô gái cười
    'cuoi-2': '../assets/img/u/1609840113564-ab4aba4956c4_800x800.jpg',      // cười, bàn chải
  },
  beats: [
    { k: 'intro', d: 4200 },

    /* ================= BÌNH LUẬN QUẢNG CÁO → INBOX (cảnh duy nhất) ================= */
    { k: 'canh', nhan: 'Bình luận quảng cáo → Inbox', gio: '14:46' },
    { k: 'ad', ad: {
        img: 'quang-cao', nhan: 'MESSENGER', tieuDe: 'Nước súc miệng thảo mộc · giao toàn quốc', nut: 'Gửi tin nhắn',
        text: 'NƯỚC SÚC MIỆNG THẢO MỘC 🌿 Chiết xuất lá trầu không, đinh hương, bạc hà. Hỗ trợ làm sạch khoang miệng, hơi thở thơm mát. Chai 500ml 95K, combo 3 chai miễn ship. #nuocsucmieng #thaomoc #rangmieng',
      }, d: 1500 },
    { k: 'cap', e: 'Bình luận hỏi mua', t: 'Khách hỏi giá nước súc miệng thảo mộc', s: 'Một khách khác hỏi bé 5 tuổi dùng được không' },
    { k: 'cmt', i: 0, ten: 'Thu Trang', av: 'TT', text: 'Chai này giá sao shop?' },
    { k: 'cmt', i: 1, ten: 'Đức Huy', av: 'ĐH', text: 'Bé 5 tuổi dùng đc ko shop?' },
    { k: 'cap', e: 'Trả lời cả 2 bình luận', t: 'Trả lời ngắn gọn, mời khách vào inbox', s: 'Mỗi khách được tư vấn riêng trong tin nhắn' },
    { k: 'rep', i: 0, text: 'Mình check ib shop nha 💬' },
    { k: 'rep', i: 1, text: 'Mình check ib shop nha 💬' },
    { k: 'ms', ref: { loai: 'cmt', img: 'quang-cao', dong1: 'Bạn đã bình luận về quảng cáo của Thảo Mộc An Nhiên', dong2: '"Chai này giá sao shop?"' }, gio: '14:47' },
    { k: 'cap', e: 'AI nhắn trước', t: 'Inbox trước: báo giá, đúng ảnh quảng cáo', s: 'Rồi hỏi khách thích vị nào' },
    { k: 'ai', text: 'Dạ chào chị Trang, nước súc miệng thảo mộc chai **500ml giá 95.000đ**, **combo 3 chai 255.000đ miễn ship** ạ.' },
    { k: 'ai', img: 'quang-cao' },
    { k: 'ai', text: 'Chị thích vị **the mát bạc hà** hay **dịu nhẹ**, ít the ạ?' },
    { k: 'cap', e: 'Nói đúng nhãn', t: 'Khách hỏi thành phần: AI nói theo nhãn, gửi 4 lựa chọn', s: 'Ảnh, tên, giá từng loại' },
    { k: 'kh', text: 'thành phần gì e? gửi c xem mấy loại' },
    { k: 'ai', text: 'Dạ chiết xuất **lá trầu không, đinh hương, bạc hà** và muối, thành phần in đủ trên **nhãn chai** ạ. Bên em có mấy lựa chọn này:' },
    { k: 'ai', menu: { tieuDe: '🌿 Nước súc miệng thảo mộc An Nhiên', mon: [
        { img: 'the-mat', ten: 'Chai 500ml · the mát', gia: '95.000đ' },
        { img: 'diu-nhe', ten: 'Chai 500ml · dịu nhẹ', gia: '95.000đ' },
        { img: 'combo', ten: 'Combo 3 chai (miễn ship)', gia: '255.000đ' },
        { img: 'mini', ten: 'Chai mini 100ml', gia: '35.000đ' },
      ] }, d: 3400 },
    { k: 'cap', e: 'Không hứa chữa bệnh', t: 'Hỏi chảy máu chân răng có khỏi không: AI khuyên đi nha sĩ', s: 'Không chẩn đoán, không hứa kết quả' },
    { k: 'kh', text: 'c hay bị chảy máu chân răng, dùng cái này có khỏi ko e?' },
    { k: 'ai', text: 'Dạ sản phẩm chỉ **hỗ trợ làm sạch khoang miệng, hơi thở thơm mát** như nhãn ghi, **không phải thuốc chữa bệnh** ạ. Chảy máu chân răng kéo dài chị nên **đi nha sĩ khám** nha. Hằng ngày chị dùng sau khi đánh răng thì được ạ.' },
    { k: 'kh', text: 'ok e, c lấy loại dịu nhẹ' },
    { k: 'ai', text: 'Dạ chai dịu nhẹ 500ml **95.000đ** ạ. Chị lấy **mấy chai** ạ?' },
    { k: 'kh', text: '3 chai, lấy combo luôn cho miễn ship' },
    { k: 'cap', e: 'Xin thông tin giao', t: 'AI xin SĐT và địa chỉ để lên đơn' },
    { k: 'ai', text: 'Dạ em ghi cho chị:\n– Combo 3 chai 500ml, vị dịu nhẹ\n– Giá: 255.000đ, miễn ship\nChị gửi em **SĐT và địa chỉ** để em lên đơn nha.', d: 3000 },

    // Khách im sau khi được xin SĐT, địa chỉ → màn hình phụ: gắn thẻ (3 hashtag quảng cáo + thẻ từ cuộc chat), bám đuổi 3 tin
    { k: 'seen', d: 1200 },
    { k: 'cap', e: 'Khách im', t: 'Chưa gửi SĐT: Preny tự gắn thẻ khách', s: 'Hashtag của bài quảng cáo thành thẻ của khách' },
    { k: 'panel', v: 'tag', d: 900 },
    { k: 'p', a: 'tag1', d: 450 }, { k: 'p', a: 'tag2', d: 450 }, { k: 'p', a: 'tag3', d: 750 }, { k: 'p', a: 'tag4', d: 650 }, { k: 'p', a: 'tag5', d: 900 },
    { k: 'p', a: 'im', d: 1300 },
    { k: 'p', a: 'rule', d: 2600 },
    { k: 'cap', e: 'Bám đuổi theo thẻ', t: '3 tin ngắn: 15 phút, 3 tiếng, 20 tiếng', s: 'Chỉ nói về đúng combo khách đã chọn' },
    { k: 'time', nhan: '15 phút sau', gio: '15:04', ngay: 'T5 03/12/2026', d: 700 },
    { k: 'ai', text: 'Chị Trang ơi, em giữ cho chị **combo 3 chai vị dịu nhẹ** rồi ạ. Chị gửi em SĐT, địa chỉ để em lên đơn nha 😊' },
    { k: 'p', a: 'r1', d: 900 },
    { k: 'time', nhan: '3 tiếng sau', gio: '17:49', ngay: 'T5 03/12/2026', d: 700 },
    { k: 'ai', text: 'Em gửi chị ảnh thật thảo mộc bên em dùng nha 🌿 Mỗi lần chị súc **15–20ml trong 30 giây** sau khi đánh răng, **không nuốt** ạ.' },
    { k: 'ai', imgs: ['la-trau', 'dinh-huong', 'rot-nap'] },
    { k: 'p', a: 'r2', d: 900 },
    { k: 'time', nhan: '20 tiếng sau', gio: '10:49', ngay: 'T6 04/12/2026', d: 700 },
    { k: 'ai', text: 'Chị gửi **SĐT, địa chỉ** trước **12h trưa nay** là em đi đơn trong chiều, **tặng thêm 1 chai mini 100ml** ạ 🎁' },
    { k: 'p', a: 'r3', d: 1000 },
    { k: 'cap', e: 'Khách quay lại', t: 'Sau tin thứ 3, khách gửi SĐT và địa chỉ', s: 'AI kiểm tra thông tin trước khi lên đơn' },
    { k: 'kh', text: 'Thu Trang 0938 452 716, đường Nguyễn Thị Thập Q7 nha' },
    { k: 'p', a: 'reply', d: 1600 },
    { k: 'panel', v: null, d: 500 },
    { k: 'cap', e: 'Kiểm tra dữ liệu', t: 'Địa chỉ thiếu số nhà: AI hỏi lại trước khi lên đơn' },
    { k: 'ai', text: 'Dạ em ghi SĐT rồi ạ. Chị cho em xin **số nhà** và **phường** để shipper giao đúng chỗ nha 😊' },
    { k: 'kh', text: '148 Nguyễn Thị Thập, P. Tân Hưng e' },
    { k: 'cap', e: 'Chốt đơn', t: 'Tự tổng hợp đơn: combo, vị, SĐT, địa chỉ' },
    { k: 'ai', text: 'Dạ chị kiểm tra lại đơn giúp em nha:\n– Combo 3 chai nước súc miệng 500ml, vị dịu nhẹ\n– Quà tặng: 1 chai mini 100ml\n– Phí ship: **miễn phí**\n– Tổng: **255.000đ**\n– Người nhận: Thu Trang · 0938 452 716\n– 148 Nguyễn Thị Thập, P. Tân Hưng, Q.7\nChị xác nhận giúp em đơn này nha.', nut: 'Quản lý đơn hàng', d: 3400 },
    { k: 'cap', e: 'Xong', t: 'Khách chỉ cần nói "Ok"' },
    { k: 'kh', text: 'Ok e' },
    { k: 'ai', text: 'Dạ em lên đơn liền, chiều nay đi hàng cho chị ạ 🌿', d: 1300 },

    // Chốt đơn → màn hình phụ: gửi đơn hàng cho Facebook → đơn tự động → nhân viên xác nhận
    { k: 'cap', e: 'Gửi đơn về Facebook', t: 'Sự kiện mua hàng gửi ngay lên Facebook', s: 'Quảng cáo tối ưu theo đơn thật' },
    { k: 'panel', v: 'capi', d: 900 },
    { k: 'p', a: 'flow', d: 1500 }, { k: 'p', a: 'event', d: 1300 }, { k: 'p', a: 'ok', d: 2200 },
    { k: 'cap', e: 'Đơn hàng tự động', t: 'Đơn tự lên trên Preny, ghi sẵn combo và vị. Shop chỉ việc gói hàng.' },
    { k: 'panel', v: 'don', d: 900 },
    { k: 'p', a: 'f1', d: 550 }, { k: 'p', a: 'f2', d: 550 }, { k: 'p', a: 'f3', d: 550 }, { k: 'p', a: 'f4', d: 550 },
    { k: 'p', a: 'cho', d: 900 },
    { k: 'cap', e: 'Nhân viên xác nhận', t: 'Báo nhân viên: bấm 1 lần là đơn lên', s: 'Người thật kiểm tra lại trước khi giao' },
    { k: 'p', a: 'nv', d: 1700 }, { k: 'p', a: 'bam', d: 1100 },
    { k: 'p', a: 'xn', d: 3000 },
    { k: 'panel', v: null, d: 500 },

    // Mua xong: tin cảm ơn kèm 5 sản phẩm đang giảm giá
    { k: 'cap', e: 'Bán thêm sau mua', t: 'Cảm ơn khách, gửi kèm 5 món đang giảm giá', s: 'Khách bấm "Mua ngay" ngay trong Messenger' },
    { k: 'ai', text: 'Dạ cảm ơn chị Trang nha 💚 Đơn đã được xác nhận. An Nhiên đang giảm giá mấy món khách hay lấy thêm, chị xem thử nha:' },
    { k: 'car', sp: [
        { img: 'kem-danh-rang', ten: 'Kem đánh răng thảo mộc 150g', gia: '72.000đ', cu: '80.000đ', giam: '-10%' },
        { img: 'ban-chai-tre', ten: 'Bàn chải tre lông mềm (bộ 2)', gia: '45.000đ', cu: '50.000đ', giam: '-10%' },
        { img: 'chai-ke', ten: 'Bàn chải kẽ răng (vỉ 5 cây)', gia: '36.000đ', cu: '40.000đ', giam: '-10%' },
        { img: 'mini', ten: 'Nước súc miệng mini 100ml', gia: '31.500đ', cu: '35.000đ', giam: '-10%' },
        { img: 'mini-2', ten: 'Bộ 2 chai mini đi du lịch', gia: '58.500đ', cu: '65.000đ', giam: '-10%' },
      ], d: 5200 },

    // Chăm sóc sau bán qua Zalo
    { k: 'zalo', gio: '19:30', ngay: 'T6 11/12/2026', chip: '1 tuần sau khi khách nhận hàng', d: 1500 },
    { k: 'cap', e: 'Chăm sóc sau bán qua Zalo', t: 'Sau 1 tuần dùng: AI hỏi thăm, nhắc cách dùng', s: 'Có vấn đề kéo dài thì khuyên đi nha sĩ' },
    { k: 'zns', zns: {
        img: 'cuoi', tieuDe: 'Chị Trang ơi, nước súc miệng dùng có hợp không ạ?',
        noiDung: 'Thảo Mộc An Nhiên cảm ơn chị đã đặt đơn **#AN26125**. Chị lưu ý giúp em cách dùng nha:',
        dong: ['Súc **15–20ml trong 30 giây**, sau khi đánh răng', '**Không nuốt**, để xa tầm tay trẻ dưới 6 tuổi', 'Răng lợi có vấn đề kéo dài, chị nên **đi nha sĩ** khám ạ'],
        nut: 'Nhắn shop',
      }, d: 5000 },
    { k: 'cap', e: 'ZBS · Món bán chạy', t: '1 tuần sau: gửi món bán chạy qua Zalo', s: 'Khách không cần trả lời' },
    { k: 'zstamp', gio: '19:30', ngay: 'T6 18/12/2026', chip: '1 tuần sau', d: 800 },
    { k: 'zns', zns: {
        banner: ['quang-cao', 'kem-danh-rang', 'ban-chai-tre', 'mini'], nhan: 'TOP BÁN CHẠY TUẦN NÀY', mau: '#F97316',
        tieuDe: '🔥 Top bán chạy tuần này tại An Nhiên',
        noiDung: '**Nước súc miệng vị the mát**, **kem đánh răng thảo mộc** và **bàn chải tre** đang được khách đặt nhiều nhất tuần qua.',
        nut: 'Xem ngay',
      }, d: 4600 },
    { k: 'cap', e: 'ZBS · Combo cả nhà', t: '1 tuần sau nữa: ưu đãi combo cho cả nhà', s: 'Kéo khách quay lại mua tiếp, không cần khách nhắn' },
    { k: 'zstamp', gio: '19:30', ngay: 'T6 25/12/2026', chip: '1 tuần sau', d: 800 },
    { k: 'zns', zns: {
        banner: ['combo', 'la-trau', 'bac-ha', 'ban-chai-tre-2'], nhan: 'COMBO CẢ NHÀ',
        tieuDe: 'Combo 5 chai giảm 15%',
        noiDung: '**Combo 5 chai 500ml** chọn vị tùy thích, dùng cho cả nhà. Giảm **15%** cho khách đã mua, miễn ship toàn quốc. Áp dụng đến hết 10/01/2027.',
        nut: 'Đặt combo',
      }, d: 4800 },

    { k: 'tongket', d: 8500 },
    { k: 'outro', d: 5200 },
  ],
  // Slide tổng kết cuối video (theo slide "Chốt lại 5 ô" nhóm thương mại điện tử; bám đuổi = 5 tin trong 7 ngày)
  tongKet: { tieuDe: 'Quy trình Preny AI giúp', em: 'tăng tỷ lệ chốt đơn', cot: [
    { ten: 'Khách hàng', icon: 'users', dong: ['Data thô', 'Sự kiện', 'Ads', 'Giới thiệu', 'Tự tìm đến'] },
    { ten: 'AI Chatbot', icon: 'bot', dong: ['Phản hồi nhanh tức thì', 'Nói đúng nhãn, hỏi vị, số chai', 'Lấy thông tin và chốt đơn'] },
    { ten: 'Bám đuổi', icon: 'bell', dong: ['Gửi 5 tin nhắn trong 7 ngày để bám đuổi khách hàng'] },
    { ten: 'Chốt đơn', icon: 'check', dong: ['Lên đơn', 'Gửi sự kiện mua hàng lên Facebook'] },
    { ten: 'Mua lại', icon: 'refresh', dong: ['Tự động gửi 1 tin nhắn mỗi tuần qua FB và Zalo', 'Sản phẩm bán chạy, giảm giá, sản phẩm mới'] },
  ] },
  panels: {
    tag: { av: 'TT', ten: 'Thu Trang', sub: 'Messenger · bình luận quảng cáo Nước súc miệng thảo mộc',
      nhom: [['Thẻ từ hashtag bài quảng cáo', [['#nuocsucmieng', 'qt hot'], ['#thaomoc', 'qt hot'], ['#rangmieng', 'ng']]],
             ['Thẻ từ cuộc chat', [['#baogia', 'ht'], ['#Combo3_DiuNhe', 'qt']]]],
      im: 'Khách im từ 14:49, sau khi được xin SĐT, địa chỉ',
      rule: { lb: 'Bám đuổi theo thẻ #nuocsucmieng', tieuDe: '3 tin ngắn về đúng combo khách đã chọn',
              dong: [['15 phút', 'Đã giữ combo 3 chai dịu nhẹ'], ['3 tiếng', 'Gửi ảnh thật thảo mộc, cách dùng'], ['20 tiếng', 'Gửi trước 12h, tặng chai mini']] },
      reply: 'Khách gửi SĐT, địa chỉ · dừng bám đuổi' },
    capi: { tieuDe: 'Gửi đơn hàng cho Facebook', event: 'Purchase', nhan: 'SỰ KIỆN MUA HÀNG', giaTri: '255.000đ', pk: 'Purchase · 255.000đ',
      dong: [['Đơn hàng', '#AN26125 · Combo 3 chai dịu nhẹ'], ['Nguồn khách', 'Bình luận quảng cáo Nước súc miệng thảo mộc → Messenger'], ['Giá trị', '255.000 VND'], ['Event ID', 'AN26125-PURCHASE (chống trùng)']],
      ok: 'Facebook đã nhận sự kiện mua hàng' },
  },
  donHang: {
    ma: '#AN26125', sp: 'Nước súc miệng thảo mộc 500ml · combo 3 chai', bien: 'Vị dịu nhẹ · tặng 1 chai mini 100ml', img: 'combo', gia: '255.000đ',
    nv: { ten: 'Nhân viên Linh', av: 'NL' },
    ten: 'Thu Trang', sdt: '0938 452 716', dc: '148 Nguyễn Thị Thập, P. Tân Hưng, Q.7, TP.HCM', gio: '10:58 · 04/12/2026',
  },
};
