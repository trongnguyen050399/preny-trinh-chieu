/* Kịch bản video demo NGANG 16:9: TRẦN GỖ (dịch vụ thi công trần gỗ, 1 mã gỗ duy nhất: gỗ xoan), nhóm cân nhắc nhiều.
   Làm 09/12/2026 theo đồng nghiệp: "dịch vụ thi công trần nhà gỗ · 1 mã gỗ duy nhất · đang chạy QC".
   Mạch cnn (mẫu rèm cửa thiết kế): 1 cảnh, KHÔNG có bình luận, chỉ 1 sản phẩm (trần gỗ xoan thi công trọn gói).
   Mạch: logo → quảng cáo → khách bấm "Gửi tin nhắn", hỏi giá → AI gửi đúng ảnh quảng cáo + giá tham khảo theo m²
   → hỏi lần lượt: phòng nào, diện tích → kiểu trần, khi nào cần xong → khách sợ cong vênh, mối mọt → gỗ sấy, tẩm chống mối,
   bảo hành 3 năm, bản vẽ 3D trước khi làm, KHÔNG chốt giá cuối trong chat, xin tên + SĐT + địa chỉ → khách im → gắn thẻ + bám đuổi 5 tin
   → khách hẹn khảo sát → xin tên, SĐT, địa chỉ → báo kỹ thuật gọi ngay → gửi Lead lên Facebook → Zalo 3 tin → tổng kết → logo.
   Không lên đơn tự động: khảo sát, duyệt bản vẽ rồi mới ký. Không có tin nhắc trước giờ khảo sát, không có tin vận chuyển.
   Nội dung khớp bài 1 (demo/kich-ban/tran-go-tc.js): xưởng, giá, khách, SĐT, địa chỉ, feedback, ưu đãi là dữ liệu minh họa.
   Ảnh: Unsplash (ảnh thật, không phải công trình của khách). */
window.VN_KB = {
  ten: 'Trần gỗ video ngang',
  ketSub: 'Để AI tư vấn và hẹn khách khảo sát trần gỗ tận nhà cho xưởng của bạn',
  shop: { ten: 'Trần Gỗ Mộc Lam', av: 'ML', mau: '#92400E', sub: 'Thường trả lời ngay' },
  anh: {
    'tran-nan': '../assets/img/u/1796152478796-ff72abe3b0e1_800x800.jpg',     // trần nan gỗ (ảnh quảng cáo)
    'tran-den': '../assets/img/u/1793477220684-ac443b04700a_800x800.jpg',     // trần gỗ bóng, đèn âm trần
    'phong-khach': '../assets/img/u/1768578927442-24a68408c0c7_800x800.jpg',  // phòng khách ốp gỗ
    'tran-mai': '../assets/img/u/1786462543680-38fa07943fab_800x800.jpg',     // phòng khách trần gỗ mái dốc
    'tran-hoa-van': '../assets/img/u/1771700497137-4b46dc982416_800x800.jpg', // trần hoa văn
    'tran-bat-giac': '../assets/img/u/1482455480256-f49706deb391_800x800.jpg',// trần bát giác
    'tran-nan-2': '../assets/img/u/1551770873-897f127385d5_800x800.jpg',      // trần nan thanh mảnh
    'go-xe': '../assets/img/u/1422246654994-34520d5a0340_800x800.jpg',        // kho gỗ xẻ
    'tho-moc': '../assets/img/u/1769353086138-19ee65291a04_800x800.jpg',      // thợ trong xưởng
    'tho-moc-2': '../assets/img/u/1779031242515-205111711b23_800x800.jpg',    // thợ đo, bào gỗ
    'lap-dat': '../assets/img/u/1773430273016-630960da6aa7_800x800.jpg',      // lắp ván gỗ
    'van-go': '../assets/img/u/1585082928729-2cf5033f3b60_800x800.jpg',       // vân gỗ
    'do-dac': '../assets/img/u/1716698288217-2a2b6c042a2c_800x800.jpg',       // thước đo
    'ban-ve': '../assets/img/u/1603901622056-0a5bee231395_800x800.jpg',       // bản vẽ
  },
  beats: [
    { k: 'intro', d: 4200 },

    /* ================= QUẢNG CÁO → MESSENGER (1 cảnh, không có bình luận, chỉ trần gỗ xoan) ================= */
    { k: 'canh', nhan: 'Khách từ quảng cáo → Messenger', gio: '20:05' },
    { k: 'ad', ad: {
        img: 'tran-nan', nhan: 'MESSENGER', tieuDe: 'Trần gỗ xoan · Khảo sát tận nhà miễn phí', nut: 'Gửi tin nhắn',
        text: 'Thi công trần gỗ xoan trọn gói 🪵 Từ 550.000đ/m², gỗ sấy khô, tẩm chống mối mọt, mang mẫu gỗ tới tận nhà, gửi bản vẽ 3D trước khi làm. #trangoxoan #thicongtrango #khaosatmienphi',
      }, d: 1500 },
    { k: 'cap', e: 'Quảng cáo Facebook', t: 'Khách bấm "Gửi tin nhắn" từ quảng cáo', s: 'Hỏi gì, AI trả lời ngay lập tức' },
    { k: 'tap', d: 1100 },
    { k: 'ms', ref: { loai: 'ad', img: 'tran-nan', dong1: 'Văn Quang đã trả lời một quảng cáo', dong2: 'Trần gỗ xoan · Khảo sát tận nhà miễn phí' }, gio: '20:06', d: 900 },
    { k: 'kh', text: 'Làm trần gỗ giá sao em?' },
    { k: 'cap', e: 'Khách hỏi giá', t: 'AI gửi đúng ảnh quảng cáo kèm giá tham khảo', s: 'Giá chính xác sau khi đo thực tế' },
    { k: 'ai', text: 'Dạ chào anh Quang, trần gỗ xoan bên em thi công trọn gói tham khảo **từ 550.000đ/m²** ạ. Giá chính xác sau khi **đo thực tế** tại nhà.' },
    { k: 'ai', img: 'tran-nan' },
    { k: 'cap', e: 'Hỏi lần lượt từng thông tin', t: 'Phòng nào, diện tích trước', s: 'Mỗi tin một câu hỏi, khách dễ trả lời' },
    { k: 'ai', text: 'Anh định làm trần **phòng nào**, diện tích khoảng **bao nhiêu m²** ạ?' },
    { k: 'kh', text: 'nhà 2 tầng ở Hà Tĩnh, phòng khách tầm 40m2 với phòng thờ tầng 2 tầm 18m2' },
    { k: 'ai', text: 'Dạ anh muốn **trần phẳng** hay **giật cấp**, cần xong **trước Tết** không ạ?' },
    { k: 'kh', text: 'phòng khách giật cấp cho sang, phòng thờ phẳng. xong trước tết nha. mà a sợ gỗ cong vênh với mối mọt lắm' },
    { k: 'cap', e: 'Mời khảo sát tận nhà', t: 'Giải đúng nỗi lo: cong vênh, mối mọt', s: 'Không chốt giá cuối trong chat' },
    { k: 'ai', text: 'Dạ gỗ xoan bên em **sấy khô** trước khi xẻ nan, **tẩm chống mối mọt**, phủ sơn PU, **bảo hành 3 năm** ạ. Kỹ thuật vẽ **bản vẽ 3D** để anh duyệt rồi mới thi công.' },
    { k: 'ai', text: 'Bên em **khảo sát, đo tận nhà miễn phí**, mang theo mẫu gỗ để anh xem tận tay. Anh cho em xin **tên, SĐT và địa chỉ** để giữ lịch nha 🪵' },

    // Khách im → màn hình phụ: gắn thẻ (hashtag quảng cáo + thẻ từ cuộc chat), bám đuổi 5 tin
    { k: 'seen', d: 1200 },
    { k: 'cap', e: 'Khách im', t: 'Preny tự gắn thẻ nhu cầu của khách', s: 'Hashtag của bài quảng cáo thành thẻ của khách' },
    { k: 'panel', v: 'tag', d: 900 },
    { k: 'p', a: 'tag1', d: 450 }, { k: 'p', a: 'tag2', d: 450 }, { k: 'p', a: 'tag3', d: 750 }, { k: 'p', a: 'tag4', d: 650 }, { k: 'p', a: 'tag5', d: 900 },
    { k: 'p', a: 'im', d: 1300 },
    { k: 'p', a: 'rule', d: 2600 },
    { k: 'cap', e: 'Bám đuổi 5 tin', t: '5 tin: 15 phút, rồi cách 1 ngày, 1 ngày, 1 ngày, 2 ngày', s: 'Công trình thật, chủ nhà, quy trình, mẫu trần, giữ lịch' },
    { k: 'time', nhan: '15 phút sau', gio: '20:25', ngay: 'T4 09/12/2026', d: 700 },
    { k: 'ai', text: 'Anh Quang ơi, em gửi anh ảnh **công trình trần gỗ phòng khách** bên em vừa bàn giao tuần này nha 🪵' },
    { k: 'ai', imgs: ['tran-den', 'phong-khach', 'tran-nan-2'] },
    { k: 'p', a: 'r1', d: 800 },
    { k: 'time', nhan: '1 ngày sau', gio: '20:25', ngay: 'T5 10/12/2026', d: 700 },
    { k: 'ai', text: 'Đây là chia sẻ của một anh chủ nhà cũng sợ cong vênh như anh ạ 💬' },
    { k: 'ai', review: { av: 'ĐH', ten: 'Đức Hòa', sub: 'đã đánh giá Trần Gỗ Mộc Lam', mau: '#F59E0B',
        text: 'Nhà mình làm trần xoan từ 2023, qua 3 mùa nồm vẫn phẳng, không mối. Thợ làm gọn, có bản vẽ 3D cho duyệt trước nên làm xong đúng ý.' } },
    { k: 'p', a: 'r2', d: 800 },
    { k: 'time', nhan: '1 ngày sau', gio: '20:25', ngay: 'T6 11/12/2026', d: 700 },
    { k: 'ai', img: 'tho-moc' },
    { k: 'ai', checks: { tieuDe: 'Quy trình bên em thế này để anh yên tâm ạ:', dong: [
        '**Khảo sát, đo trần** tận nhà miễn phí', '**Vẽ 3D**, báo giá để anh duyệt trước khi làm', 'Gỗ sấy, tẩm chống mối, lắp đặt, **bảo hành 3 năm**'] } },
    { k: 'p', a: 'r3', d: 800 },
    { k: 'time', nhan: '1 ngày sau', gio: '20:25', ngay: 'T7 12/12/2026', d: 700 },
    { k: 'ai', text: 'Phòng thờ bên em hay làm **trần phẳng có ô hoa văn ở giữa**, nhìn trang nghiêm mà gọn. Khi khảo sát em mang mẫu để anh xem nha 😊' },
    { k: 'ai', img: 'tran-bat-giac' },
    { k: 'p', a: 'r4', d: 800 },
    { k: 'time', nhan: '2 ngày sau', gio: '20:25', ngay: 'T2 14/12/2026', d: 700 },
    { k: 'ai', text: 'Lịch thi công trước Tết đang kín dần ạ. Sáng T4 16/12 bên em còn lịch khảo sát khu Hà Tĩnh, anh muốn em giữ cho nhà mình không ạ?' },
    { k: 'p', a: 'r5', d: 1000 },
    { k: 'cap', e: 'Khách quay lại', t: 'Sau tin thứ 5, khách hẹn khảo sát', s: 'AI giữ lịch, xin SĐT ngay' },
    { k: 'kh', text: 'T4 8h qua nhà a đo luôn đc e' },
    { k: 'p', a: 'reply', d: 1600 },
    { k: 'panel', v: null, d: 500 },
    { k: 'ai', text: 'Dạ được ạ, em giữ lịch **8h sáng T4 16/12** cho anh. Anh cho em xin **tên, SĐT và địa chỉ nhà** để kỹ thuật tới khảo sát nha 🪵' },
    { k: 'cap', e: 'Lấy SĐT', t: 'Khách để lại tên, SĐT, địa chỉ', s: 'Đây là lúc AI chốt: chuyển khách cho người thật' },
    { k: 'kh', text: 'Quang, 0915 382 640, số 25 Hà Huy Tập, P. Thành Sen, Hà Tĩnh nha e' },
    { k: 'ai', text: 'Dạ em giữ lịch khảo sát **8h sáng T4 16/12** tại nhà anh Quang rồi ạ. Anh Lâm bên kỹ thuật sẽ gọi anh xác nhận, mang theo **mẫu gỗ xoan** tới nha 🪵', d: 1800 },

    // Có SĐT → màn hình phụ: báo kỹ thuật gọi ngay (không lên đơn tự động) → gửi Lead lên Facebook
    { k: 'cap', e: 'Báo ngay kỹ thuật', t: 'Có SĐT: báo kỹ thuật khảo sát gọi ngay', s: 'Không lên đơn tự động: khảo sát rồi mới báo giá' },
    { k: 'panel', v: 'sale', d: 800 },
    { k: 'p', a: 's1', d: 700 }, { k: 'p', a: 's2', d: 500 }, { k: 'p', a: 's3', d: 500 }, { k: 'p', a: 's4', d: 600 },
    { k: 'p', a: 's5', d: 1600 }, { k: 'p', a: 's6', d: 2600 },
    { k: 'cap', e: 'Gửi Lead về Facebook', t: 'Khách để lại SĐT: gửi sự kiện Lead lên Facebook', s: 'Quảng cáo tìm thêm khách giống khách thật' },
    { k: 'panel', v: 'capi', d: 900 },
    { k: 'p', a: 'flow', d: 1500 }, { k: 'p', a: 'event', d: 1300 }, { k: 'p', a: 'ok', d: 3200 },
    { k: 'panel', v: null, d: 600 },

    // Sau khảo sát, qua Zalo: 3 tin (bản vẽ 3D + báo giá; mẫu ốp mới; ưu đãi xong trước Tết)
    { k: 'cap', e: 'Chăm sóc sau khảo sát', t: 'Tối hôm khảo sát: gửi bản vẽ 3D và báo giá', s: 'Tin gửi qua Zalo OA của xưởng' },
    { k: 'zalo', gio: '19:30', ngay: 'T4 16/12/2026', chip: 'Sau buổi khảo sát', d: 1500 },
    { k: 'zns', zns: { img: 'tran-den', sao: false, tieuDe: 'Bản vẽ 3D và báo giá cho nhà anh Quang',
        noiDung: 'Mộc Lam gửi anh phương án theo số đo sáng nay:',
        dong: ['**Phòng khách 41m²** · trần xoan giật cấp, đèn hắt khe', '**Phòng thờ 17m²** · trần phẳng, ô hoa văn giữa', 'Tạm tính 58m²: **35,4 triệu**, anh duyệt bản vẽ rồi mới làm'],
        nut: 'Xem bản vẽ 3D' }, d: 5000 },
    { k: 'cap', e: 'Mẫu ốp mới', t: '3 ngày sau: gửi mẫu ốp tường hợp trần khách chọn', s: 'Khách không cần trả lời' },
    { k: 'zstamp', gio: '10:00', ngay: 'T7 19/12/2026', chip: '3 ngày sau', d: 800 },
    { k: 'zns', zns: { banner: ['phong-khach', 'van-go', 'tran-nan-2', 'tran-mai'], nhan: 'MẪU ỐP MỚI', mau: '#F97316',
        tieuDe: 'Mẫu ốp tường gỗ xoan đồng bộ với trần',
        noiDung: 'Cùng tông gỗ xoan với trần phòng khách anh chọn, ốp sau sofa nhìn liền mạch. Anh muốn xem tận tay, anh Lâm mang mẫu qua nha.',
        nut: 'Xem mẫu ốp' }, d: 4600 },
    { k: 'cap', e: 'Ưu đãi trước Tết', t: 'Gửi ưu đãi đúng phương án khách đã xem', s: 'Kéo khách quay lại ký hợp đồng' },
    { k: 'zstamp', gio: '19:30', ngay: 'T2 28/12/2026', chip: 'Ưu đãi trước Tết', d: 800 },
    { k: 'zns', zns: { banner: ['tran-nan', 'tran-den', 'tran-bat-giac', 'lap-dat'], nhan: 'XONG TRƯỚC TẾT', mau: '#92400E',
        tieuDe: 'Ký trong tháng 12, bàn giao trước Tết',
        noiDung: 'Khách ký hợp đồng trước 31/12/2026 được **tặng bộ đèn hắt khe** cho phòng khách và **ưu tiên lịch thi công** để xong trước Tết Đinh Mùi.',
        nut: 'Xem ưu đãi' }, d: 4800 },

    { k: 'tongket', d: 8500 },
    { k: 'outro', d: 5200 },
  ],
  // Slide tổng kết cuối video: lấy từ deck.chotLai của bài 1 (cột 3 là "Bám đuổi", 5 tin trong 7 ngày)
  tongKet: { tieuDe: 'Quy trình Preny AI giúp', em: 'tăng tỷ lệ hẹn khảo sát', cot: [
    { ten: 'Khách hàng', icon: 'users', dong: ['Data thô', 'Sự kiện', 'Ads', 'Giới thiệu', 'Tự tìm đến'] },
    { ten: 'AI Chatbot', icon: 'bot', dong: ['Phản hồi nhanh tức thì', 'Hỏi lần lượt từng thông tin', 'Không chốt giá cuối trong chat', 'Lấy SĐT, hẹn khảo sát'] },
    { ten: 'Bám đuổi', icon: 'heart', dong: ['Gửi 5 tin nhắn trong 7 ngày: công trình thật, chủ nhà đã làm, quy trình, mẫu trần'] },
    { ten: 'Khảo sát', icon: 'calendar', dong: ['Kỹ thuật đo trần tận nhà, mang mẫu gỗ', 'Bản vẽ 3D, báo giá, ký hợp đồng'] },
    { ten: 'Giới thiệu', icon: 'refresh', dong: ['Gửi mẫu ốp mới, ưu đãi khách giới thiệu người quen qua FB và Zalo'] },
  ] },
  panels: {
    tag: { av: 'VQ', ten: 'Nguyễn Văn Quang', sub: 'Messenger · từ quảng cáo Trần gỗ xoan',
      nhom: [['Thẻ từ hashtag bài quảng cáo', [['#trangoxoan', 'qt hot'], ['#thicongtrango', 'qt hot'], ['#khaosatmienphi', 'ng']]],
             ['Thẻ từ cuộc chat', [['#baogia', 'ht'], ['#GiatCap', 'qt']]]],
      im: 'Khách im từ 20:09, chưa để lại SĐT',
      rule: { lb: 'Bám đuổi theo thẻ #trangoxoan', tieuDe: 'Bám đuổi bằng 5 tin ngắn',
              dong: [['15 phút', 'Ảnh công trình trần phòng khách'], ['1 ngày', 'Chủ nhà cũng sợ cong vênh'], ['1 ngày', 'Quy trình: đo, vẽ 3D, bảo hành'],
                     ['1 ngày', 'Mẫu trần phòng thờ ô hoa văn'], ['2 ngày', 'Mời giữ lịch khảo sát T4']] },
      reply: 'Khách hẹn khảo sát T4 · dừng bám đuổi' },
    sale: { tieuDe: 'Báo khách mới cho Kỹ thuật', ntTieuDe: 'Khách mới vừa để lại SĐT', khNhan: 'Khách hàng · Số điện thoại', lichNhan: 'Lịch khảo sát',
      nguon: 'Quảng cáo Trần gỗ xoan → Messenger', ten: 'Nguyễn Văn Quang', sdt: '0915 382 640',
      nhuCau: 'Nhà 2 tầng, phòng khách ~40m² giật cấp + phòng thờ ~18m², xong trước Tết', lich: 'Khảo sát · 08:00 Thứ Tư 16/12 · tại nhà, Hà Tĩnh',
      the: [['#trangoxoan', 'qt'], ['#GiatCap', 'qt'], ['Đã cho SĐT', 'ok']],
      sale: { av: 'AL', ten: 'Anh Lâm · Kỹ thuật khảo sát', sub: 'Đang trực · nhận khách tự động' }, ok: 'Anh Lâm đã nhận khách, gọi xác nhận ngay' },
    capi: { tieuDe: 'Gửi khách tiềm năng cho Facebook', event: 'Lead', nhan: 'SỰ KIỆN KHÁCH TIỀM NĂNG', giaTri: 'Có SĐT', pk: 'Lead · khách để lại SĐT',
      dong: [['Khách', 'Nguyễn Văn Quang · đã để lại SĐT'], ['Nguồn khách', 'Quảng cáo Trần gỗ xoan → Messenger'], ['Nhu cầu', 'Khảo sát trần gỗ, ~58m²'], ['Event ID', 'ML1412-LEAD (chống trùng)']],
      ok: 'Facebook đã nhận sự kiện Lead', khong: 'Không gửi Purchase khi khách chưa ký hợp đồng.' },
  },
};
