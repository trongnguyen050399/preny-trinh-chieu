/* Kịch bản video demo NGANG 16:9: HÌNH XĂM (nhóm cân nhắc nhiều), làm 03/12/2026 theo đồng nghiệp: "Kinh doanh mẫu xăm có page FB chạy quảng cáo,
   khách hỏi giá, hỏi mẫu, AI tư vấn mẫu và giá, xin SĐT cho nhân viên, đặt lịch, gửi địa chỉ chỗ xăm cho khách".
   Mạch cnn (mẫu vật lý trị liệu / thẩm mỹ viện): 1 cảnh, không có bình luận, 1 khách từ đầu tới cuối.
   Mạch: logo → quảng cáo xăm mini nét mảnh → chị Ngọc bấm "Gửi tin nhắn", hỏi giá xăm cổ tay, có mẫu nào không
   → AI báo giá theo kích thước + đúng ảnh quảng cáo + 3 mẫu cổ tay tham khảo → hỏi vị trí, kích thước, ý tưởng
   → cổ tay trong ~5cm, nhành oải hương + ngày sinh của mẹ; hỏi có đau không, sau này xóa có dễ không
   → AI nói thật: đau tùy cơ địa, vị trí (không hứa "không đau"); xóa laser nhiều buổi, không chắc sạch hẳn (không hứa xóa dễ)
     → khoảng giá, thợ phác xong báo giá chính xác, chỉ nhận khách đủ 18 tuổi, xin tên + SĐT
   → khách im → gắn thẻ + bám đuổi 5 tin → khách hẹn 14h thứ Bảy 12/12 → xin SĐT → dặn ăn no, mang CCCD → gửi địa chỉ + Google Maps
   → báo thợ xăm phác mẫu, gọi xác nhận → Lead lên Facebook (không gửi ảnh vị trí xăm, ảnh cá nhân)
   → sau buổi xăm, Zalo 3 tin (chăm sóc vết xăm, dặm nét miễn phí, ưu đãi xăm cặp) → tổng kết → logo.
   Không có tin nhắc trước giờ hẹn. Tên tiệm, giá, khách, SĐT, địa chỉ, ưu đãi là dữ liệu minh họa. Ảnh: Unsplash (ảnh thật, không có logo). */
window.VN_KB = {
  ten: 'Hình xăm video ngang',
  ketSub: 'Để AI tư vấn mẫu xăm, báo giá và giữ lịch xăm cho khách',
  shop: { ten: 'Mộc Ink Tattoo', av: 'MI', mau: '#1F2937', sub: 'Thường trả lời ngay' },
  anh: {
    'quang-cao': '../assets/img/u/1769605767701-6e5a680ef685_800x800.jpg',  // thợ xăm đang xăm cánh tay dưới đèn vòng (ảnh quảng cáo)
    'xam-tay': '../assets/img/u/1564426622559-5af68da63b96_800x800.jpg',    // tay đeo găng đang xăm nét mảnh
    'mau-la': '../assets/img/u/1580892543399-a3465a14be13_800x800.jpg',     // hình nhành lá nét mảnh ở cổ tay
    'mau-chu': '../assets/img/u/1542727365-19732a80dcfd_800x800.jpg',       // hình chữ nhỏ + nhành lá trên cánh tay
    'mau-tim': '../assets/img/u/1508764356915-704089a634e2_800x800.jpg',    // hình trái tim nhỏ ở cổ tay
    'mau-hong': '../assets/img/u/1559577638-ccfeeb3eca64_800x800.jpg',      // hình hoa hồng nhỏ ở cổ tay
    'ngon-tay': '../assets/img/u/1736628283631-8d9c8167fa88_800x800.jpg',   // hình trái tim nhỏ ở ngón tay
    'hoa-mau-don': '../assets/img/u/1562962230-16e4623d36e6_800x800.jpg',   // hình hoa mẫu đơn trên cẳng tay
    'mat-troi': '../assets/img/u/1595246344716-5c9b563f11fe_800x800.jpg',   // hình mặt trời mặt trăng ở hông
    'chim': '../assets/img/u/1514466219469-a6a5c8525beb_800x800.jpg',       // hình chim nhỏ ở vai
    'vai': '../assets/img/u/1776348089496-96dd253ca94d_800x800.jpg',        // hình nhỏ ở bả vai
    'xam-cap': '../assets/img/u/1484707361897-1d9fa176c87e_800x800.jpg',    // 2 người khoe hình xăm cặp ở cổ tay
    'oai-huong': '../assets/img/u/1528756514091-dee5ecaa3278_800x800.jpg',  // nhành hoa oải hương thật
    'oai-huong-2': '../assets/img/u/1625934036482-2dccff707564_800x800.jpg', // nhành oải hương trên nền sáng
    'phac-mau': '../assets/img/u/1537209383625-19584677a4d3_800x800.jpg',   // thợ vẽ mẫu trên giấy
    've-mau': '../assets/img/u/1649688066810-59a394fc0fef_800x800.jpg',     // tay phác mẫu bằng bút chì
    'stencil': '../assets/img/u/1753260814170-9f77d48c016e_800x800.jpg',    // cắt giấy in mẫu xăm
    'mau-giay': '../assets/img/u/1769485016772-c5a4234a6be3_800x800.jpg',   // nhiều bản vẽ mẫu xăm bày trên bàn
    'may-xam': '../assets/img/u/1526893299283-37e82b1e4da5_800x800.jpg',    // máy xăm trên nền hồng
    'tiem': '../assets/img/u/1775567950587-f8440ec16499_800x800.jpg',       // thợ xăm nữ trong tiệm, tường treo tranh
    'tiem-2': '../assets/img/u/1595747644932-abb68f85f419_800x800.jpg',     // bên trong tiệm xăm, ánh đèn vàng
    'kem-duong': '../assets/img/u/1619451427882-6aaaded0cc61_800x800.jpg',  // tay thoa kem dưỡng
    'xa-phong': '../assets/img/u/1781080922537-7d5338f96e95_800x800.jpg',   // bánh xà phòng dịu nhẹ
    'mang-boc': '../assets/img/u/1546432635-c2476e6a2a25_800x800.jpg',      // thợ cầm máy xăm bọc màng
    'net-manh': '../assets/img/u/1712432321375-226f466fff85_800x800.jpg',   // xăm nét mảnh trên cánh tay
    'stencil-da': '../assets/img/u/1643513456892-437e82e06f4a_800x800.jpg', // xăm theo nét in mẫu tím trên da
    'hinh-cu': '../assets/img/u/1609566193617-7eb2a668be1a_800x800.jpg',    // hình xăm hoa cũ ở bả vai
    'tay-hoa': '../assets/img/u/1626215549618-f2f2aaff7d87_800x800.jpg',    // hình hoa trên mu bàn tay
    'hoa-den': '../assets/img/u/1501939387519-cf9c35d4f4eb_800x800.jpg',    // hình hoa đen trên cánh tay
  },
  beats: [
    { k: 'intro', d: 4200 },

    /* ================= QUẢNG CÁO → MESSENGER (1 cảnh, không có bình luận) ================= */
    { k: 'canh', nhan: 'Khách từ quảng cáo → Messenger', gio: '21:05' },
    { k: 'ad', ad: {
        img: 'quang-cao', nhan: 'MESSENGER', tieuDe: 'Xăm mini nét mảnh từ 500K · Vẽ mẫu riêng', nut: 'Gửi tin nhắn',
        text: 'XĂM MINI NÉT MẢNH TỪ 500K 🖤 Thợ vẽ mẫu riêng miễn phí, chỉnh tới khi ưng mới xăm. Kim dùng 1 lần, dụng cụ hấp tiệt trùng. Mở cửa 10h–21h, cả thứ Bảy, Chủ nhật. #hinhxam #xammini #tattoosaigon',
      }, d: 1500 },
    { k: 'cap', e: 'Quảng cáo Facebook', t: 'Khách bấm "Gửi tin nhắn" từ quảng cáo', s: 'Hỏi gì, AI trả lời ngay lập tức' },
    { k: 'tap', d: 1100 },
    { k: 'ms', ref: { loai: 'ad', img: 'quang-cao', dong1: 'Bảo Ngọc đã trả lời một quảng cáo', dong2: 'Xăm mini nét mảnh từ 500K · Vẽ mẫu riêng' }, gio: '21:06', d: 900 },
    { k: 'kh', text: 'xăm hình nhỏ ở cổ tay bn tiền v shop, có mẫu nào xinh ko' },
    { k: 'cap', e: 'Khách hỏi giá', t: 'AI báo giá theo kích thước, gửi ảnh quảng cáo', s: 'Hình mini, hình vừa, vẽ mẫu riêng miễn phí' },
    { k: 'ai', text: 'Dạ chào chị Ngọc, hình mini nét mảnh **dưới 5cm từ 500.000đ**, **5–10cm từ 1.000.000đ** ạ. Thợ bên em **vẽ mẫu riêng miễn phí** cho từng khách.' },
    { k: 'ai', img: 'quang-cao' },
    { k: 'cap', e: 'Gửi mẫu tham khảo', t: 'AI gửi vài mẫu cổ tay khách hay chọn', s: 'Khách dễ hình dung trước khi nói ý tưởng' },
    { k: 'ai', text: 'Mấy mẫu cổ tay khách nữ hay chọn nè chị 👇' },
    { k: 'ai', imgs: ['mau-la', 'mau-tim', 'mau-hong'] },
    { k: 'cap', e: 'Hỏi đúng ý tưởng', t: 'Hỏi vị trí, kích thước, ý tưởng hình', s: 'Để thợ phác đúng mẫu khách muốn' },
    { k: 'ai', text: 'Chị muốn xăm **cổ tay trong hay ngoài**, cỡ khoảng **mấy cm**, có ý tưởng hình gì chưa ạ? Em báo thợ phác mẫu cho chị.' },
    { k: 'kh', text: 'cổ tay trong, tầm 5cm thôi. muốn nhành oải hương với ngày sinh của mẹ. mà xăm có đau ko shop, sau này muốn xóa có dễ ko' },
    { k: 'cap', e: 'Nói thật, không hứa', t: 'Không hứa "không đau", không hứa xóa dễ', s: 'Thợ phác mẫu xong mới báo giá chính xác' },
    { k: 'ai', text: 'Dạ đau hay không **tùy cơ địa và vị trí**, cổ tay trong da mỏng nên sẽ hơi rát, thợ cho chị nghỉ giữa chừng ạ. Còn xóa bằng laser thì **mất nhiều buổi, không chắc sạch hẳn**, nên mình chọn mẫu thật kỹ trước nha.', d: 3200 },
    { k: 'ai', text: 'Nhành oải hương + chữ cỡ 5cm thường **khoảng 700.000đ–1.000.000đ**, thợ phác xong báo giá chính xác. Tiệm chỉ nhận khách **đủ 18 tuổi**. Chị cho em xin **tên và SĐT** để thợ phác mẫu, giữ lịch nha 🖤', d: 3400 },

    // Khách im → màn hình phụ: gắn thẻ (hashtag quảng cáo + thẻ từ cuộc chat), bám đuổi 5 tin
    { k: 'seen', d: 1200 },
    { k: 'cap', e: 'Khách im', t: 'Preny tự gắn thẻ mẫu xăm khách quan tâm', s: 'Hashtag của bài quảng cáo thành thẻ của khách' },
    { k: 'panel', v: 'tag', d: 900 },
    { k: 'p', a: 'tag1', d: 450 }, { k: 'p', a: 'tag2', d: 450 }, { k: 'p', a: 'tag3', d: 750 }, { k: 'p', a: 'tag4', d: 650 }, { k: 'p', a: 'tag5', d: 900 },
    { k: 'p', a: 'im', d: 1300 },
    { k: 'p', a: 'rule', d: 2600 },
    { k: 'cap', e: 'Bám đuổi 5 tin', t: '5 tin: 15 phút, rồi cách 1 ngày, 1 ngày, 1 ngày, 2 ngày', s: 'Gợi ý mẫu, khách kể, vô trùng, quy trình, giữ khung giờ' },
    { k: 'time', nhan: '15 phút sau', gio: '21:24', ngay: 'T5 03/12/2026', d: 700 },
    { k: 'ai', text: 'Chị Ngọc ơi, thợ bên em gửi vài gợi ý **nhành oải hương nét mảnh** để chị hình dung nè, mẫu của chị sẽ vẽ riêng ạ 🖤' },
    { k: 'ai', imgs: ['oai-huong', 've-mau', 'mau-la'] },
    { k: 'p', a: 'r1', d: 800 },
    { k: 'time', nhan: '1 ngày sau', gio: '21:24', ngay: 'T6 04/12/2026', d: 700 },
    { k: 'ai', text: 'Đây là chia sẻ của một chị khách cũng xăm lần đầu ở cổ tay như chị ạ 💬' },
    { k: 'ai', review: { av: 'TT', ten: 'Chị Thu Trang', sub: 'Khách xăm cổ tay · Mộc Ink', mau: '#F59E0B',
        text: 'Lần đầu xăm nên mình run lắm. Thợ vẽ mẫu 2 lần tới khi ưng mới xăm, nói trước là hơi rát chứ không hứa không đau. Làm tầm 40 phút, dặn kỹ cách chăm sóc. Hình lên nét mảnh, sạch.',
        note: 'Cảm giác đau tùy mỗi người' } },
    { k: 'p', a: 'r2', d: 800 },
    { k: 'time', nhan: '1 ngày sau', gio: '21:24', ngay: 'T7 05/12/2026', d: 700 },
    { k: 'ai', img: 'xam-tay' },
    { k: 'ai', checks: { tieuDe: 'Ở Mộc Ink, mỗi khách đều được:', dong: [
        '**Kim, đầu mực dùng 1 lần**, mở trước mặt khách', 'Thợ **đeo găng mới**, bọc màng máy xăm', 'Dụng cụ **hấp tiệt trùng**, giường thay màng mới'] } },
    { k: 'p', a: 'r3', d: 800 },
    { k: 'time', nhan: '1 ngày sau', gio: '21:24', ngay: 'CN 06/12/2026', d: 700 },
    { k: 'ai', text: 'Quy trình bên em: **gửi ý tưởng → thợ phác mẫu → chị duyệt, báo giá trước** rồi mới hẹn xăm. Chưa ưng thì chỉnh tiếp, không mất phí ạ 😊' },
    { k: 'ai', img: 'stencil' },
    { k: 'p', a: 'r4', d: 800 },
    { k: 'time', nhan: '2 ngày sau', gio: '21:24', ngay: 'T3 08/12/2026', d: 700 },
    { k: 'ai', text: 'Thứ Bảy **12/12** tiệm còn **2 khung**: **14h** và **17h**. Chị muốn em giữ cho chị 1 khung không ạ?' },
    { k: 'p', a: 'r5', d: 1000 },
    { k: 'cap', e: 'Khách quay lại', t: 'Sau tin thứ 5, khách hẹn lịch xăm', s: 'AI giữ khung giờ, xin SĐT ngay' },
    { k: 'kh', text: 'T7 2h chiều nha shop, giữ giúp e' },
    { k: 'p', a: 'reply', d: 1600 },
    { k: 'panel', v: null, d: 500 },
    { k: 'ai', text: 'Dạ em giữ khung **14h thứ Bảy 12/12** cho chị rồi ạ. Chị cho em xin **tên và SĐT** để thợ gửi bản phác trước và gọi xác nhận nha 🖤' },
    { k: 'cap', e: 'Lấy SĐT', t: 'Khách để lại tên, SĐT', s: 'Đây là lúc AI chốt: chuyển khách cho thợ xăm' },
    { k: 'kh', text: 'Phạm Bảo Ngọc, 0938 214 657' },
    { k: 'ai', text: 'Dạ em ghi rồi ạ: **14h thứ Bảy 12/12**, nhành oải hương + ngày sinh ở cổ tay trong. Chị **ăn no trước khi tới**, hôm trước đừng uống rượu bia và mang theo **CCCD** nha.', d: 2400 },
    { k: 'cap', e: 'Gửi địa chỉ tiệm', t: 'AI gửi địa chỉ kèm Google Maps', s: 'Khách bấm là chỉ đường tới tiệm' },
    { k: 'ai', map: { img: 'tiem-2', ten: 'Mộc Ink Tattoo – Tân Định', nhan: 'Mộc Ink Tattoo', dc: '88 Trần Quang Khải, Phường Tân Định, TP.HCM' } },

    // Có SĐT → màn hình phụ: báo thợ xăm phác mẫu, gọi xác nhận → gửi Lead lên Facebook
    { k: 'cap', e: 'Báo ngay cho thợ xăm', t: 'Có SĐT: báo thợ phác mẫu, gọi xác nhận', s: 'Khách duyệt mẫu rồi mới báo giá chính xác' },
    { k: 'panel', v: 'sale', d: 800 },
    { k: 'p', a: 's1', d: 700 }, { k: 'p', a: 's2', d: 500 }, { k: 'p', a: 's3', d: 500 }, { k: 'p', a: 's4', d: 600 },
    { k: 'p', a: 's5', d: 1600 }, { k: 'p', a: 's6', d: 2600 },
    { k: 'cap', e: 'Gửi Lead về Facebook', t: 'Khách để lại SĐT: gửi sự kiện Lead lên Facebook', s: 'Không gửi ảnh vị trí xăm, ảnh cá nhân' },
    { k: 'panel', v: 'capi', d: 900 },
    { k: 'p', a: 'flow', d: 1500 }, { k: 'p', a: 'event', d: 1300 }, { k: 'p', a: 'ok', d: 3200 },
    { k: 'panel', v: null, d: 600 },

    // Sau buổi xăm, qua Zalo OA: 3 tin (chăm sóc vết xăm, dặm nét miễn phí, ưu đãi xăm cặp)
    { k: 'cap', e: 'Chăm sóc qua Zalo', t: 'Sau buổi xăm: hỏi thăm, dặn cách chăm sóc', s: 'Tin gửi qua Zalo OA của tiệm' },
    { k: 'zalo', gio: '10:00', ngay: 'CN 13/12/2026', chip: 'Sau buổi xăm', d: 1500 },
    { k: 'zns', zns: { img: 'kem-duong', sao: false, tieuDe: 'Chị Ngọc ơi, hình xăm hôm qua lên da thế nào rồi ạ?',
        noiDung: 'Mộc Ink gửi chị cách chăm sóc trong 2 tuần đầu, sưng đỏ kéo dài thì nhắn ngay cho tiệm nha:',
        dong: ['Rửa nhẹ bằng **nước ấm + xà phòng dịu**, thấm khô', 'Thoa **lớp kem mỏng** 2–3 lần/ngày, **không gãi**, không bóc vảy', '**Không ngâm nước**, đi bơi, tắm biển trong 2 tuần'],
        nut: 'Nhắn thợ xăm' }, d: 5000 },
    { k: 'cap', e: 'Dặm nét miễn phí', t: 'Hình lành rồi: mời ghé dặm lại nét nhạt', s: 'Bước tiếp theo sau buổi xăm' },
    { k: 'zstamp', gio: '10:00', ngay: 'T7 09/01/2027', chip: '4 tuần sau', d: 800 },
    { k: 'zns', zns: { img: 'net-manh', sao: false, tieuDe: 'Hình đã lành, chị ghé dặm nét miễn phí nha',
        noiDung: 'Hình nét mảnh lành xong đôi khi có chỗ nhạt. Mộc Ink **dặm lại miễn phí** trong **45 ngày** sau buổi xăm, chị chọn giờ tiện ghé nha 🖤',
        nut: 'Đặt lịch dặm nét' }, d: 4400 },
    { k: 'cap', e: 'Ưu đãi xăm cặp', t: 'Gửi ưu đãi cho khách rủ bạn xăm cặp', s: 'Khách không cần trả lời' },
    { k: 'zstamp', gio: '10:00', ngay: 'T6 22/01/2027', chip: 'Ưu đãi khách quen', d: 800 },
    { k: 'zns', zns: { banner: ['xam-cap', 'mau-tim', 'ngon-tay', 'chim'], nhan: 'XĂM CẶP CÙNG BẠN', mau: '#1F2937',
        tieuDe: 'Rủ bạn xăm cặp, giảm 15% cả hai hình',
        noiDung: 'Khách quen của Mộc Ink rủ bạn thân, người yêu **xăm cặp hình mini** được giảm **15% cho cả hai** tới hết **28/02/2027**.',
        nut: 'Nhắn đặt lịch' }, d: 4800 },

    { k: 'tongket', d: 8500 },
    { k: 'outro', d: 5200 },
  ],
  // Slide tổng kết cuối video: theo mẫu thẩm mỹ viện (cột 3 là "Bám đuổi", 5 tin trong 7 ngày)
  tongKet: { tieuDe: 'Quy trình Preny AI giúp', em: 'tăng số khách đặt lịch xăm', cot: [
    { ten: 'Khách hàng', icon: 'users', dong: ['Data thô', 'Sự kiện', 'Ads', 'Giới thiệu', 'Tự tìm đến'] },
    { ten: 'AI Chatbot', icon: 'bot', dong: ['Phản hồi nhanh tức thì', 'Giá theo kích thước, gửi mẫu tham khảo', 'Nói thật về đau, xóa hình', 'Lấy SĐT, giữ lịch xăm'] },
    { ten: 'Bám đuổi', icon: 'heart', dong: ['Gửi 5 tin nhắn trong 7 ngày: gợi ý mẫu, khách kể, vô trùng, quy trình duyệt mẫu'] },
    { ten: 'Tới xăm', icon: 'calendar', dong: ['Thợ phác mẫu, khách duyệt', 'Báo giá trước, xăm đúng hẹn'] },
    { ten: 'Đồng hành', icon: 'refresh', dong: ['Chăm sóc vết xăm, dặm nét miễn phí, ưu đãi xăm cặp qua FB và Zalo'] },
  ] },
  panels: {
    tag: { av: 'BN', ten: 'Phạm Bảo Ngọc', sub: 'Messenger · từ quảng cáo Xăm mini nét mảnh',
      nhom: [['Thẻ từ hashtag bài quảng cáo', [['#hinhxam', 'qt hot'], ['#xammini', 'qt hot'], ['#tattoosaigon', 'ng']]],
             ['Thẻ từ cuộc chat', [['#baogia', 'ht'], ['#OaiHuong', 'qt']]]],
      im: 'Khách im từ 21:09, chưa để lại SĐT',
      rule: { lb: 'Bám đuổi theo thẻ #xammini', tieuDe: 'Bám đuổi bằng 5 tin ngắn',
              dong: [['15 phút', 'Gợi ý mẫu oải hương'], ['1 ngày', 'Khách xăm lần đầu kể'], ['1 ngày', 'Kim 1 lần, dụng cụ vô trùng'],
                     ['1 ngày', 'Quy trình: duyệt mẫu mới xăm'], ['2 ngày', 'Mời giữ khung cuối tuần']] },
      reply: 'Khách hẹn lịch xăm · dừng bám đuổi' },
    sale: { tieuDe: 'Báo khách mới cho thợ xăm', ntTieuDe: 'Khách mới vừa để lại SĐT', khNhan: 'Khách · Số điện thoại', lichNhan: 'Hẹn xăm',
      nguon: 'Quảng cáo Xăm mini nét mảnh → Messenger', ten: 'Phạm Bảo Ngọc', sdt: '0938 214 657',
      nhuCau: 'Xăm lần đầu: nhành oải hương + ngày sinh của mẹ, cổ tay trong, khoảng 5cm; hỏi có đau không, xóa có dễ không', lich: 'Tiệm Tân Định · 14:00 thứ Bảy 12/12 · gửi bản phác trước',
      the: [['#xammini', 'qt'], ['#OaiHuong', 'qt'], ['Đã cho SĐT', 'ok']],
      sale: { av: 'MK', ten: 'Minh Khoa · Thợ xăm chính', sub: 'Đang trực · nhận khách tự động' }, ok: 'Minh Khoa đã nhận, phác mẫu và gọi xác nhận' },
    capi: { tieuDe: 'Gửi khách tiềm năng cho Facebook', event: 'Lead', nhan: 'SỰ KIỆN KHÁCH TIỀM NĂNG', giaTri: 'Có SĐT', pk: 'Lead · khách để lại SĐT',
      dong: [['Khách', 'Phạm Bảo Ngọc · đã để lại SĐT'], ['Nguồn', 'Quảng cáo Xăm mini nét mảnh → Messenger'], ['Nhu cầu', 'Đặt lịch xăm hình mini'], ['Event ID', 'MI1212-LEAD (chống trùng)']],
      ok: 'Facebook đã nhận sự kiện Lead', khong: 'Không gửi Purchase khi khách mới hẹn lịch. Không gửi ảnh vị trí xăm hay ảnh cá nhân của khách.' },
  },
};
