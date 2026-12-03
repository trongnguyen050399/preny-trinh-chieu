/* Kịch bản video demo NGANG 16:9: TẤM CHỐNG CHÁY · CHỐT ĐƠN LUÔN (nhóm thương mại điện tử), làm 03/12/2026 theo yêu cầu
   "tấm chống cháy, 2 cái video, 1 cái là SĐT và chốt đơn luôn, 1 cái nếu lấy số lượng lớn thì xin SĐT về cho sale".
   File này là video thứ nhất (khách lẻ, chốt đơn luôn). Video thứ hai: demo/bai2/kich-ban-tam-chong-chay-si-tc.js (cùng shop An Phát).
   Mạch tmdt (mẫu quạt trần): 1 cảnh. Quảng cáo tấm tiêu âm nan gỗ chống cháy → 2 bình luận (anh Hoàng hỏi làm phòng karaoke ở nhà,
   chị Ngân hỏi chống cháy thật không) → "Mình check ib shop nha" → AI nhắn trước: giá/m² + đúng ảnh quảng cáo + hỏi dán tường hay trần, bao nhiêu m²
   → khách tự đo 24m² tường, hỏi màu → AI gửi 4 mẫu → khách chọn óc chó, hỏi có chống cháy thật không, có giấy kiểm định không
   → AI nói đúng mực: chuẩn V0 theo phiếu kiểm định nhà sản xuất, khó bắt lửa, tự tắt khi bỏ nguồn lửa, KHÔNG phải không cháy tuyệt đối; gửi kèm giấy chứng nhận
   → AI nhắc lại đúng số m² khách đưa → tóm tắt đơn, xin SĐT + địa chỉ → im → gắn thẻ + bám đuổi 3 tin → SĐT thiếu 1 số → AI hỏi lại
   → tóm tắt đơn → Purchase → đơn tự động → nhân viên xác nhận → 5 sản phẩm giảm giá → Zalo 3 tin → tổng kết → logo.
   AI chỉ báo giá, gửi ảnh, hỏi số lượng (m² do khách tự đo), xin SĐT + địa chỉ; không tự tính số tấm cho khách, không check khách cũ/mới,
   không có tin báo giao hàng. Giá theo mặt bằng tấm tiêu âm chống cháy trên thị trường.
   Tên shop (Vật liệu chống cháy An Phát), mã, giá, khách, SĐT, địa chỉ là dữ liệu minh họa. Ảnh: Unsplash (ảnh thật, không có nhãn hiệu). */
window.VN_KB = {
  ten: 'Tấm chống cháy video ngang',
  ketSub: 'Để AI tư vấn tấm tiêu âm chống cháy và chốt đơn cho bạn',
  shop: { ten: 'Vật liệu chống cháy An Phát', av: 'AP', mau: '#B91C1C', sub: 'Thường trả lời ngay' },
  anh: {
    'quang-cao': '../assets/img/u/1701422052205-f75bbc1be612_800x800.jpg',   // phòng khách vách nan gỗ tiêu âm (ảnh quảng cáo)
    'slat-go': '../assets/img/u/1675528030748-d463ab87e8d5_800x800.jpg',     // TA01 nan gỗ vân sồi
    'slat-oc': '../assets/img/u/1675528030415-dc82908eeb73_800x800.jpg',     // TA02 nan gỗ óc chó
    'slat-be': '../assets/img/u/1701421048959-1e8108509834_800x800.jpg',     // TA03 nan gỗ be sáng
    'slat-tv': '../assets/img/u/1633604712918-6ab1173d0ecd_800x800.jpg',     // vách nan gỗ sau TV
    'slat-phong': '../assets/img/u/1701422052139-e72ee5e67249_800x800.jpg',  // phòng khách vách nan tối màu
    'song-3d': '../assets/img/u/1679996644490-14c2e6726d0f_800x800.jpg',     // TA04 tấm sóng 3D
    'mut-xop': '../assets/img/u/1680657438647-0ea9d2c9a825_800x800.jpg',     // mút tiêu âm gai
    'ca-ro': '../assets/img/u/1589097486539-3093d77c5657_800x800.jpg',       // tấm tiêu âm caro 3D
    'tran-tron': '../assets/img/u/1736519081062-1a34a5d76cf8_800x800.jpg',   // tấm trần tiêu âm tròn
    'luc-giac': '../assets/img/u/1657705887489-ea6199cdefa1_800x800.jpg',    // tấm lục giác bọc nỉ trên tường
    'phong-thu': '../assets/img/u/1760780567530-389d8a3fba75_800x800.jpg',   // phòng thu dán tấm tiêu âm
    'phong-thu-2': '../assets/img/u/1758336717046-c475fc6f45ce_800x800.jpg', // phòng thu sàn gỗ
    'karaoke': '../assets/img/u/1679205700241-bd122d6beaa3_800x800.jpg',     // phòng hát đèn tím
    'hat-nha': '../assets/img/u/1758526213831-8f55f4e475f3_800x800.jpg',     // hai người hát karaoke ở nhà
    'bong-khoang': '../assets/img/u/1597042966400-6a94fc3621d2_800x800.jpg', // bông khoáng cách âm
    'lap-dat': '../assets/img/u/1482731215275-a1f151646268_800x800.jpg',     // thợ thi công trong phòng
    'vach': '../assets/img/u/1768321917437-1f1f6ae2ad28_800x800.jpg',        // vách có lớp bông cách âm
    'kho': '../assets/img/u/1587293852726-70cdb56c2866_800x800.jpg',         // kho hàng
    'giao': '../assets/img/u/1566576721346-d4a3b4eaeb55_800x800.jpg',        // giao kiện hàng
  },
  beats: [
    { k: 'intro', d: 4200 },

    /* ================= BÌNH LUẬN QUẢNG CÁO → INBOX (cảnh duy nhất) ================= */
    { k: 'canh', nhan: 'Bình luận quảng cáo → Inbox', gio: '14:12' },
    { k: 'ad', ad: {
        img: 'quang-cao', nhan: 'MESSENGER', tieuDe: 'Tấm tiêu âm nan gỗ chống cháy V0', nut: 'Gửi tin nhắn',
        text: 'TẤM TIÊU ÂM NAN GỖ CHỐNG CHÁY V0 🔥 Hút âm, giảm vang cho phòng hát, phòng thu, phòng khách. 4 màu vân gỗ, khổ 0,6 x 2,4m. Chỉ 415K/m² (giá gốc 500K), giao toàn quốc. #tamtieuam #tamchongchay #cachamphong',
      }, d: 1500 },
    { k: 'cap', e: 'Bình luận hỏi tư vấn', t: 'Khách hỏi làm phòng karaoke ở nhà', s: 'Một khách khác hỏi có chống cháy thật không' },
    { k: 'cmt', i: 0, ten: 'Đức Hoàng', av: 'ĐH', text: 'Làm phòng karaoke ở nhà dán tấm này đc ko shop, giá sao?' },
    { k: 'cmt', i: 1, ten: 'Kim Ngân', av: 'KN', text: 'Có chống cháy thật ko shop?' },
    { k: 'cap', e: 'Trả lời cả 2 bình luận', t: 'Trả lời ngắn gọn, mời khách vào inbox', s: 'Tư vấn chi tiết trong tin nhắn riêng' },
    { k: 'rep', i: 0, text: 'Mình check ib shop nha 💬' },
    { k: 'rep', i: 1, text: 'Mình check ib shop nha 💬' },
    { k: 'ms', ref: { loai: 'cmt', img: 'quang-cao', dong1: 'Bạn đã bình luận về quảng cáo của Vật liệu chống cháy An Phát', dong2: '"Làm phòng karaoke ở nhà dán tấm này đc ko shop, giá sao?"' }, gio: '14:13' },
    { k: 'cap', e: 'AI nhắn trước', t: 'Inbox trước: báo giá, gửi đúng ảnh quảng cáo', s: 'Rồi hỏi dán tường hay trần, bao nhiêu m²' },
    { k: 'ai', text: 'Dạ chào anh Hoàng, tấm tiêu âm nan gỗ chống cháy bên em giá **415.000đ/m²** (giá gốc 500.000đ), hút âm, giảm vang, dán phòng karaoke rất hợp ạ.' },
    { k: 'ai', img: 'quang-cao' },
    { k: 'ai', text: 'Anh dán **tường hay trần** ạ? Anh đo giúp em **diện tích cần dán khoảng bao nhiêu m²** để em báo đúng nha.' },
    { k: 'cap', e: 'Gửi mẫu đúng nhu cầu', t: 'Khách tự đo 24m² tường, hỏi màu', s: 'AI gửi danh sách 4 mẫu: ảnh, mã, giá' },
    { k: 'kh', text: 'dán 2 mặt tường, a đo khoảng 24m2. có màu nào e' },
    { k: 'ai', text: 'Dạ tấm nan gỗ bên em khổ **0,6 x 2,4m**, có mấy mẫu này ạ:' },
    { k: 'ai', menu: { tieuDe: '🔥 Tấm tiêu âm chống cháy V0 · giá theo m²', mon: [
        { img: 'slat-go', ten: 'TA01 · Nan gỗ vân sồi', gia: '415.000đ/m²' },
        { img: 'slat-oc', ten: 'TA02 · Nan gỗ óc chó', gia: '415.000đ/m²' },
        { img: 'slat-be', ten: 'TA03 · Nan gỗ be sáng', gia: '415.000đ/m²' },
        { img: 'song-3d', ten: 'TA04 · Sóng 3D', gia: '520.000đ/m²' },
      ] }, d: 3400 },
    { k: 'cap', e: 'Không nói quá', t: 'Chống cháy V0: khó bắt lửa, tự tắt khi bỏ lửa', s: 'AI không nói "không cháy tuyệt đối", gửi kèm giấy chứng nhận' },
    { k: 'kh', text: 'lấy màu óc chó. mà có chống cháy thật ko e, phòng hát nhiều đồ điện, có giấy kiểm định ko' },
    { k: 'ai', text: 'Dạ tấm đạt chuẩn chống cháy **V0** theo phiếu kiểm định của nhà sản xuất: **khó bắt lửa, tự tắt khi bỏ nguồn lửa**, không phải không cháy tuyệt đối ạ. Em **gửi kèm giấy chứng nhận** theo đơn. Dây điện trong phòng anh vẫn nên đi ống, không để đèn nóng sát tấm nha.' },
    { k: 'ai', text: 'Anh lấy **24m² mẫu TA02 óc chó** đúng không ạ?' },
    { k: 'kh', text: 'ừ 24m2 nhé' },
    { k: 'ai', text: 'Dạ em ghi cho anh:\n– 24m² tấm tiêu âm nan gỗ TA02 óc chó: 9.960.000đ\n– Phí giao nội thành TP.HCM: 80.000đ\nTổng **10.040.000đ**. Anh gửi em **SĐT và địa chỉ** để em lên đơn nha.', d: 3200 },

    // Khách im sau khi được xin SĐT, địa chỉ → màn hình phụ: gắn thẻ (3 hashtag quảng cáo + thẻ từ cuộc chat), bám đuổi 3 tin
    { k: 'seen', d: 1200 },
    { k: 'cap', e: 'Khách im', t: 'Chưa gửi SĐT: Preny tự gắn thẻ khách', s: 'Hashtag của bài quảng cáo thành thẻ của khách' },
    { k: 'panel', v: 'tag', d: 900 },
    { k: 'p', a: 'tag1', d: 450 }, { k: 'p', a: 'tag2', d: 450 }, { k: 'p', a: 'tag3', d: 750 }, { k: 'p', a: 'tag4', d: 650 }, { k: 'p', a: 'tag5', d: 900 },
    { k: 'p', a: 'im', d: 1300 },
    { k: 'p', a: 'rule', d: 2600 },
    { k: 'cap', e: 'Bám đuổi theo thẻ', t: '3 tin ngắn: 15 phút, 3 tiếng, 20 tiếng', s: 'Chỉ nói về đúng 24m² màu óc chó khách đã chọn' },
    { k: 'time', nhan: '15 phút sau', gio: '14:35', ngay: 'T5 03/12/2026', d: 700 },
    { k: 'ai', text: 'Anh Hoàng ơi, em giữ cho anh **24m² TA02 óc chó** cùng một lô màu rồi ạ. Anh gửi em SĐT, địa chỉ để em lên đơn nha 😊' },
    { k: 'p', a: 'r1', d: 900 },
    { k: 'time', nhan: '3 tiếng sau', gio: '17:20', ngay: 'T5 03/12/2026', d: 700 },
    { k: 'ai', text: 'Em gửi anh ảnh tấm nan gỗ dán thực tế phòng hát, phòng thu nha 🎤 Tấm **dán keo hoặc bắn đinh** lên tường, anh tự làm được ạ.' },
    { k: 'ai', imgs: ['slat-oc', 'karaoke', 'phong-thu'] },
    { k: 'p', a: 'r2', d: 900 },
    { k: 'time', nhan: '20 tiếng sau', gio: '10:20', ngay: 'T6 04/12/2026', d: 700 },
    { k: 'ai', text: 'Anh gửi **SĐT và địa chỉ** trước 12h hôm nay là bên em giao trong ngày mai, **miễn phí giao hàng 80.000đ** ạ 🎁' },
    { k: 'p', a: 'r3', d: 1000 },
    { k: 'cap', e: 'Khách quay lại', t: 'Sau tin thứ 3, khách gửi SĐT và địa chỉ', s: 'AI kiểm tra thông tin trước khi lên đơn' },
    { k: 'kh', text: 'Hoàng, 090347285. 112/5 Bùi Đình Túy, P. Bình Thạnh, HCM' },
    { k: 'p', a: 'reply', d: 1600 },
    { k: 'panel', v: null, d: 500 },
    { k: 'cap', e: 'Kiểm tra dữ liệu', t: 'SĐT mới có 9 số: AI hỏi lại trước khi lên đơn' },
    { k: 'ai', text: 'Dạ SĐT anh gửi mới có **9 số**, anh kiểm tra lại giúp em để bên giao hàng gọi được anh nha 😊' },
    { k: 'kh', text: 'à 0903472851 nhé' },
    { k: 'cap', e: 'Chốt đơn', t: 'Tự tổng hợp đơn: mẫu, số m², ưu đãi, SĐT, địa chỉ' },
    { k: 'ai', text: 'Dạ anh kiểm tra lại đơn giúp em nha:\n– 24m² tấm tiêu âm nan gỗ TA02 óc chó, chống cháy V0\n– Kèm giấy chứng nhận chống cháy\n– Giao hàng: **miễn phí**\n– Tổng: **9.960.000đ**\n– Giao: T7 05/12\n– Người nhận: Đức Hoàng · 0903472851\n– 112/5 Bùi Đình Túy, P. Bình Thạnh, TP.HCM\nAnh xác nhận giúp em đơn này nha.', nut: 'Quản lý đơn hàng', d: 3400 },
    { k: 'cap', e: 'Xong', t: 'Khách chỉ cần nói "Ok"' },
    { k: 'kh', text: 'Ok e' },
    { k: 'ai', text: 'Dạ em lên đơn rồi ạ, cảm ơn anh Hoàng nhiều 🙏', d: 1300 },

    // Chốt đơn → màn hình phụ: gửi đơn hàng cho Facebook → đơn tự động → nhân viên xác nhận
    { k: 'cap', e: 'Gửi đơn về Facebook', t: 'Sự kiện mua hàng gửi ngay lên Facebook', s: 'Quảng cáo tối ưu theo đơn thật' },
    { k: 'panel', v: 'capi', d: 900 },
    { k: 'p', a: 'flow', d: 1500 }, { k: 'p', a: 'event', d: 1300 }, { k: 'p', a: 'ok', d: 2200 },
    { k: 'cap', e: 'Đơn hàng tự động', t: 'Đơn tự lên trên Preny, ghi sẵn mẫu, số m² và ngày giao. Shop chỉ việc xuất kho.' },
    { k: 'panel', v: 'don', d: 900 },
    { k: 'p', a: 'f1', d: 550 }, { k: 'p', a: 'f2', d: 550 }, { k: 'p', a: 'f3', d: 550 }, { k: 'p', a: 'f4', d: 550 },
    { k: 'p', a: 'cho', d: 900 },
    { k: 'cap', e: 'Nhân viên xác nhận', t: 'Báo nhân viên: bấm 1 lần là đơn lên', s: 'Người thật kiểm tra lại trước khi xuất kho' },
    { k: 'p', a: 'nv', d: 1700 }, { k: 'p', a: 'bam', d: 1100 },
    { k: 'p', a: 'xn', d: 3000 },
    { k: 'panel', v: null, d: 500 },

    // Mua xong: tin cảm ơn kèm 5 sản phẩm đang giảm giá
    { k: 'cap', e: 'Bán thêm sau mua', t: 'Cảm ơn khách, gửi kèm 5 sản phẩm đang giảm giá', s: 'Khách bấm "Mua ngay" ngay trong Messenger' },
    { k: 'ai', text: 'Dạ cảm ơn anh Hoàng nha 💛 Đơn đã được xác nhận, mai giao ạ. Shop đang giảm giá mấy món khách làm phòng hát hay lấy thêm, anh xem thử nha:' },
    { k: 'car', sp: [
        { img: 'bong-khoang', ten: 'Bông khoáng cách âm chống cháy', gia: '292.000đ', cu: '325.000đ', giam: '-10%' },
        { img: 'ca-ro', ten: 'Tấm tiêu âm caro 3D (m²)', gia: '342.000đ', cu: '380.000đ', giam: '-10%' },
        { img: 'luc-giac', ten: 'Tấm lục giác bọc nỉ (m²)', gia: '351.000đ', cu: '390.000đ', giam: '-10%' },
        { img: 'tran-tron', ten: 'Tấm trần tiêu âm tròn', gia: '405.000đ', cu: '450.000đ', giam: '-10%' },
        { img: 'mut-xop', ten: 'Mút tiêu âm gai (m²)', gia: '135.000đ', cu: '150.000đ', giam: '-10%' },
      ], d: 5200 },

    // Chăm sóc sau bán qua Zalo
    { k: 'zalo', gio: '19:30', ngay: 'T2 07/12/2026', chip: '2 ngày sau khi nhận hàng', d: 1500 },
    { k: 'cap', e: 'Chăm sóc sau bán qua Zalo', t: 'Đã nhận hàng: AI hỏi phòng hát dán xong chưa', s: 'Dặn cách dùng, mời nhắn kỹ thuật trong tin Zalo OA' },
    { k: 'zns', zns: {
        img: 'slat-phong', tieuDe: 'Anh Hoàng ơi, phòng hát nhà mình dán xong chưa ạ?',
        noiDung: 'Vật liệu chống cháy An Phát cảm ơn anh đã đặt đơn **#AP26124**. Anh lưu ý giúp em để tấm bền đẹp nha:',
        dong: ['Lau bụi bằng **khăn khô**, không xịt nước trực tiếp', '**Không đặt đèn nóng, máy sưởi** sát mặt tấm', 'Cần thêm vài m² **cùng lô màu** thì nhắn em giữ hàng'],
        nut: 'Nhắn kỹ thuật',
      }, d: 5000 },
    { k: 'cap', e: 'ZBS · Mẫu bán chạy', t: '1 tuần sau: gửi mẫu tấm tiêu âm bán chạy qua Zalo', s: 'Khách không cần trả lời' },
    { k: 'zstamp', gio: '19:30', ngay: 'T2 14/12/2026', chip: '1 tuần sau', d: 800 },
    { k: 'zns', zns: {
        banner: ['slat-go', 'song-3d', 'ca-ro', 'luc-giac'], nhan: 'TOP BÁN CHẠY TUẦN NÀY', mau: '#F97316',
        tieuDe: '🔥 Top tấm tiêu âm bán chạy tuần này tại An Phát',
        noiDung: '**Nan gỗ vân sồi TA01**, **sóng 3D TA04** và **tấm caro 3D** đang được khách chọn nhiều nhất cho phòng khách, phòng thu.',
        nut: 'Xem ngay',
      }, d: 4600 },
    { k: 'cap', e: 'ZBS · Cách âm phòng hát', t: '1 tuần sau nữa: ưu đãi bông khoáng cách âm', s: 'Kéo khách quay lại mua tiếp, không cần khách nhắn' },
    { k: 'zstamp', gio: '19:30', ngay: 'T2 21/12/2026', chip: '1 tuần sau', d: 800 },
    { k: 'zns', zns: {
        banner: ['bong-khoang', 'vach', 'lap-dat', 'phong-thu-2'], nhan: 'CÁCH ÂM PHÒNG HÁT',
        tieuDe: 'Bông khoáng cách âm giảm 15%',
        noiDung: 'Lót **bông khoáng chống cháy** trong vách để tiếng hát ít lọt ra ngoài. Giảm **15%** cho khách đã mua, giao toàn quốc. Áp dụng đến hết 31/12/2026.',
        nut: 'Xem ưu đãi',
      }, d: 4800 },

    { k: 'tongket', d: 8500 },
    { k: 'outro', d: 5200 },
  ],
  // Slide tổng kết cuối video (theo slide "Chốt lại 5 ô" nhóm thương mại điện tử; bám đuổi = 5 tin trong 7 ngày)
  tongKet: { tieuDe: 'Quy trình Preny AI giúp', em: 'tăng tỷ lệ chốt đơn', cot: [
    { ten: 'Khách hàng', icon: 'users', dong: ['Data thô', 'Sự kiện', 'Ads', 'Giới thiệu', 'Tự tìm đến'] },
    { ten: 'AI Chatbot', icon: 'bot', dong: ['Phản hồi nhanh tức thì', 'Hỏi diện tích, gửi đúng mẫu', 'Lấy thông tin và chốt đơn'] },
    { ten: 'Bám đuổi', icon: 'bell', dong: ['Gửi 5 tin nhắn trong 7 ngày để bám đuổi khách hàng'] },
    { ten: 'Chốt đơn', icon: 'check', dong: ['Lên đơn', 'Gửi sự kiện mua hàng lên Facebook'] },
    { ten: 'Mua lại', icon: 'refresh', dong: ['Tự động gửi 1 tin nhắn mỗi tuần qua FB và Zalo', 'Sản phẩm bán chạy, giảm giá, sản phẩm mới'] },
  ] },
  panels: {
    tag: { av: 'ĐH', ten: 'Đức Hoàng', sub: 'Messenger · bình luận quảng cáo Tấm tiêu âm chống cháy',
      nhom: [['Thẻ từ hashtag bài quảng cáo', [['#tamtieuam', 'qt hot'], ['#tamchongchay', 'qt hot'], ['#cachamphong', 'ng']]],
             ['Thẻ từ cuộc chat', [['#baogia', 'ht'], ['#TA02_24m2', 'qt']]]],
      im: 'Khách im từ 14:20, sau khi được xin SĐT, địa chỉ',
      rule: { lb: 'Bám đuổi theo thẻ #tamtieuam', tieuDe: '3 tin ngắn về đúng 24m² màu óc chó khách đã chọn',
              dong: [['15 phút', 'Đã giữ 24m² TA02 cùng lô màu'], ['3 tiếng', 'Gửi ảnh dán thực tế phòng hát'], ['20 tiếng', 'Gửi SĐT trước 12h, miễn phí giao']] },
      reply: 'Khách gửi SĐT, địa chỉ · dừng bám đuổi' },
    capi: { tieuDe: 'Gửi đơn hàng cho Facebook', event: 'Purchase', nhan: 'SỰ KIỆN MUA HÀNG', giaTri: '9.960.000đ', pk: 'Purchase · 9.960.000đ',
      dong: [['Đơn hàng', '#AP26124 · 24m² tấm tiêu âm TA02'], ['Nguồn khách', 'Bình luận quảng cáo Tấm tiêu âm chống cháy → Messenger'], ['Giá trị', '9.960.000 VND'], ['Event ID', 'AP26124-PURCHASE (chống trùng)']],
      ok: 'Facebook đã nhận sự kiện mua hàng' },
  },
  donHang: {
    ma: '#AP26124', sp: 'Tấm tiêu âm nan gỗ TA02 óc chó, chống cháy V0', bien: '24m² · kèm giấy chứng nhận · giao T7 05/12', img: 'slat-oc', gia: '9.960.000đ',
    nv: { ten: 'Nhân viên Phúc', av: 'NP' },
    ten: 'Đức Hoàng', sdt: '0903472851', dc: '112/5 Bùi Đình Túy, P. Bình Thạnh, TP.HCM', gio: '10:34 · 04/12/2026',
  },
};
