/* Kịch bản: MÁY ĐIỀU HÒA KHÔNG KHÍ — BẢN TRÌNH CHIẾU, nhóm THƯƠNG MẠI ĐIỆN TỬ. Làm 08/12/2026 theo đồng nghiệp:
   "Máy điều hòa không khí, TMĐT, xin sđt và địa chỉ để chốt đơn luôn, (có trường hợp khách báo muốn lên xem trực tiếp,
   AI sẽ xin sđt, đặt lịch và gửi địa chỉ (google Map) cho khách và mời khách lên showroom)".
   Shop bán điều hòa inverter, máy lọc không khí, máy tạo ẩm, quạt; miễn phí công lắp + 3m ống đồng nội thành Hà Nội; có showroom.
   Từ 23/11/2026 bỏ demo chat vào thẳng (&demo): file chỉ có phần deck cho Bài 1 (slide), không viết steps/features.
   Mạch ngắn trên slide (khớp Bài 2 demo/bai2/kich-ban-dieu-hoa-tc.js): anh Nam hỏi phòng ngủ 15m² dùng loại nào
     → AI báo giá từ 7.290.000đ, hỏi diện tích, nắng chiều → 15m² tầng 4 hướng Tây → AI gợi ý 12.000BTU theo bảng của shop
     → DH12 8.490.000đ, miễn phí lắp → 1 bộ → xin SĐT + địa chỉ → lên đơn.
   Trường hợp khách muốn xem trực tiếp (slide bình luận): chị Lan Anh hỏi có showroom không → AI nhắn riêng, mời lên showroom,
     giữ lịch, xin SĐT, gửi địa chỉ Google Maps.
   Theo quy tắc 25/11/2026: AI chỉ báo giá, gửi ảnh, tư vấn công suất theo bảng của shop, hỏi số bộ, xin SĐT + địa chỉ; không check khách cũ/mới.
   Slide "AI không trả lời bừa" lấy đúng ca AI sai hứa "mỗi tháng chỉ tốn 50.000đ tiền điện, lắp không mất thêm đồng nào".
   Không dùng tên hãng điều hòa thật. Tên shop (Điện Lạnh Minh Khang), mã, giá, khách, SĐT, địa chỉ: dữ liệu minh họa.
   Ảnh: Unsplash, ảnh thật; 3 ảnh phòng có cục lạnh đã xóa chữ hãng mờ / nhãn dán; dùng đường dẫn trong máy. */
(function () {
  const L = id => 'assets/img/u/' + id + '_800x800.jpg';
  const IMG = {
    'phong-khach': '1761330440311-16e160cad236',     // phòng khách trắng, cục lạnh trên tường (ảnh quảng cáo)
    'phong-khach-2': '1761330439671-a7f20c285c5e',   // phòng khách sofa trắng, cục lạnh góc trái
    'phong-khach-3': '1716846135834-ae0490d08c83',   // phòng khách tivi, cục lạnh góc phải
    'phong-khach-toi': '1761679296802-09d4d4687723', // phòng khách tông tối, có điều hòa
    'phong-ngu': '1780777683071-a622896a1bdd',       // phòng ngủ có cục lạnh trên cửa sổ
    'phong-ngu-2': '1776348065117-02285a905b0b',     // phòng ngủ căn hộ, cục lạnh góc trái
    'cuc-lanh': '1759772238012-9d5ad59ae637',        // cục lạnh trắng nhìn gần
    'cuc-nong': '1724488751821-1415f5cf4960',        // cục nóng đặt sát tường xanh
    'tho-lap': '1788855745756-94fce2addc69',         // thợ trên thang lắp trên trần
    've-sinh': '1737012197886-7d5a52ded45b',         // tay tháo mặt lạnh vệ sinh
    'may-loc': '1709745634912-2a79b938f3c2',         // máy lọc không khí cạnh sofa
    'may-tao-am': '1768471569643-717e823b5f9a',      // máy tạo ẩm phun sương
    'quat': '1703677322692-c53d284db001',            // quạt sàn
    'showroom': '1783700776216-cf661c778151',        // showroom điện máy sáng, rộng
  };

  window.KICH_BAN = {
    logo: 'https://preny.ai/images/logo.svg',
    shop: { name: 'Điện Lạnh Minh Khang', initials: 'MK' },
    headline: { pre: 'Hệ thống AI chatbot giúp tăng trung bình', em: '55% tỷ lệ chốt đơn' },
    sub: 'Tự động hóa toàn bộ quy trình chốt đơn, bám đuổi, lên đơn và chăm sóc khách để tăng hiệu quả bán hàng.',
    cta: 'Dùng thử miễn phí tại **preny.ai**\nHotline **0389 647 778**',

    images: Object.fromEntries(Object.entries(IMG).map(([k, id]) => [k, L(id)])),

    deck: {
      demoDoc: {
        khach: 'Nam',
        sanPham: 'Điều hòa inverter tiết kiệm điện',
        binhLuan: 'Phòng ngủ 15m2 dùng loại nào shop?',
        post: {
          tieuDe: 'ĐIỀU HÒA INVERTER TIẾT KIỆM ĐIỆN ❄️',
          dong: ['Làm lạnh nhanh, chạy êm', 'Có loại 1 chiều và 2 chiều', 'Giá chỉ từ 7.290K', 'Miễn phí công lắp + 3m ống đồng'],
          anh: ['phong-khach', 'phong-ngu', 'phong-khach-2', 'phong-ngu-2'],
        },
      },
      dashboard: [
        { ten: 'Điều hòa <span class="grad">12.000BTU</span>', den: '15/06/2026', khach: 42, tyLe: 0.56 },
        { ten: 'Điều hòa <span class="grad">2 chiều</span>', den: '20/09/2026', khach: 27, tyLe: 0.52 },
        { ten: 'Máy <span class="grad">lọc không khí</span>', den: '25/10/2026', khach: 23, tyLe: 0.58 },
      ],
      chatbot: {
        chat: [
          { ref: { img: L(IMG['phong-khach']), ten: 'Điều hòa inverter tiết kiệm điện' } },
          { kh: 'Phòng ngủ 15m2 dùng loại nào shop?' },
          { ai: 'Dạ điều hòa inverter bên em giá chỉ từ **7.290.000đ**, miễn phí công lắp ạ. Phòng nhà mình có bị **nắng chiều** không ạ?', meta: '⚡ Preny AI trả lời sau 2 giây' },
          { kh: 'tầng 4 hướng tây, nắng lắm' },
          { ai: 'Dạ phòng 15m² nắng chiều anh nên lên **12.000BTU** cho mát nhanh: mẫu **DH12 inverter 1 chiều** giá **8.490.000đ** ạ. Anh lấy mấy bộ ạ?' },
          { kh: 'lấy 1 bộ' },
          { ai: 'Dạ 1 bộ DH12, miễn phí công lắp + 3m ống đồng, tổng **8.490.000đ**. Anh gửi em **SĐT và địa chỉ** để em hẹn thợ nha.' },
          { kh: 'Nam, 0983 417 265, số 12 ngõ 58 Nguyễn Chí Thanh' },
          { don: true },
          { ok: true },
        ],
        don: {
          ten: 'Nam', sdt: '0983 417 265', diaChi: 'Số 12 ngõ 58 Nguyễn Chí Thanh, Đống Đa, Hà Nội (tầng 4)', ma: '#MK26129', phi: 'miễn phí',
          sp: [
            { img: L(IMG['phong-ngu']), ten: 'Điều hòa DH12 inverter 12.000BTU 1 chiều', sl: 1, dv: 'bộ', gia: 8490000 },
            { img: L(IMG['tho-lap']), ten: 'Công lắp + 3m ống đồng nội thành', sl: 1, dv: 'lần', gia: 0 },
          ],
        },
        anh: {
          img: L(IMG['phong-khach-3']),
          kh: 'Phòng khách nhà a như này lắp loại nào e?',
          ai: 'Dạ ảnh anh gửi là **phòng khách liền không gian, trần cao**, bên em hay lắp từ **18.000BTU** cho phòng 20–30m², mẫu **DH18** giá 13.490.000đ ạ. Phòng nhà mình khoảng bao nhiêu m² ạ?',
        },
      },
      afterSale: {
        loi: 'Cảm ơn anh Nam đã chọn Điện Lạnh Minh Khang 💙 Khách lắp điều hòa bên em hay lấy thêm mấy món này ạ:',
        sp: [
          { img: L(IMG['phong-ngu-2']), ten: 'Điều hòa DH09 9.000BTU phòng nhỏ', gia: 7290000 },
          { img: L(IMG['may-loc']), ten: 'Máy lọc không khí phòng 30m²', gia: 2490000 },
          { img: L(IMG['may-tao-am']), ten: 'Máy tạo ẩm phun sương', gia: 690000 },
          { img: L(IMG['quat']), ten: 'Quạt sàn tuần hoàn gió', gia: 890000 },
          { img: L(IMG['ve-sinh']), ten: 'Gói vệ sinh điều hòa tại nhà', gia: 225000, cu: 250000 },
        ],
        khach: 'Lấy thêm a máy tạo ẩm nhé',
        pill: '🛍 Khách lấy thêm ngay: đơn tăng từ 8.490.000đ lên 9.180.000đ',
        fmm: {
          chao: 'Chào anh Nam 👋 Trời lạnh rồi, Điện Lạnh Minh Khang có điều hòa 2 chiều sưởi ấm, em gửi anh xem nha!',
          img: L(IMG['phong-khach-toi']), nhan: 'ĐIỀU HÒA 2 CHIỀU MÙA LẠNH',
          ten: 'Điều hòa 2 chiều DH12-2C', mo: 'Lắp thêm máy giảm 500.000đ cho khách đã mua.', nut: 'Xem ưu đãi',
        },
        zbs: {
          ten: 'Tặng anh Nam voucher vệ sinh máy',
          mo: 'Cảm ơn anh đã mua hàng tại Điện Lạnh Minh Khang. Gửi anh ưu đãi cho lần sau:',
          dong: [['Mã voucher', '**MINHKHANG30**'], ['Ưu đãi', 'Giảm 30% vệ sinh điều hòa'], ['Hạn dùng', '31/01/2027']],
          nut: 'Dùng voucher ngay',
        },
      },
      bamDuoi: {
        cmpDung: ['Khách nhắn xong im → nhắc đúng mẫu máy khách đã hỏi (thẻ <b>#dieuhoa</b> từ quảng cáo)',
                  'Báo giá xong im → bám đuổi theo giá: miễn phí lắp, tặng vệ sinh máy (thẻ <b>#HoiGia</b>)',
                  'Đúng nhu cầu, đúng lý do im → khách quay lại đặt hàng'],
        hoi: 'Phòng ngủ 15m2 dùng loại nào shop?',
        traLoiThuong: 'Dạ loại 9.000BTU ạ.',
        refImg: L(IMG['phong-khach']), refTen: 'Điều hòa inverter tiết kiệm điện',
        vd1: {
          kh: 'Nhà a chung cư, cục nóng để đâu được shop?',
          ai: 'Dạ chung cư thường đặt cục nóng ở **lô gia hoặc hộp kỹ thuật** ạ. Phòng nhà mình khoảng bao nhiêu m² ạ?',
          tag: '🏷 #dieuhoa', tagNote: 'thẻ từ quảng cáo · khách im 1 ngày',
          nhac: 'Anh ơi, em gửi anh <b>ảnh thợ bên em vừa lắp cục nóng ở lô gia chung cư</b>, gọn gàng, không ảnh hưởng mặt tiền tòa nhà ạ ❄️',
          dung: '🎯 Theo thẻ #dieuhoa: nhắc đúng nhu cầu khách hỏi',
          khach: 'Ok, phòng a 18m2, lấy a mẫu 12000 nha',
        },
        vd2: {
          kh: 'Loại 2 chiều bao nhiêu vậy shop?',
          ai: 'Dạ điều hòa 2 chiều DH12-2C giá <b>10.290.000đ</b> ạ.',
          tag: '🏷 #HoiGia', tagNote: 'báo giá xong khách im 1 ngày',
          nhac: 'Chị ơi, mẫu 2 chiều chị hỏi hôm qua, đặt trong tuần này bên em <b>miễn phí lắp + 3m ống đồng, tặng 1 lần vệ sinh máy</b> ạ. Em lên đơn cho chị nha?',
          dung: '🎯 Theo thẻ #HoiGia: bám đuổi theo giá, đúng lý do khách im',
          khach: 'Ok lên đơn cho c 1 bộ nha e',
        },
      },
      // Trường hợp khách muốn qua showroom xem trực tiếp: AI mời lên showroom, giữ lịch, xin SĐT, gửi địa chỉ Google Maps
      binhLuan: {
        post: '<b>Điều hòa inverter</b> · làm lạnh nhanh, chạy êm ❄️ Giá chỉ từ 7.290K, miễn phí công lắp. Showroom 125 Trường Chinh mở cửa 8h–21h',
        img: L(IMG['showroom']),
        kav: 'LA', kten: 'Chị Lan Anh', hoi: 'Shop có showroom ko, mình muốn qua xem trực tiếp',
        traLoi: 'Dạ chào chị Lan Anh! Shop vừa nhắn tin cho chị, chị xem tin nhắn nhé 💬',
        act2: 'Nhắn riêng: mời lên showroom, giữ lịch, gửi Google Maps',
        nhan: 'Chào chị Lan Anh! Showroom bên em ở <b>125 Trường Chinh, Đống Đa</b>, máy trưng bày đều <b>bật chạy thật</b> ạ. Chị qua hôm nào để em <b>giữ lịch</b>, chị cho em xin SĐT để nhân viên đón chị nha!',
        sp: { ten: 'Giữ lịch xem máy tại showroom', gia: '125 Trường Chinh · mở Google Maps', img: L(IMG['showroom']) },
        khach: 'Sáng CN 9h mình qua, số 0936 284 157 nhé',
      },
      duLieu: {
        sai: ['Không có dữ liệu thì tự suy đoán', 'Hứa sai: mỗi tháng chỉ 50.000đ tiền điện, lắp không mất thêm gì', 'Khách nhận hóa đơn điện, phí ống đồng: shop mất uy tín'],
        hoi: 'Máy này 1 tháng tốn bao nhiêu tiền điện, lắp có mất thêm gì không em?',
        aiSai: 'Dạ máy inverter <b>mỗi tháng chỉ khoảng 50.000đ</b> tiền điện, lắp <b>không mất thêm đồng nào</b> chị ơi 🥰',
        thucTe: '⚠ Thực tế: tiền điện tùy giờ dùng và nhiệt độ cài; shop chỉ miễn phí 3m ống đồng, dài hơn tính 180.000đ/m',
        gian: 'Thợ lắp xong đòi thêm tiền 4m ống đồng, tháng đầu tiền điện tăng 400 nghìn! Sao nhắn bảo không mất gì? 😠',
        cho: 'Dạ chị chờ em một chút để em kiểm tra chính xác cho chị nhé!',
        nv: 'Nhân viên Tùng · người thật',
        nvTraLoi: 'Dạ em xin lỗi chị ạ. Bên em chỉ miễn phí 3m ống đồng, phần dư em xin hoàn lại chị. Tiền điện tùy cách dùng, em gửi chị cách cài 26–27°C để đỡ tốn điện nhé!',
      },
    },
  };
})();
