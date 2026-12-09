/* Bài 2 (video demo ngang tự chạy): ĐỒ CÂU CÁ (phụ kiện câu cá, 8 fanpage cùng chạy quảng cáo), nhóm thương mại điện tử.
   Làm 09/12/2026 theo đồng nghiệp: "bán phụ kiện đánh bắt cá 8 page fanpage đang chạy QC ... TMĐT".
   Trang Facebook khách gửi không xem được khi chưa đăng nhập: sản phẩm, giá là minh họa (khớp bài 1 demo/kich-ban/do-cau-ca-tc.js).
   - 1 cảnh duy nhất: bài quảng cáo combo cần câu máy 2m7, 2 khách bình luận (giá bộ cần, có cần dài hơn cho hồ dịch vụ không)
     → trả lời cả 2 "Mình check ib shop nha" → AI nhắn inbox trước: báo giá 2 combo, gửi đúng ảnh quảng cáo, hỏi lấy mấy bộ
     → khách hỏi câu sông được không, máy kim loại không → AI nói ngắn theo dữ liệu shop → khách lấy combo 2 bộ
     → AI xin SĐT + địa chỉ → khách im → gắn thẻ → bám đuổi 3 tin 15 phút, 3 tiếng, 20 tiếng → khách gửi SĐT + địa chỉ
     → SĐT thiếu số, AI hỏi lại → tóm tắt đơn → Purchase lên Facebook → đơn tự động, nhân viên xác nhận → cảm ơn + 5 sản phẩm giảm giá
     → Zalo: hỏi thăm + cách giữ máy câu, bán chạy, mồi mới mùa lạnh → tổng kết → logo.
   - Theo quy tắc 25/11/2026: AI chỉ báo giá, gửi ảnh, hỏi số lượng, xin SĐT + địa chỉ; không check khách cũ/mới, không tự tính số lượng.
   - Không tin cập nhật vận chuyển. Tên shop (Đồ Câu Bến Sông), khách, SĐT, địa chỉ: minh họa. Ảnh Unsplash, dùng chung với bài 1. */
window.VN_KB = {
  ten: 'Đồ câu cá video ngang',
  ketSub: 'Để AI trả lời 8 fanpage, báo giá và chốt đơn đồ câu cho shop của bạn',
  shop: { ten: 'Đồ Câu Bến Sông', av: 'BS', mau: '#0F766E', sub: 'Thường trả lời ngay' },
  anh: {
    'can-may': '../assets/img/u/1535036997436-f088d7774803_800x800.jpg',
    'can-tay': '../assets/img/u/1587160983560-f4be529c55e0_800x800.jpg',
    'hoang-hon': '../assets/img/u/1541742425281-c1d3fc8aff96_800x800.jpg',
    'may-cau': '../assets/img/u/1532985686121-69cd16c17471_800x800.jpg',
    'may-dat': '../assets/img/u/1598089881449-684399a0a6e4_800x800.jpg',
    'may-tim': '../assets/img/u/1619217858565-652367aee135_800x800.jpg',
    'moi-gia': '../assets/img/u/1762110749192-8d936cf59911_800x800.jpg',
    'moi-vang': '../assets/img/u/1762110745505-68a0a9a10d68_800x800.jpg',
    'moi-cam': '../assets/img/u/1762110751033-882a1ecc63ea_800x800.jpg',
    'moi-thia': '../assets/img/u/1570353825353-5daea21cdc4d_800x800.jpg',
    'moi-tay': '../assets/img/u/1604417429445-2ef33ea36574_800x800.jpg',
    'hop-phao': '../assets/img/u/1783464553837-c6829805772d_800x800.jpg',
    'cau-ho': '../assets/img/u/1609859682240-6860cf3d99d5_800x800.jpg',
    'cau-ben': '../assets/img/u/1589741674970-8419ffa35099_800x800.jpg',
    'cau-rung': '../assets/img/u/1633017042064-9efa46ff8135_800x800.jpg',
  },
  beats: [
    { k: 'intro', d: 4200 },

    /* ================= BÌNH LUẬN QUẢNG CÁO → INBOX (cảnh duy nhất) ================= */
    { k: 'canh', nhan: 'Bình luận quảng cáo → Inbox', gio: '15:20' },
    { k: 'ad', ad: {
        img: 'can-may', nhan: 'MESSENGER', tieuDe: 'Combo cần câu máy 2m7 carbon', nut: 'Gửi tin nhắn',
        text: 'COMBO CẦN CÂU MÁY 2M7 CARBON 🎣 Cần + máy kim loại + dây + hộp phao, lưỡi, chì + 5 mồi giả. 1 bộ 299K, 2 bộ 550K, miễn phí ship toàn quốc, nhận hàng kiểm tra. #cancau #caumay #docauca',
      }, d: 1500 },
    { k: 'cap', e: '8 fanpage, 1 chỗ trả lời', t: 'Shop chạy quảng cáo trên 8 fanpage', s: 'Bình luận, tin nhắn của cả 8 trang về chung Preny' },
    { k: 'cmt', i: 0, ten: 'Văn Hải', av: 'VH', text: 'Bộ cần này giá sao shop?' },
    { k: 'cmt', i: 1, ten: 'Đức Long', av: 'ĐL', text: 'Có cần dài hơn để câu hồ dịch vụ ko shop?' },
    { k: 'cap', e: 'Trả lời cả 2 bình luận', t: 'Trả lời ngắn gọn, mời khách vào inbox', s: 'Báo giá chi tiết trong tin nhắn riêng' },
    { k: 'rep', i: 0, text: 'Mình check ib shop nha 💬' },
    { k: 'rep', i: 1, text: 'Mình check ib shop nha 💬' },
    { k: 'ms', ref: { loai: 'cmt', img: 'can-may', dong1: 'Bạn đã bình luận về quảng cáo của Đồ Câu Bến Sông', dong2: '"Bộ cần này giá sao shop?"' }, gio: '15:21' },
    { k: 'cap', e: 'AI nhắn trước', t: 'Inbox trước: báo giá, gửi đúng ảnh quảng cáo', s: 'Rồi hỏi khách lấy mấy bộ' },
    { k: 'ai', text: 'Dạ chào anh Hải, combo cần câu máy 2m7 carbon bên em có 2 loại: **1 bộ 299.000đ**, **2 bộ 550.000đ**, miễn phí ship toàn quốc ạ.' },
    { k: 'ai', img: 'can-may' },
    { k: 'ai', text: 'Anh muốn lấy **mấy bộ** ạ?' },
    { k: 'cap', e: 'Khách hỏi thêm', t: 'Khách hỏi câu sông được không, máy loại gì', s: 'AI trả lời đúng thông tin shop cung cấp' },
    { k: 'kh', text: 'câu sông đc ko e? máy kim loại hay nhựa' },
    { k: 'ai', text: 'Dạ cần carbon 2m7, **máy kim loại**, câu sông, câu hồ ven bờ đều được ạ. Anh nhận hàng **kiểm tra** rồi mới trả tiền, máy câu **bảo hành 6 tháng** ạ.' },
    { k: 'cap', e: 'Khách chọn combo', t: 'Khách tự nói lấy mấy bộ', s: 'AI ghi đúng combo khách đặt' },
    { k: 'kh', text: 'vậy lấy 2 bộ, cho thằng con 1 bộ' },
    { k: 'cap', e: 'Xin thông tin lên đơn', t: 'Có combo: AI xin SĐT, địa chỉ' },
    { k: 'ai', text: 'Dạ em ghi **combo 2 bộ cần câu máy 2m7**, **550.000đ**, miễn phí ship ạ. Anh gửi em **SĐT và địa chỉ** để em lên đơn nha.' },

    // Khách im sau khi được xin SĐT, địa chỉ → màn hình phụ: gắn thẻ (3 hashtag quảng cáo + thẻ từ cuộc chat), bám đuổi 3 tin
    { k: 'seen', d: 1200 },
    { k: 'cap', e: 'Khách im', t: 'Chưa gửi SĐT: Preny tự gắn thẻ khách', s: 'Hashtag của bài quảng cáo thành thẻ của khách' },
    { k: 'panel', v: 'tag', d: 900 },
    { k: 'p', a: 'tag1', d: 450 }, { k: 'p', a: 'tag2', d: 450 }, { k: 'p', a: 'tag3', d: 750 }, { k: 'p', a: 'tag4', d: 650 }, { k: 'p', a: 'tag5', d: 900 },
    { k: 'p', a: 'im', d: 1300 },
    { k: 'p', a: 'rule', d: 2600 },
    { k: 'cap', e: 'Bám đuổi theo thẻ', t: '3 tin ngắn: 15 phút, 3 tiếng, 20 tiếng', s: 'Chỉ nói về đúng combo khách đã chọn' },
    { k: 'time', nhan: '15 phút sau', gio: '15:38', ngay: 'T4 09/12/2026', d: 700 },
    { k: 'ai', text: 'Anh Hải ơi, em giữ cho anh **combo 2 bộ cần câu máy 2m7** rồi ạ. Anh gửi em SĐT, địa chỉ để em đóng hàng gửi anh luôn nha 🎣' },
    { k: 'p', a: 'r1', d: 900 },
    { k: 'time', nhan: '3 tiếng sau', gio: '18:23', ngay: 'T4 09/12/2026', d: 700 },
    { k: 'ai', text: 'Em gửi anh ảnh khách đi câu bằng đúng bộ 2m7 cuối tuần rồi nha 🎣 Mỗi bộ có sẵn hộp phao, lưỡi, chì và 5 mồi giả, mở ra là câu được.' },
    { k: 'ai', imgs: ['cau-ho', 'hop-phao', 'moi-cam'] },
    { k: 'p', a: 'r2', d: 900 },
    { k: 'time', nhan: '20 tiếng sau', gio: '11:23', ngay: 'T5 10/12/2026', d: 700 },
    { k: 'ai', text: 'Anh chỉ cần gửi **SĐT và địa chỉ** trước 12h là em gửi hàng trong hôm nay ạ. Anh nhận hàng **kiểm tra** rồi mới trả tiền nha 🎁' },
    { k: 'p', a: 'r3', d: 1000 },
    { k: 'cap', e: 'Khách quay lại', t: 'Sau tin thứ 3, khách gửi SĐT, địa chỉ', s: 'AI kiểm tra thông tin trước khi lên đơn' },
    { k: 'kh', text: 'Hải 097821543, 45 trần phú p nam định ninh bình' },
    { k: 'p', a: 'reply', d: 1600 },
    { k: 'panel', v: null, d: 500 },
    { k: 'cap', e: 'Kiểm tra dữ liệu', t: 'SĐT thiếu 1 số: AI hỏi lại trước khi lên đơn' },
    { k: 'ai', text: 'Dạ SĐT anh gửi mới có **9 số**, anh kiểm tra lại giúp em để shipper gọi được nha 😊' },
    { k: 'kh', text: 'à 0978215436 e' },
    { k: 'cap', e: 'Chốt đơn', t: 'Tự tổng hợp đơn: sản phẩm, SĐT, địa chỉ' },
    { k: 'ai', text: 'Dạ anh kiểm tra lại đơn giúp em nha:\n– Combo 2 bộ cần câu máy 2m7 carbon\n– Tổng: **550.000đ** (miễn phí ship)\n– Nhận hàng kiểm tra rồi mới trả tiền\n– Người nhận: Hải · 0978215436\n– 45 Trần Phú, P. Nam Định, Ninh Bình\nAnh xác nhận giúp em đơn này nha.', nut: 'Quản lý đơn hàng', d: 3400 },
    { k: 'cap', e: 'Xong', t: 'Khách chỉ cần nói "Ok e"' },
    { k: 'kh', text: 'Ok e' },
    { k: 'ai', text: 'Dạ em lên đơn, gửi hàng cho anh trong hôm nay nha 🎣', d: 1300 },

    // Chốt đơn → màn hình phụ: gửi đơn hàng cho Facebook → đơn tự động → nhân viên xác nhận
    { k: 'cap', e: 'Gửi đơn về Facebook', t: 'Sự kiện mua hàng gửi ngay lên Facebook', s: 'Quảng cáo của cả 8 fanpage tối ưu theo đơn thật' },
    { k: 'panel', v: 'capi', d: 900 },
    { k: 'p', a: 'flow', d: 1500 }, { k: 'p', a: 'event', d: 1300 }, { k: 'p', a: 'ok', d: 2200 },
    { k: 'cap', e: 'Đơn hàng tự động', t: 'Đơn tự lên trên Preny. Shop chỉ việc đóng hàng.' },
    { k: 'panel', v: 'don', d: 900 },
    { k: 'p', a: 'f1', d: 550 }, { k: 'p', a: 'f2', d: 550 }, { k: 'p', a: 'f3', d: 550 }, { k: 'p', a: 'f4', d: 550 },
    { k: 'p', a: 'cho', d: 900 },
    { k: 'cap', e: 'Nhân viên xác nhận', t: 'Báo nhân viên: bấm 1 lần là đơn lên', s: 'Người thật kiểm tra lại trước khi gửi' },
    { k: 'p', a: 'nv', d: 1700 }, { k: 'p', a: 'bam', d: 1100 },
    { k: 'p', a: 'xn', d: 3000 },
    { k: 'panel', v: null, d: 500 },

    // Mua xong: tin cảm ơn kèm 5 sản phẩm đang giảm giá
    { k: 'cap', e: 'Bán thêm sau mua', t: 'Cảm ơn khách, gửi kèm 5 sản phẩm đang giảm giá', s: 'Khách bấm "Mua ngay" ngay trong Messenger' },
    { k: 'ai', text: 'Dạ cảm ơn anh Hải nha 🎣 Đơn đã được xác nhận, shop gửi hàng trong hôm nay. Bên em đang giảm giá mấy món khách hay lấy kèm, anh xem thử nha:' },
    { k: 'car', sp: [
        { img: 'moi-cam', ten: 'Hộp mồi giả 10 con', gia: '135.000đ', cu: '150.000đ', giam: '-10%' },
        { img: 'hop-phao', ten: 'Hộp phao, lưỡi, chì', gia: '81.000đ', cu: '90.000đ', giam: '-10%' },
        { img: 'may-tim', ten: 'Máy câu kim loại dự phòng', gia: '225.000đ', cu: '250.000đ', giam: '-10%' },
        { img: 'cau-ben', ten: 'Cần câu 3m6 carbon', gia: '180.000đ', cu: '200.000đ', giam: '-10%' },
        { img: 'moi-thia', ten: 'Bộ 5 mồi thìa bạc', gia: '45.000đ', cu: '50.000đ', giam: '-10%' },
      ], d: 5200 },

    // Chăm sóc sau bán qua Zalo
    { k: 'zalo', gio: '19:30', ngay: 'T2 14/12/2026', chip: '2 ngày sau khi nhận · khách đã đi câu thử', d: 1500 },
    { k: 'cap', e: 'Chăm sóc sau bán qua Zalo', t: 'Khách nhận hàng: AI hỏi đi câu thử thấy sao', s: 'Dặn cách giữ máy câu, xin đánh giá trong tin Zalo OA' },
    { k: 'zns', zns: {
        img: 'cau-rung', tieuDe: 'Anh Hải ơi, bộ cần câu có vừa tay không ạ?',
        noiDung: 'Đồ Câu Bến Sông cảm ơn anh đã nhận đơn **#BS26130** (combo 2 bộ). Câu xong anh rửa máy bằng nước ngọt, lau khô, tra chút dầu là máy quay êm lâu ạ!',
        nut: 'Đánh giá sản phẩm',
      }, d: 4200 },
    { k: 'cap', e: 'ZBS · Sản phẩm bán chạy', t: '1 tuần sau: gửi sản phẩm bán chạy qua Zalo', s: 'Khách không cần trả lời' },
    { k: 'zstamp', gio: '19:30', ngay: 'T2 21/12/2026', chip: '1 tuần sau', d: 800 },
    { k: 'zns', zns: {
        banner: ['moi-cam', 'may-cau', 'hop-phao', 'moi-gia'], nhan: 'TOP BÁN CHẠY TUẦN NÀY', mau: '#F97316',
        tieuDe: '🔥 Top bán chạy tuần này tại Đồ Câu Bến Sông',
        noiDung: '**Hộp mồi giả 10 con**, **máy câu kim loại** và **hộp phao, lưỡi, chì** đang được anh em chọn nhiều nhất tuần qua.',
        nut: 'Xem ngay',
      }, d: 4600 },
    { k: 'cap', e: 'ZBS · Mồi mới mùa lạnh', t: '1 tuần sau nữa: gửi mồi mới cho mùa câu lạnh', s: 'Kéo khách quay lại mua tiếp, không cần khách nhắn' },
    { k: 'zstamp', gio: '19:30', ngay: 'T2 28/12/2026', chip: '1 tuần sau', d: 800 },
    { k: 'zns', zns: {
        banner: ['moi-vang', 'moi-tay', 'moi-thia', 'hoang-hon'], nhan: 'MỒI MỚI VỀ',
        tieuDe: 'Mồi giả mới cho mùa câu lạnh',
        noiDung: 'Mồi lặn chậm, cá ăn mồi kém vẫn bắt. Khách cũ đặt trước giảm **10%**, áp dụng đến hết 15/01/2027.',
        nut: 'Xem mồi mới',
      }, d: 4800 },

    { k: 'tongket', d: 8500 },
    { k: 'outro', d: 5200 },
  ],
  // Slide tổng kết cuối video (theo slide "Chốt lại 5 ô" nhóm thương mại điện tử; bám đuổi = 5 tin trong 7 ngày)
  tongKet: { tieuDe: 'Quy trình Preny AI giúp', em: 'tăng tỷ lệ chốt đơn', cot: [
    { ten: 'Khách hàng', icon: 'users', dong: ['Data thô', 'Sự kiện', 'Ads', 'Giới thiệu', 'Tự tìm đến'] },
    { ten: 'AI Chatbot', icon: 'bot', dong: ['Phản hồi nhanh tức thì', 'Kêu gọi khách hàng mua hàng', 'Lấy thông tin và chốt đơn'] },
    { ten: 'Bám đuổi', icon: 'bell', dong: ['Gửi 5 tin nhắn trong 7 ngày để bám đuổi khách hàng'] },
    { ten: 'Chốt đơn', icon: 'check', dong: ['Lên đơn', 'Gửi sự kiện mua hàng lên Facebook'] },
    { ten: 'Mua lại', icon: 'refresh', dong: ['Tự động gửi 1 tin nhắn mỗi tuần qua FB và Zalo', 'Sản phẩm bán chạy, giảm giá, sản phẩm mới'] },
  ] },
  panels: {
    tag: { av: 'VH', ten: 'Trần Văn Hải', sub: 'Messenger · fanpage số 3 · bình luận quảng cáo Combo cần câu máy',
      nhom: [['Thẻ từ hashtag bài quảng cáo', [['#cancau', 'qt hot'], ['#caumay', 'qt hot'], ['#docauca', 'ng']]],
             ['Thẻ từ cuộc chat', [['#baogia', 'ht'], ['#Combo2Bo', 'qt']]]],
      im: 'Khách im từ 15:23, sau khi được xin SĐT, địa chỉ',
      rule: { lb: 'Bám đuổi theo thẻ #cancau', tieuDe: '3 tin ngắn về đúng combo khách đã chọn',
              dong: [['15 phút', 'Đã giữ combo 2 bộ cho khách'], ['3 tiếng', 'Gửi ảnh khách đi câu thật'], ['20 tiếng', 'Gửi SĐT trước 12h, giao trong ngày']] },
      reply: 'Khách gửi SĐT, địa chỉ · dừng bám đuổi' },
    capi: { tieuDe: 'Gửi đơn hàng cho Facebook', event: 'Purchase', nhan: 'SỰ KIỆN MUA HÀNG', giaTri: '550.000đ', pk: 'Purchase · 550.000đ',
      dong: [['Đơn hàng', '#BS26130 · combo 2 bộ cần câu máy'], ['Nguồn khách', 'Fanpage số 3 · bình luận quảng cáo → Messenger'], ['Giá trị', '550.000 VND'], ['Event ID', 'BS26130-PURCHASE (chống trùng)']],
      ok: 'Facebook đã nhận sự kiện mua hàng' },
  },
  donHang: {
    ma: '#BS26130', sp: 'Combo cần câu máy 2m7 carbon', bien: 'Combo 2 bộ · x1 · nhận hàng kiểm tra', img: 'can-may', gia: '550.000đ',
    nv: { ten: 'Nhân viên Tú', av: 'NT' },
    ten: 'Trần Văn Hải', sdt: '0978215436', dc: '45 Trần Phú, P. Nam Định, Ninh Bình', gio: '11:36 · 10/12/2026',
  },
};
