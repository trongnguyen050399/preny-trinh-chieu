// Nhà xe · Thông tin, giá và quy trình minh họa. Ảnh Unsplash. Chủ xe quyết định nhận chuyến và thu tiền.
window.KICH_BAN = {
  logo: 'https://preny.ai/images/logo.svg',
  shop: { name: 'Nhà xe Mây Biển 27', initials: 'MB' },
  headline: { pre: 'Preny AI trực tin nhắn nhà xe 24/7', em: 'Gắn thẻ từng nhu cầu để chủ xe gọi chốt' },
  sub: 'Xe ghép Tiền Hải → Hà Nội',
  cta: 'Dùng thử miễn phí tại **preny.ai**',
  images: {
    xe: 'assets/img/u/1760713164476-7eb5063b3d07_800x800.jpg',
    trang: 'assets/img/u/1789044488410-839d90ac9061_800x800.jpg',
    duong: 'assets/img/u/1690278289651-895463644114_800x800.jpg',
    ghe: 'assets/img/u/1770290405640-5daf7593c92a_800x800.jpg',
    vali: 'assets/img/u/1660082120861-952dc7ad9652_800x800.jpg',
    hang: 'assets/img/u/1607166452427-7e4477079cb9_800x800.jpg',
    bay: 'assets/img/u/1603792835233-f4f7c2497d4f_800x800.jpg'
  },
  deck: {
    dashboard: [
      { ten: 'Khách đi ghép · Minh họa', den: '15/12/2026', khach: 41, tyLe: 0.56 },
      { ten: 'Khách bao xe · Minh họa', den: '15/12/2026', khach: 23, tyLe: 0.47 },
      { ten: 'Khách gửi hàng · Minh họa', den: '15/12/2026', khach: 18, tyLe: 0.53 }
    ],
    chatbot: {
      gio: '22h47 · Khách hỏi chuyến sáng thứ Bảy',
      y: [
        [ 'Trực tin nhắn 24/7', 'Khách nhắn khuya vẫn được báo giá' ],
        [ 'Hỏi đúng thông tin chuyến đi', 'Ngày giờ, số khách, điểm đón và trả' ],
        [ 'Gắn thẻ, chuyển chủ xe', 'Chủ xe gọi chốt chuyến và khoản cọc' ],
        [ 'Khách gửi ảnh kiện hàng', 'Xin kích thước và nơi giao nhận' ]
      ],
      chat: [
        {
          ref: { img: 'assets/img/u/1760713164476-7eb5063b3d07_800x800.jpg', ten: 'Xe ghép Tiền Hải → Hà Nội' }
        },
        { kh: 'Tiền Hải đi Hà Nội ghép mấy tiền 1 người em?' },
        { ai: 'Dạ tuyến Tiền Hải đi Hà Nội giá ghép từ **250.000đ/người** ạ. Chị đi mấy người, ngày nào ạ?' },
        { kh: '2 người sáng 19/12, 6h đi được không? Có 1 vali.' },
        { ai: 'Chị muốn đón ở đâu và xuống chỗ nào bên Hà Nội ạ?' },
        { kh: 'Đón ở thị trấn Tiền Hải, trả Mỹ Đình. Cọc bao nhiêu em?' },
        { ai: 'Anh Nam sẽ trao đổi tiền cọc khi xác nhận chuyến ạ. Chị cho em xin SĐT để anh gọi lại nhé.' },
        { kh: 'Thảo 09xx xxx 716 nhé.' },
        { ai: 'Dạ em chuyển anh Nam yêu cầu ghép 2 chỗ lúc 6h cho chị rồi ạ.' },
        { don: true },
        { ok: true }
      ],
      lead: {
        ten: 'Chị Thảo',
        sdt: '09xx xxx 716',
        nhuCau: '2 khách, 1 vali. Đón tại thị trấn Tiền Hải, trả ở Mỹ Đình. Muốn đi ghép lúc 6h ngày 19/12.',
        the: [ [ '#XeGhep', 'qt' ], [ '#TH_HN', 'ng' ], [ '#ChoGoi', 'ht' ] ],
        lichNhan: 'Giờ khách muốn đi',
        lich: [ 'Tiền Hải → Mỹ Đình', '06:00 · Thứ Bảy 19/12' ],
        sale: 'Anh Nam · Chủ xe',
        nut: 'Giao chủ xe',
        xong: 'Đã chuyển anh Nam',
        okTieuDe: 'Đã chuyển yêu cầu · Chờ gọi'
      },
      anh: {
        img: 'assets/img/u/1607166452427-7e4477079cb9_800x800.jpg',
        nhan: 'Khách gửi ảnh kiện hàng',
        kh: 'Có nhận gửi thùng này lên Hà Nội không em?',
        ai: 'Dạ anh cho em xin **loại hàng, kích thước và cân nặng** nhé. Mình gửi từ đâu và giao ở đâu ạ?',
        pill: 'Gắn thẻ #GuiHang để chủ xe gọi báo phí'
      }
    },
    afterSale: {
      y1: 'Hỏi khách có cần đặt chuyến chiều về',
      y2: 'Gửi tuyến xe phù hợp để khách liên hệ lại',
      gio: 'Sau chuyến Tiền Hải đi Hà Nội',
      loi: 'Chị Thảo ơi, hai chị đi xe sáng nay thấy thế nào ạ? Em gửi chị giá tham khảo từng tuyến để khi cần đi về chị tiện xem nhé.',
      sp: [
        {
          img: 'assets/img/u/1760713164476-7eb5063b3d07_800x800.jpg',
          ten: 'Hà Nội → Tiền Hải · từ',
          gia: 250000,
          nut: 'Hỏi chủ xe'
        },
        {
          img: 'assets/img/u/1770290405640-5daf7593c92a_800x800.jpg',
          ten: 'Tiền Hải → Hà Nội · từ',
          gia: 250000,
          nut: 'Hỏi chủ xe'
        },
        {
          img: 'assets/img/u/1690278289651-895463644114_800x800.jpg',
          ten: 'Hà Nam → Thái Bình · từ',
          gia: 160000,
          nut: 'Hỏi chủ xe'
        },
        {
          img: 'assets/img/u/1789044488410-839d90ac9061_800x800.jpg',
          ten: 'Nam Định → Hà Nội · từ',
          gia: 200000,
          nut: 'Hỏi chủ xe'
        },
        {
          img: 'assets/img/u/1607166452427-7e4477079cb9_800x800.jpg',
          ten: 'Gửi kiện nhỏ · từ',
          gia: 80000,
          nut: 'Hỏi chủ xe'
        }
      ],
      khach: 'Chiều Chủ nhật chị về Tiền Hải, có ghép được 2 chỗ không?',
      pill: 'Gắn thẻ #ChieuVe · Chuyển chủ xe kiểm tra',
      fmm: {
        sep: 'Khi khách hỏi chiều về',
        chao: 'Chị muốn đón ở Mỹ Đình hay điểm khác ạ? Chị gửi giờ dự kiến để anh Nam kiểm tra chuyến nhé.',
        img: 'assets/img/u/1760713164476-7eb5063b3d07_800x800.jpg',
        nhan: 'CHIỀU VỀ',
        ten: 'Hà Nội → Tiền Hải',
        mo: 'Giá ghép tham khảo từ 250.000đ/người.',
        nut: 'Gửi giờ muốn đi'
      },
      zbs: {
        sep: 'Sau chuyến đi · Zalo',
        ten: 'Cảm ơn chị Thảo đã đi xe',
        mo: 'Chị góp ý giúp nhà xe về giờ đón và chỗ ngồi nhé.',
        dong: [ [ 'Ngày đi', '19/12/2026' ], [ 'Tuyến', 'Tiền Hải → Hà Nội' ], [ 'Số khách', '2 người' ] ],
        nut: 'Gửi phản hồi'
      }
    },
    tieuDe6: 'AI trực chat 24/7, gắn thẻ<br><span class="grad">để chủ xe gọi chốt chuyến</span>',
    tinhNang: [
      [ 'Trả lời khách cả khi chủ xe đang lái', 'Tư vấn xe ghép, bao xe và gửi hàng' ],
      [ 'Gắn thẻ theo nhu cầu', 'Phân loại dịch vụ, tuyến và giờ đi' ],
      [ 'Bám đuổi khi còn thiếu thông tin', 'Xin điểm đón, điểm trả và SĐT' ],
      [ 'Chuyển khách cho chủ xe', 'Chủ xe gọi chốt giá, cọc hoặc thanh toán' ],
      [ 'Gửi sự kiện Lead qua Meta CAPI', 'Ghi nhận khách để lại SĐT' ]
    ],
    chotDon: {
      nganh: 'nhà xe',
      nguoi: 'Chủ xe',
      chotLa: 'AI lấy thông tin và SĐT',
      buoc: [
        {
          t: 'Quảng cáo',
          d: 'Xe ghép, bao xe, gửi hàng',
          icon: 'megaphone',
          own: 'Nhà xe chạy quảng cáo',
          mock: 'ad',
          img: 'assets/img/u/1760713164476-7eb5063b3d07_800x800.jpg',
          text: 'Xe ghép Tiền Hải → Hà Nội',
          btn: 'Gửi tin nhắn'
        },
        {
          t: 'Tư vấn 24/7',
          d: 'Hỏi tuyến, giờ đi và số khách',
          icon: 'chat',
          ai: true,
          mock: 'chat',
          msgs: [ [ 'kh', 'Ghép 2 chỗ đi Hà Nội giá sao?' ], [ 'ai', 'Dạ từ 250.000đ/người. Chị đi hôm nào ạ?' ] ]
        },
        {
          t: 'Gắn thẻ, xin SĐT',
          d: 'Chuyển đúng nhóm khách',
          icon: 'phone',
          ai: true,
          chot: true,
          mock: 'form',
          fields: [ '#XeGhep · 2 khách · Mỹ Đình', '09xx xxx 716' ],
          ok: 'Chờ chủ xe gọi'
        },
        {
          t: 'Chủ xe gọi lại',
          d: 'Kiểm tra chỗ và chốt giá',
          icon: 'call',
          mock: 'lich',
          ten: 'Anh Nam · Chủ xe',
          gio: '06:00 · Thứ Bảy 19/12',
          ok: 'Đã thống nhất chuyến'
        },
        {
          t: 'Cọc hoặc trả tiền',
          d: 'Chủ xe thống nhất với khách',
          icon: 'users',
          mock: 'img',
          img: 'assets/img/u/1770290405640-5daf7593c92a_800x800.jpg',
          cap: 'Chủ xe xác nhận khoản đã nhận'
        },
        {
          t: 'Đón và trả khách',
          d: 'Đúng điểm đã thống nhất',
          icon: 'check',
          mock: 'img',
          img: 'assets/img/u/1690278289651-895463644114_800x800.jpg',
          cap: 'Tiền Hải → Mỹ Đình'
        }
      ],
      vong: { t: 'Sau chuyến đi', d: 'Hỏi trải nghiệm, tiếp nhận nhu cầu đi chiều về và chuyển chủ xe liên hệ' }
    },
    bamDuoi: {
      nhan: 'Vì sao bám đuổi của Preny đặc biệt',
      shopB: 'Nhà xe B',
      cmpSai: [
        'Khách im → hỏi “Anh chị đi xe không?”',
        'Nhắn cùng một câu cho khách đi và gửi hàng',
        'Chủ xe gọi lại phải hỏi từ đầu'
      ],
      cmpDung: [
        'Thẻ <b>#XeGhep</b> → hỏi đúng điểm đón, giờ đi và số ghế',
        'Thẻ <b>#BaoXe</b> → xin lịch trình, số người, một hay hai chiều',
        'Có SĐT → chuyển chủ xe gọi chốt theo từng nhu cầu'
      ],
      hoi: 'Mai có xe đi Hà Nội không?',
      traLoiThuong: 'Chị gọi nhà xe nhé.',
      nhacChung: 'Chị đi xe không ạ?',
      refImg: 'assets/img/u/1760713164476-7eb5063b3d07_800x800.jpg',
      refTen: 'Xe ghép Tiền Hải → Hà Nội',
      vd1: {
        ten: 'Khách đi ghép',
        kh: 'Sáng thứ Bảy chị đi Mỹ Đình, hai người.',
        ai: 'Chị muốn đón chỗ nào ở Tiền Hải ạ?',
        tag: '🏷 #XeGhep',
        tagNote: 'thiếu điểm đón',
        nhac: 'Chị ơi, chuyến <b>2 khách đi Mỹ Đình</b> sáng thứ Bảy, chị gửi em điểm đón để chủ xe xem tuyến có tiện ghép không nhé.',
        dung: 'Hỏi phần còn thiếu của chuyến ghép',
        khach: 'Đón ở thị trấn Tiền Hải nhé.'
      },
      vd2: {
        ten: 'Khách muốn bao xe',
        kh: 'Anh cần bao xe 7 chỗ đi Hà Nội.',
        ai: 'Anh muốn đi một chiều hay cả chiều về ạ?',
        tag: '🏷 #BaoXe',
        tagNote: 'chưa rõ giờ về',
        nhac: 'Anh ơi, nếu mình cần <b>xe 7 chỗ chờ đón về</b>, anh gửi em giờ về dự kiến để chủ xe gọi báo giá cả chuyến nhé.',
        dung: 'Phân biệt bao xe với mua ghế lẻ',
        khach: 'Anh về lúc 4h chiều cùng ngày.'
      }
    },
    binhLuan: {
      post: '<b>Tiền Hải ⇄ Hà Nội</b> · Xe ghép, bao xe 5–7 chỗ và nhận gửi hàng.',
      img: 'assets/img/u/1760713164476-7eb5063b3d07_800x800.jpg',
      kav: 'MA',
      kten: 'Mai Anh',
      hoi: 'Có nhận gửi thùng hàng lên Hà Nội không?',
      traLoi: 'Mình check ib shop nha',
      act2: 'Xin thông tin kiện hàng qua inbox',
      nhan: 'Dạ chị gửi em <b>loại hàng, kích thước, cân nặng</b> và hai điểm giao nhận để chủ xe kiểm tra, báo phí nhé.',
      sp: {
        ten: 'Gửi hàng Tiền Hải → Hà Nội',
        gia: 'Chờ báo phí',
        img: 'assets/img/u/1607166452427-7e4477079cb9_800x800.jpg'
      },
      khach: 'Một thùng quần áo 3kg, từ Tiền Hải lên Mỹ Đình.'
    },
    duLieu: {
      shopA: 'Nhà xe A',
      sai: [ 'Chưa xem lịch xe đã nhận chuyến', 'Tự hứa giữ ghế và yêu cầu cọc', 'Dễ trùng lịch, sai điểm đón' ],
      dung: [
        'Ghi nhận giờ đi, số khách và tuyến',
        'Gắn thẻ chờ chủ xe gọi',
        'Chủ xe xác nhận chỗ, giá và thanh toán'
      ],
      hoi: '6h sáng thứ Bảy có 2 chỗ không em? Cọc bao nhiêu?',
      aiSai: 'Dạ <b>chắc chắn còn 2 chỗ</b>, chị chuyển cọc luôn nhé!',
      thucTe: 'Chưa có xác nhận xe trống từ chủ xe.',
      gian: 'Chị đã sắp xếp xong mà giờ lại báo hết ghế à?',
      cho: 'Chị cho em xin SĐT để chủ xe kiểm tra chỗ và gọi báo giá chính xác nhé.',
      nv: 'Anh Nam · Chủ xe',
      nvTraLoi: 'Anh vừa kiểm tra, chuyến 6h còn hai chỗ. Anh gọi lại để thống nhất điểm đón, giá và cách thanh toán với chị nhé.'
    },
    tags: {
      rows: [
        {
          ten: 'Nguyễn Phương Thảo',
          av: 'PT',
          kenh: 'fb',
          msg: '2 khách đi Mỹ Đình, 6h sáng 19/12',
          gio: '18:24',
          tags: [ [ '#XeGhep', 'qt' ], [ '#TH_HN', 'ng' ], [ '#ChoGoi', 'ht' ] ]
        },
        {
          ten: 'Trần Mai',
          av: 'TM',
          kenh: 'fb',
          msg: 'Bao xe 7 chỗ, đi về trong ngày',
          gio: '17:32',
          tags: [ [ '#BaoXe', 'qt' ], [ '#HaiChieu', 'ng' ], [ '#ChoGoi', 'ht' ] ]
        },
        {
          ten: 'Lê Khánh Linh',
          av: 'KL',
          kenh: 'tiktok',
          msg: 'Gửi thùng quần áo 3kg đi Hà Nội',
          gio: '15:10',
          tags: [ [ '#GuiHang', 'qt' ], [ '#ChoBaoPhi', 'ht' ] ]
        },
        {
          ten: 'Phạm Thu Hà',
          av: 'TH',
          kenh: 'zalo',
          msg: 'Từ Hà Nội về Nam Định tối nay',
          gio: '12:25',
          tags: [ [ '#XeGhep', 'qt' ], [ '#ThieuSDT', 'ht' ] ]
        },
        {
          ten: 'Võ Ngọc Hân',
          av: 'NH',
          kenh: 'zalo',
          msg: 'Bao xe 5 chỗ đón ở Hà Nam',
          gio: '08:12',
          tags: [ [ '#BaoXe', 'qt' ], [ '#DaGoi', 'sa' ] ]
        }
      ],
      chanDung: {
        ten: 'Nguyễn Phương Thảo',
        av: 'PT',
        kenh: 'fb',
        sub: 'Messenger · 09xx xxx 716',
        nhom: [
          [ 'Nhu cầu', [ [ '#XeGhep', 'qt' ], [ '2 khách', 'qt' ] ] ],
          [ 'Tuyến', [ [ 'Tiền Hải → Mỹ Đình', 'ng' ] ] ],
          [ 'Giờ đi', [ [ '06h ngày 19/12', 'ht' ] ] ],
          [ 'Liên hệ', [ [ 'Đã có SĐT', 'ht' ], [ '#ChoGoi', 'sa' ] ] ],
          [ 'Hành lý', [ [ '1 vali', 'qt' ] ] ]
        ],
        ghiChu: 'Chị Thảo muốn đón ở thị trấn Tiền Hải. Chủ xe kiểm tra 2 chỗ, gọi chốt điểm đón, giá và khoản cọc nếu có.'
      },
      nhan: 'Hộp thư của chủ xe',
      mo: 'Chủ xe lọc <b>#ChoGoi</b> để gọi khách vừa để lại số. Thẻ dịch vụ cho biết khách cần đi ghép, bao xe hay gửi hàng.'
    },
    chotLai: [
      [ 'TIN NHẮN', [ 'Quảng cáo', 'Bình luận', 'Inbox ngoài giờ' ] ],
      [ 'AI TRỰC 24/7', [ 'Hỏi tuyến, ngày giờ', 'Số khách, hành lý', 'Điểm đón và trả' ] ],
      [ 'GẮN THẺ', [ 'Đi ghép, bao xe, gửi hàng', 'Bám đuổi 3 tin', 'Xin SĐT, gắn #ChoGoi' ] ],
      [ 'CHỦ XE CHỐT', [ 'Gọi lại kiểm tra lịch', 'Chốt giá và điểm đón', 'Nhận cọc hoặc thanh toán' ] ],
      [ 'CHIỀU VỀ', [ 'Hỏi sau chuyến đi', 'Ghi nhận nhu cầu đi tiếp' ] ]
    ]
  }
};
