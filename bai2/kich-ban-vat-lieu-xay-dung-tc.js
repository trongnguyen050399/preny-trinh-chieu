/* Kịch bản video demo NGANG 16:9: VẬT LIỆU XÂY DỰNG (nhóm cân nhắc nhiều), làm 03/12/2026 theo yêu cầu đồng nghiệp:
   "kịch bản Vật liệu xây dựng, cái này liên quan cân nhắc, gửi dữ liệu về cho sale".
   Mạch cnn (mẫu vật lý trị liệu / trường liên cấp): 1 cảnh, không có bình luận, 1 khách từ đầu tới cuối.
   Mạch: logo → quảng cáo gạch bông lát nền → chị Thư bấm "Gửi tin nhắn", hỏi giá 1m² → AI báo giá gạch bông, gạch lát 60x60 + đúng ảnh quảng cáo
   → hỏi công trình gì, bao nhiêu m², khu vực nào → nhà phố đang sửa ở Gò Vấp, phòng khách + bếp khoảng 45m², sân trước, thích mẫu xanh trắng; hỏi cần mua bao nhiêu, hết bao nhiêu tiền
   → AI KHÔNG tự tính số lượng, tổng tiền: nhân viên kinh doanh tính theo mặt bằng thật (có phần cắt gạch, hao hụt) rồi báo giá; mời ghé showroom, xin tên + SĐT
   → khách im → gắn thẻ + bám đuổi 5 tin → khách hẹn xem mẫu sáng thứ Bảy 12/12 → xin tên, SĐT, địa chỉ công trình → gửi địa chỉ showroom + Google Maps
   → đẩy đủ dữ liệu (nhu cầu, m², địa chỉ công trình, mẫu thích, SĐT) cho sale → Lead lên Facebook
   → sau buổi xem mẫu, Zalo 3 tin (lưu ý trước khi lát, mẹo giữ gạch bông, ưu đãi gạch ốp bếp + phào chỉ) → tổng kết → logo.
   Không check khách cũ/mới. Không có tin báo giao hàng, không có tin nhắc trước giờ hẹn.
   Tên cửa hàng, giá, khách, SĐT, địa chỉ, ưu đãi là dữ liệu minh họa. Ảnh: Unsplash (ảnh thật, không có logo). */
window.VN_KB = {
  ten: 'Vật liệu xây dựng video ngang',
  ketSub: 'Để AI tư vấn vật liệu xây dựng và đẩy dữ liệu khách về cho sale',
  shop: { ten: 'Vật liệu xây dựng Phú Hưng', av: 'PH', mau: '#B45309', sub: 'Thường trả lời ngay' },
  anh: {
    'quang-cao': '../assets/img/u/1771843471340-7387d7d903ce_800x800.jpg',    // gạch bông xanh trắng (ảnh quảng cáo)
    'xanh-trang': '../assets/img/u/1541320779116-ec4a3d4692bc_800x800.jpg',   // gạch bông xanh trắng họa tiết dày
    'xanh-trang-2': '../assets/img/u/1719597677017-3067451ea84d_800x800.jpg', // gạch bông xanh trắng họa tiết thoáng
    'den-trang': '../assets/img/u/1675475280175-8a3e756d3186_800x800.jpg',    // gạch bông đen trắng
    'nhieu-mau': '../assets/img/u/1647102256335-7a7370d99924_800x800.jpg',    // gạch bông nhiều màu
    'xanh-la': '../assets/img/u/1624963839936-6fbc054393b5_800x800.jpg',      // gạch bông xanh lá
    'showroom': '../assets/img/u/1693854774681-e24977fc66f5_800x800.jpg',     // kệ mẫu gạch trong showroom
    'cuon-mau': '../assets/img/u/1587177139620-987629766ec7_800x800.jpg',     // cuốn mẫu gạch
    'mau-hon-hop': '../assets/img/u/1515018403349-872e8206d50a_800x800.jpg',  // nhiều mẫu gạch bông bày cạnh nhau
    'tho-lat': '../assets/img/u/1624574470112-46944be68409_800x800.jpg',      // thợ lát nền trong phòng trống
    'cha-ron': '../assets/img/u/1747729495579-b26ab7b9c3a6_800x800.jpg',      // thợ trét vữa lát gạch
    'dat-gach': '../assets/img/u/1523413363574-c30aa1c2a516_800x800.jpg',     // tay đặt viên gạch
    'bep': '../assets/img/u/1582667407868-07060cb5e61f_800x800.jpg',          // bếp ốp gạch thẻ trắng
    'bep-den': '../assets/img/u/1703868669362-562283170216_800x800.jpg',      // bếp ốp gạch thẻ đen
    'gach-the': '../assets/img/u/1523413651479-597eb2da0ad6_800x800.jpg',     // tường ốp gạch thẻ trắng
    'phong-khach': '../assets/img/u/1708540084677-dc5838b37627_800x800.jpg',  // phòng khách lát gạch vân đá
    'phong-khach-2': '../assets/img/u/1628744876490-19b035ecf9c3_800x800.jpg',// phòng khách sáng, nền gạch
    'sanh-bong': '../assets/img/u/1780147343308-7ede77816ee6_800x800.jpg',    // sảnh nền gạch bóng
    'san-trong': '../assets/img/u/1776083928944-f427c6f1f738_800x800.jpg',    // sân trong lát gạch, chậu hoa
    'san-truoc': '../assets/img/u/1701422052265-64f0ac28dcd6_800x800.jpg',    // sân trước có bậc tam cấp
    'san-vuon': '../assets/img/u/1719324923613-ff0884b031ed_800x800.jpg',     // sân vườn lát gạch sáng màu
    'gach-lon': '../assets/img/u/1614598632980-35ee54daa5b9_800x800.jpg',     // gạch khổ lớn màu trắng
    'gach-do': '../assets/img/u/1629608444154-6d052691632f_800x800.jpg',      // chồng gạch đỏ
    'be-tong': '../assets/img/u/1650460533962-601b36580ef4_800x800.jpg',      // gạch bê tông
    'ban-ve': '../assets/img/u/1608303588026-884930af2559_800x800.jpg',       // xem bản vẽ mặt bằng
    'phao-chi': '../assets/img/u/1790293336266-e37fe9805e1c_800x800.jpg',     // phào chỉ trần
    'sua-nha': '../assets/img/u/1618832515490-e181c4794a45_800x800.jpg',      // nhà đang sửa
    'nha-cu': '../assets/img/u/1517581177682-a085bb7ffb15_800x800.jpg',       // nhà cũ đang đập sửa
    'hanh-lang': '../assets/img/u/1563219125-1db796e20ff2_800x800.jpg',       // hành lang lát gạch họa tiết
    'nen-nang': '../assets/img/u/1570881826833-ad7b98b7dffe_800x800.jpg',     // nền gạch bông xanh trắng trong nắng
    'nen-cu': '../assets/img/u/1767022062386-36d4af393776_800x800.jpg',       // nền gạch cũ
  },
  beats: [
    { k: 'intro', d: 4200 },

    /* ================= QUẢNG CÁO → MESSENGER (1 cảnh, không có bình luận) ================= */
    { k: 'canh', nhan: 'Khách từ quảng cáo → Messenger', gio: '20:14' },
    { k: 'ad', ad: {
        img: 'quang-cao', nhan: 'MESSENGER', tieuDe: 'Gạch bông lát nền · Showroom 300 mẫu', nut: 'Gửi tin nhắn',
        text: 'GẠCH BÔNG XI MĂNG LÁT NỀN, ỐP TƯỜNG 🏠 Hơn 300 mẫu cổ điển và hiện đại, gạch lát 60x60, gạch thẻ ốp bếp, phào chỉ. Nhân viên tính số lượng theo mặt bằng, giao tận công trình. Showroom Gò Vấp mở cửa tới 20h. #gachbong #gachlatnen #vatlieuxaydung',
      }, d: 1500 },
    { k: 'cap', e: 'Quảng cáo Facebook', t: 'Khách bấm "Gửi tin nhắn" từ quảng cáo', s: 'Hỏi gì, AI trả lời ngay lập tức' },
    { k: 'tap', d: 1100 },
    { k: 'ms', ref: { loai: 'ad', img: 'quang-cao', dong1: 'Minh Thư đã trả lời một quảng cáo', dong2: 'Gạch bông lát nền · Showroom 300 mẫu' }, gio: '20:15', d: 900 },
    { k: 'kh', text: 'gạch bông này bn 1m vậy shop' },
    { k: 'cap', e: 'Khách hỏi giá', t: 'AI gửi đúng ảnh trên quảng cáo kèm giá', s: 'Giá theo m², tùy mẫu' },
    { k: 'ai', text: 'Dạ chào chị Thư, gạch bông 20x20 bên em **từ 245.000đ/m²**, gạch lát 60x60 **từ 165.000đ/m²** ạ. Giá tùy mẫu chị chọn.' },
    { k: 'ai', img: 'quang-cao' },
    { k: 'cap', e: 'Hỏi đúng nhu cầu', t: 'Hỏi công trình gì, bao nhiêu m², ở đâu', s: 'Dữ liệu này sale cần để báo giá' },
    { k: 'ai', text: 'Chị lát cho **công trình gì**, khoảng **bao nhiêu m²**, ở **khu vực nào** ạ? Em hỏi để bên em gửi đúng mẫu và báo giá sát cho chị.' },
    { k: 'kh', text: 'nhà phố đang sửa ở gò vấp, lát phòng khách vs bếp tầm 45m2, thêm cái sân trước. c thích kiểu xanh trắng cổ điển. vậy c cần mua bn m với hết bn tiền e' },
    { k: 'cap', e: 'Không tự tính số lượng', t: 'Số lượng, tổng tiền: nhân viên tính theo mặt bằng', s: 'AI ghi nhận nhu cầu, xin SĐT cho sale' },
    { k: 'ai', text: 'Dạ số lượng chị cần mua (tính cả phần **cắt gạch, hao hụt**) và tổng tiền thì **nhân viên kinh doanh tính theo mặt bằng thật** rồi báo giá chi tiết cho chị ạ, để mình không mua thiếu hay dư.', d: 3000 },
    { k: 'ai', text: 'Mẫu xanh trắng cổ điển bên em có sẵn nhiều mẫu, chị ghé **showroom Gò Vấp** xem gạch thật cũng được. Chị cho em xin **tên và SĐT/Zalo** để nhân viên gửi ảnh mẫu và báo giá nha 🏠', d: 3200 },

    // Khách im → màn hình phụ: gắn thẻ (hashtag quảng cáo + thẻ từ cuộc chat), bám đuổi 5 tin
    { k: 'seen', d: 1200 },
    { k: 'cap', e: 'Khách im', t: 'Preny tự gắn thẻ đúng loại gạch khách hỏi', s: 'Hashtag của bài quảng cáo thành thẻ của khách' },
    { k: 'panel', v: 'tag', d: 900 },
    { k: 'p', a: 'tag1', d: 450 }, { k: 'p', a: 'tag2', d: 450 }, { k: 'p', a: 'tag3', d: 750 }, { k: 'p', a: 'tag4', d: 650 }, { k: 'p', a: 'tag5', d: 900 },
    { k: 'p', a: 'im', d: 1300 },
    { k: 'p', a: 'rule', d: 2600 },
    { k: 'cap', e: 'Bám đuổi 5 tin', t: '5 tin: 15 phút, rồi cách 1 ngày, 1 ngày, 1 ngày, 2 ngày', s: 'Showroom thật, khách kể, hỗ trợ tính số lượng, quy trình, ưu đãi' },
    { k: 'time', nhan: '15 phút sau', gio: '20:34', ngay: 'T5 03/12/2026', d: 700 },
    { k: 'ai', text: 'Chị Thư ơi, em gửi chị vài hình **showroom thật** và mẫu gạch bông xanh trắng lát lên nền nha 🏠' },
    { k: 'ai', imgs: ['showroom', 'xanh-trang', 'nen-nang'] },
    { k: 'p', a: 'r1', d: 800 },
    { k: 'time', nhan: '1 ngày sau', gio: '20:34', ngay: 'T6 04/12/2026', d: 700 },
    { k: 'ai', text: 'Đây là chia sẻ của một chị khách cũng sửa nhà phố như chị ạ 💬' },
    { k: 'ai', review: { av: 'NL', ten: 'Chị Ngọc Lan', sub: 'Khách lát gạch bông nhà phố · Phú Hưng', mau: '#0EA5E9',
        text: 'Nhà mình lát gạch bông phòng khách với bếp. Gửi mặt bằng xong bạn sale tính số lượng có cả phần hao hụt, lát xong không thiếu viên nào. Ra showroom xem gạch thật rồi mới chốt, màu lên nền đẹp như mẫu.',
        note: 'Màu gạch thật có thể khác ảnh chụp đôi chút' } },
    { k: 'p', a: 'r2', d: 800 },
    { k: 'time', nhan: '1 ngày sau', gio: '20:34', ngay: 'T7 05/12/2026', d: 700 },
    { k: 'ai', img: 'tho-lat' },
    { k: 'ai', checks: { tieuDe: 'Bên em hỗ trợ chị miễn phí ạ:', dong: [
        'Nhân viên **tính số lượng** theo mặt bằng, có phần hao hụt', '**Gửi ảnh phối mẫu** trước khi chị mua', '**Giao tận công trình**, gạch cùng một lô màu'] } },
    { k: 'p', a: 'r3', d: 800 },
    { k: 'time', nhan: '1 ngày sau', gio: '20:34', ngay: 'CN 06/12/2026', d: 700 },
    { k: 'ai', text: 'Quy trình bên em: **gửi mặt bằng → nhân viên tính số lượng, báo giá → xem mẫu thật → chốt mới giao** ạ. Chưa ưng mẫu thì chưa cần đặt cọc 😊' },
    { k: 'ai', img: 'ban-ve' },
    { k: 'p', a: 'r4', d: 800 },
    { k: 'time', nhan: '2 ngày sau', gio: '20:34', ngay: 'T3 08/12/2026', d: 700 },
    { k: 'ai', text: 'Tháng 12 bên em **giảm 8%** cho đơn gạch bông từ **40m²** ạ. Cuối tuần chị ghé showroom xem mẫu thật, em báo nhân viên chuẩn bị sẵn mẫu xanh trắng cho chị nha?' },
    { k: 'p', a: 'r5', d: 1000 },
    { k: 'cap', e: 'Khách quay lại', t: 'Sau tin thứ 5, khách hẹn xem mẫu', s: 'AI xin SĐT và địa chỉ công trình ngay' },
    { k: 'kh', text: 'ok e, thứ 7 này c ghé showroom xem mẫu luôn' },
    { k: 'p', a: 'reply', d: 1600 },
    { k: 'panel', v: null, d: 500 },
    { k: 'ai', text: 'Dạ em hẹn chị **9h sáng thứ Bảy 12/12** ở showroom nha. Chị cho em xin **tên, SĐT** và **địa chỉ công trình** để nhân viên tính số lượng, gửi báo giá trước ạ 🏠' },
    { k: 'cap', e: 'Lấy SĐT', t: 'Khách để lại tên, SĐT, địa chỉ công trình', s: 'Đây là lúc AI chốt: chuyển khách cho người thật' },
    { k: 'kh', text: 'Trần Minh Thư, 0938 274 615. nhà ở hẻm 120 Lê Đức Thọ, gò vấp' },
    { k: 'ai', text: 'Dạ em ghi rồi ạ: **9h thứ Bảy 12/12** xem mẫu tại showroom. Chị có **ảnh mặt bằng** hay số đo từng phòng thì gửi luôn, nhân viên **Hoàng Nam** tính số lượng và gọi chị trong hôm nay nha.', d: 2400 },
    { k: 'cap', e: 'Gửi địa chỉ showroom', t: 'AI gửi địa chỉ kèm Google Maps', s: 'Khách bấm là chỉ đường tới nơi' },
    { k: 'ai', map: { img: 'showroom', ten: 'Vật liệu xây dựng Phú Hưng – Showroom Gò Vấp', nhan: 'Vật liệu xây dựng Phú Hưng', dc: '268 Quang Trung, Phường Thông Tây Hội, TP.HCM' } },

    // Có SĐT → màn hình phụ: đẩy đủ dữ liệu công trình cho sale → gửi Lead lên Facebook
    { k: 'cap', e: 'Báo ngay cho Sale', t: 'Có SĐT: đẩy đủ dữ liệu công trình cho sale', s: 'Nhu cầu, m², địa chỉ, mẫu thích: sale tính và báo giá' },
    { k: 'panel', v: 'sale', d: 800 },
    { k: 'p', a: 's1', d: 700 }, { k: 'p', a: 's2', d: 500 }, { k: 'p', a: 's3', d: 500 }, { k: 'p', a: 's4', d: 600 },
    { k: 'p', a: 's5', d: 1600 }, { k: 'p', a: 's6', d: 2600 },
    { k: 'cap', e: 'Gửi Lead về Facebook', t: 'Khách để lại SĐT: gửi sự kiện Lead lên Facebook', s: 'Facebook tìm thêm khách giống chị Thư' },
    { k: 'panel', v: 'capi', d: 900 },
    { k: 'p', a: 'flow', d: 1500 }, { k: 'p', a: 'event', d: 1300 }, { k: 'p', a: 'ok', d: 3200 },
    { k: 'panel', v: null, d: 600 },

    // Sau buổi xem mẫu, qua Zalo OA: 3 tin (lưu ý trước khi lát, mẹo giữ gạch bông, ưu đãi gạch ốp bếp + phào chỉ)
    { k: 'cap', e: 'Chăm sóc qua Zalo', t: 'Sau buổi xem mẫu: cảm ơn, lưu ý trước khi lát', s: 'Tin gửi qua Zalo OA của cửa hàng' },
    { k: 'zalo', gio: '19:30', ngay: 'T2 14/12/2026', chip: 'Sau buổi xem mẫu ở showroom', d: 1500 },
    { k: 'zns', zns: { img: 'tho-lat', sao: false, tieuDe: 'Chị Thư ơi, cảm ơn chị đã ghé showroom hôm thứ Bảy ạ',
        noiDung: 'Nhân viên Hoàng Nam đã gửi báo giá theo mặt bằng nhà chị. Vài lưu ý trước ngày lát nha:',
        dong: ['Nền phải **phẳng, khô** trước khi lát gạch bông', 'Lấy gạch **cùng một lô** để đều màu', 'Chừa vài viên **dự phòng** để sau này thay'],
        nut: 'Nhắn nhân viên kinh doanh' }, d: 5000 },
    { k: 'cap', e: 'Mẹo giữ gạch bông', t: 'Gửi mẹo lau, phủ chống thấm cho gạch bông', s: 'Khách giữ nền nhà luôn như mới' },
    { k: 'zstamp', gio: '19:30', ngay: 'T2 28/12/2026', chip: '2 tuần sau', d: 800 },
    { k: 'zns', zns: { img: 'xanh-trang-2', sao: false, tieuDe: 'Mẹo giữ gạch bông luôn như mới',
        noiDung: 'Lau bằng **nước sạch hoặc nước lau trung tính**, tránh chất tẩy mạnh. Khoảng **6 tháng** phủ lại lớp chống thấm để gạch không bám bẩn nha 🏠',
        nut: 'Xem video hướng dẫn' }, d: 4400 },
    { k: 'cap', e: 'Ưu đãi khách quen', t: 'Gửi ưu đãi gạch ốp bếp, phào chỉ', s: 'Khách không cần trả lời' },
    { k: 'zstamp', gio: '19:30', ngay: 'T2 11/01/2027', chip: 'Ưu đãi khách quen', d: 800 },
    { k: 'zns', zns: { banner: ['gach-the', 'bep', 'phao-chi', 'den-trang'], nhan: 'ƯU ĐÃI KHÁCH QUEN', mau: '#B45309',
        tieuDe: 'Giảm 10% gạch ốp bếp, phào chỉ cho chị Thư',
        noiDung: 'Lát nền xong, chị muốn làm thêm **gạch thẻ ốp bếp** hay **phào chỉ trần**? Khách đã mua tại Phú Hưng được giảm **10%** tới hết **31/01/2027**.',
        nut: 'Nhận báo giá' }, d: 4800 },

    { k: 'tongket', d: 8500 },
    { k: 'outro', d: 5200 },
  ],
  // Slide tổng kết cuối video: theo mẫu vật lý trị liệu (cột 3 là "Bám đuổi", 5 tin trong 7 ngày)
  tongKet: { tieuDe: 'Quy trình Preny AI giúp', em: 'tăng số khách để lại SĐT nhận báo giá', cot: [
    { ten: 'Khách hàng', icon: 'users', dong: ['Data thô', 'Sự kiện', 'Ads', 'Giới thiệu', 'Tự tìm đến'] },
    { ten: 'AI Chatbot', icon: 'bot', dong: ['Phản hồi nhanh tức thì', 'Giá theo m², gửi đúng mẫu', 'Hỏi công trình, m², khu vực', 'Lấy SĐT, đẩy dữ liệu cho sale'] },
    { ten: 'Bám đuổi', icon: 'heart', dong: ['Gửi 5 tin nhắn trong 7 ngày: showroom thật, khách kể, hỗ trợ tính số lượng, quy trình báo giá'] },
    { ten: 'Báo giá, xem mẫu', icon: 'calendar', dong: ['Sale tính số lượng theo mặt bằng', 'Khách xem gạch thật ở showroom'] },
    { ten: 'Đồng hành', icon: 'refresh', dong: ['Lưu ý trước khi lát, mẹo giữ gạch, ưu đãi gạch ốp bếp qua FB và Zalo'] },
  ] },
  panels: {
    tag: { av: 'MT', ten: 'Trần Minh Thư', sub: 'Messenger · từ quảng cáo Gạch bông lát nền',
      nhom: [['Thẻ từ hashtag bài quảng cáo', [['#gachbong', 'qt hot'], ['#gachlatnen', 'qt hot'], ['#vatlieuxaydung', 'ng']]],
             ['Thẻ từ cuộc chat', [['#hoigia', 'ht'], ['#NhaPho45m2', 'qt']]]],
      im: 'Khách im từ 20:19, chưa để lại SĐT',
      rule: { lb: 'Bám đuổi theo thẻ #gachbong', tieuDe: 'Bám đuổi bằng 5 tin ngắn',
              dong: [['15 phút', 'Ảnh showroom, mẫu thật'], ['1 ngày', 'Khách sửa nhà phố kể'], ['1 ngày', 'Hỗ trợ tính số lượng, giao tận nơi'],
                     ['1 ngày', 'Quy trình báo giá'], ['2 ngày', 'Ưu đãi tháng 12, mời xem mẫu']] },
      reply: 'Khách hẹn xem mẫu · dừng bám đuổi' },
    sale: { tieuDe: 'Báo khách mới cho Sale', ntTieuDe: 'Khách mới vừa để lại SĐT', khNhan: 'Khách · Số điện thoại', lichNhan: 'Hẹn xem mẫu',
      nguon: 'Quảng cáo Gạch bông lát nền → Messenger', ten: 'Trần Minh Thư', sdt: '0938 274 615',
      nhuCau: 'Sửa nhà phố hẻm 120 Lê Đức Thọ, Gò Vấp: lát phòng khách + bếp khoảng 45m², sân trước; thích gạch bông xanh trắng; cần báo giá số lượng', lich: 'Showroom Gò Vấp · 9:00 thứ Bảy 12/12',
      the: [['#gachbong', 'qt'], ['#NhaPho45m2', 'qt'], ['Đã cho SĐT', 'ok']],
      sale: { av: 'HN', ten: 'Hoàng Nam · Kinh doanh', sub: 'Đang trực · nhận khách tự động' }, ok: 'Hoàng Nam đã nhận, tính số lượng và gọi báo giá' },
    capi: { tieuDe: 'Gửi khách tiềm năng cho Facebook', event: 'Lead', nhan: 'SỰ KIỆN KHÁCH TIỀM NĂNG', giaTri: 'Có SĐT', pk: 'Lead · khách để lại SĐT',
      dong: [['Khách', 'Trần Minh Thư · đã để lại SĐT'], ['Nguồn', 'Quảng cáo Gạch bông lát nền → Messenger'], ['Nhu cầu', 'Báo giá gạch bông lát nền nhà phố'], ['Event ID', 'PH1212-LEAD (chống trùng)']],
      ok: 'Facebook đã nhận sự kiện Lead', khong: 'Không gửi Purchase khi khách mới hẹn xem mẫu, chưa đặt hàng.' },
  },
};
