/* Kịch bản: GHẾ MASSAGE (mời ngồi thử tại showroom) — BẢN TRÌNH CHIẾU, nhóm CÂN NHẮC NHIỀU. Làm 08/12/2026 theo đồng nghiệp:
   "Lĩnh vực ghế Massage có fanpage, chạy quảng cáo, cần AI hỗ trợ tư vấn khách hàng, tư vấn ghế và xin sđt mời khách lên showroom để trải nghiệm".
   "AI chốt đơn = lấy tên + SĐT + hẹn ngồi thử tại showroom": không lên đơn online; chuyên viên chốt ghế tại showroom sau khi khách ngồi thử,
   gửi sự kiện Lead (không gửi Purchase khi khách chưa mua).
   Demo chat 1 khách từ đầu tới cuối (khớp Bài 2 video ngang, demo/bai2/kich-ban-ghe-massage-tc.js):
   chị Trang bấm quảng cáo ghế massage toàn thân 4D, hỏi giá → AI báo giá từ 39.900.000đ, gửi đúng ảnh quảng cáo
   → hỏi mua cho mình hay biếu bố mẹ → biếu bố mẹ, bố 68 tuổi hay mỏi lưng, mẹ thoát vị đĩa đệm, hỏi trả góp
   → AI không hứa chữa bệnh, khuyên hỏi bác sĩ, chuyên viên để lực nhẹ; không tự tính trả góp; mời bố mẹ lên ngồi thử 30 phút, xin tên + SĐT
   → khách im → bám đuổi 5 tin (ghế thật, feedback khách biếu bố mẹ, chuẩn bị sẵn, quy trình 45 phút, mời giữ lịch)
   → khách hẹn 15h Thứ 7 19/12 → gửi địa chỉ showroom → chuyển chị Linh tư vấn → sau khi mua: hỏi thăm, lưu ý dùng ghế;
   mời bảo dưỡng tại nhà 6 tháng; ưu đãi quà biếu bố mẹ mùa Vu Lan 20% cho khách quen.
   AI không chẩn đoán, không hứa chữa bệnh, không tính trả góp, không check khách cũ/mới. Không có tin nhắc trước giờ hẹn.
   Không dùng tên hãng ghế thật. Showroom, giá, khách, SĐT, địa chỉ, feedback, nhân viên: dữ liệu minh họa.
   Ảnh: Unsplash (ảnh thật). 2 ảnh ghế nâu đã xóa chữ hãng in chìm trên tựa đầu và tờ giá treo tường,
   nên slide dùng ảnh trong assets (L) chứ không lấy thẳng từ Unsplash. */
(function () {
  const L = id => 'assets/img/u/' + id + '_800x800.jpg';
  const IMG = {
    'ghe': '1611769446317-3e7a467fb35e',          // ghế massage da nâu trong showroom (ảnh quảng cáo, đã xóa chữ hãng)
    'ghe-gan': '1611769446369-d2895c2fcc91',      // ghế nâu nhìn gần (đã xóa chữ hãng)
    'ghe-den': '1611769446316-c4b0ac90ed6d',      // ghế massage da đen nhỏ gọn
    'ngoi-thu': '1653840930195-883ed17af14c',     // người ngồi thư giãn trên ghế, đeo tai nghe
    'showroom': '1720802704358-d5128e061516',     // khách xem ghế trong showroom
    'tu-van': '1715635845783-a184542d95e5',       // chuyên viên chỉ bảng trên máy tính bảng cho khách
    'may-cam-tay': '1770653927355-2ba81c1522df',  // máy massage cầm tay trên vai
    'may-mat': '1713869782574-aa4cc08f4952',      // máy massage mắt
    'bo-me': '1758691031787-90867cb6fb2c',        // hai ông bà cười trên sofa
    'ong-ba-nha': '1658632302217-984d432b4d38',   // ông bà trong phòng khách
    'ong-dien-thoai': '1758691030887-cd65ed177034', // ông cầm cốc trà xem điện thoại
    'qua-tang': '1758686254535-6dcf0990c5b4',     // tặng quà cho bà
    'ba-cuoi': '1758686254563-5c5ab338c8b9',      // bà cười trong phòng khách
  };

  window.KICH_BAN = {
    logo: 'https://preny.ai/images/logo.svg',
    badge: 'AI CHATBOT · GHẾ MASSAGE',
    shop: { name: 'Ghế Massage An Nhiên', initials: 'AN' },
    headline: { pre: 'AI chatbot tư vấn ghế massage và', em: 'mời khách lên showroom ngồi thử' },
    sub: 'Báo giá, gửi ảnh ghế thật, hỏi ai là người ngồi, không hứa chữa bệnh, xin SĐT và giữ lịch ngồi thử; chuyên viên chốt ghế tại showroom.',
    cta: 'Dùng thử miễn phí tại **preny.ai**\nHotline **0389 647 778**',
    speed: 1.13,
    timing: { read0: 1000, readPerChar: 28, readMax: 4500, type0: 800, typePerChar: 3, typeMax: 1500, fastType: 500,
              featureHold: 1400, sepHold: 1100, cardHold: 4000, introCard: 250 },

    images: Object.fromEntries(Object.entries(IMG).map(([k, id]) => [k, L(id)])),

    // Cột trái demo ngang (dùng khi xuất video khung ngang), đúng thứ tự diễn trong steps
    features: [
      { title: 'AI báo giá, mời ngồi thử', desc: 'Trả lời ngay, hiểu cả tin viết tắt.',
        kws: ['Báo giá, gửi đúng ảnh quảng cáo', 'Hỏi mua cho mình hay biếu bố mẹ', 'Không hứa chữa bệnh, không tự tính trả góp'] },
      { title: 'Bám đuổi khách cân nhắc lâu', desc: 'Showroom nằm đầu danh sách khi khách chọn.',
        kws: ['Khách chưa cho SĐT: tự gắn thẻ #ghemassage4d', 'Ảnh ghế thật, feedback khách biếu bố mẹ', 'Phòng ngồi thử, chuyên viên, bảng trả góp', 'Quy trình 45 phút, mời giữ lịch'] },
      { title: 'AI xin SĐT, giữ lịch ngồi thử', desc: 'Khách nóng chuyển ngay cho chuyên viên.',
        kws: ['Cho khách lý do để cho số: giữ khung giờ', 'Gửi địa chỉ, xin ảnh góc đặt ghế', 'Chuyển chị Linh tư vấn gọi xác nhận'] },
      { title: 'AI chăm sóc sau khi mua ghế', desc: 'Tăng tỷ lệ khách quay lại mua quà biếu.',
        kws: ['Hỏi thăm, dặn cách dùng cho người lớn tuổi', 'Mời bảo dưỡng tại nhà', 'Ưu đãi quà biếu bố mẹ cho khách quen'] },
    ],

    steps: [
      { intro: true, hold: 1800 },

      /* ---- 1. Tư vấn: giá + ảnh quảng cáo → ai ngồi → hỏi bệnh, trả góp → mời ngồi thử ---- */
      { feature: 1 },
      { sep: 'Khách bấm Gửi tin nhắn từ quảng cáo Facebook', style: 'time', hold: 800 },
      { kh: 'ghế này giá bn shop?' },
      { ai: 'Dạ chào chị Trang, ghế massage toàn thân 4D bên em giá **từ 39.900.000đ** ạ.', fast: true, meta: '⚡ Preny AI trả lời sau 2 giây', kw: 0 },
      { aiImg: 'ghe' },
      { ai: 'Chị mua ghế cho **mình dùng** hay **biếu bố mẹ** ạ?', kw: 1 },
      { kh: 'mua cho bố mẹ c. bố c 68t hay mỏi lưng, mẹ c bị thoát vị đĩa đệm thì ngồi đc ko e? có trả góp ko?' },
      { ai: 'Dạ ghế giúp **thư giãn, đỡ mỏi** sau ngày dài, em không dám hứa chữa đau lưng ạ. Cô bị **thoát vị đĩa đệm** thì chị hỏi ý kiến **bác sĩ** trước giúp em, khi ngồi thử chuyên viên để **lực nhẹ** cho cô nha.', kw: 2 },
      { ai: '**Trả góp** thì chuyên viên làm theo hồ sơ và thẻ chị chọn ạ. Chị đưa **bố mẹ lên ngồi thử 30 phút** cho chắc, showroom mở **8h–21h** cả cuối tuần. Chị cho em xin **tên và SĐT** để giữ lịch nha 💆', kw: 2 },
      { seen: true },

      /* ---- 2. Khách im → bám đuổi 5 tin trong 7 ngày ---- */
      { feature: 2 },
      { sep: 'Khách chưa để lại SĐT… · AI gắn thẻ #ghemassage4d #MuaChoBoMe', style: 'silent', kw: 0, hold: 1600 },
      { sep: '— 15 phút sau —' },
      { ai: 'Chị Trang ơi, em gửi chị vài hình **ghế thật** tại showroom: tựa lưng, con lăn và túi khí bắp chân nha 💆', meta: '📱 Tự động · Bám đuổi', kw: 1 },
      { aiImgs: [{ img: 'ghe-gan', label: 'Ghế thật' }, { img: 'ghe-den', label: 'Mẫu da đen' },
                 { img: 'ngoi-thu', label: 'Ngồi thư giãn' }, { img: 'showroom', label: 'Showroom' }], hold: 3200 },
      { sep: '— 1 ngày sau —' },
      { card: {
          tag: '⭐ Feedback khách hàng',
          intro: 'Đây là chia sẻ của một chị khách vừa mua ghế biếu bố mẹ bên em ạ 💬',
          lines: ['“Mình đưa bố mẹ lên ngồi thử 2 mẫu mới chọn, chuyên viên chỉnh lực nhẹ cho mẹ. Giao lắp tận nhà, hướng dẫn kỹ, giờ tối nào bố cũng ngồi 15 phút cho đỡ mỏi.”', 'Chị Minh Hằng, Đống Đa', '(Cảm nhận tùy từng người)'],
        }, meta: '📱 Tự động · Bám đuổi', kw: 1, hold: 4200 },
      { sep: '— 1 ngày sau —' },
      { card: {
          tag: '✓ Chuẩn bị sẵn · Ghế Massage An Nhiên',
          intro: 'Khi chị đưa bố mẹ lên, bên em chuẩn bị sẵn ạ:',
          lines: ['**Phòng ngồi thử riêng**, có ghế chờ cho cả nhà', '**Chuyên viên** chỉnh lực, chọn chế độ hợp người lớn tuổi', '**Bảng trả góp** theo thẻ, ngân hàng chị chọn'],
        }, meta: '📱 Tự động · Bám đuổi', kw: 2, hold: 4000 },
      { sep: '— 1 ngày sau —' },
      { ai: 'Ngồi thử chỉ mất khoảng **45 phút**: thử 2–3 mẫu → chọn lực hợp bố mẹ → tính chỗ đặt ghế trong nhà, chị ưng mới bàn tiếp ạ 😊', meta: '📱 Tự động · Bám đuổi', kw: 3 },
      { sep: '— 2 ngày sau —' },
      { ai: 'Thứ 7 tuần này showroom còn **3 khung giờ ngồi thử** buổi chiều. Chị muốn em giữ 1 khung cho bố mẹ mình không ạ?', meta: '📱 Tự động · Bám đuổi', kw: 3 },
      { kh: 'Chiều T7 c đưa bố mẹ qua ngồi thử, giữ giúp c nha' },

      /* ---- 3. Khách quay lại → xin tên + SĐT, giữ lịch → gửi địa chỉ → chuyển chuyên viên ---- */
      { feature: 3 },
      { ai: 'Dạ được ạ, em giữ lịch ngồi thử chiều **Thứ 7 19/12** cho chị. Chị cho em xin **tên và SĐT** để báo chuyên viên nha 💆', fast: true, kw: 0 },
      { kh: 'Trang, 0912 458 307, tầm 3h c qua' },
      { card: {
          tag: '✓ Đã đặt lịch ngồi thử · chị Trang', ok: true,
          lines: ['Thời gian: **15h00 Thứ 7 19/12/2026**', 'Ngồi thử **ghế massage 4D**, bố mẹ cùng đi', 'Lưu ý: cô **thoát vị đĩa đệm**, để **lực nhẹ**', 'Địa điểm: **236 Cầu Giấy, Hà Nội**'],
        }, meta: '✓ Đã lưu khách, gắn thẻ #ghemassage4d #MuaChoBoMe', kw: 1, hold: 4200 },
      { ai: '**Chị Linh bên showroom** sẽ gọi chị xác nhận liền nha. Chị chụp giúp em **góc phòng định đặt ghế** để chuyên viên tư vấn mẫu vừa chỗ luôn ạ 💆', meta: '✓ Đã chuyển chị Linh · Chuyên viên tư vấn', kw: 2, hold: 1500 },

      /* ---- 4. Sau khi mua: hỏi thăm, lưu ý → mời bảo dưỡng → ưu đãi quà biếu ---- */
      { feature: 4 },
      { sep: '— Ngày 28/12 · sau khi giao lắp —' },
      { ai: 'Chị Trang ơi, bố mẹ ngồi ghế ổn không ạ? Mỗi lần **15–20 phút** là vừa, người lớn tuổi nên chọn **lực nhẹ**, không ngồi ngay sau khi ăn no nha 💆', meta: '📱 Tự động · Chăm sóc sau khi mua', kw: 0 },
      { kh: 'Bố c thích lắm e, tối nào cũng ngồi 👍' },
      { sep: '— Ngày 21/6 · 6 tháng sau —' },
      { ai: 'Ghế của bố mẹ chị tới mốc **bảo dưỡng 6 tháng** rồi ạ, kỹ thuật tới tận nhà kiểm tra con lăn, túi khí, vệ sinh da **miễn phí**. Chị muốn em xếp lịch ngày nào ạ?', meta: '📅 Tự động · Mời bảo dưỡng định kỳ', kw: 1 },
      { kh: 'Sáng CN tuần sau nha e' },
      { ai: 'Dạ em xếp lịch rồi ạ. Mùa Vu Lan khách quen được **giảm 20%** máy massage cầm tay, máy massage mắt, chị xem làm quà biếu bố mẹ nha 💆', kw: 2 },
      // Không có { end: true }: bấm → thêm một lần là sang thẳng slide kế.
    ],

    /* ===== Nội dung slide trình chiếu (trinh-chieu.html). Slide thống kê dùng số minh họa (deck.dashboard). ===== */
    deck: {
      /* Demo chat dọc (demo-doc.js): bài đăng → 1 bình luận → quảng cáo ghế massage 4D (bấm Gửi tin nhắn)
         → Messenger với chị Trang (tư vấn, bám đuổi, hẹn ngồi thử, chăm sóc sau khi mua) → màn kết. */
      demoDoc: {
        khach: 'Trang Nguyễn',
        sanPham: 'Ghế massage toàn thân 4D · Trải nghiệm miễn phí tại showroom',
        ngay: '08/12/2026',
        gio: '14:46',
        binhLuan: [
          { ten: 'Đỗ Quang Huy', noiDung: 'Ghế này có cần nhà rộng không shop? Nhà mình chung cư', traLoi: 'Dạ showroom vừa nhắn tin tư vấn chi tiết cho anh, anh xem inbox nha!' },
        ],
        post: {
          tieuDe: 'GHẾ MASSAGE TOÀN THÂN 4D · NGỒI THỬ MIỄN PHÍ 💆',
          dong: ['Ray dài ôm từ cổ tới đùi', 'Túi khí bắp chân, sưởi ấm lưng', 'Giao lắp tận nhà', 'Hỗ trợ trả góp'],
          anh: ['ghe', 'ghe-gan', 'ghe-den', 'showroom'],
        },
        quangCao: {
          tieuDe: 'GHẾ MASSAGE 4D · NGỒI THỬ MIỄN PHÍ',
          mo: 'Ghế massage toàn thân 4D giá từ 39.900.000đ. Mời cả nhà ghé showroom Cầu Giấy ngồi thử miễn phí 30 phút.',
          anh: 'ghe', nhan: 'MESSENGER', dong: 'Tư vấn 24/7 · Giữ lịch ngồi thử', nut: 'Gửi tin nhắn',
        },
        ket: {
          tieuDe: 'PRENY AI – TƯ VẤN GHẾ MASSAGE, MỜI KHÁCH NGỒI THỬ',
          y: ['Trả lời ngay 24/7', 'Báo giá, gửi ảnh ghế thật', 'Không hứa chữa bệnh, không tự tính trả góp', 'Lấy SĐT, giữ lịch ngồi thử',
              'Bám đuổi 5 tin trong 7 ngày', 'Báo ngay chuyên viên', 'Chăm sóc sau khi mua qua Zalo', 'Meta CAPI Lead'],
        },
      },
      /* Pipeline mới (TRINH-CHIEU.md mục 1): dashboard, chatbot (lead = AI chốt là lấy SĐT + hẹn ngồi thử), afterSale. */
      dashboard: [
        { ten: 'Ghế massage <span class="grad">toàn thân 4D</span>', den: '14/07/2026', khach: 13, tyLe: 0.55 },
        { ten: 'Quà biếu <span class="grad">bố mẹ</span>', den: '20/08/2026', khach: 9, tyLe: 0.52 },
        { ten: 'Ghế <span class="grad">nhỏ gọn chung cư</span>', den: '02/10/2026', khach: 7, tyLe: 0.5 },
      ],
      chatbot: {
        y: [
          ['Trả lời ngay tức thì, 24/7', 'Khách nhắn lúc nào, AI trả lời sau 2 giây'],
          ['Báo giá, gửi ảnh ghế thật', 'Hỏi mua cho mình dùng hay biếu bố mẹ'],
          ['Chốt đơn = lấy SĐT + hẹn ngồi thử', 'Giữ lịch cho khách, chuyển chuyên viên'],
          ['Hiểu hình ảnh khách gửi', 'Khách gửi ảnh góc phòng, AI mời mang số đo qua showroom'],
        ],
        chat: [
          { ref: { img: L(IMG['ghe']), ten: 'Ghế massage toàn thân 4D · Trải nghiệm miễn phí tại showroom' } },
          { kh: 'mua cho bố mẹ c, mẹ c bị thoát vị đĩa đệm ngồi đc ko e? trả góp ko?' },
          {
            ai: 'Dạ em không dám hứa chữa bệnh ạ, cô bị **thoát vị đĩa đệm** thì chị hỏi **bác sĩ** trước giúp em. **Trả góp** thì chuyên viên làm theo hồ sơ chị chọn 💆',
            meta: '⚡ Preny AI trả lời sau 2 giây',
          },
          { kh: 'v phải lên showroom hả e?' },
          {
            ai: 'Dạ chị đưa **bố mẹ lên ngồi thử 30 phút** cho chắc ạ, chuyên viên để lực nhẹ cho cô. Chị cho em xin **tên, SĐT** để giữ lịch nha.',
          },
          { kh: 'Trang - 0912 458 307. chiều T7 19/12 3h c qua nha' },
          { ai: 'Dạ được ạ! Em giữ lịch ngồi thử **15h Thứ 7 19/12**, chị Linh bên showroom gọi xác nhận liền nha ⚡' },
          { don: true },
          { ok: true },
        ],
        lead: {
          ten: 'Chị Trang',
          sdt: '0912 458 307',
          nhuCau: '**Ghế massage 4D** biếu bố mẹ · bố hay mỏi lưng · mẹ **thoát vị đĩa đệm**, cần lực nhẹ',
          the: [['FB Ads · Ghế massage 4D', 'ng'], ['#ghemassage4d', 'qt'], ['#MuaChoBoMe', 'qt'], ['Đã cho SĐT', 'ht']],
          lichNhan: 'Hẹn ngồi thử',
          lich: ['Ngồi thử', '15:00 · Thứ 7 19/12'],
          sale: 'Chị Linh · Chuyên viên tư vấn',
          nut: 'Chuyển cho showroom',
          xong: 'Đã chuyển cho chị Linh',
          okTieuDe: 'Đã giữ lịch ngồi thử 19/12',
        },
        anh: {
          img: L(IMG['ong-ba-nha']),
          nhan: 'Khách gửi ảnh phòng khách',
          kh: 'Phòng khách nhà c như này đặt ghế được ko e?',
          ai: 'Ảnh chị gửi là **phòng khách có góc trống cạnh cửa sổ** ạ. Ghế 4D cần khoảng **1,4m x 0,8m** và chừa **10cm** sau lưng khi ngả. Chị đo góc đó giúp em, lúc lên ngồi thử chuyên viên chọn mẫu vừa chỗ luôn nha.',
          pill: '🔍 AI nhìn ảnh phòng, dặn khách đo chỗ đặt ghế',
        },
      },
      afterSale: {
        y1: 'AI gửi tiếp 5 món hợp quà biếu để bán thêm',
        y2: 'Mẫu ghế mới, ưu đãi quà biếu, bảo dưỡng định kỳ',
        gio: 'Chuyên viên vừa chốt ghế cho chị Trang tại showroom',
        don: { ma: '#AN19121', phi: 'mua tại showroom', sp: [{ ten: 'Ghế massage toàn thân 4D', sl: 1, dv: 'ghế', gia: 39900000 }] },
        loi: 'Cảm ơn chị Trang đã chọn Ghế Massage An Nhiên 💆 Khách mua ghế biếu bố mẹ hay lấy thêm mấy món này, bên em giao cùng ghế luôn ạ:',
        sp: [
          { img: L(IMG['may-cam-tay']), ten: 'Máy massage cầm tay', gia: 1890000, cu: 2390000, nut: 'Giao cùng ghế' },
          { img: L(IMG['may-mat']), ten: 'Máy massage mắt chườm ấm', gia: 1290000, nut: 'Giao cùng ghế' },
          { img: L(IMG['ghe-gan']), ten: 'Gói bảo hành mở rộng thêm 2 năm', gia: 2500000, nut: 'Xem gói' },
          { img: L(IMG['tu-van']), ten: 'Gói bảo dưỡng tại nhà 3 năm', gia: 1800000, nut: 'Xem gói' },
          { img: L(IMG['ghe-den']), ten: 'Ghế massage nhỏ gọn (căn hộ)', gia: 24900000, nut: 'Giữ lịch ngồi thử' },
        ],
        khach: 'Lấy c máy massage mắt với gói bảo dưỡng tại nhà nha e',
        pill: '🛍 Khách lấy thêm khi chốt ghế: đơn tăng thêm 3.090.000đ',
        fmm: {
          sep: '1 tháng sau · tin Facebook FMM',
          chao: 'Chào chị Trang 👋 Showroom vừa về mẫu ghế mới cho căn hộ nhỏ, mời chị và gia đình ghé ngồi thử nha!',
          img: L(IMG['ghe-den']),
          nhan: 'MẪU GHẾ MỚI VỀ',
          ten: 'Ghế massage nhỏ gọn cho căn hộ',
          mo: 'Gọn hơn, ngả sát tường, hợp phòng ngủ hoặc chung cư.',
          nut: 'Đặt lịch ngồi thử',
        },
        zbs: {
          ten: 'Ưu đãi quà biếu cho chị Trang',
          mo: 'Cảm ơn chị đã chọn An Nhiên. Mùa Vu Lan gửi chị ưu đãi quà biếu bố mẹ:',
          dong: [
            ['Mã ưu đãi', '**ANNHIEN20**'],
            ['Ưu đãi', 'Giảm 20% máy massage cầm tay, mắt'],
            ['Hạn dùng', '31/08/2027'],
          ],
          nut: 'Dùng ưu đãi',
        },
      },
      tieuDe6: 'Hệ thống AI chatbot giúp tăng<br><span class="grad">tỷ lệ khách tới ngồi thử</span>',
      // Không lên đơn online (khách ngồi thử rồi chuyên viên mới chốt) → 5 tính năng
      tinhNang: [
        ['AI tư vấn, chủ động mời ngồi thử', 'Lấy SĐT, giữ lịch cho khách'],
        ['Bám đuổi khách cân nhắc lâu', 'Gửi ảnh ghế thật, khách thật'],
        ['AI chăm sóc khách sau khi mua', 'Hỏi thăm, mời bảo dưỡng định kỳ'],
        ['Bộ công cụ Remarketing FMM và ZBS', 'Khai thác lại dữ liệu khách cũ'],
        ['Gửi sự kiện Lead qua Meta CAPI', 'Hỗ trợ tối ưu quảng cáo Facebook'],
      ],

      chotDon: {
        nganh: 'ghế massage',
        nguoi: 'Chuyên viên',
        chotLa: 'AI chốt đơn = lấy SĐT + hẹn ngồi thử',
        buoc: [
          { t: 'Chạy quảng cáo', d: 'Thu hút khách muốn mua ghế', icon: 'megaphone', own: 'Showroom chạy quảng cáo', mock: 'ad', img: L(IMG['ghe']), text: 'Ghế massage toàn thân 4D, ngồi thử miễn phí 💆', btn: 'Gửi tin nhắn' },
          { t: 'Bắt đầu chat', d: 'Báo giá, hỏi ai là người ngồi', icon: 'chat', ai: true, mock: 'chat',
            msgs: [['kh', 'ghế này giá bn shop?'], ['ai', 'Dạ từ 39.900.000đ ạ. Chị mua cho mình hay biếu bố mẹ ạ? 💆']] },
          { t: 'Mời ngồi thử', d: 'Lấy SĐT, giữ khung giờ', icon: 'phone', ai: true, chot: true, mock: 'form', fields: ['Chị Trang · biếu bố mẹ', '0912 458 307'], ok: 'Đã giữ lịch 19/12' },
          { t: 'Showroom gọi xác nhận', d: 'Xác nhận giờ, xin ảnh góc đặt ghế', icon: 'call', mock: 'lich', ten: 'Showroom Cầu Giấy', gio: '15:00 · Thứ 7 19/12', ok: 'Đã xác nhận lịch' },
          { t: 'Ngồi thử tại showroom', d: 'Bố mẹ ngồi thử, chọn lực hợp', icon: 'users', mock: 'img', img: L(IMG['ngoi-thu']), cap: 'Khách ngồi thử ghế tại showroom' },
          { t: 'Chốt ghế, giao lắp', d: 'Chọn mẫu, hẹn giao lắp tận nhà', icon: 'check', mock: 'img', img: L(IMG['bo-me']), cap: '✓ Ghế đã giao lắp, bố mẹ dùng hằng ngày' },
        ],
        vong: { t: 'Chăm sóc sau mua & Remarketing', d: 'Hỏi thăm, mời bảo dưỡng tại nhà, gửi ưu đãi quà biếu, mẫu ghế mới về' },
      },

      bamDuoi: {
        nhan: 'Vì sao bám đuổi của Preny đặc biệt', shopB: 'Showroom B',
        cmpSai: ['Khách im → gửi “Chị còn quan tâm ghế không ạ?”', 'Không biết khách hỏi mẫu nào, mua cho ai', 'Khách thấy phiền, bỏ qua tin nhắn'],
        cmpDung: ['Khách nhắn xong im → nhắc đúng mẫu ghế khách hỏi (thẻ <b>#ghemassage4d</b> từ quảng cáo)',
                  'Báo giá xong im → bám đuổi theo giá: quà tặng khi ngồi thử, trả góp (thẻ <b>#baogia</b>)',
                  'Đúng nhu cầu, đúng lý do im → khách quay lại hẹn ngồi thử'],
        hoi: 'Ghế massage 4D giá bao nhiêu em?',
        traLoiThuong: 'Dạ từ 39.900.000đ ạ.',
        nhacChung: 'Chị còn quan tâm ghế không ạ? 😊',
        refImg: L(IMG['ghe']), refTen: 'Ghế massage toàn thân 4D',
        vd1: {
          ten: 'Khách nhắn xong im',
          kh: 'Bố mình cao 1m75 ngồi có vừa không em?',
          ai: 'Dạ ray ghế dài ôm từ cổ tới đùi, người cao 1m75 ngồi vừa ạ. Ghế mua cho bố dùng hay cả nhà dùng ạ?',
          tag: '🏷 #ghemassage4d', tagNote: 'thẻ từ quảng cáo · khách im 1 ngày',
          nhac: 'Chị ơi, em gửi chị <b>ảnh thật ghế 4D</b> đang có ở showroom nè 💆 Chị đưa <b>bố lên ngồi thử</b> cho chắc vừa người nha, chưa cần mua gì ạ.',
          dung: '🎯 Theo thẻ #ghemassage4d: nhắc đúng mẫu ghế khách hỏi',
          khach: 'Cuối tuần c đưa bố qua được ko e?',
        },
        vd2: {
          ten: 'Báo giá xong im',
          kh: 'Ghế massage 4D giá bao nhiêu em?',
          ai: 'Dạ giá <b>từ 39.900.000đ</b> ạ.',
          tag: '🏷 #baogia', tagNote: 'báo giá xong khách im 2 ngày',
          nhac: 'Chị ơi, tháng này khách ngồi thử và mua ghế tại showroom được <b>tặng máy massage mắt</b>, có <b>bảng trả góp</b> theo thẻ chị chọn ạ. Em giữ 1 khung giờ ngồi thử cho chị nha?',
          dung: '🎯 Theo thẻ #baogia: bám đuổi theo giá, đúng lý do khách im',
          khach: 'Ok giữ giúp c chiều T7',
        },
      },

      binhLuan: {
        post: '<b>Ngồi thử miễn phí</b> tại showroom Cầu Giấy: cả nhà ngồi thử, chọn lực hợp từng người 💆 Ghế massage toàn thân 4D từ 39.900.000đ',
        img: L(IMG['showroom']),
        kav: 'QH', kten: 'Đỗ Quang Huy', hoi: 'Ghế này có cần nhà rộng không shop? Nhà mình chung cư',
        traLoi: 'Dạ chào anh Huy! Showroom vừa nhắn tin tư vấn chi tiết cho anh, anh xem tin nhắn nhé 💬',
        act2: 'Nhắn riêng, mời tới showroom ngồi thử',
        nhan: 'Chào anh Huy! Ghế 4D cần khoảng <b>1,4m x 0,8m</b>, bên em có cả <b>mẫu nhỏ gọn</b> ngả sát tường hợp chung cư ạ. Anh ghé <b>showroom Cầu Giấy</b> ngồi thử cả 2 mẫu nha. Anh cho em xin SĐT để giữ lịch ạ!',
        sp: { ten: 'Giữ lịch ngồi thử tại showroom', gia: 'Miễn phí · 30 phút', img: L(IMG['ghe-den']) },
        khach: 'Số anh 0986 213 574 nhé',
      },

      duLieu: {
        shopA: 'Showroom A',
        sai: ['Không có dữ liệu thì tự suy đoán', 'Hứa sai: ngồi ghế chữa khỏi thoát vị đĩa đệm', 'Khách tin lời, sức khỏe bố mẹ bị ảnh hưởng, showroom mất uy tín'],
        dung: ['Chỉ trả lời theo dữ liệu showroom cung cấp', 'Không chắc chắn → xin khách chờ, AI tạm dừng', 'Báo ngay chuyên viên vào trả lời'],
        hoi: 'Mẹ chị bị thoát vị đĩa đệm, ngồi ghế này có khỏi không em?',
        aiSai: 'Dạ ngồi mỗi ngày <b>khỏi hẳn thoát vị đĩa đệm</b> luôn chị, <b>không cần đi bác sĩ</b> nữa ạ 🥰',
        thucTe: '⚠ Thực tế: ghế massage chỉ giúp thư giãn, không chữa bệnh; người bị bệnh cột sống cần hỏi ý kiến bác sĩ',
        gian: 'Mẹ chị ngồi xong còn đau hơn! Sao nhắn bảo khỏi hẳn, không cần bác sĩ? 😠',
        cho: 'Dạ chị chờ em một chút để em kiểm tra chính xác thông tin cho mình nhé!',
        nv: 'Chị Linh · Chuyên viên tư vấn · người thật',
        nvTraLoi: 'Dạ em xin lỗi chị, ghế chỉ giúp thư giãn, không chữa bệnh ạ. Cô tạm ngừng ngồi và đi khám giúp em, bên em hướng dẫn chế độ lực nhẹ khi bác sĩ cho phép nhé.',
      },

      tags: {
        rows: [
          { ten: 'Nguyễn Thu Trang', av: 'TT', kenh: 'fb', msg: 'mẹ c bị thoát vị đĩa đệm ngồi đc ko e? trả góp ko?', gio: '14:47',
            tags: [['FB Ads · Ghế massage 4D', 'ng'], ['#ghemassage4d', 'qt'], ['#MuaChoBoMe', 'qt'], ['Hẹn ngồi thử 19/12', 'ht']] },
          { ten: 'Đỗ Quang Huy', av: 'QH', kenh: 'fb', msg: 'Ghế này có cần nhà rộng không shop? Nhà mình chung cư', gio: '10:12',
            tags: [['Bình luận bài viết', 'ng'], ['#GheNhoGon', 'qt'], ['Đã cho SĐT', 'ht'], ['Gọi lần 1 ✓', 'sa']] },
          { ten: 'Lê Thanh Mai', av: 'TM', kenh: 'tiktok', msg: 'Mẫu có sưởi lưng giá sao shop?', gio: '16:30',
            tags: [['TikTok · Video ngồi thử', 'ng'], ['#ghemassage', 'qt'], ['Đã cho SĐT', 'ht'], ['Gọi lần 2 · không bắt máy', 'sa']] },
          { ten: 'Phạm Đức Long', av: 'ĐL', kenh: 'zalo', msg: 'Công ty mua 3 ghế cho phòng nghỉ có giá riêng ko?', gio: '09:05',
            tags: [['Zalo OA', 'ng'], ['#GheVanPhong', 'qt'], ['Đang bám đuổi', 'ht']] },
          { ten: 'Vũ Ngọc Hân', av: 'NH', kenh: 'zalo', msg: 'Đặt lịch bảo dưỡng ghế giúp mình', gio: 'Hôm qua',
            tags: [['Zalo · Khách cũ', 'ng'], ['#BaoDuong', 'qt'], ['Đã mua ghế', 'ht'], ['Đã kết nối Zalo', 'za']] },
        ],
        chanDung: {
          ten: 'Nguyễn Thu Trang', av: 'TT', kenh: 'fb', sub: 'Facebook Messenger · 0912 458 307',
          nhom: [
            ['Nguồn khách', [['Facebook Ads', 'ng'], ['Bài: Ghế massage 4D', 'ng']]],
            ['Quan tâm', [['#ghemassage4d', 'qt'], ['#MuaChoBoMe', 'qt']]],
            ['Hành trình', [['Nhắn tin 08/12', 'ht'], ['Cho SĐT 13/12', 'ht'], ['Hẹn ngồi thử 19/12', 'ht']]],
            ['Sale gọi', [['Chị Linh · lần 1 ✓', 'sa']]],
            ['Kết nối', [['Đã kết nối Zalo', 'za'], ['Khách mới · L1', 'lv']]],
          ],
          ghiChu: 'Mua ghế massage 4D biếu bố mẹ. Bố 68 tuổi hay mỏi lưng; mẹ thoát vị đĩa đệm (đã dặn hỏi bác sĩ, ngồi thử để lực nhẹ). Hỏi trả góp (chuyên viên làm theo hồ sơ). Hẹn ngồi thử 15h Thứ 7 19/12, gửi ảnh góc phòng định đặt ghế.',
        },
      },

      chotLai: [
        ['KHÁCH HÀNG', ['Data thô', 'Sự kiện', 'Ads', 'Giới thiệu', 'Tự tìm đến']],
        ['AI CHATBOT', ['Phản hồi nhanh tức thì', 'Báo giá, gửi ảnh ghế thật', 'Không hứa chữa bệnh, mời ngồi thử', 'Lấy SĐT, giữ lịch cho khách']],
        ['BÁM ĐUỔI', ['Gửi 5 tin nhắn trong 7 ngày: ghế thật, khách thật, chuẩn bị sẵn, quy trình']],
        ['TỚI NGỒI THỬ', ['Cả nhà ngồi thử, chọn lực hợp', 'Chuyên viên chốt ghế tại showroom']],
        ['MUA LẠI', ['Mời bảo dưỡng định kỳ, gửi ưu đãi quà biếu qua FB và Zalo']],
      ],
    },
  };
})();
