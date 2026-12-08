/* Kịch bản video demo NGANG 16:9: GHẾ MASSAGE (nhóm cân nhắc nhiều), làm 08/12/2026 theo đồng nghiệp:
   "Lĩnh vực ghế Massage có fanpage, chạy quảng cáo, cần AI hỗ trợ tư vấn khách hàng, tư vấn ghế và xin sđt mời khách lên showroom để trải nghiệm".
   Mạch cnn (mẫu showroom xe hơi): 1 cảnh, không có bình luận, chỉ 1 mẫu ghế (ghế massage toàn thân 4D) từ đầu tới cuối.
   Mạch: logo → quảng cáo → khách bấm "Gửi tin nhắn", hỏi giá → AI báo giá + gửi đúng ảnh quảng cáo → hỏi mua cho mình hay biếu bố mẹ
   → chị Trang mua cho bố mẹ, bố hay mỏi lưng, mẹ bị thoát vị đĩa đệm, hỏi ngồi được không, trả góp được không
   → AI không hứa chữa bệnh, khuyên hỏi bác sĩ, không tự tính trả góp, mời cả nhà lên showroom ngồi thử, xin tên + SĐT
   → khách im → gắn thẻ + bám đuổi 5 tin → khách hẹn đưa bố mẹ lên ngồi thử → xin SĐT → gửi địa chỉ showroom + Google Maps
   → báo chuyên viên → gửi Lead lên Facebook → Zalo 3 tin → tổng kết → logo.
   Không lên đơn online: khách ngồi thử tại showroom rồi chuyên viên mới chốt. Không có tin nhắc trước giờ hẹn.
   Không dùng tên hãng ghế thật; showroom, giá, khách, SĐT, địa chỉ, ưu đãi là dữ liệu minh họa.
   Ảnh: Unsplash (ảnh thật). 2 ảnh ghế nâu đã xóa chữ hãng in chìm trên tựa đầu và tờ giá treo tường. */
window.VN_KB = {
  ten: 'Ghế massage video ngang',
  ketSub: 'Để AI tư vấn ghế và mời khách lên showroom ngồi thử',
  shop: { ten: 'Ghế Massage An Nhiên', av: 'AN', mau: '#9A3412', sub: 'Thường trả lời ngay' },
  anh: {
    'ghe': '../assets/img/u/1611769446317-3e7a467fb35e_800x800.jpg',          // ghế massage da nâu trong showroom (ảnh quảng cáo)
    'ghe-gan': '../assets/img/u/1611769446369-d2895c2fcc91_800x800.jpg',      // ghế nâu nhìn gần: con lăn, túi khí bắp chân
    'ghe-den': '../assets/img/u/1611769446316-c4b0ac90ed6d_800x800.jpg',      // ghế massage da đen nhỏ gọn
    'ngoi-thu': '../assets/img/u/1653840930195-883ed17af14c_800x800.jpg',     // người ngồi thư giãn trên ghế, đeo tai nghe
    'showroom': '../assets/img/u/1720802704358-d5128e061516_800x800.jpg',     // khách xem ghế trong showroom
    'tu-van': '../assets/img/u/1715635845783-a184542d95e5_800x800.jpg',       // chuyên viên chỉ bảng trên máy tính bảng cho khách
    'may-cam-tay': '../assets/img/u/1770653927355-2ba81c1522df_800x800.jpg',  // máy massage cầm tay trên vai
    'may-mat': '../assets/img/u/1713869782574-aa4cc08f4952_800x800.jpg',      // máy massage mắt
    'bo-me': '../assets/img/u/1758691031787-90867cb6fb2c_800x800.jpg',        // hai ông bà cười trên sofa
    'ong-ba-nha': '../assets/img/u/1658632302217-984d432b4d38_800x800.jpg',   // ông bà trong phòng khách
    'ong-dien-thoai': '../assets/img/u/1758691030887-cd65ed177034_800x800.jpg', // ông cầm cốc trà xem điện thoại
    'qua-tang': '../assets/img/u/1758686254535-6dcf0990c5b4_800x800.jpg',     // tặng quà cho bà
    'ba-cuoi': '../assets/img/u/1758686254563-5c5ab338c8b9_800x800.jpg',      // bà cười trong phòng khách
  },
  beats: [
    { k: 'intro', d: 4200 },

    /* ================= QUẢNG CÁO → MESSENGER (1 cảnh, không có bình luận, chỉ 1 mẫu ghế) ================= */
    { k: 'canh', nhan: 'Khách từ quảng cáo → Messenger', gio: '14:46' },
    { k: 'ad', ad: {
        img: 'ghe', nhan: 'MESSENGER', tieuDe: 'Ghế massage toàn thân 4D · Trải nghiệm miễn phí tại showroom', nut: 'Gửi tin nhắn',
        text: 'GHẾ MASSAGE TOÀN THÂN 4D 💆 Ray dài ôm từ cổ tới đùi, túi khí bắp chân, sưởi ấm lưng. Giá từ 39.900.000đ. Mời cả nhà ghé showroom Cầu Giấy ngồi thử miễn phí 30 phút, giao lắp tận nhà. #ghemassage #ghemassage4d #trainghiemmienphi',
      }, d: 1500 },
    { k: 'cap', e: 'Quảng cáo Facebook', t: 'Khách bấm "Gửi tin nhắn" từ quảng cáo', s: 'Hỏi gì, AI trả lời ngay lập tức' },
    { k: 'tap', d: 1100 },
    { k: 'ms', ref: { loai: 'ad', img: 'ghe', dong1: 'Trang Nguyễn đã trả lời một quảng cáo', dong2: 'Ghế massage toàn thân 4D · Trải nghiệm miễn phí tại showroom' }, gio: '14:47', d: 900 },
    { k: 'kh', text: 'ghế này giá bn shop?' },
    { k: 'cap', e: 'Khách hỏi giá', t: 'AI gửi đúng ảnh trên quảng cáo kèm giá', s: 'Giá niêm yết, ngồi thử rồi mới chọn' },
    { k: 'ai', text: 'Dạ chào chị Trang, ghế massage toàn thân 4D bên em giá **từ 39.900.000đ** ạ.' },
    { k: 'ai', img: 'ghe' },
    { k: 'cap', e: 'Hỏi đúng nhu cầu', t: 'Hỏi mua cho mình dùng hay biếu bố mẹ', s: 'Để mời ngồi thử đúng người dùng ghế' },
    { k: 'ai', text: 'Chị mua ghế cho **mình dùng** hay **biếu bố mẹ** ạ?' },
    { k: 'kh', text: 'mua cho bố mẹ c. bố c 68t hay mỏi lưng, mẹ c bị thoát vị đĩa đệm thì ngồi đc ko e? có trả góp ko?' },
    { k: 'cap', e: 'Không hứa chữa bệnh', t: 'Khuyên hỏi bác sĩ, mời bố mẹ lên ngồi thử', s: 'Trả góp: chuyên viên làm theo hồ sơ' },
    { k: 'ai', text: 'Dạ ghế giúp **thư giãn, đỡ mỏi** sau ngày dài, em không dám hứa chữa đau lưng ạ. Cô bị **thoát vị đĩa đệm** thì chị hỏi ý kiến **bác sĩ** trước giúp em, khi ngồi thử chuyên viên để **lực nhẹ** cho cô nha.', d: 2800 },
    { k: 'ai', text: '**Trả góp** thì chuyên viên làm theo hồ sơ và thẻ chị chọn ạ. Ghế ngồi hằng ngày nên chị đưa **bố mẹ lên ngồi thử 30 phút** cho chắc. Showroom mở **8h–21h** cả cuối tuần, chị cho em xin **tên và SĐT** để giữ lịch nha 💆', d: 3200 },

    // Khách im → màn hình phụ: gắn thẻ (hashtag quảng cáo + thẻ từ cuộc chat), bám đuổi 5 tin
    { k: 'seen', d: 1200 },
    { k: 'cap', e: 'Khách im', t: 'Preny tự gắn thẻ mẫu ghế khách quan tâm', s: 'Hashtag của bài quảng cáo thành thẻ của khách' },
    { k: 'panel', v: 'tag', d: 900 },
    { k: 'p', a: 'tag1', d: 450 }, { k: 'p', a: 'tag2', d: 450 }, { k: 'p', a: 'tag3', d: 750 }, { k: 'p', a: 'tag4', d: 650 }, { k: 'p', a: 'tag5', d: 900 },
    { k: 'p', a: 'im', d: 1300 },
    { k: 'p', a: 'rule', d: 2600 },
    { k: 'cap', e: 'Bám đuổi 5 tin', t: '5 tin: 15 phút, rồi cách 1 ngày, 1 ngày, 1 ngày, 2 ngày', s: 'Ghế thật, feedback, chuẩn bị sẵn, quy trình, giữ lịch' },
    { k: 'time', nhan: '15 phút sau', gio: '15:04', ngay: 'T3 08/12/2026', d: 700 },
    { k: 'ai', text: 'Chị Trang ơi, em gửi chị vài hình **ghế thật** tại showroom: tựa lưng, con lăn và túi khí bắp chân nha 💆' },
    { k: 'ai', imgs: ['ghe-gan', 'ghe-den', 'ngoi-thu'] },
    { k: 'p', a: 'r1', d: 800 },
    { k: 'time', nhan: '1 ngày sau', gio: '15:04', ngay: 'T4 09/12/2026', d: 700 },
    { k: 'ai', text: 'Đây là chia sẻ của một chị khách vừa mua ghế biếu bố mẹ bên em ạ 💬' },
    { k: 'ai', review: { av: 'MH', ten: 'Minh Hằng', sub: 'đã đánh giá Ghế Massage An Nhiên', mau: '#F59E0B',
        text: 'Mình đưa bố mẹ lên ngồi thử 2 mẫu mới chọn, chuyên viên chỉnh lực nhẹ cho mẹ. Giao lắp tận nhà, hướng dẫn kỹ, giờ tối nào bố cũng ngồi 15 phút cho đỡ mỏi.',
        note: 'Cảm nhận tùy từng người' } },
    { k: 'p', a: 'r2', d: 800 },
    { k: 'time', nhan: '1 ngày sau', gio: '15:04', ngay: 'T5 10/12/2026', d: 700 },
    { k: 'ai', img: 'tu-van' },
    { k: 'ai', checks: { tieuDe: 'Khi chị đưa bố mẹ lên, bên em chuẩn bị sẵn ạ:', dong: [
        '**Phòng ngồi thử riêng**, có ghế chờ cho cả nhà', '**Chuyên viên** chỉnh lực, chọn chế độ hợp người lớn tuổi', '**Bảng trả góp** theo thẻ, ngân hàng chị chọn'] } },
    { k: 'p', a: 'r3', d: 800 },
    { k: 'time', nhan: '1 ngày sau', gio: '15:04', ngay: 'T6 11/12/2026', d: 700 },
    { k: 'ai', text: 'Ngồi thử chỉ mất khoảng **45 phút**: thử 2–3 mẫu → chọn lực hợp bố mẹ → tính chỗ đặt ghế trong nhà, chị ưng mới bàn tiếp ạ 😊' },
    { k: 'ai', img: 'showroom' },
    { k: 'p', a: 'r4', d: 800 },
    { k: 'time', nhan: '2 ngày sau', gio: '15:04', ngay: 'CN 13/12/2026', d: 700 },
    { k: 'ai', text: 'Thứ 7 tuần này showroom còn **3 khung giờ ngồi thử** buổi chiều. Chị muốn em giữ 1 khung cho bố mẹ mình không ạ?' },
    { k: 'p', a: 'r5', d: 1000 },
    { k: 'cap', e: 'Khách quay lại', t: 'Sau tin thứ 5, khách hẹn đưa bố mẹ lên', s: 'AI giữ lịch, xin SĐT ngay' },
    { k: 'kh', text: 'Chiều T7 c đưa bố mẹ qua ngồi thử, giữ giúp c nha' },
    { k: 'p', a: 'reply', d: 1600 },
    { k: 'panel', v: null, d: 500 },
    { k: 'ai', text: 'Dạ được ạ, em giữ lịch ngồi thử chiều **Thứ 7 19/12** cho chị. Chị cho em xin **tên và SĐT** để báo chuyên viên nha 💆' },
    { k: 'cap', e: 'Lấy SĐT', t: 'Khách để lại tên, SĐT, giờ ghé', s: 'Đây là lúc AI chốt: chuyển khách cho người thật' },
    { k: 'kh', text: 'Trang, 0912 458 307, tầm 3h c qua' },
    { k: 'ai', text: 'Dạ em đặt lịch cho chị Trang rồi ạ, **15h Thứ 7 19/12**. Chị chụp giúp em **góc phòng định đặt ghế** để chuyên viên tư vấn mẫu vừa chỗ luôn nha.', d: 2200 },
    { k: 'cap', e: 'Gửi địa chỉ showroom', t: 'AI gửi địa chỉ kèm Google Maps', s: 'Khách bấm là chỉ đường tới showroom' },
    { k: 'ai', map: { img: 'ghe-den', ten: 'Ghế Massage An Nhiên – Cầu Giấy', nhan: 'Ghế Massage An Nhiên', dc: '236 Cầu Giấy, Q. Cầu Giấy, Hà Nội' } },

    // Có SĐT → màn hình phụ: báo chuyên viên gọi ngay (không lên đơn) → gửi Lead lên Facebook
    { k: 'cap', e: 'Báo ngay cho showroom', t: 'Có SĐT: báo chuyên viên gọi ngay', s: 'Không lên đơn online: khách ngồi thử rồi mới chốt' },
    { k: 'panel', v: 'sale', d: 800 },
    { k: 'p', a: 's1', d: 700 }, { k: 'p', a: 's2', d: 500 }, { k: 'p', a: 's3', d: 500 }, { k: 'p', a: 's4', d: 600 },
    { k: 'p', a: 's5', d: 1600 }, { k: 'p', a: 's6', d: 2600 },
    { k: 'cap', e: 'Gửi Lead về Facebook', t: 'Khách để lại SĐT: gửi sự kiện Lead lên Facebook', s: 'Quảng cáo tìm thêm khách giống khách thật' },
    { k: 'panel', v: 'capi', d: 900 },
    { k: 'p', a: 'flow', d: 1500 }, { k: 'p', a: 'event', d: 1300 }, { k: 'p', a: 'ok', d: 3200 },
    { k: 'panel', v: null, d: 600 },

    // Sau khi mua ghế tại showroom, qua Zalo: 3 tin (hỏi thăm + lưu ý dùng ghế; mời bảo dưỡng tại nhà; ưu đãi khách quen mùa Vu Lan)
    { k: 'cap', e: 'Chăm sóc sau mua qua Zalo', t: 'Sau khi giao lắp: hỏi thăm, dặn cách dùng', s: 'Tin sau bán gửi qua Zalo OA của showroom' },
    { k: 'zalo', gio: '19:30', ngay: 'T2 28/12/2026', chip: 'Sau khi giao lắp ghế tại nhà', d: 1500 },
    { k: 'zns', zns: { img: 'ong-dien-thoai', sao: false, tieuDe: 'Chị Trang ơi, bố mẹ ngồi ghế ổn không ạ?',
        noiDung: 'An Nhiên gửi chị vài lưu ý cho bố mẹ nha:',
        dong: ['Mỗi lần ngồi **15–20 phút** là vừa', 'Người lớn tuổi nên chọn **lực nhẹ**', 'Không ngồi ngay sau khi **ăn no**'],
        nut: 'Nhắn chuyên viên' }, d: 5000 },
    { k: 'cap', e: 'Mời bảo dưỡng định kỳ', t: 'Tới mốc 6 tháng: mời bảo dưỡng tại nhà', s: 'Khách tự chọn ngày, kỹ thuật tới tận nơi' },
    { k: 'zstamp', gio: '10:00', ngay: 'T2 21/06/2027', chip: '6 tháng sau', d: 800 },
    { k: 'zns', zns: { img: 'ghe-gan', sao: false, tieuDe: 'Ghế của bố mẹ chị tới mốc bảo dưỡng 6 tháng ạ',
        noiDung: 'Kỹ thuật bên em tới tận nhà kiểm tra con lăn, túi khí, vệ sinh da ghế **miễn phí**. Chị bấm chọn ngày, em xếp lịch ạ 💆',
        nut: 'Đặt lịch bảo dưỡng' }, d: 4400 },
    { k: 'cap', e: 'Ưu đãi khách quen', t: 'Gửi ưu đãi quà biếu bố mẹ mùa Vu Lan', s: 'Khách không cần trả lời' },
    { k: 'zstamp', gio: '19:30', ngay: 'T7 07/08/2027', chip: 'Ưu đãi khách quen', d: 800 },
    { k: 'zns', zns: { banner: ['may-cam-tay', 'may-mat', 'qua-tang', 'ghe-den'], nhan: 'MÙA VU LAN · GIẢM 20%', mau: '#9A3412',
        tieuDe: 'Quà biếu bố mẹ cho khách quen',
        noiDung: 'Máy massage cầm tay, máy massage mắt giảm **20%** cho khách quen, giao tận nhà. Mã **ANNHIEN20**, dùng đến hết 31/08/2027.',
        nut: 'Xem ưu đãi' }, d: 4800 },

    { k: 'tongket', d: 8500 },
    { k: 'outro', d: 5200 },
  ],
  // Slide tổng kết cuối video: theo mẫu showroom xe hơi (cột 3 là "Bám đuổi", 5 tin trong 7 ngày)
  tongKet: { tieuDe: 'Quy trình Preny AI giúp', em: 'tăng tỷ lệ khách tới ngồi thử', cot: [
    { ten: 'Khách hàng', icon: 'users', dong: ['Data thô', 'Sự kiện', 'Ads', 'Giới thiệu', 'Tự tìm đến'] },
    { ten: 'AI Chatbot', icon: 'bot', dong: ['Phản hồi nhanh tức thì', 'Báo giá, gửi ảnh ghế thật', 'Không hứa chữa bệnh, mời ngồi thử', 'Lấy SĐT, giữ lịch cho khách'] },
    { ten: 'Bám đuổi', icon: 'heart', dong: ['Gửi 5 tin nhắn trong 7 ngày: ghế thật, khách thật, chuẩn bị sẵn, quy trình'] },
    { ten: 'Khách tới ngồi thử', icon: 'calendar', dong: ['Cả nhà ngồi thử, chọn lực hợp', 'Chuyên viên chốt ghế tại showroom'] },
    { ten: 'Mua lại', icon: 'refresh', dong: ['Mời bảo dưỡng định kỳ, gửi ưu đãi quà biếu qua FB và Zalo'] },
  ] },
  panels: {
    tag: { av: 'TT', ten: 'Nguyễn Thu Trang', sub: 'Messenger · từ quảng cáo ghế massage toàn thân 4D',
      nhom: [['Thẻ từ hashtag bài quảng cáo', [['#ghemassage', 'qt hot'], ['#ghemassage4d', 'qt hot'], ['#trainghiemmienphi', 'ng']]],
             ['Thẻ từ cuộc chat', [['#baogia', 'ht'], ['#MuaChoBoMe', 'qt']]]],
      im: 'Khách im từ 14:49, chưa để lại SĐT',
      rule: { lb: 'Bám đuổi theo thẻ #ghemassage4d', tieuDe: 'Bám đuổi bằng 5 tin ngắn',
              dong: [['15 phút', 'Ảnh ghế thật tại showroom'], ['1 ngày', 'Feedback khách biếu bố mẹ'], ['1 ngày', 'Phòng ngồi thử, chuyên viên, trả góp'],
                     ['1 ngày', 'Quy trình ngồi thử 45 phút'], ['2 ngày', 'Mời giữ khung giờ ngồi thử']] },
      reply: 'Khách hẹn ngồi thử · dừng bám đuổi' },
    sale: { tieuDe: 'Báo khách mới cho showroom', ntTieuDe: 'Khách mới vừa để lại SĐT', khNhan: 'Khách hàng · Số điện thoại', lichNhan: 'Hẹn ngồi thử',
      nguon: 'Quảng cáo ghế massage 4D → Messenger', ten: 'Nguyễn Thu Trang', sdt: '0912 458 307',
      nhuCau: 'Ghế massage 4D biếu bố mẹ: bố 68 tuổi hay mỏi lưng, mẹ thoát vị đĩa đệm (cần lực nhẹ), hỏi trả góp', lich: 'Showroom Cầu Giấy · 15:00 Thứ 7 19/12',
      the: [['#ghemassage4d', 'qt'], ['#MuaChoBoMe', 'qt'], ['Đã cho SĐT', 'ok']],
      sale: { av: 'CL', ten: 'Chị Linh · Chuyên viên tư vấn', sub: 'Đang trực · nhận khách tự động' }, ok: 'Chị Linh đã nhận khách, gọi xác nhận ngay' },
    capi: { tieuDe: 'Gửi khách tiềm năng cho Facebook', event: 'Lead', nhan: 'SỰ KIỆN KHÁCH TIỀM NĂNG', giaTri: 'Có SĐT', pk: 'Lead · khách để lại SĐT',
      dong: [['Khách', 'Nguyễn Thu Trang · đã để lại SĐT'], ['Nguồn khách', 'Quảng cáo ghế massage 4D → Messenger'], ['Nhu cầu', 'Đưa bố mẹ ngồi thử tại showroom'], ['Event ID', 'AN1912-LEAD (chống trùng)']],
      ok: 'Facebook đã nhận sự kiện Lead', khong: 'Không gửi Purchase khi khách chưa tới showroom mua ghế.' },
  },
};
