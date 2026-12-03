/* Kịch bản video demo NGANG 16:9: TẤM CHỐNG CHÁY · ĐƠN SỐ LƯỢNG LỚN (nhóm cân nhắc nhiều), làm 03/12/2026 theo yêu cầu người dùng:
   "tấm chống cháy, 2 cái video, 1 cái là SĐT và chốt đơn luôn, 1 cái nếu lấy số lượng lớn thì xin SĐT về cho sale". Đây là video thứ 2
   (video chốt đơn luôn: demo/bai2/kich-ban-tam-chong-chay-tc.js). Tham khảo giá web công ty tấm chống cháy thật; tên shop là minh họa.
   Mạch cnn (mẫu vật liệu xây dựng): 1 cảnh, không có bình luận, 1 khách từ đầu tới cuối.
   Mạch: logo → quảng cáo panel rockwool chống cháy → anh Thịnh (chủ xưởng) hỏi giá 1m², lấy khoảng 1.200m²
   → AI báo giá lẻ tham khảo + đúng ảnh quảng cáo, nói đơn số lượng lớn có giá riêng do sale báo theo khối lượng
   → hỏi loại công trình, độ dày / chống cháy EI bao nhiêu, khu vực giao, có cần thi công, khi nào cần hàng
   → vách ngăn kho xưởng bao bì ở Đức Hòa, PCCC yêu cầu EI60, tự có đội lắp, cần hàng trước 25/12; hỏi giảm bao nhiêu %, có giấy kiểm định không
   → AI KHÔNG tự hứa % chiết khấu, không tự tính số tấm, không tự khẳng định đạt EI60: sale báo giá theo khối lượng, gửi hồ sơ kiểm định để đối chiếu
   → xin tên + SĐT/Zalo, mời ghé kho xem tấm mẫu → khách im → gắn thẻ + bám đuổi 5 tin → khách hẹn xem tấm mẫu sáng thứ Bảy 12/12
   → xin tên, SĐT, địa chỉ công trình → gửi địa chỉ kho + Google Maps → đẩy đủ dữ liệu công trình cho sale dự án → Lead lên Facebook
   → sau buổi xem mẫu, Zalo 3 tin (lưu ý khi nhận panel, mẹo giữ vách bền, ưu đãi cửa thép chống cháy + bông khoáng) → tổng kết → logo.
   Không check khách cũ/mới. Không có tin báo giao hàng, không có tin nhắc trước giờ hẹn.
   Tên cửa hàng, giá, khách, SĐT, địa chỉ, ưu đãi là dữ liệu minh họa. Ảnh: Unsplash (ảnh thật, không có logo). */
window.VN_KB = {
  ten: 'Tấm chống cháy số lượng lớn video ngang',
  ketSub: 'Để AI tư vấn tấm chống cháy và chuyển khách số lượng lớn cho sale',
  shop: { ten: 'Vật liệu chống cháy An Phát', av: 'AP', mau: '#B91C1C', sub: 'Thường trả lời ngay' },
  anh: {
    'quang-cao': '../assets/img/u/1694521138242-ce041a21a65d_800x800.jpg',   // vách panel xám viền vàng (ảnh quảng cáo)
    'vach-panel': '../assets/img/u/1747925803651-a1fa2b22b6ee_800x800.jpg',  // tường panel nhà xưởng
    'panel-vang': '../assets/img/u/1633463622251-f8490c388fa6_800x800.jpg',  // tấm panel vàng xám ghép
    'xuong-trong': '../assets/img/u/1694885169342-909981fb408a_800x800.jpg', // nhà xưởng khung thép trống
    'bong-khoang': '../assets/img/u/1768321917437-1f1f6ae2ad28_800x800.jpg', // tấm bông khoáng trong khung
    'bong-soi': '../assets/img/u/1634213587842-344d5ada82d7_800x800.jpg',    // cận cảnh sợi bông khoáng
    'lap-bong': '../assets/img/u/1607400201889-565b1ee75f8e_800x800.jpg',    // thợ lắp bông cách nhiệt vào vách
    'xuong-thep': '../assets/img/u/1652204775379-2b4ace437a2d_800x800.jpg',  // nhà xưởng cột thép
    'khung-thep': '../assets/img/u/1562088997-ed2fbeef1cd6_800x800.jpg',     // khung thép nhà xưởng đang dựng
    'mai-thep': '../assets/img/u/1724814884431-5f931c9620ae_800x800.jpg',    // kèo mái thép
    'xuong-moi': '../assets/img/u/1771530789155-b1f03fbf82b5_800x800.jpg',   // kho mới sàn sáng
    'xuong-moi-2': '../assets/img/u/1771531072574-af6ed6b954c0_800x800.jpg', // kho mới rộng
    'nha-xuong': '../assets/img/u/1780417819796-c28f3951a39c_800x800.jpg',   // mặt ngoài nhà xưởng ốp tấm
    'nha-xuong-2': '../assets/img/u/1780417803757-0e4f79aa7d18_800x800.jpg', // nhà xưởng ốp tấm, cây xanh
    'kho-ke': '../assets/img/u/1627309366653-2dedc084cdf1_800x800.jpg',      // kho hàng nhiều kệ
    'kho-hang': '../assets/img/u/1586528116691-012ff3ac0fec_800x800.jpg',    // kho hàng kệ cao
    'thi-cong': '../assets/img/u/1733431772808-82d878e59000_800x800.jpg',    // xưởng đang thi công vách ngăn
    'thi-cong-2': '../assets/img/u/1733431774078-692252a6605e_800x800.jpg',  // vách ngăn đang lắp
    'vach-ngan': '../assets/img/u/1718816281207-3b253cff549a_800x800.jpg',   // vách ngăn hoàn thiện, tủ PCCC
    'cong-nhan': '../assets/img/u/1667207591431-0366faabde1a_800x800.jpg',   // công nhân trên công trường
    'cong-truong': '../assets/img/u/1541888946425-d81bb19240f5_800x800.jpg', // công trường nhìn từ trên
    'ban-ve': '../assets/img/u/1608303588026-884930af2559_800x800.jpg',      // xem bản vẽ
    'bat-tay': '../assets/img/u/1521791136064-7986c2920216_800x800.jpg',     // bắt tay
    'binh-chay': '../assets/img/u/1712640379137-6d2532f887a7_800x800.jpg',   // bình chữa cháy
    'cua': '../assets/img/u/1763412050485-d7e1688f8858_800x800.jpg',         // cửa thép xám
    'ton': '../assets/img/u/1602064828974-fcac67d33f4e_800x800.jpg',         // tấm ốp sóng
  },
  beats: [
    { k: 'intro', d: 4200 },

    /* ================= QUẢNG CÁO → MESSENGER (1 cảnh, không có bình luận) ================= */
    { k: 'canh', nhan: 'Khách từ quảng cáo → Messenger', gio: '21:08' },
    { k: 'ad', ad: {
        img: 'quang-cao', nhan: 'MESSENGER', tieuDe: 'Panel rockwool chống cháy · Giá theo khối lượng', nut: 'Gửi tin nhắn',
        text: 'PANEL ROCKWOOL, BÔNG KHOÁNG CHỐNG CHÁY 🔥 Làm vách ngăn, trần cho nhà xưởng, kho hàng, phòng sạch. Có hồ sơ kiểm định, giao tận công trình. Đơn số lượng lớn có giá riêng theo khối lượng. #panelchongchay #rockwool #vatlieuchongchay',
      }, d: 1500 },
    { k: 'cap', e: 'Quảng cáo Facebook', t: 'Khách bấm "Gửi tin nhắn" từ quảng cáo', s: 'Hỏi gì, AI trả lời ngay lập tức' },
    { k: 'tap', d: 1100 },
    { k: 'ms', ref: { loai: 'ad', img: 'quang-cao', dong1: 'Đức Thịnh đã trả lời một quảng cáo', dong2: 'Panel rockwool chống cháy · Giá theo khối lượng' }, gio: '21:09', d: 900 },
    { k: 'kh', text: 'panel rockwool chống cháy bn 1m2 vậy shop, a lấy tầm 1200m2' },
    { k: 'cap', e: 'Khách hỏi giá, số lượng lớn', t: 'AI báo giá lẻ tham khảo, gửi đúng ảnh quảng cáo', s: 'Đơn lớn: giá riêng do sale báo' },
    { k: 'ai', text: 'Dạ chào anh Thịnh, panel rockwool chống cháy dày 50mm bên em **giá lẻ từ 245.000đ/m²** ạ. Đơn **từ 500m²** bên em có **giá riêng theo khối lượng**, sale báo trực tiếp cho anh.' },
    { k: 'ai', img: 'quang-cao' },
    { k: 'cap', e: 'Hỏi thông tin công trình', t: 'Loại công trình, chống cháy EI, khu vực, thi công, ngày cần hàng', s: 'Dữ liệu này sale cần để báo giá' },
    { k: 'ai', text: 'Anh cho em hỏi thêm để sale báo giá sát: công trình **loại gì**, cần **chống cháy EI bao nhiêu**, giao **khu vực nào**, có cần **thi công lắp đặt** không và **khi nào cần hàng** ạ?' },
    { k: 'kh', text: 'làm vách ngăn kho thành phẩm xưởng bao bì ở Đức Hòa, PCCC yêu cầu EI60. a có đội lắp r, cần hàng trc 25/12. lấy 1200m2 thì giảm đc bn %? có giấy kiểm định để nghiệm thu ko e' },
    { k: 'cap', e: 'Không tự hứa chiết khấu', t: 'Mức giảm, hồ sơ kiểm định: sale gửi theo công trình', s: 'AI ghi nhận đủ thông tin, xin SĐT cho sale' },
    { k: 'ai', text: 'Dạ mức giảm cho 1.200m² thì **sale báo theo khối lượng và độ dày** anh chọn ạ, em không báo con số chưa chắc. **Hồ sơ kiểm định chống cháy** của từng loại panel, sale gửi kèm báo giá để anh đối chiếu với yêu cầu **EI60** của công trình nha.', d: 3200 },
    { k: 'ai', text: 'Anh cho em xin **tên và SĐT/Zalo** để sale gửi báo giá và hồ sơ trong hôm nay ạ. Anh tiện thì ghé **kho Tân Tạo** xem tấm mẫu thật luôn 🏭', d: 3000 },

    // Khách im → màn hình phụ: gắn thẻ (hashtag quảng cáo + thẻ từ cuộc chat), bám đuổi 5 tin
    { k: 'seen', d: 1200 },
    { k: 'cap', e: 'Khách im', t: 'Preny tự gắn thẻ: đúng loại tấm, đúng khối lượng', s: 'Hashtag của bài quảng cáo thành thẻ của khách' },
    { k: 'panel', v: 'tag', d: 900 },
    { k: 'p', a: 'tag1', d: 450 }, { k: 'p', a: 'tag2', d: 450 }, { k: 'p', a: 'tag3', d: 750 }, { k: 'p', a: 'tag4', d: 650 }, { k: 'p', a: 'tag5', d: 900 },
    { k: 'p', a: 'im', d: 1300 },
    { k: 'p', a: 'rule', d: 2600 },
    { k: 'cap', e: 'Bám đuổi 5 tin', t: '5 tin: 15 phút, rồi cách 1 ngày, 1 ngày, 1 ngày, 2 ngày', s: 'Tấm mẫu thật, khách kể, hỗ trợ đơn lớn, quy trình, hàng sẵn kho' },
    { k: 'time', nhan: '15 phút sau', gio: '21:29', ngay: 'T5 03/12/2026', d: 700 },
    { k: 'ai', text: 'Anh Thịnh ơi, em gửi anh hình **tấm panel thật** tại kho và **lõi bông khoáng** bên trong ạ 🏭' },
    { k: 'ai', imgs: ['kho-ke', 'bong-khoang', 'vach-panel'] },
    { k: 'p', a: 'r1', d: 800 },
    { k: 'time', nhan: '1 ngày sau', gio: '21:29', ngay: 'T6 04/12/2026', d: 700 },
    { k: 'ai', text: 'Đây là chia sẻ của một anh nhà thầu cũng làm vách kho như anh ạ 💬' },
    { k: 'ai', review: { av: 'QH', ten: 'Anh Quang Huy', sub: 'Nhà thầu cơ điện · khách An Phát', mau: '#0EA5E9',
        text: 'Làm vách kho 900m². Gửi thông tin công trình xong, sale báo giá theo khối lượng kèm hồ sơ kiểm định, mình đối chiếu với yêu cầu PCCC rồi mới đặt. Hàng giao đủ theo đợt, đúng hẹn.',
        note: 'Giá mỗi công trình tùy khối lượng, độ dày' } },
    { k: 'p', a: 'r2', d: 800 },
    { k: 'time', nhan: '1 ngày sau', gio: '21:29', ngay: 'T7 05/12/2026', d: 700 },
    { k: 'ai', img: 'thi-cong' },
    { k: 'ai', checks: { tieuDe: 'Đơn số lượng lớn bên em hỗ trợ ạ:', dong: [
        '**Báo giá theo khối lượng**, độ dày anh chọn', 'Gửi **hồ sơ kiểm định** chống cháy kèm báo giá', '**Giao tận công trình**, chia đợt theo tiến độ'] } },
    { k: 'p', a: 'r3', d: 800 },
    { k: 'time', nhan: '1 ngày sau', gio: '21:29', ngay: 'CN 06/12/2026', d: 700 },
    { k: 'ai', text: 'Quy trình bên em: **gửi thông tin công trình → sale báo giá + hồ sơ → xem tấm mẫu → chốt khối lượng, giao theo đợt** ạ. Chưa xem hồ sơ thì anh chưa cần đặt cọc 😊' },
    { k: 'ai', img: 'ban-ve' },
    { k: 'p', a: 'r4', d: 800 },
    { k: 'time', nhan: '2 ngày sau', gio: '21:29', ngay: 'T3 08/12/2026', d: 700 },
    { k: 'ai', text: 'Kho bên em đang có sẵn **panel rockwool 50mm và 75mm** ạ. Đơn chốt trước **15/12** giao kịp trước 25/12. Anh gửi em SĐT để sale báo giá và giữ hàng cho anh nha?' },
    { k: 'p', a: 'r5', d: 1000 },
    { k: 'cap', e: 'Khách quay lại', t: 'Sau tin thứ 5, khách hẹn xem tấm mẫu', s: 'AI xin SĐT và địa chỉ công trình ngay' },
    { k: 'kh', text: 'ok e, t7 này a ghé kho coi tấm mẫu. gửi báo giá qua zalo giúp a' },
    { k: 'p', a: 'reply', d: 1600 },
    { k: 'panel', v: null, d: 500 },
    { k: 'ai', text: 'Dạ em hẹn anh **8h sáng thứ Bảy 12/12** ở kho Tân Tạo nha. Anh cho em xin **tên, SĐT/Zalo** và **địa chỉ công trình** để sale gửi báo giá trước ạ 🏭' },
    { k: 'cap', e: 'Lấy SĐT', t: 'Khách để lại tên, SĐT, địa chỉ công trình', s: 'Đây là lúc AI chốt: chuyển khách cho sale dự án' },
    { k: 'kh', text: 'Lê Đức Thịnh, 0903 418 276. xưởng ở KCN Tân Đức, Đức Hòa' },
    { k: 'ai', text: 'Dạ em ghi rồi ạ: **8h thứ Bảy 12/12** xem tấm mẫu tại kho. Sale dự án **Thanh Tùng** gửi báo giá 1.200m² kèm hồ sơ kiểm định qua Zalo cho anh trong hôm nay nha.', d: 2400 },
    { k: 'cap', e: 'Gửi địa chỉ kho', t: 'AI gửi địa chỉ kho kèm Google Maps', s: 'Khách bấm là chỉ đường tới nơi' },
    { k: 'ai', map: { img: 'kho-hang', ten: 'Vật liệu chống cháy An Phát – Kho Tân Tạo', nhan: 'Vật liệu chống cháy An Phát', dc: 'Lô B12 đường số 7, KCN Tân Tạo, Phường Tân Tạo, TP.HCM' } },

    // Có SĐT → màn hình phụ: đẩy đủ dữ liệu công trình cho sale dự án → gửi Lead lên Facebook
    { k: 'cap', e: 'Báo ngay cho Sale', t: 'Có SĐT: đẩy đủ dữ liệu công trình cho sale dự án', s: 'Khối lượng, EI60, khu vực, ngày cần hàng: sale báo giá' },
    { k: 'panel', v: 'sale', d: 800 },
    { k: 'p', a: 's1', d: 700 }, { k: 'p', a: 's2', d: 500 }, { k: 'p', a: 's3', d: 500 }, { k: 'p', a: 's4', d: 600 },
    { k: 'p', a: 's5', d: 1600 }, { k: 'p', a: 's6', d: 2600 },
    { k: 'cap', e: 'Gửi Lead về Facebook', t: 'Khách để lại SĐT: gửi sự kiện Lead lên Facebook', s: 'Facebook tìm thêm khách giống anh Thịnh' },
    { k: 'panel', v: 'capi', d: 900 },
    { k: 'p', a: 'flow', d: 1500 }, { k: 'p', a: 'event', d: 1300 }, { k: 'p', a: 'ok', d: 3200 },
    { k: 'panel', v: null, d: 600 },

    // Sau buổi xem tấm mẫu, qua Zalo OA: 3 tin (lưu ý khi nhận panel, mẹo giữ vách bền, ưu đãi cửa thép chống cháy + bông khoáng)
    { k: 'cap', e: 'Chăm sóc qua Zalo', t: 'Sau buổi xem mẫu: cảm ơn, lưu ý khi nhận panel', s: 'Tin gửi qua Zalo OA của cửa hàng' },
    { k: 'zalo', gio: '19:30', ngay: 'T2 14/12/2026', chip: 'Sau buổi xem tấm mẫu ở kho', d: 1500 },
    { k: 'zns', zns: { img: 'thi-cong-2', sao: false, tieuDe: 'Anh Thịnh ơi, cảm ơn anh đã ghé kho hôm thứ Bảy ạ',
        noiDung: 'Sale Thanh Tùng đã gửi báo giá 1.200m² và hồ sơ kiểm định qua Zalo. Vài lưu ý khi nhận panel nha:',
        dong: ['Kê tấm **nơi khô, có mái che**, không đặt sát nền', 'Kiểm tra **độ dày, số lượng** mỗi đợt khi nhận', 'Mối nối làm kín theo **hướng dẫn kỹ thuật** đi kèm'],
        nut: 'Nhắn sale dự án' }, d: 5000 },
    { k: 'cap', e: 'Mẹo giữ vách bền', t: 'Gửi mẹo giữ vách panel bền, sạch', s: 'Khách dùng lâu, nhớ tới cửa hàng' },
    { k: 'zstamp', gio: '19:30', ngay: 'T2 28/12/2026', chip: '2 tuần sau', d: 800 },
    { k: 'zns', zns: { img: 'xuong-moi', sao: false, tieuDe: 'Mẹo giữ vách panel kho luôn bền đẹp',
        noiDung: 'Lau bề mặt bằng **khăn ẩm**, tránh để xe nâng va vào vách. Thấy mối nối hở thì nhắn bên em, kỹ thuật tới kiểm tra miễn phí ạ 🏭',
        nut: 'Đặt lịch kiểm tra' }, d: 4400 },
    { k: 'cap', e: 'Ưu đãi khách dự án', t: 'Gửi ưu đãi cửa thép chống cháy, bông khoáng', s: 'Khách không cần trả lời' },
    { k: 'zstamp', gio: '19:30', ngay: 'T2 11/01/2027', chip: 'Ưu đãi khách dự án', d: 800 },
    { k: 'zns', zns: { banner: ['cua', 'bong-khoang', 'panel-vang', 'binh-chay'], nhan: 'ƯU ĐÃI KHÁCH DỰ ÁN', mau: '#B91C1C',
        tieuDe: 'Giảm 5% cửa thép chống cháy, bông khoáng cho anh Thịnh',
        noiDung: 'Xưởng cần thêm **cửa thép chống cháy** hay **bông khoáng** cách nhiệt? Khách dự án tại An Phát được giảm **5%** tới hết **31/01/2027**.',
        nut: 'Nhận báo giá' }, d: 4800 },

    { k: 'tongket', d: 8500 },
    { k: 'outro', d: 5200 },
  ],
  // Slide tổng kết cuối video: theo mẫu vật liệu xây dựng (cột 3 là "Bám đuổi", 5 tin trong 7 ngày)
  tongKet: { tieuDe: 'Quy trình Preny AI giúp', em: 'tăng số khách số lượng lớn để lại SĐT', cot: [
    { ten: 'Khách hàng', icon: 'users', dong: ['Data thô', 'Sự kiện', 'Ads', 'Giới thiệu', 'Tự tìm đến'] },
    { ten: 'AI Chatbot', icon: 'bot', dong: ['Phản hồi nhanh tức thì', 'Giá lẻ tham khảo, đúng ảnh', 'Hỏi công trình, EI, khu vực, ngày cần', 'Lấy SĐT, đẩy dữ liệu cho sale'] },
    { ten: 'Bám đuổi', icon: 'heart', dong: ['Gửi 5 tin nhắn trong 7 ngày: tấm mẫu thật, khách kể, hỗ trợ đơn lớn, quy trình, hàng sẵn kho'] },
    { ten: 'Báo giá, xem mẫu', icon: 'calendar', dong: ['Sale báo giá theo khối lượng', 'Gửi hồ sơ kiểm định, khách xem tấm mẫu'] },
    { ten: 'Đồng hành', icon: 'refresh', dong: ['Lưu ý khi nhận hàng, mẹo giữ vách, ưu đãi cửa chống cháy qua FB và Zalo'] },
  ] },
  panels: {
    tag: { av: 'ĐT', ten: 'Lê Đức Thịnh', sub: 'Messenger · từ quảng cáo Panel rockwool chống cháy',
      nhom: [['Thẻ từ hashtag bài quảng cáo', [['#panelchongchay', 'qt hot'], ['#rockwool', 'qt hot'], ['#vatlieuchongchay', 'ng']]],
             ['Thẻ từ cuộc chat', [['#SoLuongLon', 'ht'], ['#VachKho1200m2', 'qt']]]],
      im: 'Khách im từ 21:14, chưa để lại SĐT',
      rule: { lb: 'Bám đuổi theo thẻ #SoLuongLon', tieuDe: 'Bám đuổi bằng 5 tin ngắn',
              dong: [['15 phút', 'Tấm panel thật, lõi bông khoáng'], ['1 ngày', 'Nhà thầu làm vách kho kể'], ['1 ngày', 'Hỗ trợ đơn số lượng lớn'],
                     ['1 ngày', 'Quy trình báo giá'], ['2 ngày', 'Hàng sẵn kho, kịp tiến độ']] },
      reply: 'Khách hẹn xem tấm mẫu · dừng bám đuổi' },
    sale: { tieuDe: 'Báo khách mới cho Sale', ntTieuDe: 'Khách số lượng lớn vừa để lại SĐT', khNhan: 'Khách · Số điện thoại', lichNhan: 'Hẹn xem tấm mẫu',
      nguon: 'Quảng cáo Panel rockwool chống cháy → Messenger', ten: 'Lê Đức Thịnh', sdt: '0903 418 276',
      nhuCau: 'Vách ngăn kho thành phẩm xưởng bao bì, KCN Tân Đức, Đức Hòa: panel rockwool khoảng 1.200m², PCCC yêu cầu EI60; tự có đội lắp; cần hàng trước 25/12; xin báo giá theo khối lượng + hồ sơ kiểm định', lich: 'Kho Tân Tạo · 8:00 thứ Bảy 12/12',
      the: [['#panelchongchay', 'qt'], ['#SoLuongLon', 'qt'], ['Đã cho SĐT', 'ok']],
      sale: { av: 'TT', ten: 'Thanh Tùng · Sale dự án', sub: 'Đang trực · nhận khách tự động' }, ok: 'Thanh Tùng đã nhận, gửi báo giá theo khối lượng' },
    capi: { tieuDe: 'Gửi khách tiềm năng cho Facebook', event: 'Lead', nhan: 'SỰ KIỆN KHÁCH TIỀM NĂNG', giaTri: 'Có SĐT', pk: 'Lead · khách để lại SĐT',
      dong: [['Khách', 'Lê Đức Thịnh · đã để lại SĐT'], ['Nguồn', 'Quảng cáo Panel rockwool chống cháy → Messenger'], ['Nhu cầu', 'Báo giá panel chống cháy số lượng lớn'], ['Event ID', 'AP1212-LEAD (chống trùng)']],
      ok: 'Facebook đã nhận sự kiện Lead', khong: 'Không gửi Purchase khi khách mới xin báo giá, chưa đặt hàng.' },
  },
};
