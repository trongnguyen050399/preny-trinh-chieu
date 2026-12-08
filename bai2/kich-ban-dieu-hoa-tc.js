/* Kịch bản video demo NGANG 16:9: MÁY ĐIỀU HÒA KHÔNG KHÍ (nhóm thương mại điện tử), làm 08/12/2026 theo đồng nghiệp:
   "Máy điều hòa không khí, TMĐT, xin sđt và địa chỉ để chốt đơn luôn, (có trường hợp khách báo muốn lên xem trực tiếp,
   AI sẽ xin sđt, đặt lịch và gửi địa chỉ (google Map) cho khách và mời khách lên showroom)".
   Mạch tmdt (mẫu quạt trần) + 1 cảnh phụ ở cuối:
   Cảnh 1: quảng cáo điều hòa inverter → 2 bình luận (anh Nam hỏi phòng ngủ 15m² dùng loại nào, chị Lan Anh hỏi có showroom để qua xem không)
   → trả lời "Mình check ib shop nha" → AI nhắn trước anh Nam: giá + đúng ảnh quảng cáo + hỏi phòng bao nhiêu m², hướng nào
   → 15m², tầng 4 hướng Tây → AI tư vấn công suất theo bảng của shop (phòng nắng chiều lên 12.000BTU), gửi 4 mẫu
   → khách hỏi tiền điện mỗi tháng, phí lắp → AI không báo con số tiền điện chắc chắn, nói rõ phí ống đồng; hỏi lấy mấy bộ
   → 1 bộ → xin SĐT + địa chỉ → im → gắn thẻ + bám đuổi 3 tin → địa chỉ thiếu số nhà → AI hỏi lại → tóm tắt đơn
   → Purchase → đơn tự động → nhân viên xác nhận → 5 sản phẩm giảm giá → Zalo 3 tin.
   Cảnh 2 (trường hợp khách muốn xem trực tiếp): chị Lan Anh → AI mời lên showroom, hỏi ngày giờ, xin SĐT, giữ lịch,
   gửi địa chỉ kèm Google Maps → báo nhân viên showroom → tổng kết → logo.
   AI chỉ báo giá, gửi ảnh, tư vấn công suất theo bảng của shop, hỏi số bộ, xin SĐT + địa chỉ (hoặc SĐT + lịch hẹn).
   Không có tin báo giao hàng, không nhắc trước ngày lắp, không nhắc trước giờ hẹn.
   Không dùng tên hãng điều hòa thật. Tên shop, mã, giá, khách, SĐT, địa chỉ là dữ liệu minh họa.
   Ảnh: Unsplash (ảnh thật). 3 ảnh phòng có cục lạnh đã xóa chữ hãng mờ / nhãn dán trên máy. */
window.VN_KB = {
  ten: 'Điều hòa video ngang',
  ketSub: 'Để AI tư vấn điều hòa, chốt đơn và mời khách lên showroom',
  shop: { ten: 'Điện Lạnh Minh Khang', av: 'MK', mau: '#0369A1', sub: 'Thường trả lời ngay' },
  anh: {
    'phong-khach': '../assets/img/u/1761330440311-16e160cad236_800x800.jpg',     // phòng khách trắng, cục lạnh trên tường (ảnh quảng cáo, đã xóa chữ hãng)
    'phong-khach-2': '../assets/img/u/1761330439671-a7f20c285c5e_800x800.jpg',   // phòng khách sofa trắng, cục lạnh góc trái (đã xóa chữ hãng)
    'phong-khach-3': '../assets/img/u/1716846135834-ae0490d08c83_800x800.jpg',   // phòng khách tivi, cục lạnh góc phải
    'phong-khach-toi': '../assets/img/u/1761679296802-09d4d4687723_800x800.jpg', // phòng khách tông tối, có điều hòa
    'phong-ngu': '../assets/img/u/1780777683071-a622896a1bdd_800x800.jpg',       // phòng ngủ có cục lạnh trên cửa sổ (đã xóa nhãn dán)
    'phong-ngu-2': '../assets/img/u/1776348065117-02285a905b0b_800x800.jpg',     // phòng ngủ căn hộ, cục lạnh góc trái
    'cuc-lanh': '../assets/img/u/1759772238012-9d5ad59ae637_800x800.jpg',        // cục lạnh trắng nhìn gần
    'cuc-nong': '../assets/img/u/1724488751821-1415f5cf4960_800x800.jpg',        // cục nóng đặt sát tường xanh
    'tho-lap': '../assets/img/u/1788855745756-94fce2addc69_800x800.jpg',         // thợ trên thang lắp trên trần
    've-sinh': '../assets/img/u/1737012197886-7d5a52ded45b_800x800.jpg',         // tay tháo mặt lạnh vệ sinh
    'may-loc': '../assets/img/u/1709745634912-2a79b938f3c2_800x800.jpg',         // máy lọc không khí cạnh sofa
    'may-tao-am': '../assets/img/u/1768471569643-717e823b5f9a_800x800.jpg',      // máy tạo ẩm phun sương
    'quat': '../assets/img/u/1703677322692-c53d284db001_800x800.jpg',            // quạt sàn
    'showroom': '../assets/img/u/1783700776216-cf661c778151_800x800.jpg',        // showroom điện máy sáng, rộng
  },
  beats: [
    { k: 'intro', d: 4200 },

    /* ================= CẢNH 1: BÌNH LUẬN QUẢNG CÁO → INBOX → CHỐT ĐƠN ================= */
    { k: 'canh', nhan: 'Bình luận quảng cáo → Inbox', gio: '14:46' },
    { k: 'ad', ad: {
        img: 'phong-khach', nhan: 'MESSENGER', tieuDe: 'Điều hòa inverter · miễn phí công lắp', nut: 'Gửi tin nhắn',
        text: 'ĐIỀU HÒA INVERTER TIẾT KIỆM ĐIỆN ❄️ Làm lạnh nhanh, chạy êm, có loại 1 chiều và 2 chiều. Giá chỉ từ 7.290K, miễn phí công lắp + 3m ống đồng nội thành Hà Nội. Showroom 125 Trường Chinh. #dieuhoa #dieuhoainverter #tietkiemdien',
      }, d: 1500 },
    { k: 'cap', e: 'Bình luận hỏi tư vấn', t: 'Khách hỏi phòng ngủ 15m² dùng loại nào', s: 'Một khách khác muốn qua showroom xem trực tiếp' },
    { k: 'cmt', i: 0, ten: 'Hoàng Nam', av: 'HN', text: 'Phòng ngủ 15m2 dùng loại nào shop?' },
    { k: 'cmt', i: 1, ten: 'Lan Anh', av: 'LA', text: 'Shop có showroom ko, mình muốn qua xem trực tiếp' },
    { k: 'cap', e: 'Trả lời cả 2 bình luận', t: 'Trả lời ngắn gọn, mời khách vào inbox', s: 'Tư vấn chi tiết trong tin nhắn riêng' },
    { k: 'rep', i: 0, text: 'Mình check ib shop nha 💬' },
    { k: 'rep', i: 1, text: 'Mình check ib shop nha 💬' },
    { k: 'ms', ref: { loai: 'cmt', img: 'phong-khach', dong1: 'Bạn đã bình luận về quảng cáo của Điện Lạnh Minh Khang', dong2: '"Phòng ngủ 15m2 dùng loại nào shop?"' }, gio: '14:47' },
    { k: 'cap', e: 'AI nhắn trước', t: 'Inbox trước: báo giá, gửi đúng ảnh quảng cáo', s: 'Rồi hỏi phòng bao nhiêu m², hướng nào' },
    { k: 'ai', text: 'Dạ chào anh Nam, điều hòa inverter bên em giá chỉ từ **7.290.000đ**, **miễn phí công lắp + 3m ống đồng** nội thành ạ.' },
    { k: 'ai', img: 'phong-khach' },
    { k: 'ai', text: 'Phòng ngủ nhà mình **khoảng bao nhiêu m²**, có bị **nắng chiều** không ạ? Em gửi đúng công suất cho anh.' },
    { k: 'cap', e: 'Tư vấn đúng công suất', t: 'Phòng 15m² nắng chiều: AI gợi ý theo bảng của shop', s: 'Gửi danh sách 4 mẫu: ảnh, mã, giá' },
    { k: 'kh', text: 'phòng 15m2, tầng 4 hướng tây, chiều nắng lắm' },
    { k: 'ai', text: 'Dạ phòng 15m² bên em thường lắp **9.000BTU**, nhưng tầng 4 hướng Tây nắng chiều thì anh nên lên **12.000BTU** cho mát nhanh, máy đỡ chạy hết công suất ạ. Bên em có mấy mẫu:' },
    { k: 'ai', menu: { tieuDe: '❄️ Điều hòa inverter · miễn phí lắp', mon: [
        { img: 'phong-ngu-2', ten: 'DH09 · 9.000BTU 1 chiều · dưới 15m²', gia: '7.290.000đ' },
        { img: 'phong-ngu', ten: 'DH12 · 12.000BTU 1 chiều · 15–20m²', gia: '8.490.000đ' },
        { img: 'phong-khach-toi', ten: 'DH12-2C · 12.000BTU 2 chiều', gia: '10.290.000đ' },
        { img: 'phong-khach-3', ten: 'DH18 · 18.000BTU · 20–30m²', gia: '13.490.000đ' },
      ] }, d: 3400 },
    { k: 'cap', e: 'Không hứa bừa', t: 'Tiền điện: AI không báo một con số chắc chắn', s: 'Nói rõ phí ống đồng trước khi lắp' },
    { k: 'kh', text: 'lấy loại 12000 1 chiều. 1 tháng tốn bn tiền điện e? lắp có mất thêm gì ko' },
    { k: 'ai', text: 'Dạ tiền điện tùy **giờ dùng** và **nhiệt độ cài** nên em không dám báo chắc một con số ạ. Máy inverter, anh để **26–27°C** là tiết kiệm hơn. Lắp miễn phí công + 3m ống đồng, dài hơn thì thợ báo trước, **180.000đ/m**. Anh lấy **mấy bộ** ạ?', d: 3600 },
    { k: 'kh', text: '1 bộ thôi e' },
    { k: 'ai', text: 'Dạ em ghi cho anh:\n– 1 điều hòa DH12 inverter 12.000BTU 1 chiều: 8.490.000đ\n– Công lắp + 3m ống đồng: miễn phí\nTổng **8.490.000đ**. Anh gửi em **SĐT và địa chỉ** để em lên đơn, hẹn thợ tới lắp nha.', d: 3200 },

    // Khách im sau khi được xin SĐT, địa chỉ → màn hình phụ: gắn thẻ (3 hashtag quảng cáo + thẻ từ cuộc chat), bám đuổi 3 tin
    { k: 'seen', d: 1200 },
    { k: 'cap', e: 'Khách im', t: 'Chưa gửi SĐT: Preny tự gắn thẻ khách', s: 'Hashtag của bài quảng cáo thành thẻ của khách' },
    { k: 'panel', v: 'tag', d: 900 },
    { k: 'p', a: 'tag1', d: 450 }, { k: 'p', a: 'tag2', d: 450 }, { k: 'p', a: 'tag3', d: 750 }, { k: 'p', a: 'tag4', d: 650 }, { k: 'p', a: 'tag5', d: 900 },
    { k: 'p', a: 'im', d: 1300 },
    { k: 'p', a: 'rule', d: 2600 },
    { k: 'cap', e: 'Bám đuổi theo thẻ', t: '3 tin ngắn: 15 phút, 3 tiếng, 20 tiếng', s: 'Chỉ nói về đúng mẫu DH12 khách đã chọn' },
    { k: 'time', nhan: '15 phút sau', gio: '15:08', ngay: 'T3 08/12/2026', d: 700 },
    { k: 'ai', text: 'Anh Nam ơi, em giữ cho anh **1 bộ DH12 12.000BTU** rồi ạ. Anh gửi em SĐT, địa chỉ để em xếp lịch thợ tới khảo sát, lắp luôn nha 😊' },
    { k: 'p', a: 'r1', d: 900 },
    { k: 'time', nhan: '3 tiếng sau', gio: '17:53', ngay: 'T3 08/12/2026', d: 700 },
    { k: 'ai', text: 'Em gửi anh ảnh máy và thợ bên em lắp thực tế nha ❄️ Cục nóng đặt **ban công hoặc giá đỡ ngoài tường**, thợ khoan gọn, hút bụi sạch sau khi lắp ạ.' },
    { k: 'ai', imgs: ['cuc-lanh', 'tho-lap', 'cuc-nong'] },
    { k: 'p', a: 'r2', d: 900 },
    { k: 'time', nhan: '20 tiếng sau', gio: '10:53', ngay: 'T4 09/12/2026', d: 700 },
    { k: 'ai', text: 'Anh gửi **SĐT và địa chỉ** trước 12h hôm nay là thợ lắp cho anh chiều mai, tặng thêm **1 lần vệ sinh máy miễn phí** sau 6 tháng ạ 🎁' },
    { k: 'p', a: 'r3', d: 1000 },
    { k: 'cap', e: 'Khách quay lại', t: 'Sau tin thứ 3, khách gửi SĐT và địa chỉ', s: 'AI kiểm tra thông tin trước khi lên đơn' },
    { k: 'kh', text: 'Nam, 0983417265. ngõ 58 Nguyễn Chí Thanh, Đống Đa' },
    { k: 'p', a: 'reply', d: 1600 },
    { k: 'panel', v: null, d: 500 },
    { k: 'cap', e: 'Kiểm tra dữ liệu', t: 'Địa chỉ thiếu số nhà: AI hỏi lại trước khi lên đơn' },
    { k: 'ai', text: 'Dạ địa chỉ anh gửi chưa có **số nhà**, anh bổ sung giúp em. Nhà mình lắp ở **tầng 4** đúng không ạ, để thợ mang đủ đồ nghề 😊' },
    { k: 'kh', text: 'số 12 nhé, đúng tầng 4' },
    { k: 'cap', e: 'Chốt đơn', t: 'Tự tổng hợp đơn: mẫu máy, lịch lắp, ưu đãi, SĐT, địa chỉ' },
    { k: 'ai', text: 'Dạ anh kiểm tra lại đơn giúp em nha:\n– 1 điều hòa DH12 inverter 12.000BTU 1 chiều\n– Công lắp + 3m ống đồng: **miễn phí**\n– Tặng 1 lần vệ sinh máy sau 6 tháng\n– Tổng: **8.490.000đ**\n– Lịch lắp: chiều T5 10/12\n– Người nhận: Hoàng Nam · 0983417265\n– Số 12 ngõ 58 Nguyễn Chí Thanh, Đống Đa, Hà Nội (tầng 4)\nAnh xác nhận giúp em đơn này nha.', nut: 'Quản lý đơn hàng', d: 3400 },
    { k: 'cap', e: 'Xong', t: 'Khách chỉ cần nói "Ok"' },
    { k: 'kh', text: 'Ok e' },
    { k: 'ai', text: 'Dạ em lên đơn, chiều mai thợ bên em gọi anh trước khi tới lắp ạ ❄️', d: 1300 },

    // Chốt đơn → màn hình phụ: gửi đơn hàng cho Facebook → đơn tự động → nhân viên xác nhận
    { k: 'cap', e: 'Gửi đơn về Facebook', t: 'Sự kiện mua hàng gửi ngay lên Facebook', s: 'Quảng cáo tối ưu theo đơn thật' },
    { k: 'panel', v: 'capi', d: 900 },
    { k: 'p', a: 'flow', d: 1500 }, { k: 'p', a: 'event', d: 1300 }, { k: 'p', a: 'ok', d: 2200 },
    { k: 'cap', e: 'Đơn hàng tự động', t: 'Đơn tự lên trên Preny, ghi sẵn mẫu máy và lịch lắp. Shop chỉ việc cử thợ.' },
    { k: 'panel', v: 'don', d: 900 },
    { k: 'p', a: 'f1', d: 550 }, { k: 'p', a: 'f2', d: 550 }, { k: 'p', a: 'f3', d: 550 }, { k: 'p', a: 'f4', d: 550 },
    { k: 'p', a: 'cho', d: 900 },
    { k: 'cap', e: 'Nhân viên xác nhận', t: 'Báo nhân viên: bấm 1 lần là đơn lên', s: 'Người thật kiểm tra lại trước khi cử thợ' },
    { k: 'p', a: 'nv', d: 1700 }, { k: 'p', a: 'bam', d: 1100 },
    { k: 'p', a: 'xn', d: 3000 },
    { k: 'panel', v: null, d: 500 },

    // Mua xong: tin cảm ơn kèm 5 sản phẩm đang giảm giá
    { k: 'cap', e: 'Bán thêm sau mua', t: 'Cảm ơn khách, gửi kèm 5 sản phẩm đang giảm giá', s: 'Khách bấm "Mua ngay" ngay trong Messenger' },
    { k: 'ai', text: 'Dạ cảm ơn anh Nam nha 💙 Đơn đã được xác nhận, thợ lắp chiều mai. Shop đang giảm giá mấy món khách hay lấy thêm, anh xem thử nha:' },
    { k: 'car', sp: [
        { img: 'phong-ngu-2', ten: 'Điều hòa DH09 9.000BTU phòng nhỏ', gia: '6.561.000đ', cu: '7.290.000đ', giam: '-10%' },
        { img: 'may-loc', ten: 'Máy lọc không khí phòng 30m²', gia: '2.241.000đ', cu: '2.490.000đ', giam: '-10%' },
        { img: 'may-tao-am', ten: 'Máy tạo ẩm phun sương', gia: '621.000đ', cu: '690.000đ', giam: '-10%' },
        { img: 'quat', ten: 'Quạt sàn tuần hoàn gió', gia: '801.000đ', cu: '890.000đ', giam: '-10%' },
        { img: 've-sinh', ten: 'Gói vệ sinh điều hòa tại nhà', gia: '225.000đ', cu: '250.000đ', giam: '-10%' },
      ], d: 5200 },

    // Chăm sóc sau bán qua Zalo
    { k: 'zalo', gio: '19:30', ngay: 'T7 12/12/2026', chip: '2 ngày sau khi lắp · máy đã chạy', d: 1500 },
    { k: 'cap', e: 'Chăm sóc sau bán qua Zalo', t: 'Máy đã lắp: AI hỏi máy chạy êm chưa', s: 'Dặn cách dùng, mời nhắn thợ trong tin Zalo OA' },
    { k: 'zns', zns: {
        img: 'phong-ngu', tieuDe: 'Anh Nam ơi, điều hòa nhà mình chạy mát chưa ạ?',
        noiDung: 'Điện Lạnh Minh Khang cảm ơn anh đã lắp đơn **#MK26129**. Anh lưu ý giúp em để máy bền, đỡ tốn điện nha:',
        dong: ['Để **26–27°C**, đóng kín cửa khi bật máy', '**Rửa lưới lọc** 2–4 tuần/lần bằng nước sạch', 'Máy chảy nước, kêu to thì **nhắn thợ**, bên em tới kiểm tra miễn phí'],
        nut: 'Nhắn thợ kỹ thuật',
      }, d: 5000 },
    { k: 'cap', e: 'ZBS · Mẫu bán chạy', t: '1 tuần sau: gửi mẫu bán chạy qua Zalo', s: 'Khách không cần trả lời' },
    { k: 'zstamp', gio: '19:30', ngay: 'T7 19/12/2026', chip: '1 tuần sau', d: 800 },
    { k: 'zns', zns: {
        banner: ['phong-khach-2', 'phong-ngu-2', 'may-loc', 'phong-khach-toi'], nhan: 'TOP BÁN CHẠY TUẦN NÀY', mau: '#F97316',
        tieuDe: '🔥 Top bán chạy tuần này tại Minh Khang',
        noiDung: '**Điều hòa 2 chiều DH12-2C** cho mùa lạnh, **máy lọc không khí** và **điều hòa DH09 phòng ngủ** đang được khách chọn nhiều nhất tuần qua.',
        nut: 'Xem ngay',
      }, d: 4600 },
    { k: 'cap', e: 'ZBS · Ưu đãi khách cũ', t: '1 tuần sau nữa: ưu đãi vệ sinh, lắp thêm máy', s: 'Kéo khách quay lại mua tiếp, không cần khách nhắn' },
    { k: 'zstamp', gio: '19:30', ngay: 'T7 26/12/2026', chip: '1 tuần sau', d: 800 },
    { k: 'zns', zns: {
        banner: ['ve-sinh', 'phong-khach-3', 'may-tao-am', 'quat'], nhan: 'ƯU ĐÃI KHÁCH CŨ',
        tieuDe: 'Lắp thêm máy giảm 500.000đ',
        noiDung: 'Khách đã mua được **giảm 500.000đ** khi lắp thêm điều hòa phòng khác, **vệ sinh máy giảm 30%**. Áp dụng đến hết 31/01/2027.',
        nut: 'Xem ưu đãi',
      }, d: 4800 },

    /* ================= CẢNH 2: KHÁCH MUỐN QUA SHOWROOM XEM TRỰC TIẾP ================= */
    { k: 'canh', nhan: 'Khách muốn xem trực tiếp → mời lên showroom', gio: '16:21' },
    { k: 'ms', ref: { loai: 'cmt', img: 'phong-khach', dong1: 'Bạn đã bình luận về quảng cáo của Điện Lạnh Minh Khang', dong2: '"Shop có showroom ko, mình muốn qua xem trực tiếp"' }, gio: '16:21', d: 900 },
    { k: 'cap', e: 'Khách muốn xem tận nơi', t: 'AI không ép chốt online: mời lên showroom', s: 'Hỏi ngày giờ, xin SĐT, giữ lịch' },
    { k: 'ai', text: 'Dạ chào chị Lan Anh, showroom bên em ở **125 Trường Chinh, Đống Đa**, mở **8h–21h** cả cuối tuần ạ. Máy trưng bày đều **bật chạy thật**, chị qua nghe độ êm, xem gió cho chắc nha.' },
    { k: 'ai', text: 'Chị định qua **hôm nào, mấy giờ** để em báo nhân viên đón chị ạ?' },
    { k: 'kh', text: 'sáng CN mình qua, nhà mình cần lắp 3 phòng' },
    { k: 'ai', text: 'Dạ em giữ lịch **9h Chủ nhật 13/12** cho chị. Chị cho em xin **SĐT** để nhân viên gọi xác nhận, tư vấn trước cho 3 phòng nha.' },
    { k: 'kh', text: 'Lan Anh, 0936284157' },
    { k: 'cap', e: 'Gửi địa chỉ showroom', t: 'AI xác nhận lịch, gửi địa chỉ kèm Google Maps', s: 'Khách bấm là chỉ đường tới showroom' },
    { k: 'ai', text: 'Dạ em đặt lịch cho chị rồi ạ: **9h Chủ nhật 13/12**. Chị ghi lại **diện tích 3 phòng** mang theo để nhân viên tư vấn đúng công suất nha. Địa chỉ showroom đây ạ:', d: 2400 },
    { k: 'ai', map: { img: 'showroom', ten: 'Điện Lạnh Minh Khang – Trường Chinh', nhan: 'Điện Lạnh Minh Khang', dc: '125 Trường Chinh, Q. Đống Đa, Hà Nội' } },
    { k: 'cap', e: 'Báo ngay cho showroom', t: 'Có SĐT và lịch hẹn: báo nhân viên gọi xác nhận', s: 'Khách tới xem máy, nhân viên chốt tại showroom' },
    { k: 'panel', v: 'sale', d: 800 },
    { k: 'p', a: 's1', d: 700 }, { k: 'p', a: 's2', d: 500 }, { k: 'p', a: 's3', d: 500 }, { k: 'p', a: 's4', d: 600 },
    { k: 'p', a: 's5', d: 1600 }, { k: 'p', a: 's6', d: 2600 },
    { k: 'panel', v: null, d: 600 },

    { k: 'tongket', d: 8500 },
    { k: 'outro', d: 5200 },
  ],
  // Slide tổng kết cuối video (theo slide "Chốt lại 5 ô" nhóm thương mại điện tử; bám đuổi = 5 tin trong 7 ngày)
  tongKet: { tieuDe: 'Quy trình Preny AI giúp', em: 'tăng tỷ lệ chốt đơn', cot: [
    { ten: 'Khách hàng', icon: 'users', dong: ['Data thô', 'Sự kiện', 'Ads', 'Giới thiệu', 'Tự tìm đến'] },
    { ten: 'AI Chatbot', icon: 'bot', dong: ['Phản hồi nhanh tức thì', 'Gợi ý đúng công suất, chốt đơn', 'Khách muốn xem tận nơi: giữ lịch, gửi địa chỉ'] },
    { ten: 'Bám đuổi', icon: 'bell', dong: ['Gửi 5 tin nhắn trong 7 ngày để bám đuổi khách hàng'] },
    { ten: 'Chốt đơn', icon: 'check', dong: ['Lên đơn', 'Gửi sự kiện mua hàng lên Facebook'] },
    { ten: 'Mua lại', icon: 'refresh', dong: ['Tự động gửi 1 tin nhắn mỗi tuần qua FB và Zalo', 'Sản phẩm bán chạy, giảm giá, sản phẩm mới'] },
  ] },
  panels: {
    tag: { av: 'HN', ten: 'Hoàng Nam', sub: 'Messenger · bình luận quảng cáo Điều hòa inverter',
      nhom: [['Thẻ từ hashtag bài quảng cáo', [['#dieuhoa', 'qt hot'], ['#dieuhoainverter', 'qt hot'], ['#tietkiemdien', 'ng']]],
             ['Thẻ từ cuộc chat', [['#baogia', 'ht'], ['#DH12_PhongNangChieu', 'qt']]]],
      im: 'Khách im từ 14:53, sau khi được xin SĐT, địa chỉ',
      rule: { lb: 'Bám đuổi theo thẻ #dieuhoa', tieuDe: '3 tin ngắn về đúng mẫu DH12 khách đã chọn',
              dong: [['15 phút', 'Đã giữ 1 bộ DH12 12.000BTU'], ['3 tiếng', 'Gửi ảnh máy, thợ lắp, cục nóng'], ['20 tiếng', 'Gửi SĐT trước 12h, tặng vệ sinh máy']] },
      reply: 'Khách gửi SĐT, địa chỉ · dừng bám đuổi' },
    capi: { tieuDe: 'Gửi đơn hàng cho Facebook', event: 'Purchase', nhan: 'SỰ KIỆN MUA HÀNG', giaTri: '8.490.000đ', pk: 'Purchase · 8.490.000đ',
      dong: [['Đơn hàng', '#MK26129 · điều hòa DH12 12.000BTU'], ['Nguồn khách', 'Bình luận quảng cáo Điều hòa inverter → Messenger'], ['Giá trị', '8.490.000 VND'], ['Event ID', 'MK26129-PURCHASE (chống trùng)']],
      ok: 'Facebook đã nhận sự kiện mua hàng' },
    sale: { tieuDe: 'Báo khách hẹn xem tại showroom', ntTieuDe: 'Khách hẹn qua xem máy trực tiếp', khNhan: 'Khách hàng · Số điện thoại', lichNhan: 'Hẹn xem máy',
      nguon: 'Bình luận quảng cáo Điều hòa inverter → Messenger', ten: 'Lan Anh', sdt: '0936 284 157',
      nhuCau: 'Lắp điều hòa cho 3 phòng, muốn qua xem máy chạy thật trước khi mua', lich: 'Showroom Trường Chinh · 9:00 Chủ nhật 13/12',
      the: [['#dieuhoa', 'qt'], ['#XemTaiShowroom', 'qt'], ['Đã cho SĐT', 'ok']],
      sale: { av: 'AT', ten: 'Anh Tùng · Nhân viên showroom', sub: 'Đang trực · nhận khách tự động' }, ok: 'Anh Tùng đã nhận khách, gọi xác nhận ngay' },
  },
  donHang: {
    ma: '#MK26129', sp: 'Điều hòa DH12 inverter 12.000BTU 1 chiều', bien: '1 bộ · miễn phí lắp + 3m ống đồng · lắp chiều T5 10/12', img: 'phong-ngu', gia: '8.490.000đ',
    nv: { ten: 'Nhân viên Tùng', av: 'NT' },
    ten: 'Hoàng Nam', sdt: '0983417265', dc: 'Số 12 ngõ 58 Nguyễn Chí Thanh, Đống Đa, Hà Nội (tầng 4)', gio: '11:05 · 09/12/2026',
  },
};
