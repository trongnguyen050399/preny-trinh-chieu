/* Kịch bản: ĐỒ CHƠI TRẺ EM — BẢN TRÌNH CHIẾU, nhóm THƯƠNG MẠI ĐIỆN TỬ.
   Làm 03/12/2026 theo yêu cầu "TMDT đồ chơi trẻ em" (shop đồ chơi gỗ cho bé 3–6 tuổi, bán online, chạy quảng cáo Facebook).
   Từ 23/11/2026 bỏ demo chat vào thẳng (&demo): file chỉ có phần deck cho Bài 1 (slide), không viết steps/features.
   Mạch chính khớp Bài 2 (demo/bai2/kich-ban-do-choi-tre-em-tc.js): chị Hân hỏi giá bộ xếp hình gỗ 100 khối
   → AI báo giá bản màu / gỗ mộc, hỏi bé mấy tuổi → bé 4 tuổi → hỏi an toàn: AI nói đúng nhãn (từ 3 tuổi, có người lớn trông)
   → bản màu kèm giỏ vải, AI hỏi mấy bộ → 2 bộ → xin SĐT + địa chỉ → lên đơn.
   Theo quy tắc 25/11/2026: AI chỉ báo giá, gửi ảnh, hỏi lựa chọn, hỏi số lượng, xin SĐT + địa chỉ; không check khách cũ/mới, không tự tính số lượng.
   Slide "AI không trả lời bừa" lấy đúng ca AI sai hứa "bé 1 tuổi chơi được, nuốt cũng không sao".
   Tên shop (Nhà Gỗ Tí Hon), mã, giá, khách, SĐT, địa chỉ: dữ liệu minh họa. Ảnh: Unsplash, ảnh thật, không nhãn hiệu, không nhân vật hoạt hình. */
(function () {
  const L = id => 'assets/img/u/' + id + '_800x800.jpg';
  const IMG = {
    'quang-cao': '1575364289437-fb1479d52732',  // khối gỗ màu, tay bé đang xếp (ảnh quảng cáo)
    'gio-vai': '1777351396220-9a3801de44df',    // giỏ vải đựng khối gỗ màu
    'thap-mau': '1638802538115-041e14d28d6a',   // tháp xếp bằng thanh gỗ màu
    'go-moc': '1730382625230-3756013c515c',     // khối gỗ mộc xếp thành tường
    'go-moc-2': '1784116740430-8a5ebc57cddf',   // cận cảnh khối gỗ mộc
    'be-xep': '1575881737088-a5a2bbf44e85',     // tay bé xếp khối màu
    'hai-be': '1765314399224-9e8e85df2951',     // 2 bé gái chơi khối gỗ
    'bo-con': '1764616676739-57db6e5c00ee',     // bố và bé xếp khối gỗ
    'be-san': '1759147893749-7c92a92cd9d1',     // bé chơi khối màu trên sàn
    'be-tap-trung': '1763679677841-c5cd0c12b3aa', // bé tập trung xếp khối
    'chu-cai': '1535572290543-960a8046f5af',    // khối chữ cái
    'chu-so': '1568828668638-b1b4014d91a2',     // khối chữ số
    'tau-chu': '1769072385024-c962e061c523',    // tàu gỗ chữ cái
    'tha-hinh': '1774464593838-85b320eb7453',   // bộ thả hình khối gỗ
    'ban-tinh': '1611957082126-061f655ef1fb',   // bàn tính gỗ
    'thuyen-go': '1560859251-d563a49c5e4a',     // xe thuyền gỗ
    'noel': '1546512347-b93b3f59e231',          // quà dưới cây thông Noel
    'bup-be-go': '1790426538913-cd1b73a8cb3c',  // búp bê gỗ lồng nhau
  };

  window.KICH_BAN = {
    logo: 'https://preny.ai/images/logo.svg',
    shop: { name: 'Nhà Gỗ Tí Hon', initials: 'TH' },
    headline: { pre: 'Hệ thống AI chatbot giúp tăng trung bình', em: '55% tỷ lệ chốt đơn' },
    sub: 'Tự động hóa toàn bộ quy trình chốt đơn, bám đuổi, lên đơn và chăm sóc khách để tăng hiệu quả bán hàng.',
    cta: 'Dùng thử miễn phí tại **preny.ai**\nHotline **0389 647 778**',

    images: Object.fromEntries(Object.entries(IMG).map(([k, id]) => [k, L(id)])),

    deck: {
      demoDoc: {
        khach: 'Hân',
        sanPham: 'Bộ xếp hình gỗ 100 khối',
        binhLuan: 'Bộ 100 khối giá sao shop?',
        post: {
          tieuDe: 'BỘ XẾP HÌNH GỖ 100 KHỐI CHO BÉ 3–6 TUỔI 🧱',
          dong: ['Gỗ chà nhẵn, bo cạnh, sơn màu gốc nước', 'Bé xếp nhà, xếp tháp, tập đếm và nhận màu', 'Bản màu 289K, bản gỗ mộc 259K', 'Ship toàn quốc'],
          anh: ['quang-cao', 'gio-vai', 'go-moc', 'be-san'],
        },
      },
      dashboard: [
        { ten: 'Xếp hình gỗ <span class="grad">100 khối</span>', den: '15/06/2026', khach: 48, tyLe: 0.56 },
        { ten: 'Tàu gỗ <span class="grad">chữ cái</span>', den: '20/07/2026', khach: 33, tyLe: 0.53 },
        { ten: 'Bàn tính <span class="grad">gỗ</span>', den: '25/08/2026', khach: 29, tyLe: 0.58 },
      ],
      chatbot: {
        chat: [
          { ref: { img: L(IMG['quang-cao']), ten: 'Bộ xếp hình gỗ 100 khối' } },
          { kh: 'Bộ 100 khối giá sao shop?' },
          { ai: 'Dạ bộ xếp hình gỗ 100 khối bản màu **289.000đ**, bản gỗ mộc **259.000đ** ạ. Bé nhà mình **mấy tuổi** rồi chị?', meta: '⚡ Preny AI trả lời sau 2 giây' },
          { kh: 'bé 4 tuổi, lấy bản màu có giỏ vải nha' },
          { ai: 'Dạ bản 100 khối màu kèm giỏ vải **329.000đ/bộ**, hợp với bé 4 tuổi ạ. Chị lấy **mấy bộ** ạ?' },
          { kh: '2 bộ nha' },
          { ai: 'Dạ 2 bộ + phí ship 25.000đ, gói quà miễn phí ạ. Chị gửi em **SĐT và địa chỉ** để em lên đơn nha.' },
          { kh: 'Hân, 0907 152 386, 18 Trần Quốc Thảo Q3' },
          { don: true },
          { ok: true },
        ],
        don: {
          ten: 'Hân', sdt: '0907 152 386', diaChi: '18 Trần Quốc Thảo, P. Võ Thị Sáu, Q.3', ma: '#TH26124', phi: '25.000đ',
          sp: [
            { img: L(IMG['gio-vai']), ten: 'Bộ xếp hình gỗ 100 khối màu + giỏ vải', sl: 2, dv: 'bộ', gia: 329000 },
          ],
        },
        anh: {
          img: L(IMG['tau-chu']),
          kh: 'Có tàu gỗ chữ cái như vầy ko e?',
          ai: 'Dạ ảnh chị gửi là **tàu gỗ chữ cái 26 toa**, bên em có sẵn, giá **390.000đ**, nhãn ghi dành cho bé **từ 3 tuổi** ạ. Chị lấy **mấy bộ** ạ?',
        },
      },
      afterSale: {
        loi: 'Cảm ơn chị Hân đã mua đồ chơi ở Nhà Gỗ Tí Hon 💛 Ba mẹ mua bộ xếp hình bên em hay lấy thêm mấy món này ạ:',
        sp: [
          { img: L(IMG['tau-chu']), ten: 'Tàu gỗ chữ cái 26 toa', gia: 390000 },
          { img: L(IMG['tha-hinh']), ten: 'Bộ thả hình khối gỗ', gia: 180000 },
          { img: L(IMG['ban-tinh']), ten: 'Bàn tính gỗ 100 hạt', gia: 150000 },
          { img: L(IMG['chu-cai']), ten: 'Khối gỗ chữ cái 30 khối', gia: 190000 },
          { img: L(IMG['thuyen-go']), ten: 'Bộ xe thuyền gỗ 3 chiếc', gia: 198000, cu: 220000 },
        ],
        khach: 'Lấy thêm c bàn tính gỗ nhé',
        pill: '🛍 Khách lấy thêm ngay: đơn tăng từ 683.000đ lên 833.000đ',
        fmm: {
          chao: 'Chào chị Hân 👋 Sắp Noel rồi, Nhà Gỗ Tí Hon có đồ chơi gỗ gói quà Noel miễn phí cho bé, em gửi chị xem nha!',
          img: L(IMG['noel']), nhan: 'QUÀ NOEL CHO BÉ',
          ten: 'Đồ chơi gỗ quà Noel', mo: 'Giảm 15% cho khách đã mua.', nut: 'Chọn quà Noel',
        },
        zbs: {
          ten: 'Tặng chị Hân voucher 30.000đ',
          mo: 'Cảm ơn chị đã mua đồ chơi tại Nhà Gỗ Tí Hon. Gửi chị ưu đãi cho lần mua tiếp theo:',
          dong: [['Mã voucher', '**TIHON30**'], ['Ưu đãi', 'Giảm 30.000đ đơn từ 300.000đ'], ['Hạn dùng', '31/01/2027']],
          nut: 'Dùng voucher ngay',
        },
      },
      bamDuoi: {
        cmpDung: ['Khách nhắn xong im → nhắc đúng bộ đồ chơi khách đã hỏi (thẻ <b>#xephinhgo</b> từ quảng cáo)',
                  'Báo giá xong im → bám đuổi theo giá: miễn phí ship, gói quà (thẻ <b>#HoiGia</b>)',
                  'Đúng nhu cầu, đúng lý do im → khách quay lại mua'],
        hoi: 'Bộ 100 khối giá sao shop?',
        traLoiThuong: 'Dạ 289K ạ.',
        refImg: L(IMG['quang-cao']), refTen: 'Bộ xếp hình gỗ 100 khối',
        vd1: {
          kh: 'Bé 5 tuổi thích xếp nhà, bộ nào nhiều khối hơn ko shop?',
          ai: 'Dạ có ạ, bộ **200 khối màu** giá **489.000đ**, bé xếp được nhà to hơn. Chị muốn lấy bản này không ạ?',
          tag: '🏷 #xephinhgo', tagNote: 'thẻ từ quảng cáo · khách im 1 ngày',
          nhac: 'Chị ơi, em gửi chị <b>ảnh thật bé xếp nhà bằng bộ 200 khối</b> bên em, khối cất gọn trong hộp gỗ ạ 🧱',
          dung: '🎯 Theo thẻ #xephinhgo: nhắc đúng bộ khách hỏi',
          khach: 'Ok, lấy c bộ 200 khối nha',
        },
        vd2: {
          kh: 'Bàn tính gỗ bao nhiêu shop?',
          ai: 'Dạ bàn tính gỗ 100 hạt giá <b>150.000đ</b> ạ.',
          tag: '🏷 #HoiGia', tagNote: 'báo giá xong khách im 1 ngày',
          nhac: 'Anh ơi, bàn tính gỗ anh hỏi hôm qua, đặt trong hôm nay bên em <b>gói quà miễn phí và miễn phí ship</b> ạ. Em lên đơn cho anh nha?',
          dung: '🎯 Theo thẻ #HoiGia: bám đuổi theo giá, đúng lý do khách im',
          khach: 'Ok lấy a 1 cái nha',
        },
      },
      binhLuan: {
        post: '<b>Bộ xếp hình gỗ 100 khối</b> cho bé 3–6 tuổi 🧱 Gỗ chà nhẵn, sơn màu gốc nước, ship toàn quốc',
        img: L(IMG['quang-cao']),
        kav: 'MQ', kten: 'Anh Quân', hoi: 'Ship Cần Thơ được không shop? Giá sao?',
        traLoi: 'Dạ chào anh Quân! Shop vừa nhắn tin tư vấn chi tiết cho anh, anh xem tin nhắn nhé 💬',
        act2: 'Nhắn tin riêng tư vấn bộ xếp hình gỗ',
        nhan: 'Chào anh Quân! Bộ xếp hình gỗ 100 khối bản màu <b>289.000đ</b>, ship Cần Thơ <b>2–3 ngày</b>, phí ship 30.000đ ạ. Bé nhà anh <b>mấy tuổi</b> ạ?',
        sp: { ten: 'Bộ xếp hình gỗ 100 khối', gia: '289.000đ', img: L(IMG['quang-cao']) },
        khach: 'Bé 5 tuổi, lấy a 1 bộ màu nha',
      },
      duLieu: {
        sai: ['Không có dữ liệu thì tự suy đoán', 'Hứa sai: bé 1 tuổi chơi được, nuốt cũng không sao', 'Bé suýt hóc, shop mất uy tín'],
        hoi: 'Bé nhà c mới 1 tuổi chơi bộ này đc ko e?',
        aiSai: 'Dạ bé 1 tuổi chơi thoải mái chị, <b>lỡ nuốt cũng không sao</b> đâu ạ 🥰',
        thucTe: '⚠ Thực tế: nhãn ghi dành cho bé từ 3 tuổi; khối nhỏ có thể gây hóc, không dành cho bé dưới 3 tuổi, phải có người lớn trông',
        gian: 'Bé nhà tôi ngậm khối gỗ suýt hóc! Sao nói nuốt không sao? 😠',
        cho: 'Dạ chị chờ em một chút để em kiểm tra chính xác cho chị nhé!',
        nv: 'Quản lý shop Thư · người thật',
        nvTraLoi: 'Dạ em xin lỗi chị, tư vấn vừa rồi sai ạ. Bộ này dành cho bé từ 3 tuổi, chị cất xa tầm tay bé giúp em. Shop xin hoàn tiền hoặc đổi sang món hợp tuổi bé cho chị nhé!',
      },
    },
  };
})();
