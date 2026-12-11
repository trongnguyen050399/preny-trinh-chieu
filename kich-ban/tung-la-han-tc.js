/* Kịch bản: TÙNG LA HÁN, CÂY CẢNH SÂN VƯỜN — BẢN TRÌNH CHIẾU, nhóm CÂN NHẮC NHIỀU.
   Làm 11/12/2026 theo yêu cầu "làm ngành bán tùng la hán cây cảnh slide cũ" (kèm link fanpage một tổng kho tùng la hán ở Nam Định:
   nhà phân phối tùng la hán Đài Loan, Trung Quốc; "các bác cứ ở nhà chốt cây, việc còn lại cứ để bên em lo").
   Xếp nhóm cân nhắc nhiều vì cây giá cao, mỗi cây một dáng, khách phải xem cây rồi mới chốt.
   AI chốt = hỏi đủ (trồng ở đâu, cao bao nhiêu, khi nào cần) + tên + SĐT + hẹn xem cây qua video call, rồi chuyển kỹ thuật vườn.
   Gửi sự kiện Lead (không gửi Purchase khi khách chưa đặt cọc cây).
   Khớp Bài 2 (demo/bai2/kich-ban-tung-la-han-tc.js): anh Hải ở Hải Phòng, sân trước ~60m², muốn 1 cây cao ~3m cạnh hồ cá koi,
   trồng xong trước Tết, sợ chở xa về cây vàng lá → AI báo giá tham khảo, KHÔNG chốt giá cuối trong chat → bám đuổi 5 tin
   → hẹn video call xem cây 9h CN 20/12 → chuyển anh Sơn · Kỹ thuật vườn.
   Không có tin nhắc trước giờ hẹn, không có tin vận chuyển.
   Trang khách không ghi giá (phải đăng nhập mới xem bài), nên giá, ưu đãi là minh họa. Tên vườn (Vườn Tùng Phú Lộc), khách, SĐT, địa chỉ,
   nhân viên: dữ liệu minh họa.
   Ảnh: 6 ảnh wm-tung-* là tùng la hán thật, ảnh CC0 trên Wikimedia Commons ("Podocarpus potted plants wholesale (1) (2) (3)" và
   "Podocarpus macrophyllus (Thunb) Sweet, 1986"), đã cắt bỏ phần có biển hiệu; còn lại là Unsplash. */
(function () {
  const L = id => 'assets/img/u/' + id + '_800x800.jpg';
  const IMG = {
    'tung-may': 'wm-tung-may',                   // tùng la hán dáng tán mây nhiều tầng (ảnh quảng cáo)
    'tung-lon': 'wm-tung-lon',                   // tùng la hán gốc lớn, tán rộng
    'tung-hang': 'wm-tung-hang',                 // hàng tùng la hán trong vườn
    'tung-vuon': 'wm-tung-vuon',                 // vườn tùng la hán nhiều cây
    'tung-dang': 'wm-tung-dang',                 // tùng la hán dáng cao, thân cong
    'tung-chau': 'wm-tung-bonsai',               // tùng la hán bonsai trong chậu
    'tan-tang': '1770234848989-ebeddd5956c8',    // cây tán tầng trên bãi cỏ
    'tan-tang-2': '1770234848941-8bd67b57d700',  // hàng cây tán tầng trên bãi cỏ
    'doi-chau': '1770234848823-205d22202a78',    // đôi cây tán tầng trong chậu
    'san-vuon': '1772311291429-199e49bbe0dc',    // sân vườn cỏ, cây uốn tán
    'san-nha': '1606485555787-4f97e700eff3',     // tiểu cảnh sân vườn cạnh nhà
    'ho-canh': '1699202538450-f1b6d89aa19f',     // hồ cảnh, đá, cây
    'den-da': '1715734925148-692a4f2c4ab8',      // đèn đá sân vườn
    'ca-koi': '1540996772485-94e7e92bc1f0',      // cá koi
    'ho-koi': '1759301249611-ef0254714f5d',      // cá koi trong hồ
    'cat-tia': '1617576683096-00fc8eecb3af',     // cắt tỉa tán cây
    'dat-trong': '1763844599737-be3850c60cea',   // tay trộn đất trồng cây
    'bon-da': '1775499772235-1c0321dcaaf9',      // cây tùng trong bồn đá
  };

  window.KICH_BAN = {
    logo: 'https://preny.ai/images/logo.svg',
    badge: 'AI CHATBOT · TÙNG LA HÁN, CÂY CẢNH',
    shop: { name: 'Vườn Tùng Phú Lộc', initials: 'PL' },
    headline: { pre: 'AI chatbot tư vấn cây cảnh và', em: 'hẹn khách xem cây' },
    sub: 'Hỏi lần lượt trồng ở đâu, cao bao nhiêu, khi nào cần; không chốt giá cuối trong chat; xin SĐT, hẹn xem cây qua video call rồi chuyển ngay cho kỹ thuật vườn.',
    images: Object.fromEntries(Object.entries(IMG).map(([k, id]) => [k, L(id)])),

    deck: {
      demoDoc: {
        khach: 'Anh Hải',
        sanPham: 'Tùng la hán sân vườn · chở và trồng tận nơi',
        ngay: '11/12/2026',
        gio: '20:10',
        binhLuan: [
          { ten: 'Trần Thu Hà', noiDung: 'Cây để hiên cao tầm 1m giá sao shop?', traLoi: 'Dạ bên em vừa nhắn tin tư vấn chi tiết cho chị, chị xem inbox nha!' },
        ],
        post: {
          tieuDe: 'TÙNG LA HÁN · Ở NHÀ CHỌN CÂY, VƯỜN TRỒNG TẬN NƠI 🌲',
          dong: ['Cây sân vườn từ 12 triệu', 'Xem cây thật qua video call', 'Xe cẩu chở, trồng tận nhà', 'Bảo hành cây sống 12 tháng'],
          anh: ['tung-may', 'tung-lon', 'tung-vuon', 'san-nha'],
        },
        quangCao: {
          tieuDe: 'TÙNG LA HÁN · Ở NHÀ CHỌN CÂY, VƯỜN TRỒNG TẬN NƠI',
          mo: 'Tùng la hán sân vườn từ 12 triệu, xem cây thật qua video call, xe cẩu chở và trồng tận nhà, bảo hành cây sống 12 tháng.',
          anh: 'tung-may', nhan: 'MESSENGER', dong: 'Tư vấn 24/7 · Hẹn xem cây', nut: 'Gửi tin nhắn',
        },
        ket: {
          tieuDe: 'PRENY AI – TƯ VẤN CÂY CẢNH, HẸN KHÁCH XEM CÂY',
          y: ['Trả lời ngay 24/7', 'Hỏi lần lượt từng thông tin', 'Không chốt giá cuối trong chat', 'Lấy SĐT, hẹn xem cây',
              'Bám đuổi 5 tin trong 7 ngày', 'Báo ngay kỹ thuật vườn', 'Chăm sóc sau xem cây qua Zalo', 'Meta CAPI Lead'],
        },
      },
      dashboard: [
        { ten: 'Tùng la hán <span class="grad">sân vườn</span>', den: '21/07/2026', khach: 24, tyLe: 0.55 },
        { ten: 'Tùng la hán <span class="grad">bonsai chậu</span>', den: '25/08/2026', khach: 17, tyLe: 0.57 },
        { ten: 'Cây cảnh <span class="grad">công trình</span>', den: '29/09/2026', khach: 10, tyLe: 0.53 },
      ],
      chatbot: {
        y: [
          ['Trả lời ngay tức thì, 24/7', 'Khách nhắn lúc nào, AI trả lời sau 2 giây'],
          ['Hỏi lần lượt từng thông tin', 'Trồng ở đâu, cao bao nhiêu, khi nào cần'],
          ['Chốt đơn = lấy SĐT + hẹn xem cây', 'Hẹn video call, chuyển kỹ thuật vườn'],
          ['Hiểu hình ảnh khách gửi', 'Khách gửi ảnh cây mẫu, AI nhận ra dáng cây'],
        ],
        chat: [
          { ref: { img: L(IMG['tung-may']), ten: 'Tùng la hán · trồng tận nơi' } },
          { kh: 'tùng la hán cao 3m giá sao shop? nhà a ở Hải Phòng' },
          {
            ai: 'Dạ tùng la hán sân vườn bên em **từ 12 triệu/cây** ạ. Giá từng cây còn tùy **chiều cao, gốc, số tán**. Anh trồng **ở sân trước** hay **cạnh hồ cá**, cần xong trước Tết không ạ? 🌲',
            meta: '⚡ Preny AI trả lời sau 2 giây',
          },
          { kh: 'cạnh hồ cá koi, xong trước tết. sợ chở xa về cây vàng lá' },
          {
            ai: 'Dạ cây bên em **dưỡng ổn bầu đất** rồi mới chở, kỹ thuật **trồng tận nơi**, **bảo hành cây sống 12 tháng** ạ. Anh xem cây thật qua **video call** rồi mới chốt. Anh cho em xin **tên, SĐT** để hẹn giờ nha.',
          },
          { kh: 'Hải - 0904 638 215. 9h sáng CN 20/12 gọi a nhé' },
          { ai: 'Dạ được ạ! Em giữ lịch **9h sáng CN 20/12**, anh Sơn bên kỹ thuật gọi xác nhận với anh liền nha ⚡' },
          { don: true },
          { ok: true },
        ],
        lead: {
          ten: 'Anh Hải',
          sdt: '0904 638 215',
          nhuCau: 'Nhà ở Hải Phòng · **1 cây cao ~3m**, trồng **cạnh hồ cá koi** · muốn **xong trước Tết** · sợ cây vàng lá khi chở xa',
          the: [['FB Ads · Tùng la hán', 'ng'], ['#tunglahan', 'qt'], ['#Cao3m', 'qt'], ['Đã cho SĐT', 'ht']],
          lichNhan: 'Lịch xem cây',
          lich: ['Video call tại vườn', '09:00 · Chủ Nhật 20/12'],
          sale: 'Anh Sơn · Kỹ thuật vườn',
          nut: 'Chuyển cho kỹ thuật',
          xong: 'Đã chuyển cho anh Sơn',
          okTieuDe: 'Đã giữ lịch xem cây 20/12',
        },
        anh: {
          img: L(IMG['tan-tang']),
          nhan: 'Khách gửi ảnh cây mẫu trên mạng',
          kh: 'Bên e có cây dáng như hình này ko?',
          ai: 'Ảnh anh gửi là **dáng tán tầng**, ngọn tròn, thân uốn nhẹ ạ. Vườn em có tùng la hán uốn dáng gần giống, cao **2,5–3m**. Anh cho em xin SĐT, kỹ thuật quay từng cây cho anh chọn nha.',
          pill: '🔍 AI nhìn ảnh, nhận ra dáng cây khách thích',
        },
      },
      afterSale: {
        y1: 'AI gửi tiếp 5 hạng mục cho khách vừa đặt cọc cây',
        y2: 'Mẫu tiểu cảnh mới, ưu đãi khách giới thiệu',
        gio: 'Kỹ thuật vừa chốt cây cho anh Hải',
        don: { ma: '#PL2012', phi: 'đã gồm xe cẩu, công trồng', sp: [{ ten: 'Tùng la hán cao 3m, dáng tán mây', sl: 1, dv: 'cây', gia: 38000000 }] },
        loi: 'Cảm ơn anh Hải đã chọn Vườn Tùng Phú Lộc 🌲 Chủ nhà bên em hay làm thêm mấy món này cho đẹp sân ạ:',
        sp: [
          { img: L(IMG['den-da']), ten: 'Đèn đá sân vườn', gia: 4500000, nut: 'Thêm vào' },
          { img: L(IMG['cat-tia']), ten: 'Gói cắt tỉa tán 1 năm', gia: 5400000, nut: 'Đăng ký' },
          { img: L(IMG['bon-da']), ten: 'Bồn đá xếp quanh gốc', gia: 6000000, nut: 'Thêm vào' },
          { img: L(IMG['tung-chau']), ten: 'Tùng la hán bonsai để hiên', gia: 3500000, nut: 'Xem thêm' },
          { img: L(IMG['ho-canh']), ten: 'Làm lại tiểu cảnh hồ koi', gia: 15000000, nut: 'Xem thêm' },
        ],
        khach: 'Thêm a gói cắt tỉa 1 năm nha e',
        pill: '🛍 Khách thêm ngay: đơn tăng từ 38.000.000đ lên 43.400.000đ',
        fmm: {
          sep: '1 tháng sau · tin Facebook FMM',
          chao: 'Chào anh Hải 👋 Phú Lộc vừa về lô tùng la hán bonsai để hiên, dáng đẹp, gửi anh xem trước nha!',
          img: L(IMG['tung-chau']),
          nhan: 'CÂY MỚI VỀ',
          ten: 'Tùng la hán bonsai để hiên',
          mo: 'Khách cũ giới thiệu được tặng 1 lần cắt tỉa tán.',
          nut: 'Xem cây',
        },
        zbs: {
          ten: 'Ưu đãi giới thiệu cho anh Hải',
          mo: 'Cảm ơn anh đã tin chọn Phú Lộc. Anh giới thiệu người quen mua cây sẽ nhận:',
          dong: [
            ['Mã giới thiệu', '**PHULOC2027**'],
            ['Ưu đãi', 'Người quen giảm 5%, anh được cắt tỉa tán miễn phí'],
            ['Hạn dùng', '31/03/2027'],
          ],
          nut: 'Gửi cho người quen',
        },
      },
      tieuDe6: 'Hệ thống AI chatbot giúp tăng<br><span class="grad">tỷ lệ hẹn xem cây</span>',
      tinhNang: [
        ['AI tư vấn, chủ động mời xem cây', 'Lấy đủ thông tin, SĐT, hẹn video call'],
        ['Bám đuổi khách cân nhắc lâu', 'Gửi ảnh cây thật, chủ nhà đã mua'],
        ['AI chăm sóc sau buổi xem cây', 'Gửi cây đã chọn, báo giá, mẫu tiểu cảnh'],
        ['Bộ công cụ Remarketing FMM và ZBS', 'Khai thác lại dữ liệu khách cũ'],
        ['Gửi sự kiện Lead qua Meta CAPI', 'Hỗ trợ tối ưu quảng cáo Facebook'],
      ],

      chotDon: {
        nganh: 'bán tùng la hán',
        nguoi: 'Kỹ thuật vườn',
        chotLa: 'AI chốt đơn = lấy SĐT + hẹn xem cây',
        buoc: [
          { t: 'Chạy quảng cáo', d: 'Thu hút người làm sân vườn', icon: 'megaphone', own: 'Vườn chạy quảng cáo', mock: 'ad', img: L(IMG['tung-may']), text: 'Tùng la hán, trồng tận nơi 🌲', btn: 'Gửi tin nhắn' },
          { t: 'Bắt đầu chat', d: 'Hỏi trồng ở đâu, cao bao nhiêu', icon: 'chat', ai: true, mock: 'chat',
            msgs: [['kh', 'Tùng la hán cao 3m giá sao em?'], ['ai', 'Dạ từ 12 triệu/cây ạ. Anh trồng ở sân trước hay cạnh hồ cá ạ? 🌲']] },
          { t: 'Mời xem cây', d: 'Lấy SĐT, hẹn video call', icon: 'phone', ai: true, chot: true, mock: 'form', fields: ['Anh Hải · cây ~3m, cạnh hồ koi', '0904 638 215'], ok: 'Đã giữ lịch 20/12' },
          { t: 'Kỹ thuật gọi', d: 'Xác nhận giờ, vị trí trồng', icon: 'call', mock: 'lich', ten: 'Xem cây qua video call', gio: '09:00 · Chủ Nhật 20/12', ok: 'Đã xác nhận lịch' },
          { t: 'Xem cây', d: 'Quay từng cây cho khách chọn', icon: 'users', mock: 'img', img: L(IMG['tung-vuon']), cap: 'Kỹ thuật quay cây tại vườn' },
          { t: 'Chốt cây', d: 'Đặt cọc, chở, trồng tận nơi', icon: 'check', mock: 'img', img: L(IMG['tung-lon']), cap: '✓ Khách đặt cọc giữ cây' },
        ],
        vong: { t: 'Chăm sóc sau xem cây & Remarketing', d: 'Gửi ảnh cây đã chọn, báo giá, mẫu tiểu cảnh mới, ưu đãi khách giới thiệu' },
      },

      bamDuoi: {
        nhan: 'Vì sao bám đuổi của Preny đặc biệt', shopB: 'Vườn B',
        cmpSai: ['Khách im → gửi “Anh còn quan tâm cây không ạ?”', 'Không biết khách trồng ở đâu, muốn cây cao bao nhiêu', 'Khách thấy phiền, bỏ qua tin nhắn'],
        cmpDung: ['Khách nhắn xong im → nhắc đúng nỗi lo của khách (thẻ <b>#tunglahan</b> từ quảng cáo)',
                  'Báo giá xong im → bám đuổi theo giá: gồm công trồng, bảo hành cây sống (thẻ <b>#baogia</b>)',
                  'Đúng nhu cầu, đúng lý do im → khách quay lại hẹn xem cây'],
        hoi: 'Tùng la hán cao 3m giá sao em?',
        traLoiThuong: 'Dạ từ 12 triệu/cây ạ.',
        nhacChung: 'Anh còn quan tâm cây không ạ? 😊',
        refImg: L(IMG['tung-may']), refTen: 'Tùng la hán · trồng tận nơi',
        vd1: {
          ten: 'Khách nhắn xong im',
          kh: 'Sợ chở xa về cây vàng lá lắm em',
          ai: 'Dạ cây bên em dưỡng ổn bầu đất rồi mới chở, bảo hành sống 12 tháng ạ. Anh trồng ở sân trước hay cạnh hồ ạ?',
          tag: '🏷 #tunglahan', tagNote: 'thẻ từ quảng cáo · khách im 1 ngày',
          nhac: 'Anh Hải ơi, em gửi anh <b>ảnh cây trồng ở Quảng Ninh từ đầu năm</b>, giờ vẫn xanh đều tán 🌲 Anh muốn xem cây thật, kỹ thuật <b>gọi video</b> cho anh ạ.',
          dung: '🎯 Theo thẻ #tunglahan: nhắc đúng nỗi lo cây vàng lá',
          khach: 'CN này gọi a xem cây nhé',
        },
        vd2: {
          ten: 'Báo giá xong im',
          kh: 'Tùng la hán bao nhiêu 1 cây em?',
          ai: 'Dạ cây sân vườn <b>từ 12 triệu</b> ạ.',
          tag: '🏷 #baogia', tagNote: 'báo giá xong khách im 2 ngày',
          nhac: 'Anh ơi, kỹ thuật bên em <b>trồng tận nơi</b>, <b>bảo hành cây sống 12 tháng</b> ạ. Xe cẩu trước Tết đang kín dần, em hẹn giờ xem cây cho anh nha?',
          dung: '🎯 Theo thẻ #baogia: bám đuổi theo giá, đúng lý do khách im',
          khach: 'Ok sáng CN gọi a nhé',
        },
      },

      binhLuan: {
        post: '<b>Tùng la hán sân vườn</b> từ 12 triệu/cây · xem cây qua video call, chở và trồng tận nơi, bảo hành cây sống 12 tháng 🌲',
        img: L(IMG['tung-lon']),
        kav: 'TH', kten: 'Trần Thu Hà', hoi: 'Cây để hiên cao tầm 1m giá sao shop?',
        traLoi: 'Dạ chào chị Hà! Bên em vừa nhắn tin tư vấn chi tiết cho chị, chị xem tin nhắn nhé 💬',
        act2: 'Nhắn riêng, gửi mẫu cây để hiên',
        nhan: 'Chào chị Hà! Cây để hiên bên em có <b>tùng la hán bonsai trong chậu</b>, tham khảo <b>từ 3,5 triệu/cây</b> ạ. Em gửi chị ảnh cây thật. Chị cho em xin SĐT để kỹ thuật gọi video cho chị chọn nha!',
        sp: { ten: 'Tùng la hán bonsai chậu', gia: 'từ 3.500.000đ', img: L(IMG['tung-chau']) },
        khach: 'Số mình 0983 427 615 nhé',
      },

      duLieu: {
        shopA: 'Vườn A',
        sai: ['Không có dữ liệu thì tự suy đoán', 'Hứa sai: bảo hành 5 năm, miễn phí chở toàn quốc', 'Khách khiếu nại, vườn mất uy tín'],
        dung: ['Chỉ trả lời theo dữ liệu vườn cung cấp', 'Không chắc chắn → xin khách chờ, AI tạm dừng', 'Báo ngay kỹ thuật vào trả lời'],
        hoi: 'Cây bảo hành mấy năm em? Chở về Hải Phòng có mất phí không?',
        aiSai: 'Dạ <b>bảo hành 5 năm</b>, <b>miễn phí chở toàn quốc</b> luôn anh 🥰',
        thucTe: '⚠ Thực tế: bảo hành cây sống 12 tháng; phí xe cẩu tính theo quãng đường',
        gian: 'Giờ báo thêm phí xe cẩu! Sao hôm trước nói miễn phí? 😠',
        cho: 'Dạ anh chờ em một chút để em kiểm tra chính xác thông tin cho mình nhé!',
        nv: 'Anh Sơn · Kỹ thuật vườn · người thật',
        nvTraLoi: 'Dạ em xin lỗi anh ạ. Cây bên em bảo hành sống 12 tháng, phí xe cẩu tính theo quãng đường. Em gửi anh 2 phương án: chở riêng, hoặc ghép xe đi Hải Phòng để đỡ phí, anh chọn giúp em nhé!',
      },

      tags: {
        rows: [
          { ten: 'Phạm Văn Hải', av: 'VH', kenh: 'fb', msg: 'Tùng la hán cao 3m giá sao em?', gio: '20:11',
            tags: [['FB Ads · Tùng la hán', 'ng'], ['#tunglahan', 'qt'], ['#Cao3m', 'qt'], ['Hẹn xem cây 20/12', 'ht']] },
          { ten: 'Trần Thu Hà', av: 'TH', kenh: 'fb', msg: 'Cây để hiên cao tầm 1m giá sao?', gio: '10:12',
            tags: [['Bình luận bài viết', 'ng'], ['#bonsaichau', 'qt'], ['Đã cho SĐT', 'ht'], ['Gọi lần 1 ✓', 'sa']] },
          { ten: 'Lê Minh Đức', av: 'MĐ', kenh: 'tiktok', msg: 'Resort cần 6 cây cao 4m, có sẵn ko?', gio: '16:30',
            tags: [['TikTok · Video vườn tùng', 'ng'], ['#congtrinh', 'qt'], ['Đã cho SĐT', 'ht'], ['Gọi lần 2 · không bắt máy', 'sa']] },
          { ten: 'Phạm Thu Hằng', av: 'TH', kenh: 'zalo', msg: 'Sân 20m2 trồng cây nào vừa?', gio: '09:05',
            tags: [['Zalo OA', 'ng'], ['#sannho', 'qt'], ['Đang bám đuổi', 'ht']] },
          { ten: 'Hồ Văn Tình', av: 'VT', kenh: 'zalo', msg: 'Giới thiệu anh hàng xóm mua cây', gio: 'Hôm qua',
            tags: [['Zalo · Khách cũ', 'ng'], ['#gioithieu', 'qt'], ['Đã đặt cọc', 'ht'], ['Đã kết nối Zalo', 'za']] },
        ],
        chanDung: {
          ten: 'Phạm Văn Hải', av: 'VH', kenh: 'fb', sub: 'Facebook Messenger · 0904 638 215',
          nhom: [
            ['Nguồn khách', [['Facebook Ads', 'ng'], ['Bài: Tùng la hán', 'ng']]],
            ['Quan tâm', [['#tunglahan', 'qt'], ['#Cao3m', 'qt']]],
            ['Hành trình', [['Nhắn tin 11/12', 'ht'], ['Cho SĐT 16/12', 'ht'], ['Hẹn xem cây 20/12', 'ht']]],
            ['Kỹ thuật gọi', [['Anh Sơn · lần 1 ✓', 'sa']]],
            ['Kết nối', [['Đã kết nối Zalo', 'za'], ['Khách mới · L1', 'lv']]],
          ],
          ghiChu: 'Nhà ở Hải Phòng, sân trước khoảng 60m², có hồ cá koi. Muốn 1 cây tùng la hán cao khoảng 3m cạnh hồ, trồng xong trước Tết. Sợ chở xa về cây vàng lá. Hẹn video call xem cây 9h CN 20/12.',
        },
      },

      chotLai: [
        ['KHÁCH HÀNG', ['Data thô', 'Sự kiện', 'Ads', 'Giới thiệu', 'Tự tìm đến']],
        ['AI CHATBOT', ['Phản hồi nhanh tức thì', 'Hỏi lần lượt từng thông tin', 'Không chốt giá cuối trong chat', 'Lấy SĐT, hẹn xem cây']],
        ['BÁM ĐUỔI', ['Gửi 5 tin nhắn trong 7 ngày: cây thật, chủ nhà đã mua, quy trình trồng, dáng cây']],
        ['XEM CÂY', ['Kỹ thuật quay từng cây qua video call', 'Báo giá, đặt cọc, trồng tận nơi']],
        ['GIỚI THIỆU', ['Gửi cây mới về, ưu đãi khách giới thiệu người quen qua FB và Zalo']],
      ],
    },
  };
})();
