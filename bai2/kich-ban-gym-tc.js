/* Kịch bản video demo NGANG 16:9: PHÒNG GYM (nhóm cân nhắc nhiều), làm 04/12/2026 theo người dùng:
   "kịch bản cho gym, Cân nhắc, AI chatbot tư vấn gói tập, báo giá, khai thác mục tiêu tập luyện, thu thập SĐT,
   đặt lịch tập thử, bám đuổi khách chưa đăng ký, nhắc gia hạn thẻ hội viên trong zbs".
   Mạch cnn (mẫu boxing / spa đông y): 1 cảnh, không có bình luận, 1 khách từ đầu tới cuối.
   Mạch: logo → quảng cáo tập thử miễn phí → anh Quân bấm "Gửi tin nhắn", hỏi giá thẻ → AI báo giá thẻ 1/3/12 tháng + đúng ảnh quảng cáo
   → hỏi mục tiêu, đã tập chưa, rảnh giờ nào → 85kg, muốn giảm mỡ bụng, từng bỏ ngang, tan làm 18h, hỏi 1 tháng giảm 10kg được không
   → AI không hứa số kg, gợi ý gói PT kèm, mời tập thử miễn phí + đo chỉ số cơ thể, xin tên + SĐT → khách im
   → gắn thẻ + bám đuổi 5 tin (khách chưa đăng ký) → khách hẹn tập thử 18h30 thứ Năm 10/12 → xin SĐT → dặn trước buổi → địa chỉ + Maps
   → báo tư vấn viên gọi xác nhận → Lead lên Facebook (không gửi cân nặng, chỉ số cơ thể)
   → ZBS (Zalo) 3 tin: chào mừng hội viên + hạn thẻ, nhắc gia hạn 7 ngày trước hạn, ưu đãi gia hạn sớm → tổng kết → logo.
   Không hứa số kg, feedback có ghi "Kết quả tùy cơ địa…". Không có tin nhắc trước giờ tập thử. AI không tự đếm số buổi đã tập.
   Tên phòng tập, giá, khách, SĐT, địa chỉ, ưu đãi là dữ liệu minh họa. Ảnh: Unsplash (ảnh thật, không logo). */
window.VN_KB = {
  ten: 'Phòng gym video ngang',
  ketSub: 'Để AI tư vấn gói tập, mời khách tập thử và nhắc hội viên gia hạn thẻ',
  shop: { ten: 'Sức Bền Fitness', av: 'SB', mau: '#1D4ED8', sub: 'Thường trả lời ngay' },
  anh: {
    'quang-cao': '../assets/img/u/1648542036561-e1d66a5ae2b1_800x800.jpg',  // PT hướng dẫn hội viên tập tạ (ảnh quảng cáo)
    'pt-tablet': '../assets/img/u/1758875570137-8691b7c55033_800x800.jpg',  // PT xem lộ trình với hội viên trên máy tính bảng
    'pt-bung': '../assets/img/u/1758875569284-c57e79ef75e0_800x800.jpg',    // PT kèm hội viên tập bụng
    'pt-ta': '../assets/img/u/1758875569256-f37c438cac65_800x800.jpg',      // PT kèm hội viên tập tạ đòn
    'ta-don': '../assets/img/u/1745329532589-4f33352c4b10_800x800.jpg',     // hội viên nam tập tạ đơn
    'khu-ta': '../assets/img/u/1745329532608-bbda3b742e00_800x800.jpg',     // khu tạ đơn
    'phong-tap': '../assets/img/u/1689877020200-403d8542d95d_800x800.jpg',  // phòng tập nhiều máy
    'cardio': '../assets/img/u/1765728617805-b9f22d64e5b3_800x800.jpg',     // hàng máy cardio
    'phong-sang': '../assets/img/u/1767531309781-b61fe1edfe86_800x800.jpg', // phòng tập cửa kính, quầy lễ tân
    'may-chay': '../assets/img/u/1757924284732-4189190321cf_800x800.jpg',   // máy chạy cạnh cửa kính
    'ke-ta': '../assets/img/u/1597076537061-a6b58163aa45_800x800.jpg',      // kệ tạ đơn
    'dung-cu': '../assets/img/u/1771270786606-f5a0e57db762_800x800.jpg',    // dụng cụ treo tường
    'thuoc-day': '../assets/img/u/1523901839036-a3030662f220_800x800.jpg',  // thước dây
    'giay-ta': '../assets/img/u/1676312827534-21947df045ac_800x800.jpg',    // giày và tạ
    'khan-nuoc': '../assets/img/u/1638183130424-873c491cca1b_800x800.jpg',  // bình nước và khăn
    'nghi-nuoc': '../assets/img/u/1715333148718-b6221c8e0bfb_800x800.jpg',  // hội viên nghỉ uống nước
    'chay-bo': '../assets/img/u/1648995361141-30676a75fd27_800x800.jpg',    // chạy máy
    'lop-nhom': '../assets/img/u/1731325632701-90d4e869a98e_800x800.jpg',   // lớp nhóm tạ tay
    'lop-day': '../assets/img/u/1517130038641-a774d04afb3c_800x800.jpg',    // lớp nhóm dây kháng lực
    'lop-plank': '../assets/img/u/1731325632687-51e90609e700_800x800.jpg',  // lớp nhóm plank
  },
  beats: [
    { k: 'intro', d: 4200 },

    /* ================= QUẢNG CÁO → MESSENGER (1 cảnh, không có bình luận) ================= */
    { k: 'canh', nhan: 'Khách từ quảng cáo → Messenger', gio: '19:42' },
    { k: 'ad', ad: {
        img: 'quang-cao', nhan: 'MESSENGER', tieuDe: 'Tập thử miễn phí + đo chỉ số cơ thể', nut: 'Gửi tin nhắn',
        text: 'TAN LÀM LÀ TỚI, TẬP ĐÚNG MỤC TIÊU 💪 Phòng tập 1.200m², mở cửa 5h–22h. Buổi đầu PT kèm 1–1, đo chỉ số cơ thể miễn phí. Thẻ tháng chỉ từ 450.000đ. #gym #giammo #tapthu',
      }, d: 1500 },
    { k: 'cap', e: 'Quảng cáo Facebook', t: 'Khách bấm "Gửi tin nhắn" từ quảng cáo', s: 'Hỏi gì, AI trả lời ngay lập tức' },
    { k: 'tap', d: 1100 },
    { k: 'ms', ref: { loai: 'ad', img: 'quang-cao', dong1: 'Minh Quân đã trả lời một quảng cáo', dong2: 'Tập thử miễn phí + đo chỉ số cơ thể' }, gio: '19:43', d: 900 },
    { k: 'kh', text: 'thẻ tập gym bên mình bn 1 tháng vậy e' },
    { k: 'cap', e: 'Khách hỏi giá', t: 'AI gửi đúng ảnh trên quảng cáo kèm giá các gói', s: 'Thẻ 1 tháng, 3 tháng, 12 tháng' },
    { k: 'ai', text: 'Dạ chào anh Quân, thẻ tập bên em: **1 tháng 450.000đ**, **3 tháng 1.200.000đ**, **12 tháng 3.990.000đ**, tập không giới hạn từ **5h–22h** ạ.' },
    { k: 'ai', img: 'quang-cao' },
    { k: 'cap', e: 'Khai thác mục tiêu', t: 'Hỏi mục tiêu, đã tập chưa, rảnh giờ nào', s: 'Tư vấn đúng gói cho từng người' },
    { k: 'ai', text: 'Anh tập để **giảm mỡ, tăng cơ hay giữ sức khỏe** ạ? Anh **đã tập gym** bao giờ chưa, thường rảnh **khung giờ nào**? Em tư vấn gói hợp với anh nha 💪' },
    { k: 'kh', text: 'a 85kg cao 1m72, muốn giảm mỡ bụng. tập 2 lần rồi mà bỏ ngang vì ko biết tập gì. tan làm 6h. tập 1 tháng giảm đc 10kg ko e' },
    { k: 'cap', e: 'Không hứa số kg', t: 'AI không hứa giảm bao nhiêu kg', s: 'Gợi ý PT lên lộ trình, mời tập thử' },
    { k: 'ai', text: 'Dạ em **không dám hứa số kg** ạ, giảm được bao nhiêu còn tùy **cơ địa, ăn uống, ngủ nghỉ** của anh. Anh từng bỏ ngang vì chưa biết tập gì thì nên có **PT lên lộ trình giảm mỡ** ngay từ đầu ạ.', d: 3000 },
    { k: 'ai', text: 'Bên em có **gói PT kèm 12 buổi 3.600.000đ**, tập cùng thẻ 3 tháng. Anh qua **tập thử 1 buổi miễn phí**: đo chỉ số cơ thể, PT hướng dẫn 60 phút, khung **18h30** kịp sau giờ làm. Anh cho em xin **tên và SĐT** để giữ lịch nha 💪', d: 3200 },

    // Khách im → màn hình phụ: gắn thẻ (hashtag quảng cáo + thẻ từ cuộc chat), bám đuổi 5 tin
    { k: 'seen', d: 1200 },
    { k: 'cap', e: 'Khách im', t: 'Preny tự gắn thẻ mục tiêu khách quan tâm', s: 'Hashtag của bài quảng cáo thành thẻ của khách' },
    { k: 'panel', v: 'tag', d: 900 },
    { k: 'p', a: 'tag1', d: 450 }, { k: 'p', a: 'tag2', d: 450 }, { k: 'p', a: 'tag3', d: 750 }, { k: 'p', a: 'tag4', d: 650 }, { k: 'p', a: 'tag5', d: 900 },
    { k: 'p', a: 'im', d: 1300 },
    { k: 'p', a: 'rule', d: 2600 },
    { k: 'cap', e: 'Bám đuổi khách chưa đăng ký', t: '5 tin: 15 phút, rồi cách 1 ngày, 1 ngày, 1 ngày, 2 ngày', s: 'Phòng tập thật, buổi tập thử, hội viên kể, PT, giữ lịch' },
    { k: 'time', nhan: '15 phút sau', gio: '20:01', ngay: 'T6 04/12/2026', d: 700 },
    { k: 'ai', text: 'Anh Quân ơi, em gửi anh vài hình **phòng tập thật** bên em: khu máy, khu cardio, khu tạ nha 💪' },
    { k: 'ai', imgs: ['phong-tap', 'cardio', 'khu-ta'] },
    { k: 'p', a: 'r1', d: 800 },
    { k: 'time', nhan: '1 ngày sau', gio: '20:01', ngay: 'T7 05/12/2026', d: 700 },
    { k: 'ai', text: 'Buổi tập thử miễn phí gồm: **đo chỉ số cơ thể (mỡ, cơ) → PT hướng dẫn 60 phút → lên lộ trình giảm mỡ** cho anh mang về ạ. **Chưa cần mua thẻ** trước.' },
    { k: 'ai', img: 'pt-tablet' },
    { k: 'p', a: 'r2', d: 800 },
    { k: 'time', nhan: '1 ngày sau', gio: '20:01', ngay: 'CN 06/12/2026', d: 700 },
    { k: 'ai', text: 'Đây là chia sẻ của một anh hội viên cũng dân văn phòng như anh ạ 💬' },
    { k: 'ai', review: { av: 'TH', ten: 'Anh Thành Huy', sub: 'Hội viên thẻ 3 tháng + PT · Sức Bền', mau: '#F59E0B',
        text: 'Trước mình cũng tập bỏ ngang mấy lần. Ở đây PT lên lịch từng buổi, nhắc ăn uống, tan làm qua tập 1 tiếng là về. 3 tháng vòng bụng nhỏ hẳn, mặc áo sơ mi gọn hơn.',
        note: 'Kết quả tùy cơ địa và chế độ ăn mỗi người' } },
    { k: 'p', a: 'r3', d: 800 },
    { k: 'time', nhan: '1 ngày sau', gio: '20:01', ngay: 'T2 07/12/2026', d: 700 },
    { k: 'ai', img: 'pt-ta' },
    { k: 'ai', checks: { tieuDe: 'PT kèm anh ạ:', dong: [
        'PT có **chứng chỉ huấn luyện viên thể hình**, kinh nghiệm từ 3 năm', 'Hỏi **chấn thương, bệnh nền** trước buổi tập đầu', '**Đo lại chỉ số** mỗi tháng để chỉnh lộ trình'] } },
    { k: 'p', a: 'r4', d: 800 },
    { k: 'time', nhan: '2 ngày sau', gio: '20:01', ngay: 'T4 09/12/2026', d: 700 },
    { k: 'ai', text: 'Tuần này khung **18h30** tập thử còn **4 suất**. Anh muốn em giữ cho anh 1 suất không ạ?' },
    { k: 'p', a: 'r5', d: 1000 },
    { k: 'cap', e: 'Khách quay lại', t: 'Sau tin thứ 5, khách hẹn tập thử', s: 'AI giữ lịch, xin SĐT ngay' },
    { k: 'kh', text: 'tối mai 6h30 a qua tập thử đc ko e' },
    { k: 'p', a: 'reply', d: 1600 },
    { k: 'panel', v: null, d: 500 },
    { k: 'ai', text: 'Dạ được ạ, em giữ lịch **18h30 thứ Năm 10/12** cho anh. Anh cho em xin **tên và SĐT** để PT gọi xác nhận nha 💪' },
    { k: 'cap', e: 'Lấy SĐT', t: 'Khách để lại tên, SĐT', s: 'Đây là lúc AI chốt: chuyển khách cho người thật' },
    { k: 'kh', text: 'Hoàng Minh Quân, 0912 538 470' },
    { k: 'ai', text: 'Dạ em ghi rồi ạ: **18h30 thứ Năm 10/12**, tập thử + đo chỉ số cơ thể. Anh mang **giày thể thao, khăn**, ăn nhẹ trước **1–2 tiếng**, có chấn thương hay bệnh nền thì báo PT giúp em nha.', d: 2200 },
    { k: 'cap', e: 'Gửi địa chỉ phòng tập', t: 'AI gửi địa chỉ kèm Google Maps', s: 'Khách bấm là chỉ đường tới nơi' },
    { k: 'ai', map: { img: 'phong-sang', ten: 'Sức Bền Fitness – Quận 7', nhan: 'Sức Bền Fitness', dc: '145 Nguyễn Thị Thập, Phường Tân Phú, Quận 7, TP.HCM' } },

    // Có SĐT → màn hình phụ: báo tư vấn viên gọi xác nhận → gửi Lead lên Facebook
    { k: 'cap', e: 'Báo ngay cho tư vấn viên', t: 'Có SĐT: báo tư vấn hội viên gọi xác nhận ngay', s: 'Kèm mục tiêu, giờ rảnh khách đã kể' },
    { k: 'panel', v: 'sale', d: 800 },
    { k: 'p', a: 's1', d: 700 }, { k: 'p', a: 's2', d: 500 }, { k: 'p', a: 's3', d: 500 }, { k: 'p', a: 's4', d: 600 },
    { k: 'p', a: 's5', d: 1600 }, { k: 'p', a: 's6', d: 2600 },
    { k: 'cap', e: 'Gửi Lead về Facebook', t: 'Khách để lại SĐT: gửi sự kiện Lead lên Facebook', s: 'Không gửi cân nặng, chỉ số cơ thể' },
    { k: 'panel', v: 'capi', d: 900 },
    { k: 'p', a: 'flow', d: 1500 }, { k: 'p', a: 'event', d: 1300 }, { k: 'p', a: 'ok', d: 3200 },
    { k: 'panel', v: null, d: 600 },

    // Sau buổi tập thử anh Quân đăng ký thẻ 3 tháng → ZBS (Zalo) 3 tin: chào mừng hội viên + hạn thẻ, nhắc gia hạn, ưu đãi gia hạn sớm
    { k: 'cap', e: 'ZBS · Chào mừng hội viên', t: 'Sau buổi tập thử, anh Quân đăng ký thẻ 3 tháng', s: 'Tin gửi qua Zalo OA của phòng tập, ghi rõ hạn thẻ' },
    { k: 'zalo', gio: '21:00', ngay: 'T5 10/12/2026', chip: 'Đăng ký thẻ 3 tháng', d: 1500 },
    { k: 'zns', zns: { img: 'khan-nuoc', sao: false, tieuDe: 'Chào mừng anh Quân trở thành hội viên Sức Bền 💪',
        noiDung: 'Thông tin thẻ hội viên của anh:',
        dong: ['Gói: **thẻ 3 tháng + PT kèm 12 buổi**', 'Hiệu lực: **10/12/2026 → 09/03/2027**', '**Đo lại chỉ số** miễn phí mỗi tháng, có gì **nhắn em** nha'],
        nut: 'Xem thẻ hội viên' }, d: 5000 },
    { k: 'cap', e: 'ZBS · Nhắc gia hạn thẻ', t: '7 ngày trước khi thẻ hết hạn: nhắc gia hạn', s: 'Tự gửi theo ngày hết hạn của từng hội viên' },
    { k: 'zstamp', gio: '09:00', ngay: 'T3 02/03/2027', chip: '7 ngày trước hạn thẻ', d: 800 },
    { k: 'zns', zns: { img: 'pt-tablet', sao: false, tieuDe: 'Thẻ hội viên của anh Quân còn 7 ngày',
        noiDung: 'Thẻ **3 tháng** của anh hết hạn ngày **09/03/2027**. Anh gia hạn trước hạn để **lộ trình tập không bị gián đoạn** nha 💪',
        nut: 'Gia hạn thẻ' }, d: 4400 },
    { k: 'cap', e: 'Ưu đãi gia hạn sớm', t: 'Gửi ưu đãi gia hạn đúng gói đang tập', s: 'Khách không cần trả lời' },
    { k: 'zstamp', gio: '09:00', ngay: 'T5 04/03/2027', chip: 'Ưu đãi gia hạn sớm', d: 800 },
    { k: 'zns', zns: { banner: ['phong-tap', 'pt-ta', 'cardio', 'lop-nhom'], nhan: 'ƯU ĐÃI GIA HẠN SỚM', mau: '#1D4ED8',
        tieuDe: 'Gia hạn sớm: tặng thêm 1 tháng tập',
        noiDung: 'Gia hạn **thẻ 12 tháng** trước **09/03/2027** được **tặng thêm 1 tháng** và **2 buổi PT**. Gia hạn **thẻ 3 tháng** giảm **10%**.',
        nut: 'Gia hạn ngay' }, d: 4800 },

    { k: 'tongket', d: 8500 },
    { k: 'outro', d: 5200 },
  ],
  // Slide tổng kết cuối video: cột 3 "Bám đuổi" (5 tin trong 7 ngày), cột 5 "Gia hạn" qua ZBS
  tongKet: { tieuDe: 'Quy trình Preny AI giúp', em: 'tăng khách tập thử và hội viên gia hạn', cot: [
    { ten: 'Khách hàng', icon: 'users', dong: ['Data thô', 'Sự kiện', 'Ads', 'Giới thiệu', 'Tự tìm đến'] },
    { ten: 'AI Chatbot', icon: 'bot', dong: ['Phản hồi nhanh tức thì', 'Báo giá thẻ tập, gói PT', 'Hỏi mục tiêu, không hứa số kg', 'Lấy SĐT, giữ lịch tập thử'] },
    { ten: 'Bám đuổi', icon: 'heart', dong: ['Gửi 5 tin nhắn trong 7 ngày cho khách chưa đăng ký: phòng tập thật, buổi tập thử, hội viên kể, PT'] },
    { ten: 'Tới tập thử', icon: 'calendar', dong: ['Đo chỉ số cơ thể', 'PT hướng dẫn, lên lộ trình'] },
    { ten: 'Gia hạn', icon: 'refresh', dong: ['Chào mừng hội viên, nhắc gia hạn thẻ trước hạn, ưu đãi gia hạn sớm qua ZBS'] },
  ] },
  panels: {
    tag: { av: 'MQ', ten: 'Hoàng Minh Quân', sub: 'Messenger · từ quảng cáo Tập thử miễn phí',
      nhom: [['Thẻ từ hashtag bài quảng cáo', [['#gym', 'qt hot'], ['#giammo', 'qt hot'], ['#tapthu', 'ng']]],
             ['Thẻ từ cuộc chat', [['#hoigia', 'ht'], ['#BoNgang', 'qt']]]],
      im: 'Khách im từ 19:46, chưa để lại SĐT',
      rule: { lb: 'Bám đuổi theo thẻ #giammo', tieuDe: 'Bám đuổi bằng 5 tin ngắn',
              dong: [['15 phút', 'Ảnh phòng tập thật'], ['1 ngày', 'Buổi tập thử gồm gì'], ['1 ngày', 'Hội viên văn phòng kể'],
                     ['1 ngày', 'PT kèm, đo chỉ số'], ['2 ngày', 'Mời giữ lịch sau giờ làm']] },
      reply: 'Khách hẹn tập thử · dừng bám đuổi' },
    sale: { tieuDe: 'Báo khách mới cho Tư vấn hội viên', ntTieuDe: 'Khách mới vừa để lại SĐT', khNhan: 'Khách · Số điện thoại', lichNhan: 'Hẹn tập thử',
      nguon: 'Quảng cáo Tập thử miễn phí → Messenger', ten: 'Hoàng Minh Quân', sdt: '0912 538 470',
      nhuCau: '85kg, cao 1m72, muốn giảm mỡ bụng; từng tập bỏ ngang 2 lần vì chưa biết tập gì; tan làm 18h; quan tâm gói PT kèm', lich: 'Cơ sở Quận 7 · 18:30 thứ Năm 10/12 · tập thử + đo chỉ số',
      the: [['#giammo', 'qt'], ['#BoNgang', 'qt'], ['Đã cho SĐT', 'ok']],
      sale: { av: 'TK', ten: 'Tuấn Kiệt · Tư vấn hội viên', sub: 'Đang trực · nhận khách tự động' }, ok: 'Tuấn Kiệt đã nhận, gọi xác nhận ngay' },
    capi: { tieuDe: 'Gửi khách tiềm năng cho Facebook', event: 'Lead', nhan: 'SỰ KIỆN KHÁCH TIỀM NĂNG', giaTri: 'Có SĐT', pk: 'Lead · khách để lại SĐT',
      dong: [['Khách', 'Hoàng Minh Quân · đã để lại SĐT'], ['Nguồn', 'Quảng cáo Tập thử miễn phí → Messenger'], ['Nhu cầu', 'Tập thử + gói PT giảm mỡ'], ['Event ID', 'SB1012-LEAD (chống trùng)']],
      ok: 'Facebook đã nhận sự kiện Lead', khong: 'Không gửi cân nặng, chỉ số cơ thể hay tình trạng sức khỏe lên Facebook.' },
  },
};
