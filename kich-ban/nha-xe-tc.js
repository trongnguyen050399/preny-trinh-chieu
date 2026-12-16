// Nhà xe · Thông tin, giá và quy trình minh họa. Ảnh Unsplash. Chủ xe quyết định nhận chuyến và thu tiền.
window.KICH_BAN = {
  logo: 'https://preny.ai/images/logo.svg',
  shop: { name: 'Nhà xe Mây Biển 27', initials: 'MB' },
  headline: { pre: 'Preny AI trực tin nhắn nhà xe 24/7', em: 'Từ hỏi giá thuê xe du lịch đến chốt lịch trình' },
  sub: 'Thuê xe du lịch 7 chỗ đi Ninh Bình',
  cta: 'Dùng thử miễn phí tại **preny.ai**',
  images: {
    xe: 'assets/img/u/1760713164476-7eb5063b3d07_800x800.jpg',
    trang: 'assets/img/u/1789044488410-839d90ac9061_800x800.jpg',
    duong: 'assets/img/u/1690278289651-895463644114_800x800.jpg',
    ghe: 'assets/img/u/1770290405640-5daf7593c92a_800x800.jpg',
    vali: 'assets/img/u/1660082120861-952dc7ad9652_800x800.jpg'
  },
  deck: {
    dashboard: [
      { ten: 'Thuê xe gia đình · Minh họa', den: '15/12/2026', khach: 41, tyLe: 0.56 },
      { ten: 'Du lịch trong ngày · Minh họa', den: '15/12/2026', khach: 23, tyLe: 0.47 },
      { ten: 'Du lịch nhiều ngày · Minh họa', den: '15/12/2026', khach: 18, tyLe: 0.53 }
    ],
    chatbot: {
      gio: '22h47 · Khách hỏi thuê xe du lịch cuối tuần',
      y: [
        [ 'Tư vấn thuê xe 24/7', 'Báo giá tham khảo theo chuyến' ],
        [ 'Hỏi lịch trình du lịch', 'Loại xe, số người, điểm tham quan' ],
        [ 'Gắn thẻ và xin SĐT', 'Chủ xe gọi chốt giá thuê và tiền cọc' ],
        [ 'Khách gửi ảnh mẫu xe', 'Xác nhận loại xe khách muốn thuê' ]
      ],
      chat: [
        {
          ref: {
            img: 'assets/img/u/1760713164476-7eb5063b3d07_800x800.jpg',
            ten: 'Thuê xe du lịch 7 chỗ đi Ninh Bình'
          }
        },
        { kh: 'Nhà mình muốn thuê xe 7 chỗ đi Ninh Bình trong ngày, giá sao em?' },
        {
          ai: 'Dạ xe 7 chỗ có tài xế từ **1.800.000đ/chuyến** đi về trong ngày từ Tiền Hải ạ. Nhà mình đi ngày nào, mấy người ạ?'
        },
        { kh: '5 người đi thứ Bảy 19/12. Chị muốn đi Tràng An với Bái Đính.' },
        { ai: 'Chị cho em xin điểm đón, giờ xuất phát và giờ về dự kiến nhé.' },
        { kh: 'Đón ở thị trấn Tiền Hải 6h, 17h về. Cần cọc trước bao nhiêu?' },
        { ai: 'Chị cho em xin SĐT để anh Nam kiểm tra lịch xe rồi gọi báo giá cả chuyến và tiền cọc nhé.' },
        { kh: 'Thảo 09xx xxx 716 nhé.' },
        { ai: 'Dạ em đã chuyển anh Nam lịch đi Ninh Bình của gia đình mình rồi ạ.' },
        { don: true },
        { ok: true }
      ],
      lead: {
        ten: 'Chị Thảo',
        sdt: '09xx xxx 716',
        nhuCau: 'Gia đình 5 người, thuê xe 7 chỗ. Đón tại thị trấn Tiền Hải lúc 6h, đi Tràng An và Bái Đính, về lúc 17h ngày 19/12.',
        the: [ [ '#Xe7Cho', 'qt' ], [ '#NinhBinh', 'ng' ], [ '#TrongNgay', 'qt' ], [ '#ChoGoi', 'ht' ] ],
        lichNhan: 'Giờ khách muốn đi',
        lich: [ 'Tiền Hải → Tràng An → Bái Đính', '06h–17h · Thứ Bảy 19/12' ],
        sale: 'Anh Nam · Chủ xe',
        nut: 'Giao chủ xe',
        xong: 'Đã chuyển anh Nam',
        okTieuDe: 'Đã chuyển yêu cầu · Chờ gọi'
      },
      anh: {
        img: 'assets/img/u/1789044488410-839d90ac9061_800x800.jpg',
        nhan: 'Khách gửi ảnh mẫu xe',
        kh: 'Có xe 7 chỗ như này để thuê đi chơi cuối tuần không?',
        ai: 'Dạ bên em có dịch vụ **thuê xe du lịch 7 chỗ có tài xế**. Nhà mình đi đâu và ngày nào để em nhờ chủ xe kiểm tra lịch ạ?',
        pill: 'Gắn thẻ #Xe7Cho để chủ xe kiểm tra lịch'
      }
    },
    afterSale: {
      y1: 'Hỏi trải nghiệm sau chuyến du lịch',
      y2: 'Gửi giá thuê xe cho chuyến đi tiếp theo',
      gio: 'Sau chuyến du lịch Ninh Bình',
      loi: 'Chị Thảo ơi, cả nhà đi Tràng An và Bái Đính hôm nay thấy thế nào ạ? Em gửi chị thêm vài điểm du lịch cùng giá thuê xe tham khảo từ Tiền Hải nhé.',
      sp: [
        {
          img: 'assets/img/u/1760713164476-7eb5063b3d07_800x800.jpg',
          ten: 'Tràng An · 7 chỗ từ',
          gia: 1800000,
          nut: 'Hỏi thuê xe'
        },
        {
          img: 'assets/img/u/1789044488410-839d90ac9061_800x800.jpg',
          ten: 'Tam Cốc · 5 chỗ từ',
          gia: 1500000,
          nut: 'Hỏi thuê xe'
        },
        {
          img: 'assets/img/u/1690278289651-895463644114_800x800.jpg',
          ten: 'Hạ Long · 7 chỗ từ',
          gia: 2400000,
          nut: 'Hỏi thuê xe'
        },
        {
          img: 'assets/img/u/1770290405640-5daf7593c92a_800x800.jpg',
          ten: 'Bái Đính · 5 chỗ từ',
          gia: 1500000,
          nut: 'Hỏi thuê xe'
        },
        {
          img: 'assets/img/u/1660082120861-952dc7ad9652_800x800.jpg',
          ten: 'Cát Bà · 2 ngày từ',
          gia: 3900000,
          nut: 'Hỏi thuê xe'
        }
      ],
      khach: 'Tháng sau chị muốn thuê xe 7 chỗ đi Hạ Long hai ngày.',
      pill: 'Gắn thẻ #HaLong và #HaiNgay để chủ xe gọi lại',
      fmm: {
        sep: 'Khi khách hỏi chuyến du lịch tiếp theo',
        chao: 'Chị Thảo muốn đi Hạ Long vào ngày nào để em nhờ anh Nam kiểm tra lịch xe 7 chỗ ạ?',
        img: 'assets/img/u/1760713164476-7eb5063b3d07_800x800.jpg',
        nhan: 'THUÊ XE DU LỊCH',
        ten: 'Hạ Long · 2 ngày',
        mo: 'Báo giá theo lịch trình gia đình.',
        nut: 'Gửi lịch trình'
      },
      zbs: {
        sep: 'Sau khi về tới nhà',
        ten: 'Cảm ơn gia đình chị Thảo',
        mo: 'Chị góp ý giúp nhà xe về tài xế và lịch trình tham quan nhé.',
        dong: [ [ 'Ngày đi', '19/12/2026' ], [ 'Điểm đến', 'Ninh Bình' ], [ 'Loại xe', '7 chỗ' ] ],
        nut: 'Gửi phản hồi'
      }
    },
    tieuDe6: 'AI trực chat 24/7, hỏi lịch trình<br><span class="grad">chủ xe gọi chốt giá thuê</span>',
    tinhNang: [
      [ 'Trả lời khách cả khi chủ xe đang lái', 'Tư vấn thuê xe du lịch 5 và 7 chỗ' ],
      [ 'Gắn thẻ theo nhu cầu', 'Phân loại theo xe, điểm đến và số ngày' ],
      [ 'Bám đuổi khi còn thiếu thông tin', 'Xin giờ đón, giờ về và SĐT' ],
      [ 'Chuyển khách cho chủ xe', 'Chủ xe gọi chốt giá, cọc hoặc thanh toán' ],
      [ 'Gửi sự kiện Lead qua Meta CAPI', 'Ghi nhận khách để lại SĐT' ]
    ],
    chotDon: {
      nganh: 'thuê xe du lịch',
      nguoi: 'Chủ xe',
      chotLa: 'AI lấy lịch trình và SĐT',
      buoc: [
        {
          t: 'Quảng cáo',
          d: 'Thuê xe du lịch có tài xế',
          icon: 'megaphone',
          own: 'Nhà xe chạy quảng cáo',
          mock: 'ad',
          img: 'assets/img/u/1760713164476-7eb5063b3d07_800x800.jpg',
          text: 'Thuê xe du lịch 7 chỗ đi Ninh Bình',
          btn: 'Gửi tin nhắn'
        },
        {
          t: 'Tư vấn 24/7',
          d: 'Hỏi số người, ngày đi và về',
          icon: 'chat',
          ai: true,
          mock: 'chat',
          msgs: [
            [ 'kh', 'Thuê xe 7 chỗ đi Ninh Bình giá sao?' ],
            [ 'ai', 'Dạ từ 1,8 triệu cả chuyến. Chị đi ngày nào ạ?' ]
          ]
        },
        {
          t: 'Gắn thẻ, xin SĐT',
          d: 'Loại xe, điểm đến, số ngày',
          icon: 'phone',
          ai: true,
          chot: true,
          mock: 'form',
          fields: [ '7 chỗ · Ninh Bình · 19/12', '09xx xxx 716' ],
          ok: 'Chờ chủ xe gọi'
        },
        {
          t: 'Chủ xe gọi lại',
          d: 'Kiểm tra lịch xe và chốt giá',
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
          t: 'Thực hiện chuyến đi',
          d: 'Đón gia đình theo lịch hẹn',
          icon: 'check',
          mock: 'img',
          img: 'assets/img/u/1690278289651-895463644114_800x800.jpg',
          cap: 'Tiền Hải → Tràng An → Bái Đính'
        }
      ],
      vong: { t: 'Sau chuyến đi', d: 'Hỏi trải nghiệm của gia đình và tiếp nhận kế hoạch du lịch lần sau' }
    },
    bamDuoi: {
      nhan: 'Vì sao bám đuổi của Preny đặc biệt',
      shopB: 'Nhà xe B',
      cmpSai: [
        'Khách im → hỏi “Chị thuê xe chưa?”',
        'Bỏ qua những điểm khách muốn tham quan',
        'Chủ xe phải hỏi lại lịch trình'
      ],
      cmpDung: [
        'Thẻ <b>#Xe7Cho</b> → gửi ảnh khoang xe khách quan tâm',
        'Thẻ <b>#TrongNgay</b> → hỏi giờ khởi hành và giờ về',
        'Chuyển lịch trình và số liên hệ cho chủ xe'
      ],
      hoi: 'Nhà mình muốn thuê xe 7 chỗ đi Ninh Bình trong ngày, giá sao em?',
      traLoiThuong: 'Chị gọi nhà xe nhé.',
      nhacChung: 'Chị thuê xe chưa ạ?',
      refImg: 'assets/img/u/1760713164476-7eb5063b3d07_800x800.jpg',
      refTen: 'Thuê xe du lịch 7 chỗ đi Ninh Bình',
      vd1: {
        ten: 'Khách hỏi xe cho gia đình',
        kh: 'Nhà chị đi 5 người, muốn xem xe 7 chỗ.',
        ai: 'Dạ nhà mình đi tham quan những đâu ạ?',
        tag: '🏷 #Xe7Cho',
        tagNote: 'khách muốn xem xe',
        nhac: 'Chị ơi, em gửi <b>ảnh khoang xe 7 chỗ</b> để gia đình mình xem trước nhé. Chị dự định đi ngày nào ạ?',
        dung: 'Gửi đúng loại xe khách đã hỏi',
        khach: 'Thứ Bảy 19/12 nhé em.'
      },
      vd2: {
        ten: 'Khách hỏi giá đi trong ngày',
        kh: 'Đi Tràng An rồi qua Bái Đính giá thế nào?',
        ai: 'Dạ từ 1.800.000đ/chuyến xe 7 chỗ ạ.',
        tag: '🏷 #TrongNgay',
        tagNote: 'khách chưa chốt giờ về',
        nhac: 'Chị ơi, để anh Nam báo giá cho <b>cả Tràng An và Bái Đính</b>, chị dự kiến rời Bái Đính lúc mấy giờ ạ?',
        dung: 'Làm rõ lịch trình trước khi báo giá',
        khach: 'Khoảng 5h chiều em nhé.'
      }
    },
    binhLuan: {
      post: '<b>Thuê xe du lịch có tài xế</b> · Xe 5 và 7 chỗ đón tại Tiền Hải.',
      img: 'assets/img/u/1760713164476-7eb5063b3d07_800x800.jpg',
      kav: 'MA',
      kten: 'Mai Anh',
      hoi: 'Thuê xe 7 chỗ đi Ninh Bình bao nhiêu?',
      traLoi: 'Mình check ib shop nha',
      act2: 'Hỏi ngày đi và lịch trình qua inbox',
      nhan: 'Dạ xe 7 chỗ đi Ninh Bình trong ngày từ <b>1.800.000đ/chuyến</b>. Chị dự định đi ngày nào, ghé những điểm nào ạ?',
      sp: {
        ten: 'Thuê xe du lịch 7 chỗ đi Ninh Bình',
        gia: 'Từ 1.800.000đ',
        img: 'assets/img/u/1760713164476-7eb5063b3d07_800x800.jpg'
      },
      khach: 'Nhà chị đi Tràng An và Bái Đính thứ Bảy.'
    },
    duLieu: {
      shopA: 'Nhà xe A',
      sai: [ 'Chưa kiểm tra xe trống', 'Tự chốt giá khi thiếu lịch trình', 'Tự yêu cầu khách chuyển cọc' ],
      dung: [ 'Ghi nhận loại xe và lịch trình', 'Gắn thẻ chờ chủ xe gọi', 'Chủ xe xác nhận giá và cách thanh toán' ],
      hoi: '19/12 thuê xe 7 chỗ đi cả hai điểm thì 1,8 triệu trọn gói chứ?',
      aiSai: 'Dạ <b>chắc chắn còn xe, đúng 1,8 triệu</b>, chị cọc luôn nhé!',
      thucTe: 'Chủ xe chưa kiểm tra lịch trống và các khoản phí.',
      gian: 'Sao chị hỏi lại chủ xe thì giá khác rồi?',
      cho: 'Dạ 1,8 triệu là giá tham khảo. Chị cho em xin giờ đón và giờ về để chủ xe kiểm tra nhé.',
      nv: 'Anh Nam · Chủ xe',
      nvTraLoi: 'Anh đã nhận lịch trình hai điểm. Anh gọi trao đổi với chị về giá thuê, phí đỗ xe và mức cọc trước khi mình chốt nhé.'
    },
    tags: {
      rows: [
        {
          ten: 'Nguyễn Phương Thảo',
          av: 'PT',
          kenh: 'fb',
          msg: 'Xe 7 chỗ đi Tràng An và Bái Đính',
          gio: '18:24',
          tags: [ [ '#Xe7Cho', 'qt' ], [ '#NinhBinh', 'ng' ], [ '#TrongNgay', 'qt' ], [ '#ChoGoi', 'ht' ] ]
        },
        {
          ten: 'Trần Mai',
          av: 'TM',
          kenh: 'fb',
          msg: 'Gia đình muốn đi Hạ Long hai ngày',
          gio: '17:32',
          tags: [ [ '#Xe7Cho', 'qt' ], [ '#HaLong', 'ng' ], [ '#HaiNgay', 'qt' ] ]
        },
        {
          ten: 'Lê Khánh Linh',
          av: 'KL',
          kenh: 'tiktok',
          msg: 'Tư vấn xe 5 chỗ đi Tam Cốc',
          gio: '15:10',
          tags: [ [ '#Xe5Cho', 'qt' ], [ '#TamCoc', 'ng' ], [ '#ChoGoi', 'ht' ] ]
        },
        {
          ten: 'Phạm Thu Hà',
          av: 'TH',
          kenh: 'zalo',
          msg: 'Cuối tuần thuê xe đi Cát Bà',
          gio: '12:25',
          tags: [ [ '#CatBa', 'ng' ], [ '#ThieuSDT', 'ht' ] ]
        },
        {
          ten: 'Võ Ngọc Hân',
          av: 'NH',
          kenh: 'zalo',
          msg: 'Nhà mình muốn đi Tràng An',
          gio: '08:12',
          tags: [ [ '#TrangAn', 'ng' ], [ '#DaGoi', 'sa' ] ]
        }
      ],
      chanDung: {
        ten: 'Nguyễn Phương Thảo',
        av: 'PT',
        kenh: 'fb',
        sub: 'Messenger · 09xx xxx 716',
        nhom: [
          [ 'Loại xe', [ [ '#Xe7Cho', 'qt' ], [ '5 người', 'qt' ] ] ],
          [ 'Điểm đến', [ [ '#NinhBinh', 'ng' ], [ '#TrongNgay', 'qt' ] ] ],
          [ 'Thời gian', [ [ '19/12 · 06h–17h', 'ht' ] ] ],
          [ 'Liên hệ', [ [ 'Đã có SĐT', 'ht' ], [ '#ChoGoi', 'sa' ] ] ]
        ],
        ghiChu: 'Đón ở thị trấn Tiền Hải, đi Tràng An rồi Bái Đính. Gọi trước 12h để báo giá chuyến và khoản cọc.'
      },
      nhan: 'Hộp thư của chủ xe',
      mo: 'Chủ xe lọc <b>#ChoGoi</b> rồi xem loại xe, điểm đến và số ngày thuê để gọi lại đúng nhu cầu.'
    },
    chotLai: [
      [ 'TIN NHẮN', [ 'Quảng cáo', 'Bình luận', 'Inbox ngoài giờ' ] ],
      [ 'AI TRỰC 24/7', [ 'Loại xe và số người', 'Lịch trình tham quan', 'Giờ đón và giờ về' ] ],
      [ 'GẮN THẺ', [ 'Loại xe, điểm đến, số ngày', 'Bám đuổi 3 tin', 'Xin SĐT, gắn #ChoGoi' ] ],
      [ 'CHỦ XE CHỐT', [ 'Gọi lại kiểm tra lịch', 'Chốt giá và điểm đón', 'Nhận cọc hoặc thanh toán' ] ],
      [ 'SAU CHUYẾN ĐI', [ 'Hỏi trải nghiệm', 'Tư vấn chuyến du lịch tiếp theo' ] ]
    ]
  }
};
