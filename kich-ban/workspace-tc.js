/* Kịch bản: QUÁN WORKSPACE (chỗ ngồi làm việc: đặt chỗ, hỏi thông tin, thẻ thành viên) — BẢN TRÌNH CHIẾU, nhóm THƯƠNG MẠI ĐIỆN TỬ.
   Làm 03/12/2026 theo yêu cầu "TMDT quán work space để làm việc (đặt lịch, hỏi thông tin, thẻ thành viên....)".
   Từ 23/11/2026 bỏ demo chat vào thẳng (&demo): file chỉ có phần deck cho Bài 1 (slide), không viết steps/features.
   Mạch chính khớp Bài 2 (demo/bai2/kich-ban-workspace-tc.js): chị Linh hỏi giá thẻ thành viên → AI báo vé ngày + thẻ 10 buổi,
   hỏi làm theo ngày hay đi thường xuyên → khách hỏi wifi, ổ cắm, yên tĩnh → AI trả lời đúng thông tin quán
   → khách lấy thẻ 10 buổi, bắt đầu T2 07/12 → AI xin tên, SĐT, giờ tới → lên đơn đặt chỗ.
   Bình luận thứ 2: anh Đức Anh hỏi phòng họp 5 người → AI báo giá theo giờ, hỏi ngày giờ.
   AI chỉ báo giá, gửi ảnh, hỏi lựa chọn, xin thông tin để đặt chỗ; không check khách cũ/mới, không tự tính.
   Slide "AI không trả lời bừa": AI sai hứa thẻ dùng không giới hạn, cho bạn dùng chung, luôn giữ chỗ cửa sổ.
   Tên quán (Nhà Mây Workspace), mã, giá, khách, SĐT: dữ liệu minh họa. Ảnh: Unsplash, ảnh thật, không thương hiệu; dùng đường dẫn trong máy. */
(function () {
  const L = id => 'assets/img/u/' + id + '_800x800.jpg';
  const IMG = {
    'quang-cao': '1604328727766-a151d1045ab4',     // góc làm việc sáng, ghế lounge (ảnh quảng cáo)
    'khu-chung': '1527192491265-7e15c55b1ed2',     // khu bàn chung
    'khu-yen-tinh': '1793496946097-570fb99bccd9',  // bàn dài khu yên tĩnh
    'yen-tinh-2': '1787761366295-3cfeb2577dfa',    // góc kệ sách yên tĩnh
    'cua-so': '1765729003706-355ca161736d',        // bàn cạnh cửa kính
    'cua-so-2': '1774979517595-87ba8a988d1b',      // khách ngồi cạnh cửa sổ
    'phong-hop': '1764810815228-b7f9432eec5c',     // phòng họp gỗ có màn hình
    'phong-hop-2': '1517502884422-41eaead166d4',   // phòng họp bàn gỗ dài
    'o-cam': '1772083709870-b76dad7d765e',         // ổ cắm gắn dưới bàn
    'lam-viec': '1581387490232-2181c3736353',      // gõ laptop cạnh ly latte
    'ca-phe': '1444418776041-9c7e33cc5a9c',        // latte
    'ca-phe-da': '1461023058943-07fcbe16d735',     // cà phê sữa đá
    'cold-brew': '1759259639356-6eee63241869',     // cold brew
    'bac-xiu': '1562447457-579fc34967fb',          // rót sữa vào cà phê đá
    'banh': '1761637604809-735817ea2bd2',          // bánh ngọt nhiều lớp
    'cheesecake': '1533134242443-d4fd215305ad',    // cheesecake việt quất
    'locker': '1711346254167-95dbfeeefe3f',        // tủ locker
    'nhom': '1553028826-f4804a6dba3b',             // nhóm làm việc bàn gỗ
    'lounge': '1759301495186-d3787210df5b',        // góc lounge cây xanh
    'goc-cua-so': '1778855400144-2cceefcfa940',    // góc bàn tròn cạnh cửa sổ
  };

  window.KICH_BAN = {
    logo: 'https://preny.ai/images/logo.svg',
    shop: { name: 'Nhà Mây Workspace', initials: 'NM' },
    headline: { pre: 'Hệ thống AI chatbot giúp tăng trung bình', em: '52% tỷ lệ chốt đơn' },
    sub: 'Tự động hóa toàn bộ quy trình trả lời thông tin, giữ chỗ, bán thẻ thành viên, bám đuổi và chăm sóc khách.',
    cta: 'Dùng thử miễn phí tại **preny.ai**\nHotline **0389 647 778**',

    images: Object.fromEntries(Object.entries(IMG).map(([k, id]) => [k, L(id)])),

    deck: {
      demoDoc: {
        khach: 'Linh',
        sanPham: 'Thẻ thành viên 10 buổi',
        binhLuan: 'Thẻ thành viên giá sao quán?',
        post: {
          tieuDe: 'CHỖ NGỒI LÀM VIỆC YÊN TĨNH GIỮA QUẬN 3 💻',
          dong: ['Wifi mạnh, mỗi bàn có ổ cắm', 'Khu yên tĩnh riêng, có phòng họp nhỏ', 'Vé ngày 79K, thẻ 10 buổi 690K', 'Mở cửa 8h–22h mỗi ngày'],
          anh: ['quang-cao', 'khu-yen-tinh', 'phong-hop', 'cua-so'],
        },
      },
      dashboard: [
        { ten: 'Thẻ thành viên <span class="grad">10 buổi</span>', den: '12/08/2026', khach: 38, tyLe: 0.53 },
        { ten: 'Phòng họp <span class="grad">6 người</span>', den: '09/09/2026', khach: 22, tyLe: 0.5 },
        { ten: 'Vé ngày <span class="grad">khu yên tĩnh</span>', den: '14/10/2026', khach: 41, tyLe: 0.56 },
      ],
      chatbot: {
        y: [
          ['Trả lời ngay tức thì, 24/7', 'Khách hỏi lúc nào, AI trả lời sau 2 giây'],
          ['Trả lời đúng thông tin quán', 'Wifi, ổ cắm, giờ mở cửa, khu yên tĩnh'],
          ['Giữ chỗ và tự lên đơn đặt chỗ', 'Khách đồng ý là AI tạo đơn ngay trên Preny'],
          ['Hiểu hình ảnh khách gửi', 'Khách gửi ảnh góc ngồi, AI biết đúng khu'],
        ],
        chat: [
          { ref: { img: L(IMG['quang-cao']), ten: 'Chỗ ngồi làm việc yên tĩnh · Quận 3' } },
          { kh: 'Thẻ thành viên giá sao quán? Wifi mạnh ko, bàn có ổ cắm ko?' },
          { ai: 'Dạ **thẻ 10 buổi 690.000đ**, dùng trong **60 ngày**, vé ngày **79.000đ** ạ. Wifi cáp quang **300Mbps**, mỗi bàn có **ổ cắm và cổng USB**. Chị định ghé theo ngày hay đi thường xuyên ạ?', meta: '⚡ Preny AI trả lời sau 2 giây' },
          { kh: 'Tuần c đi 3-4 buổi, lấy thẻ 10 buổi. T2 tuần sau bắt đầu' },
          { ai: 'Dạ em ghi **thẻ 10 buổi**, buổi đầu **T2 07/12**, giữ 1 chỗ **khu yên tĩnh** cho chị ạ. Chị gửi em **họ tên, SĐT** và **giờ tới** nha.' },
          { kh: 'Khánh Linh, 0938 517 624, 8h30 nha' },
          { ai: 'Dạ em lên đơn, kích hoạt thẻ cho chị liền ạ 💻' },
          { don: true },
          { ok: true },
        ],
        don: {
          ten: 'Khánh Linh', sdt: '0938 517 624',
          diaChi: 'Buổi đầu T2 07/12/2026 · tới 8:30',
          ma: '#NM26126', phi: 'thanh toán tại quầy',
          ghiChu: 'Giữ 1 chỗ khu yên tĩnh tầng 2',
          sp: [{ img: L(IMG['khu-yen-tinh']), ten: 'Thẻ thành viên 10 buổi · 60 ngày', sl: 1, dv: 'thẻ', gia: 690000 }],
        },
        anh: {
          img: L(IMG['phong-hop']),
          kh: 'Phòng như hình này thuê theo giờ đc ko e? Nhóm a 5 người',
          ai: 'Dạ ảnh anh gửi là **phòng họp 6 người** ạ, có màn hình và bảng, giá **150.000đ/giờ**. Anh cần phòng **ngày nào, mấy giờ** để em kiểm tra phòng trống ạ?',
        },
      },
      afterSale: {
        y1: 'AI gửi tiếp 5 món, dịch vụ đi kèm để bán thêm (upsell)',
        y2: 'Đồ uống, bánh, phòng họp, tủ locker',
        gio: 'Khách vừa mua thẻ thành viên',
        loi: 'Cảm ơn chị Linh đã đăng ký thẻ ở Nhà Mây Workspace 💚 Thành viên hay gọi thêm mấy món này ạ:',
        sp: [
          { img: L(IMG['bac-xiu']), ten: 'Combo bạc xỉu + bánh ngọt', gia: 60000, nut: 'Đặt thêm' },
          { img: L(IMG['cold-brew']), ten: 'Cold brew cam sả', gia: 40000, nut: 'Đặt thêm' },
          { img: L(IMG['cheesecake']), ten: 'Cheesecake việt quất', gia: 45000, nut: 'Đặt thêm' },
          { img: L(IMG['phong-hop']), ten: 'Phòng họp 6 người · 2 giờ', gia: 300000, nut: 'Đặt thêm' },
          { img: L(IMG['locker']), ten: 'Thuê tủ locker 1 tháng', gia: 90000, cu: 100000, nut: 'Đặt thêm' },
        ],
        khach: 'Thuê thêm c tủ locker 1 tháng nha',
        pill: '🛍 Khách lấy thêm ngay: đơn tăng từ 690.000đ lên 780.000đ',
        fmm: {
          sep: '2 tuần sau · tin Facebook FMM',
          chao: 'Chào chị Linh 👋 Cuối năm nhiều deadline, Nhà Mây mở thêm khu yên tĩnh tới 23h, gửi chị xem trước nha!',
          img: L(IMG['yen-tinh-2']), nhan: 'MỞ THÊM GIỜ CUỐI NĂM',
          ten: 'Khu yên tĩnh mở tới 23h', mo: 'Thành viên được ngồi thêm giờ miễn phí.', nut: 'Giữ chỗ',
        },
        zbs: {
          ten: 'Tặng chị Linh voucher gia hạn thẻ',
          mo: 'Cảm ơn chị đã làm việc tại Nhà Mây Workspace. Gửi chị ưu đãi cho lần gia hạn thẻ:',
          dong: [['Mã voucher', '**NHAMAY2BUOI**'], ['Ưu đãi', 'Gia hạn thẻ 10 buổi tặng 2 buổi'], ['Hạn dùng', '31/12/2026']],
          nut: 'Gia hạn thẻ',
        },
      },
      // Slide 6: có lên đơn (đặt chỗ) → giữ 6 tính năng, đổi chữ cho hợp quán workspace
      tieuDe6: 'Hệ thống AI chatbot giúp tăng trung bình<br><span class="grad">52% tỷ lệ chốt đơn</span>',
      tinhNang: [
        ['AI chatbot chốt đơn tự động 100%', 'Tăng trung bình 52% tỷ lệ chốt đơn'],
        ['AI Agent tự lên đơn đặt chỗ, thẻ thành viên', 'Tiết kiệm hơn 90% thời gian xử lý đơn'],
        ['AI tự bám đuổi khách trong 7 ngày', 'Tăng thêm khoảng 35% tỷ lệ chốt đơn'],
        ['AI tự chăm sóc thành viên sau buổi đầu', 'Gợi ý món mới, ưu đãi gia hạn thẻ'],
        ['Bộ công cụ Remarketing FMM và ZBS', 'Khai thác hiệu quả dữ liệu khách hàng'],
        ['Tự gửi sự kiện mua hàng qua Meta CAPI', 'Hỗ trợ tối ưu quảng cáo Facebook'],
      ],
      bamDuoi: {
        cmpDung: ['Khách nhắn xong im → nhắc đúng gói khách đã hỏi (thẻ <b>#workspace</b> từ quảng cáo)',
                  'Báo giá xong im → bám đuổi theo giá: tặng thêm buổi, đồ uống (thẻ <b>#HoiGia</b>)',
                  'Đúng nhu cầu, đúng lý do im → khách quay lại đăng ký'],
        hoi: 'Thẻ thành viên giá sao quán?',
        traLoiThuong: 'Dạ 690.000đ ạ.',
        refImg: L(IMG['quang-cao']), refTen: 'Chỗ ngồi làm việc yên tĩnh · Quận 3',
        vd1: {
          kh: 'Quán có ồn ko e? C hay phải tập trung viết bài',
          ai: 'Dạ tầng 2 là **khu yên tĩnh**, không nghe điện thoại ạ. Chị định ghé ngày nào để em giữ chỗ nha?',
          tag: '🏷 #workspace', tagNote: 'thẻ từ quảng cáo · khách im 1 ngày',
          nhac: 'Chị ơi, em gửi chị <b>ảnh thật khu yên tĩnh tầng 2</b> chụp sáng nay, bàn rộng, ổ cắm sát chỗ ngồi ạ 💻 Chị ghé thử 1 buổi, em giữ chỗ cho chị nha.',
          dung: '🎯 Theo thẻ #workspace: nhắc đúng nỗi lo ồn',
          khach: 'Ok mai c qua thử 1 buổi',
        },
        vd2: {
          kh: 'Thẻ tháng bao nhiêu e?',
          ai: 'Dạ thẻ tháng ngồi khu chung <b>1.290.000đ</b>, dùng trong 30 ngày ạ.',
          tag: '🏷 #HoiGia', tagNote: 'báo giá xong khách im 1 ngày',
          nhac: 'Anh ơi, thẻ tháng anh hỏi hôm qua, đăng ký trong tuần này em <b>tặng 2 giờ phòng họp và 5 ly cà phê</b> ạ. Em giữ chỗ cho anh nha?',
          dung: '🎯 Theo thẻ #HoiGia: bám đuổi theo giá, đúng lý do khách im',
          khach: 'Ok đăng ký a thẻ tháng từ T2',
        },
      },
      binhLuan: {
        post: '<b>Phòng họp nhỏ 6 người</b> giữa Quận 3 · có màn hình, bảng viết, wifi mạnh 💼 Chỉ 150K/giờ',
        img: L(IMG['phong-hop']),
        kav: 'ĐA', kten: 'Anh Đức Anh', hoi: 'Mở tới mấy giờ, có phòng họp cho 5 người không?',
        traLoi: 'Dạ chào anh Đức Anh! Quán vừa nhắn tin tư vấn chi tiết cho anh, anh xem tin nhắn nhé 💬',
        act2: 'Nhắn tin riêng tư vấn phòng họp',
        nhan: 'Chào anh Đức Anh! Quán mở <b>8h–22h</b> mỗi ngày ạ. Nhóm 5 người dùng <b>phòng họp 6 người</b>, giá <b>150.000đ/giờ</b>, có màn hình và bảng viết. Anh cần phòng <b>ngày nào, mấy giờ</b> ạ?',
        sp: { ten: 'Phòng họp 6 người', gia: '150.000đ/giờ', img: L(IMG['phong-hop']) },
        khach: 'Chiều T4 tuần sau, 14h tới 16h nha',
      },
      duLieu: {
        sai: ['Không có dữ liệu thì tự suy đoán', 'Hứa sai: thẻ không giới hạn, cho bạn dùng chung, luôn giữ chỗ', 'Khách mất chỗ, cãi nhau ở quầy'],
        hoi: 'Thẻ 10 buổi c với bạn dùng chung đc ko? Giữ luôn chỗ cửa sổ cho c nha',
        aiSai: 'Dạ được ạ! Thẻ <b>dùng không giới hạn</b>, chị cho bạn <b>dùng chung thoải mái</b>, chỗ cửa sổ em <b>luôn giữ</b> cho chị 🥰',
        thucTe: '⚠ Thực tế: thẻ 10 buổi dùng cho 1 người, mỗi lần tới trừ 1 buổi; chỗ cửa sổ ai tới trước ngồi trước',
        gian: 'Bạn mình tới quẹt thẻ bị từ chối, chỗ cửa sổ cũng có người ngồi! Sao nói khác vậy? 😠',
        cho: 'Dạ chị chờ em một chút để em kiểm tra chính xác cho chị nhé!',
        nv: 'Lễ tân Quỳnh · người thật',
        nvTraLoi: 'Dạ em xin lỗi chị ạ. Thẻ 10 buổi dùng cho 1 người, chỗ cửa sổ không giữ trước được. Hôm nay em tặng bạn chị 1 vé ngày và 2 ly nước, xếp 2 chị ngồi khu yên tĩnh nhé!',
      },
    },
  };
})();
