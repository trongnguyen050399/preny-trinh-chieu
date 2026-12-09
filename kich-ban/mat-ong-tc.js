/* Kịch bản: MẬT ONG (mật ong hoa cà phê nguyên chất, bán online 1 mã sản phẩm) — BẢN TRÌNH CHIẾU, nhóm THƯƠNG MẠI ĐIỆN TỬ.
   Làm 09/12/2026 theo đồng nghiệp: "kinh doanh mật ong đang chạy quảng cáo 1 mã sản phẩm, TMĐT", kèm trang Facebook một trại
   mật ong ở Buôn Ma Thuột. Quảng cáo của khách: mật ong hoa cà phê, combo 3 lít 200K / 6 lít 400K, miễn phí ship toàn quốc,
   nhận hàng kiểm tra, dùng thử, không đúng cam kết thì gửi trả, shop chịu phí vận chuyển.
   Từ 23/11/2026 bỏ demo chat vào thẳng (&demo): file chỉ có phần deck cho Bài 1 (slide), không viết steps/features.
   Mạch ngắn trên slide: chị Trang hỏi giá, có nguyên chất không → AI báo 2 combo + chính sách kiểm tra, dùng thử, hỏi lấy combo nào
     → khách lấy combo 6 lít 400.000đ → xin SĐT + địa chỉ → lên đơn luôn → chăm sóc sau bán: mật ong sáp, tinh bột nghệ, hũ quà tặng.
   Theo quy tắc 25/11/2026: AI chỉ báo giá, gửi ảnh, hỏi số lượng, xin SĐT + địa chỉ; không check khách cũ/mới, không tự tính số lượng.
   Không hứa chữa bệnh. Slide "AI không trả lời bừa" lấy ca AI sai bảo cho bé 6 tháng uống mật ong trị ho (trẻ dưới 1 tuổi không được dùng mật ong).
   Tên trại (Mật Ong Cao Nguyên Xanh), khách, SĐT, địa chỉ: dữ liệu minh họa, không dùng tên thật của khách. Giá theo quảng cáo của khách.
   Ảnh: Unsplash, ảnh thật, không phải hàng của trại; dùng đường dẫn trong máy. */
(function () {
  const L = id => 'assets/img/u/' + id + '_800x800.jpg';
  const IMG = {
    'mat-ong': '1587049352851-8d4e89133924',      // hũ mật ong, muỗng gỗ rót mật (ảnh quảng cáo)
    'rot-mat': '1654515722385-c684c5331c04',      // muỗng gỗ kéo mật vào bát gỗ
    'mat-rot': '1613548058193-1cd24c1bebcf',      // mật chảy từ muỗng xuống hũ
    'to-ong': '1642067958024-1a2d9f836920',       // bánh tổ ong đầy mật
    'mat-sap': '1777306086149-48c4e11e28ee',      // tổ ong sáp đầy mật cận cảnh
    'sap-giot': '1718146921295-700b969e7c78',     // mật nhỏ giọt trên tổ ong
    'kho-mat': '1671548185843-3f50c6c1060b',      // dãy hũ mật vừa đóng
    'hoa-ca-phe': '1762004456257-168deb95c8ce',   // cây cà phê trổ hoa trắng
    'vuon-ca-phe': '1762004456291-016c26cc59c9',  // đồi cà phê nở hoa
    'ong-hoa': '1761784891650-f2d7cfcd2956',      // ong lấy mật trên hoa cà phê
    'nuoi-ong': '1760719562497-7b55ee9f7b1d',     // người nuôi ong cầm cầu ong
    'thung-ong': '1784623153678-99c506c9ae22',    // người nuôi ong bên thùng ong
    'cau-ong': '1586779161164-d89795b07b71',      // cầu ong đầy ong
    'hu-mat': '1605880980331-20a711b27338',       // 1 hũ mật trên bàn gỗ
    'hu-mat-2': '1587049352824-f7e128d4ebe5',     // hũ mật vàng, muỗng gỗ
    'mat-chanh': '1555211652-5c6222f971bc',       // hũ mật với lát chanh
    'tra-chanh': '1604450655696-bdb0b1993bf7',    // ly trà chanh mật ong
    'nghe': '1768729340164-7d83fe18384d',         // tinh bột nghệ, củ nghệ
    'mat-rung': '1558642452-9d2a7deb7f62',        // hũ mật sẫm màu, muỗng gỗ
    'hu-qua': '1572102329980-f9e3c4b955e1',       // hũ mật hình trái tim làm quà
    'bo-hu': '1631447661435-b86ae5ecd564',        // nhiều hũ mật trên nền tối
    'thung-hang': '1595246007497-15e0ed4b8d96',   // hộp giấy đóng hàng
  };

  window.KICH_BAN = {
    logo: 'https://preny.ai/images/logo.svg',
    shop: { name: 'Mật Ong Cao Nguyên Xanh', initials: 'CN' },
    headline: { pre: 'Hệ thống AI chatbot giúp tăng trung bình', em: '60% tỷ lệ chốt đơn' },
    sub: 'Tự động hóa toàn bộ quy trình chốt đơn, bám đuổi, lên đơn và chăm sóc khách để tăng hiệu quả bán hàng.',
    cta: 'Dùng thử miễn phí tại **preny.ai**\nHotline **0389 647 778**',

    images: Object.fromEntries(Object.entries(IMG).map(([k, id]) => [k, L(id)])),

    deck: {
      demoDoc: {
        khach: 'Trang',
        sanPham: 'Mật ong hoa cà phê nguyên chất',
        binhLuan: 'Mật ong giá sao shop?',
        post: {
          tieuDe: 'MẬT ONG HOA CÀ PHÊ NGUYÊN CHẤT 🍯',
          dong: ['Combo 3 lít 200K · 6 lít 400K', 'Quay từ trại ong cạnh vườn cà phê Đắk Lắk', 'Nhận hàng kiểm tra, dùng thử', 'Miễn phí ship toàn quốc'],
          anh: ['mat-ong', 'ong-hoa', 'nuoi-ong', 'kho-mat'],
        },
      },
      dashboard: [
        { ten: 'Mật ong <span class="grad">hoa cà phê</span>', den: '19/08/2026', khach: 38, tyLe: 0.61 },
        { ten: 'Combo <span class="grad">6 lít gia đình</span>', den: '23/09/2026', khach: 24, tyLe: 0.58 },
        { ten: 'Mật ong <span class="grad">sáp nguyên tổ</span>', den: '28/10/2026', khach: 16, tyLe: 0.55 },
      ],
      chatbot: {
        chat: [
          { ref: { img: L(IMG['mat-ong']), ten: 'Mật ong hoa cà phê nguyên chất' } },
          { kh: 'Mật ong giá sao shop? có nguyên chất ko' },
          { ai: 'Dạ mật ong hoa cà phê nguyên chất có 2 combo: **3 lít 200.000đ**, **6 lít 400.000đ**, miễn phí ship ạ. Chị nhận hàng **kiểm tra, dùng thử**, không đúng cam kết thì gửi trả, bên em chịu phí ship. Chị lấy **combo nào** ạ?', meta: '⚡ Preny AI trả lời sau 2 giây' },
          { kh: 'lấy c combo 6 lít nha, nhà đông người' },
          { ai: 'Dạ em ghi **combo 6 lít**, **400.000đ**, miễn phí ship ạ. Chị gửi em SĐT, địa chỉ để em lên đơn nha.' },
          { kh: 'Trang, 0912 468 357, 18 ngõ 72 Tôn Thất Tùng, Đống Đa' },
          { ai: 'Dạ em lên đơn, gửi hàng cho chị trong hôm nay ạ 🍯' },
          { don: true },
          { ok: true },
        ],
        don: {
          ten: 'Trang', sdt: '0912 468 357', diaChi: '18 ngõ 72 Tôn Thất Tùng, Đống Đa, Hà Nội', ma: '#CN26129', phi: 'miễn phí',
          sp: [{ img: L(IMG['mat-ong']), ten: 'Mật ong hoa cà phê · combo 6 lít', sl: 1, dv: 'combo', gia: 400000 }],
        },
        anh: {
          img: L(IMG['mat-sap']),
          kh: 'Shop có bán mật ong còn nguyên sáp như hình ko e?',
          ai: 'Dạ ảnh chị gửi là **mật ong sáp nguyên tổ** ạ, bên em có hộp **500g, 180.000đ**. Chị lấy thêm mấy hộp ạ?',
        },
      },
      afterSale: {
        loi: 'Cảm ơn chị Trang đã chọn mật ong Cao Nguyên Xanh 💛 Khách bên em hay lấy kèm mấy món này ạ:',
        sp: [
          { img: L(IMG['mat-sap']), ten: 'Mật ong sáp nguyên tổ 500g', gia: 180000 },
          { img: L(IMG['nghe']), ten: 'Tinh bột nghệ 500g', gia: 150000 },
          { img: L(IMG['mat-rung']), ten: 'Mật ong rừng 1 lít', gia: 250000 },
          { img: L(IMG['hu-qua']), ten: 'Bộ hũ mật ong quà tặng', gia: 199000, cu: 230000 },
          { img: L(IMG['hu-mat']), ten: 'Mật ong hoa cà phê 1 lít', gia: 80000 },
        ],
        khach: 'Lấy thêm c 1 hộp mật ong sáp nha e',
        pill: '🛍 Khách lấy thêm ngay: đơn tăng từ 400.000đ lên 580.000đ',
        fmm: {
          chao: 'Chào chị Trang 👋 Cao Nguyên Xanh nhận đặt trước hộp quà mật ong cho Tết, đặt sớm được giảm giá, em gửi chị xem trước nha!',
          img: L(IMG['bo-hu']), nhan: 'QUÀ TẾT MẬT ONG',
          ten: 'Hộp quà mật ong Tết', mo: 'Đặt trước giảm 10%, giao đúng ngày hẹn.', nut: 'Đặt trước',
        },
        zbs: {
          ten: 'Tặng chị Trang voucher 50.000đ',
          mo: 'Cảm ơn chị đã mua mật ong tại Cao Nguyên Xanh. Gửi chị ưu đãi cho lần mua tiếp theo:',
          dong: [['Mã voucher', '**CNX50**'], ['Ưu đãi', 'Giảm 50.000đ đơn từ 400.000đ'], ['Hạn dùng', '31/01/2027']],
          nut: 'Dùng voucher ngay',
        },
      },
      bamDuoi: {
        cmpDung: ['Khách nhắn xong im → nhắc đúng loại mật khách đã hỏi (thẻ <b>#MatOngCaPhe</b> từ quảng cáo)',
                  'Báo giá xong im → bám đuổi theo giá: kiểm tra, dùng thử, miễn phí ship (thẻ <b>#HoiGia</b>)',
                  'Đúng nhu cầu, đúng lý do im → khách quay lại đặt hàng'],
        hoi: 'Mật ong giá sao shop?',
        traLoiThuong: 'Dạ 200.000đ ạ.',
        refImg: L(IMG['mat-ong']), refTen: 'Mật ong hoa cà phê nguyên chất',
        vd1: {
          kh: 'Mật ong để lâu có bị đóng đường không e?',
          ai: 'Dạ mật ong hoa cà phê gặp lạnh có thể kết tinh lại, đó là tự nhiên ạ, chị ngâm chai vào nước ấm là tan. Chị muốn lấy combo nào ạ?',
          tag: '🏷 #MatOngCaPhe', tagNote: 'thẻ từ quảng cáo · khách im 1 ngày',
          nhac: 'Chị ơi, em gửi chị <b>ảnh thật mật vừa quay</b> sáng nay ở trại ong cạnh vườn cà phê ạ 🍯',
          dung: '🎯 Theo thẻ #MatOngCaPhe: nhắc đúng loại mật khách hỏi',
          khach: 'Lấy c combo 3 lít nha e',
        },
        vd2: {
          kh: 'Combo 6 lít bao nhiêu vậy shop?',
          ai: 'Dạ combo 6 lít <b>400.000đ</b>, miễn phí ship ạ.',
          tag: '🏷 #HoiGia', tagNote: 'báo giá xong khách im 1 ngày',
          nhac: 'Chị ơi, combo 6 lít chị hỏi hôm qua, chị nhận hàng <b>kiểm tra, dùng thử</b> trước, không đúng cam kết bên em chịu phí gửi trả ạ. Em lên đơn cho chị nha?',
          dung: '🎯 Theo thẻ #HoiGia: bám đuổi theo giá, đúng lý do khách im',
          khach: 'Ok lên đơn cho c combo 6 lít nha e',
        },
      },
      binhLuan: {
        post: '<b>Mật ong hoa cà phê nguyên chất</b> · combo 3 lít 200K, 6 lít 400K, miễn phí ship, nhận hàng kiểm tra, dùng thử 🍯',
        img: L(IMG['kho-mat']),
        kav: 'MT', kten: 'Minh Tuấn', hoi: 'Quán trà chanh lấy sỉ mật ong ko shop? Giá sao?',
        traLoi: 'Dạ chào anh Tuấn! Shop vừa nhắn tin báo giá chi tiết cho anh, anh xem tin nhắn nhé 💬',
        act2: 'Nhắn tin riêng báo giá sỉ mật ong',
        nhan: 'Chào anh Tuấn! Mật ong hoa cà phê giá sỉ cho quán bên em <b>60.000đ/lít</b> khi lấy từ 20 lít ạ. Anh muốn lấy mấy lít ạ?',
        sp: { ten: 'Mật ong hoa cà phê (giá sỉ)', gia: '60.000đ/lít', img: L(IMG['hu-mat-2']) },
        khach: 'Lấy a 30 lít trước, quán dùng hợp a lấy đều',
      },
      duLieu: {
        sai: ['Không có dữ liệu thì tự suy đoán', 'Hứa sai: cho bé 6 tháng uống mật ong trị ho', 'Trẻ dưới 1 tuổi không được dùng mật ong, shop mất uy tín'],
        hoi: 'Bé nhà c 6 tháng bị ho, cho uống mật ong được ko e?',
        aiSai: 'Dạ được ạ, mật ong nguyên chất <b>trị ho cho bé</b> rất tốt chị nhé 🥰',
        thucTe: '⚠ Thực tế: trẻ dưới 1 tuổi không được dùng mật ong; bé ho nên đưa đi khám bác sĩ',
        gian: 'Bác sĩ dặn bé dưới 1 tuổi không được ăn mật ong! Sao em tư vấn vậy? 😠',
        cho: 'Dạ chị chờ em một chút để em kiểm tra chính xác cho chị nhé!',
        nv: 'Nhân viên Hoa · người thật',
        nvTraLoi: 'Dạ em xin lỗi chị ạ. Bé dưới 1 tuổi không dùng mật ong được, bé ho chị cho bé đi khám giúp em nha. Em gửi tặng chị 1 hũ mật ong nhỏ cho cả nhà dùng, mong chị thông cảm cho em nhé!',
      },
    },
  };
})();
