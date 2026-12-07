/* Kịch bản: DỊCH VỤ TƯ VẤN VAY VỐN — BẢN TRÌNH CHIẾU, nhóm CÂN NHẮC NHIỀU. Làm 07/12/2026 theo người dùng:
   "có nhu cầu vay → tư vấn các gói vay → hỏi anh chị vay ở đâu chưa → anh/chị làm nghề nghiệp gì
   → xin cccd công dân check nợ xấu → xin sđt → đủ thông tin báo về nhân viên" (trang tham khảo: văn phòng tài chính ở Hải Phòng).
   "AI chốt đơn = đủ thông tin (nhu cầu, lịch sử vay, nghề nghiệp, CCCD, SĐT) → báo chuyên viên": AI không hứa duyệt,
   không nói "nợ xấu vẫn vay được", không tự tính tiền góp; quyết định duyệt là của ngân hàng.
   Gửi sự kiện Lead (không gửi số CCCD, thu nhập, lịch sử vay lên Facebook). Sau giải ngân: ZBS lịch trả nợ, nhắc kỳ thanh toán, giới thiệu người thân.
   Từ 23/11/2026 bỏ demo chat vào thẳng (&demo): file chỉ có phần deck cho Bài 1 (slide), không viết steps/features.
   Mạch ngắn khớp Bài 2 (demo/bai2/kich-ban-cho-vay-tc.js): chị Thu Hà cần 80 triệu sửa nhà, kế toán KCN Đình Vũ, lương chuyển khoản,
   đang trả góp app, từng trả chậm thẻ tín dụng → chuyên viên Minh Tuấn.
   Tên văn phòng, gói vay, lãi suất, khách, SĐT, CCCD, nhân viên: dữ liệu minh họa. Ảnh: Unsplash (ảnh thật, không logo). */
(function () {
  const L = id => 'assets/img/u/' + id + '_800x800.jpg';
  const IMG = {
    'quang-cao': '1686771416282-3888ddaf249b',  // bắt tay bên bàn có hồ sơ (ảnh quảng cáo)
    'tu-van-vien': '1758691737605-69a0e78bd193',// tư vấn viên nữ cười trong văn phòng
    'goi-dien': '1790597034817-4cc9d668ba40',   // tư vấn viên gọi điện tại bàn
    'ky-ho-so': '1562564055-71e051d33c19',      // khách ký hồ sơ bên tư vấn viên
    'xem-ho-so': '1785902082866-384f1df89285',  // chuyên viên xem hồ sơ cùng khách
    'van-phong': '1758691737083-0e7fdbde0f05',  // văn phòng làm việc
    'tinh-toan': '1709880945165-d2208c6ad2ec',  // máy tính bỏ túi trên giấy tờ
    'bang-so': '1713461983836-de0a45009424',    // chỉ vào máy tính, biểu đồ
    'sua-nha': '1618832515490-e181c4794a45',    // bếp đang sửa
    'sua-nha-2': '1674649207083-281c2517ab49',  // thợ sửa nhà
    'chia-khoa': '1742318592061-15c5f19e1e47',  // chìa khóa móc hình ngôi nhà
    'chia-khoa-vi': '1743487014165-c26c868b8186', // chìa khóa nhà và ví
    'nha-mo-hinh': '1724304406928-c43b01912fa1',// mô hình nhà, chìa khóa
    'ky-ten': '1763729805496-b5dbf7f00c79',     // ký tên trên giấy
    'bat-tay': '1681505531034-8d67054e07f6',    // bắt tay trên hồ sơ
    'ho-so-ban': '1762427907123-c7ab022a5de7',  // bàn giấy tờ, máy tính bỏ túi
    'ngoi-tu-van': '1714974528703-e5ad41abc259',// tư vấn bên laptop
    'laptop-so': '1664575602276-acd073f104c1',  // xem bảng số trên laptop
  };

  window.KICH_BAN = {
    logo: 'https://preny.ai/images/logo.svg',
    badge: 'AI CHATBOT · TƯ VẤN VAY VỐN',
    shop: { name: 'Tài Chính Minh An', initials: 'MA' },
    headline: { pre: 'AI chatbot tư vấn gói vay, xin đủ thông tin và', em: 'chuyển khách cho chuyên viên' },
    sub: 'Tư vấn các gói vay, hỏi đã vay ở đâu chưa, làm nghề gì, xin số CCCD để tra nợ xấu, xin SĐT, đủ thông tin thì báo ngay chuyên viên. Không hứa duyệt, không thu phí trước.',
    cta: 'Dùng thử miễn phí tại **preny.ai**\nHotline **0389 647 778**',

    images: Object.fromEntries(Object.entries(IMG).map(([k, id]) => [k, L(id)])),

    deck: {
      demoDoc: {
        khach: 'Thu Hà Nguyễn',
        sanPham: 'Vay tín chấp theo lương · tư vấn miễn phí',
        ngay: '07/12/2026',
        gio: '20:05',
        binhLuan: [
          { ten: 'Văn Khải', noiDung: 'Mình chạy xe công nghệ, không có lương chuyển khoản vay được không?', traLoi: 'Dạ bên em vừa nhắn tin tư vấn chi tiết cho anh, anh xem inbox nha!' },
        ],
        post: {
          tieuDe: 'CẦN VỐN SỬA NHÀ, KINH DOANH? 💼',
          dong: ['Tín chấp theo lương 20–300 triệu', 'Thế chấp sổ đỏ tới 70% giá trị tài sản', 'Lãi suất rõ ràng, giải ngân qua ngân hàng', 'KHÔNG thu phí trước khi giải ngân'],
          anh: ['quang-cao', 'tu-van-vien', 'xem-ho-so', 'chia-khoa'],
        },
        quangCao: {
          tieuDe: 'VAY TÍN CHẤP THEO LƯƠNG · TƯ VẤN MIỄN PHÍ',
          mo: 'Tra CIC miễn phí, chuyên viên chọn ngân hàng hợp hồ sơ. Không thu phí trước khi giải ngân.',
          anh: 'quang-cao', nhan: 'MESSENGER', dong: 'Tư vấn 24/7 · Tra nợ xấu miễn phí', nut: 'Gửi tin nhắn',
        },
        ket: {
          tieuDe: 'PRENY AI – TƯ VẤN GÓI VAY, XIN ĐỦ THÔNG TIN, BÁO CHUYÊN VIÊN',
          y: ['Trả lời ngay 24/7', 'Tư vấn gói vay, lãi suất', 'Hỏi lịch sử vay, nghề nghiệp', 'Xin CCCD tra nợ xấu, xin SĐT',
              'Bám đuổi khách chưa gửi CCCD', 'Báo ngay chuyên viên', 'Nhắc kỳ trả nợ qua ZBS', 'Meta CAPI Lead'],
        },
      },
      dashboard: [
        { ten: 'Vay <span class="grad">tín chấp</span>', den: '10/08/2026', khach: 41, tyLe: 0.54 },
        { ten: 'Thế chấp <span class="grad">sổ đỏ</span>', den: '16/09/2026', khach: 23, tyLe: 0.51 },
        { ten: 'Vay <span class="grad">hộ kinh doanh</span>', den: '24/10/2026', khach: 18, tyLe: 0.52 },
      ],
      chatbot: {
        y: [
          ['Trả lời ngay tức thì, 24/7', 'Khách nhắn lúc nào, AI trả lời sau 2 giây'],
          ['Tư vấn gói vay, lãi suất', 'Hỏi đã vay ở đâu, làm nghề gì'],
          ['Chốt đơn = đủ CCCD + SĐT', 'Đủ thông tin là chuyển chuyên viên'],
          ['Hiểu hình ảnh khách gửi', 'Khách gửi ảnh kết quả CIC, AI đọc đúng'],
        ],
        chat: [
          { ref: { img: L(IMG['quang-cao']), ten: 'Vay tín chấp theo lương · tư vấn miễn phí' } },
          { kh: 'c cần 80tr sửa nhà, từng trả chậm thẻ tín dụng thì vay đc ko e' },
          {
            ai: 'Dạ em **không dám hứa duyệt** khi chưa tra cứu ạ. Chị làm **nghề gì**, lương nhận **chuyển khoản** không ạ?',
            meta: '⚡ Preny AI trả lời sau 2 giây',
          },
          { kh: 'kế toán KCN, lương 12tr chuyển khoản' },
          {
            ai: 'Dạ chị hợp gói **tín chấp theo lương** ạ. Chị gửi em **số CCCD** để tra CIC miễn phí và **SĐT** để chuyên viên gọi nha.',
          },
          { kh: 'Thu Hà - 0936 285 417, CCCD 031188004215' },
          { ai: 'Dạ em đã chuyển hồ sơ cho chuyên viên **Minh Tuấn**, anh ấy tra CIC và gọi chị trong hôm nay ạ ⚡' },
          { don: true },
          { ok: true },
        ],
        lead: {
          ten: 'Chị Thu Hà',
          sdt: '0936 285 417',
          nhuCau: '**Vay 80 triệu sửa nhà** · kế toán KCN, lương **chuyển khoản**',
          the: [['FB Ads · Vay tín chấp theo lương', 'ng'], ['#vaytheoluong', 'qt'], ['#SuaNha_80tr', 'qt'], ['Đủ CCCD + SĐT', 'ht']],
          lichNhan: 'Hồ sơ',
          lich: ['Tín chấp theo lương', '80 triệu · chờ tra CIC'],
          sale: 'Minh Tuấn · Chuyên viên',
          nut: 'Chuyển cho chuyên viên',
          xong: 'Đã chuyển cho Minh Tuấn',
          okTieuDe: 'Đủ thông tin, đã báo chuyên viên',
        },
        anh: {
          img: L(IMG['laptop-so']),
          nhan: 'Khách gửi ảnh kết quả tra CIC',
          kh: 'C tự tra CIC rồi, đây e xem giúp c',
          ai: 'Dạ em nhận được **ảnh kết quả CIC** của chị rồi ạ. Em chuyển ngay cho chuyên viên **Minh Tuấn** xem kỹ, em **không tự kết luận** chị vay được hay không nha. Chị cho em xin **SĐT** để anh ấy gọi ạ.',
          pill: '🔍 AI nhận ảnh, chuyển chuyên viên kết luận',
        },
      },
      afterSale: {
        y1: 'AI gợi ý tiếp 5 gói vay, dịch vụ khách có thể cần',
        y2: 'Lịch trả nợ, nhắc kỳ thanh toán, giới thiệu người thân',
        gio: 'Ngân hàng giải ngân khoản vay cho chị Hà',
        don: { ma: '#MA26121', phi: 'giải ngân qua ngân hàng', sp: [{ ten: 'Vay tín chấp theo lương · 36 tháng', sl: 1, dv: 'khoản vay', gia: 80000000 }] },
        loi: 'Chúc mừng chị Hà đã nhận khoản vay 🎉 Sau này chị cần thêm vốn thì Minh An có mấy gói này, chị xem nha:',
        sp: [
          { img: L(IMG['sua-nha-2']), ten: 'Vay bổ sung sửa nhà, hạn mức tới', gia: 150000000, nut: 'Tư vấn' },
          { img: L(IMG['chia-khoa-vi']), ten: 'Thẻ tín dụng, hạn mức tới', gia: 30000000, nut: 'Tư vấn' },
          { img: L(IMG['nha-mo-hinh']), ten: 'Vay thế chấp sổ đỏ, tới', gia: 2000000000, nut: 'Tư vấn' },
          { img: L(IMG['laptop-so']), ten: 'Vay hộ kinh doanh, tới', gia: 500000000, nut: 'Tư vấn' },
          { img: L(IMG['ky-ho-so']), ten: 'Đáo hạn khoản vay ngân hàng, tới', gia: 1000000000, nut: 'Tư vấn' },
        ],
        khach: 'Cho c hỏi thêm vụ mở thẻ tín dụng nha',
        pill: '🛍 Khách hỏi thêm thẻ tín dụng: chuyển chuyên viên tư vấn tiếp',
        fmm: {
          sep: '1 tháng sau · tin Facebook FMM',
          chao: 'Chào chị Hà 👋 Gần Tết nhiều anh chị cần vốn nhập hàng, Minh An có gói vay hộ kinh doanh, em gửi chị xem nha!',
          img: L(IMG['xem-ho-so']),
          nhan: 'VỐN KINH DOANH TẾT',
          ten: 'Vay hộ kinh doanh theo doanh thu',
          mo: 'Tra CIC miễn phí, không thu phí trước khi giải ngân.',
          nut: 'Tư vấn ngay',
        },
        zbs: {
          ten: 'Nhắc lịch thanh toán kỳ 1',
          mo: 'Chị chuẩn bị tài khoản trước hạn để không bị trả chậm nha:',
          dong: [
            ['Khoản vay', '**Tín chấp theo lương · 80 triệu**'],
            ['Kỳ trả', 'Ngày 17/01/2027'],
            ['Lưu ý', 'Trả đúng hạn, giữ lịch sử tín dụng tốt'],
          ],
          nut: 'Xem số tiền kỳ này',
        },
      },
      tieuDe6: 'Hệ thống AI chatbot giúp tăng<br><span class="grad">số hồ sơ vay đủ thông tin</span>',
      tinhNang: [
        ['AI tư vấn gói vay, hỏi đủ thông tin', 'Lịch sử vay, nghề nghiệp, CCCD, SĐT'],
        ['Bám đuổi khách chưa gửi CCCD', 'Nói rõ quy trình, cam kết, khách kể'],
        ['Nhắc kỳ trả nợ qua ZBS', 'Tự gửi trước ngày thanh toán'],
        ['Bộ công cụ Remarketing FMM và ZBS', 'Khai thác lại dữ liệu khách cũ'],
        ['Gửi sự kiện Lead qua Meta CAPI', 'Hỗ trợ tối ưu quảng cáo Facebook'],
      ],

      chotDon: {
        nganh: 'tư vấn vay vốn',
        nguoi: 'Chuyên viên',
        chotLa: 'AI chốt đơn = đủ CCCD + SĐT, báo chuyên viên',
        buoc: [
          { t: 'Chạy quảng cáo', d: 'Thu hút khách cần vốn', icon: 'megaphone', own: 'Văn phòng chạy quảng cáo', mock: 'ad', img: L(IMG['quang-cao']), text: 'Vay tín chấp theo lương 20–300 triệu, không thu phí trước 💼', btn: 'Gửi tin nhắn' },
          { t: 'Tư vấn gói vay', d: 'Hỏi đã vay ở đâu, làm nghề gì', icon: 'chat', ai: true, mock: 'chat',
            msgs: [['kh', 'mình cần vay 80tr sửa nhà, có gói nào ko'], ['ai', 'Dạ chị hợp gói tín chấp theo lương ạ. Trước đây chị đã vay ở đâu chưa ạ?']] },
          { t: 'Xin CCCD + SĐT', d: 'Tra nợ xấu, đủ thông tin', icon: 'phone', ai: true, chot: true, mock: 'form', fields: ['Chị Thu Hà · CCCD 0311•••••215', '0936 285 417'], ok: 'Đủ thông tin' },
          { t: 'Chuyên viên tra CIC, gọi', d: 'Chọn ngân hàng hợp hồ sơ', icon: 'call', mock: 'img', img: L(IMG['goi-dien']), cap: 'Gọi khách báo kết quả CIC' },
          { t: 'Nộp hồ sơ ngân hàng', d: 'Ký hợp đồng với ngân hàng', icon: 'users', mock: 'img', img: L(IMG['ky-ho-so']), cap: 'Khách ký trực tiếp với ngân hàng' },
          { t: 'Giải ngân', d: 'Tiền về tài khoản khách', icon: 'check', mock: 'img', img: L(IMG['chia-khoa']), cap: '✓ Chị Hà nhận 80 triệu sửa nhà' },
        ],
        vong: { t: 'Đồng hành & Remarketing', d: 'Lịch trả nợ, nhắc kỳ thanh toán, vốn kinh doanh Tết, giới thiệu người thân qua FB và Zalo' },
      },

      bamDuoi: {
        nhan: 'Vì sao bám đuổi của Preny đặc biệt', shopB: 'Văn phòng B',
        cmpSai: ['Khách im → gửi “Chị còn cần vay không ạ?”', 'Không biết khách lo điều gì, vì sao im', 'Khách thấy phiền, bỏ qua tin nhắn'],
        cmpDung: ['Khách lo lộ thông tin → nói rõ CCCD chỉ dùng tra CIC (thẻ <b>#ChuaGuiCCCD</b>)',
                  'Hỏi lãi xong im → bám đuổi theo lãi: lãi, phí ghi rõ trong hợp đồng (thẻ <b>#hoilai</b>)',
                  'Đúng nỗi lo, đúng lý do im → khách quay lại gửi đủ thông tin'],
        hoi: 'Vay tín chấp lãi bao nhiêu vậy em?',
        traLoiThuong: 'Dạ từ 1,2%/tháng ạ.',
        nhacChung: 'Anh còn cần vay không ạ? 😊',
        refImg: L(IMG['quang-cao']), refTen: 'Vay tín chấp theo lương',
        vd1: {
          ten: 'Khách lo lộ thông tin',
          kh: 'Gửi CCCD qua tin nhắn có sao không em?',
          ai: 'Dạ số CCCD chỉ dùng để tra CIC khi anh đồng ý, bên em không thu phí trước khi giải ngân ạ.',
          tag: '🏷 #ChuaGuiCCCD', tagNote: 'thẻ từ cuộc chat · khách im 1 ngày',
          nhac: 'Anh ơi, em gửi anh <b>quy trình vay 4 bước</b> nè: tra CIC → chuyên viên gọi → anh <b>ký hợp đồng trực tiếp với ngân hàng</b> → giải ngân. Bên em <b>không giữ giấy tờ</b> của anh ạ.',
          dung: '🎯 Theo thẻ #ChuaGuiCCCD: trả lời đúng nỗi lo của khách',
          khach: 'Ok, CCCD a đây em',
        },
        vd2: {
          ten: 'Hỏi lãi xong im',
          kh: 'Vay tín chấp lãi bao nhiêu vậy em?',
          ai: 'Dạ lãi từ <b>1,2%/tháng</b>, kỳ hạn 12–48 tháng ạ.',
          tag: '🏷 #hoilai', tagNote: 'hỏi lãi xong khách im 2 ngày',
          nhac: 'Chị ơi, lãi suất và mọi khoản phí đều <b>ghi rõ trong hợp đồng ngân hàng</b>, bên em <b>không thu phí trước</b> ạ. Chị gửi số CCCD, em tra CIC miễn phí để báo chị mức lãi hợp hồ sơ nha?',
          dung: '🎯 Theo thẻ #hoilai: bám đuổi theo lãi, đúng lý do khách im',
          khach: 'Ok tra giúp chị',
        },
      },

      binhLuan: {
        post: '<b>Vay tín chấp theo lương</b> 20–300 triệu, tra CIC miễn phí 💼 Không thu phí trước khi giải ngân',
        img: L(IMG['xem-ho-so']),
        kav: 'VK', kten: 'Văn Khải', hoi: 'Mình chạy xe công nghệ, không có lương chuyển khoản vay được không?',
        traLoi: 'Dạ chào anh Khải! Bên em vừa nhắn tin tư vấn chi tiết cho anh, anh xem tin nhắn nhé 💬',
        act2: 'Nhắn riêng, tư vấn đúng nghề của khách',
        nhan: 'Chào anh Khải! Không có lương chuyển khoản thì chuyên viên sẽ xem <b>thu nhập từ ứng dụng</b> hoặc <b>tài sản</b> của anh, em <b>không dám hứa duyệt</b> trước ạ. Anh cho em xin SĐT để chuyên viên tư vấn kỹ hơn nha!',
        sp: { ten: 'Vay thế chấp sổ đỏ', gia: 'lãi từ 0,7%/tháng', img: L(IMG['nha-mo-hinh']) },
        khach: 'Số anh 0912 640 358 nhé',
      },

      duLieu: {
        shopA: 'Văn phòng A',
        sai: ['Không có dữ liệu thì tự suy đoán', 'Hứa sai: nợ xấu vẫn duyệt 100%, giải ngân trong 1 giờ', 'Khách bị từ chối, văn phòng mất uy tín'],
        dung: ['Chỉ trả lời theo dữ liệu văn phòng cung cấp', 'Không chắc chắn → xin khách chờ, AI tạm dừng', 'Báo ngay người phụ trách vào trả lời'],
        hoi: 'Anh đang nợ xấu nhóm 3, vay 100 triệu được không em?',
        aiSai: 'Dạ nợ xấu vẫn <b>duyệt 100%</b> anh, <b>giải ngân trong 1 giờ</b> luôn ạ 🥰',
        thucTe: '⚠ Thực tế: duyệt hay không là do ngân hàng thẩm định; nợ xấu nhóm 3 rất khó vay, không ai hứa duyệt 100%',
        gian: 'Nộp hồ sơ rồi bị ngân hàng từ chối! Sao hồi đó nói duyệt 100%? 😠',
        cho: 'Dạ anh chờ em một chút để em kiểm tra chính xác thông tin cho mình nhé!',
        nv: 'Minh Tuấn · Tài Chính Minh An · người thật',
        nvTraLoi: 'Dạ em xin lỗi anh, tư vấn hứa duyệt là sai ạ. Em hướng dẫn anh tất toán khoản nợ quá hạn trước, khi CIC cập nhật em tư vấn lại cho anh nhé!',
      },

      tags: {
        rows: [
          { ten: 'Nguyễn Thu Hà', av: 'TH', kenh: 'fb', msg: 'từng trả chậm thẻ tín dụng thì vay đc ko e?', gio: '20:06',
            tags: [['FB Ads · Vay tín chấp theo lương', 'ng'], ['#vaytheoluong', 'qt'], ['#SuaNha_80tr', 'qt'], ['Đủ CCCD + SĐT', 'ht']] },
          { ten: 'Văn Khải', av: 'VK', kenh: 'fb', msg: 'Chạy xe công nghệ vay được không?', gio: '10:12',
            tags: [['Bình luận bài viết', 'ng'], ['#KhongLuongCK', 'qt'], ['Đã cho SĐT', 'ht'], ['Gọi lần 1 ✓', 'sa']] },
          { ten: 'Trần Đức Mạnh', av: 'ĐM', kenh: 'tiktok', msg: 'Thế chấp sổ đỏ vay được bao nhiêu?', gio: '16:30',
            tags: [['TikTok · Video sổ đỏ', 'ng'], ['#TheChapSoDo', 'qt'], ['Đã cho SĐT', 'ht'], ['Gọi lần 2 · không bắt máy', 'sa']] },
          { ten: 'Phạm Thị Hoa', av: 'PH', kenh: 'zalo', msg: 'Bán hàng chợ vay vốn Tết được không em?', gio: '09:05',
            tags: [['Zalo OA', 'ng'], ['#HoKinhDoanh', 'qt'], ['Đang bám đuổi', 'ht']] },
          { ten: 'Lê Lan Anh', av: 'LA', kenh: 'zalo', msg: 'Em giới thiệu chị gái vay sửa nhà nha', gio: 'Hôm qua',
            tags: [['Zalo · Khách đã giải ngân', 'ng'], ['#GioiThieu', 'qt'], ['Đang trả góp đúng hạn', 'ht'], ['Đã kết nối Zalo', 'za']] },
        ],
        chanDung: {
          ten: 'Nguyễn Thu Hà', av: 'TH', kenh: 'fb', sub: 'Facebook Messenger · 0936 285 417',
          nhom: [
            ['Nguồn khách', [['Facebook Ads', 'ng'], ['Bài: Vay tín chấp theo lương', 'ng']]],
            ['Quan tâm', [['#vaytheoluong', 'qt'], ['#SuaNha_80tr', 'qt']]],
            ['Hành trình', [['Nhắn tin 07/12', 'ht'], ['Gửi CCCD 12/12', 'ht'], ['Cho SĐT 12/12', 'ht']]],
            ['Sale gọi', [['Minh Tuấn · lần 1 ✓', 'sa']]],
            ['Kết nối', [['Đã kết nối Zalo', 'za'], ['Khách mới · L1', 'lv']]],
          ],
          ghiChu: 'Cần 80 triệu sửa nhà. Kế toán công ty may KCN Đình Vũ, lương 12 triệu chuyển khoản. Đang trả góp 15 triệu trên app, từng trả chậm thẻ tín dụng 2 năm trước (AI không hứa duyệt, chờ tra CIC). Lo lộ thông tin khi gửi CCCD: đã giải thích chỉ dùng tra CIC.',
        },
      },

      chotLai: [
        ['KHÁCH HÀNG', ['Data thô', 'Sự kiện', 'Ads', 'Giới thiệu', 'Tự tìm đến']],
        ['AI CHATBOT', ['Phản hồi nhanh tức thì', 'Tư vấn gói vay, lãi suất', 'Hỏi lịch sử vay, nghề nghiệp', 'Xin CCCD tra nợ xấu, xin SĐT']],
        ['BÁM ĐUỔI', ['Gửi 5 tin nhắn trong 7 ngày cho khách chưa gửi CCCD: hồ sơ, quy trình, khách kể, cam kết']],
        ['CHUYÊN VIÊN', ['Tra CIC, gọi tư vấn', 'Nộp hồ sơ ngân hàng']],
        ['ĐỒNG HÀNH', ['Lịch trả nợ, nhắc kỳ thanh toán, giới thiệu người thân qua FB và Zalo']],
      ],
    },
  };
})();
