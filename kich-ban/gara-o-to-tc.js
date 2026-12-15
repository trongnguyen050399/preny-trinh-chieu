// Gara ô tô · Tên, chính sách, giá, phản hồi và số liệu minh họa. Ảnh Unsplash.
window.KICH_BAN = {
  logo: 'https://preny.ai/images/logo.svg',
  shop: { name: 'Gara Mộc An 36', initials: 'MA' },
  headline: { pre: 'Preny AI cho gara ô tô', em: 'Từ hỏi phí đến hẹn kiểm tra xe' },
  sub: 'Kiểm tra điều hòa ô tô',
  cta: 'Dùng thử miễn phí tại **preny.ai**',
  images: {
    xe: 'assets/img/u/1760713164476-7eb5063b3d07_800x800.jpg',
    ghe: 'assets/img/u/1770290405640-5daf7593c92a_800x800.jpg',
    khoa: 'assets/img/u/1761014586544-53fe5e1f1e25_800x800.jpg',
    den: 'assets/img/u/1763313299304-606adcbcc965_800x800.jpg',
    tho: 'assets/img/u/1625047509248-ec889cbff17f_800x800.jpg',
    xuong: 'assets/img/u/1619642751034-765dfdf7c58e_800x800.jpg',
    may: 'assets/img/u/1486262715619-67b85e0b08d3_800x800.jpg'
  },
  deck: {
    dashboard: [
      { ten: 'Điều hòa ô tô · Minh họa', den: '14/12/2026', khach: 36, tyLe: 0.54 },
      { ten: 'Bảo dưỡng xe · Minh họa', den: '14/12/2026', khach: 28, tyLe: 0.46 },
      { ten: 'Kiểm tra trước chuyến đi · Minh họa', den: '14/12/2026', khach: 21, tyLe: 0.51 }
    ],
    chatbot: {
      y: [
        [ 'Phản hồi khách từ quảng cáo', 'Báo rõ phạm vi kiểm tra miễn phí' ],
        [ 'Hỏi đúng tình trạng xe', 'Ghi nhận dòng xe và thời điểm gặp lỗi' ],
        [ 'Mời khách tới gara', 'Xin SĐT và giờ muốn ghé' ],
        [ 'Nhận ảnh khách gửi', 'Chuyển ảnh cho cố vấn dịch vụ' ]
      ],
      chat: [
        { ref: { img: 'assets/img/u/1625047509248-ec889cbff17f_800x800.jpg', ten: 'Kiểm tra điều hòa ô tô' } },
        { kh: 'Điều hòa xe chị lúc mát lúc không, check có mất phí ko?' },
        {
          ai: 'Dạ bên em **miễn phí kiểm tra ban đầu** ạ. Nếu cần kiểm tra sâu hoặc sửa, gara báo giá để chị duyệt trước. Xe chị dòng gì, đời nào ạ?'
        },
        { kh: 'SUV 7 chỗ 2020. Cứ dừng đèn đỏ là thấy nóng. Mai chị qua 9h được ko?' },
        {
          ai: 'Em ghi nhận **9h thứ Hai 21/12**. Chị cho em xin tên và SĐT để cố vấn dịch vụ gọi xác nhận giờ nhận xe nhé.'
        },
        { kh: 'Chị Thảo 09xx xxx 716 nhé.' },
        {
          ai: 'Dạ em chuyển anh Minh gọi lại chị. Em ghi chú cả lúc dừng đèn đỏ để anh ấy kiểm tra đúng tình trạng ạ.'
        },
        { don: true },
        { ok: true }
      ],
      lead: {
        ten: 'Chị Thảo',
        sdt: '09xx xxx 716',
        nhuCau: 'SUV 7 chỗ đời 2020. Điều hòa lúc mát lúc không, rõ nhất khi dừng đèn đỏ. Muốn biết phí trước khi sửa.',
        the: [ [ '#DieuHoaOTo', 'qt' ], [ '#MatKhongDeu', 'qt' ], [ 'Đã cho SĐT', 'ht' ] ],
        lichNhan: 'Giờ khách đề nghị',
        lich: [ 'Kiểm tra điều hòa ô tô', '09:00 · Thứ Hai 21/12' ],
        sale: 'Anh Minh · Cố vấn dịch vụ',
        nut: 'Giao cố vấn',
        xong: 'Đã chuyển anh Minh',
        okTieuDe: 'Đã chuyển yêu cầu kiểm tra xe'
      },
      anh: {
        img: 'assets/img/u/1760713164476-7eb5063b3d07_800x800.jpg',
        nhan: 'Khách gửi ảnh xe',
        kh: 'Gara nhận kiểm tra điều hòa xe này không em?',
        ai: 'Dạ bên em có nhận kiểm tra ạ. Chị cho em xin thêm **đời xe** và cho em biết xe kém mát lúc nào nhé.',
        pill: 'Gửi kèm ảnh xe khi bàn giao cho cố vấn'
      }
    },
    afterSale: {
      y1: 'Hỏi lại đúng biểu hiện trước khi xe vào xưởng',
      y2: 'Mời khách kiểm tra xe trước chuyến đi xa',
      gio: 'Sau khi cố vấn bàn giao xe tại xưởng',
      don: {
        ma: '#MA2112',
        phi: 'đã được khách duyệt',
        sp: [ { ten: 'Vệ sinh hệ thống điều hòa', sl: 1, dv: 'lần', gia: 450000 } ]
      },
      loi: 'Chị Thảo ơi, lúc dừng đèn đỏ điều hòa còn kém mát không ạ? Em gửi chị bảng giá dịch vụ tham khảo để khi cần chị tiện xem nhé.',
      sp: [
        { img: 'assets/img/u/1625047509248-ec889cbff17f_800x800.jpg', ten: 'Vệ sinh điều hòa', gia: 450000 },
        { img: 'assets/img/u/1770290405640-5daf7593c92a_800x800.jpg', ten: 'Vệ sinh ghế da', gia: 650000 },
        { img: 'assets/img/u/1763313299304-606adcbcc965_800x800.jpg', ten: 'Đánh bóng đèn', gia: 300000 },
        { img: 'assets/img/u/1486262715619-67b85e0b08d3_800x800.jpg', ten: 'Vệ sinh khoang máy', gia: 350000 },
        { img: 'assets/img/u/1619642751034-765dfdf7c58e_800x800.jpg', ten: 'Bảo dưỡng cơ bản', gia: 750000 }
      ],
      khach: 'Chị muốn hỏi thêm về vệ sinh ghế da cho xe 7 chỗ.',
      pill: 'Chuyển cố vấn báo giá theo tình trạng ghế',
      fmm: {
        chao: 'Chị Thảo có dự định đi xa dịp Tết không ạ? Chị gửi ngày muốn ghé để bên em kiểm tra lịch xưởng nhé.',
        img: 'assets/img/u/1760713164476-7eb5063b3d07_800x800.jpg',
        nhan: 'TRƯỚC CHUYẾN ĐI',
        ten: 'Kiểm tra xe trước Tết',
        mo: 'Cố vấn gọi xác nhận giờ nhận xe.',
        nut: 'Hỏi lịch xưởng'
      },
      zbs: {
        ten: 'Phản hồi sau khi nhận xe',
        mo: 'Nếu điều hòa còn kém mát, chị mô tả giúp em thời điểm gặp lại để anh Minh liên hệ nhé.',
        dong: [ [ 'Phiếu dịch vụ', 'MA2112' ], [ 'Xe', 'SUV 7 chỗ · 2020' ], [ 'Cố vấn', 'Anh Minh' ] ],
        nut: 'Gửi phản hồi'
      }
    },
    tieuDe6: 'Từ tin nhắn hỏi phí đến<br><span class="grad">lịch kiểm tra xe tại gara</span>',
    tinhNang: [
      [ 'AI tiếp nhận yêu cầu kiểm tra xe', 'Hỏi dòng xe, đời xe và biểu hiện' ],
      [ 'Bám đuổi theo tình trạng xe', 'Giải đáp lo ngại về phí phát sinh' ],
      [ 'Chăm sóc sau khi giao xe', 'Hỏi lại đúng vấn đề khách đã gặp' ],
      [ 'Remarketing qua FMM và ZBS', 'Mời khách ghé kiểm tra trước chuyến đi' ],
      [ 'Gửi Lead qua Meta CAPI', 'Ghi nhận khách đã để lại SĐT' ]
    ],
    chotDon: {
      nganh: 'gara ô tô',
      nguoi: 'Cố vấn dịch vụ',
      chotLa: 'AI lấy SĐT và giờ khách muốn đem xe tới',
      buoc: [
        {
          t: 'Quảng cáo gara',
          d: 'Khách thấy điều hòa kém mát',
          icon: 'megaphone',
          own: 'Gara chạy quảng cáo',
          mock: 'ad',
          img: 'assets/img/u/1625047509248-ec889cbff17f_800x800.jpg',
          text: 'Kiểm tra điều hòa ô tô',
          btn: 'Gửi tin nhắn'
        },
        {
          t: 'Tiếp nhận xe',
          d: 'Hỏi đời xe và dấu hiệu',
          icon: 'chat',
          ai: true,
          mock: 'chat',
          msgs: [
            [ 'kh', 'Xe lúc mát lúc nóng, check mất phí ko?' ],
            [ 'ai', 'Dạ kiểm tra ban đầu miễn phí. Xe chị đời nào ạ?' ]
          ]
        },
        {
          t: 'Mời tới gara',
          d: 'Xin SĐT và giờ muốn ghé',
          icon: 'phone',
          ai: true,
          chot: true,
          mock: 'form',
          fields: [ 'Thảo · SUV 2020 · 9h ngày 21/12', '09xx xxx 716' ],
          ok: 'Chờ cố vấn xác nhận'
        },
        {
          t: 'Cố vấn gọi lại',
          d: 'Kiểm tra lịch xưởng, chốt giờ',
          icon: 'call',
          mock: 'lich',
          ten: 'Anh Minh · Cố vấn dịch vụ',
          gio: '09:00 · Thứ Hai 21/12',
          ok: 'Đã hẹn nhận xe'
        },
        {
          t: 'Kiểm tra tại gara',
          d: 'Đối chiếu biểu hiện khách mô tả',
          icon: 'users',
          mock: 'img',
          img: 'assets/img/u/1625047509248-ec889cbff17f_800x800.jpg',
          cap: 'Kỹ thuật viên kiểm tra thực tế'
        },
        {
          t: 'Báo giá tại xưởng',
          d: 'Khách duyệt mới thực hiện',
          icon: 'check',
          mock: 'img',
          img: 'assets/img/u/1761014586544-53fe5e1f1e25_800x800.jpg',
          cap: 'Bàn giao xe sau khi hoàn tất'
        }
      ],
      vong: {
        t: 'Chăm sóc sau khi giao xe',
        d: 'Hỏi lại tình trạng điều hòa, tiếp nhận phản hồi và mời khách kiểm tra xe trước chuyến đi'
      }
    },
    bamDuoi: {
      nhan: 'Vì sao bám đuổi của Preny đặc biệt',
      shopB: 'Gara B',
      cmpSai: [
        'Khách im → hỏi “Chị còn cần sửa xe không?”',
        'Không nhắc đến biểu hiện lúc dừng xe',
        'Khách vẫn chưa rõ phí kiểm tra'
      ],
      cmpDung: [
        'Thẻ <b>#MatKhongDeu</b> → nhắc đúng lúc xe dừng đèn đỏ',
        'Thẻ <b>#HoiPhi</b> → giải thích phần miễn phí và phần cần duyệt',
        'Mời khách chọn giờ ghé xưởng'
      ],
      hoi: 'Check điều hòa mất phí không?',
      traLoiThuong: 'Qua gara đi chị.',
      nhacChung: 'Chị còn cần sửa không ạ?',
      refImg: 'assets/img/u/1625047509248-ec889cbff17f_800x800.jpg',
      refTen: 'Kiểm tra điều hòa ô tô',
      vd1: {
        ten: 'Khách hỏi rồi im',
        kh: 'Cứ dừng đèn đỏ là điều hòa bớt mát.',
        ai: 'Dạ tình trạng này xuất hiện thường xuyên không chị?',
        tag: '🏷 #MatKhongDeu',
        tagNote: 'khách mô tả tình trạng rồi im',
        nhac: 'Chị Thảo ơi, em đã ghi rõ <b>xe kém mát khi dừng đèn đỏ</b>. Chị tiện ghé buổi nào để kỹ thuật kiểm tra trực tiếp ạ?',
        dung: 'Nhắc đúng biểu hiện khách đã mô tả',
        khach: 'Chị ghé sáng thứ Hai được không?'
      },
      vd2: {
        ten: 'Khách lo phát sinh chi phí',
        kh: 'Nếu chị chưa sửa thì tính phí sao?',
        ai: 'Dạ kiểm tra ban đầu miễn phí ạ.',
        tag: '🏷 #HoiPhi',
        tagNote: 'khách im sau khi hỏi phí',
        nhac: 'Chị ơi, nếu cần kiểm tra sâu có phí, <b>cố vấn báo giá và chờ chị đồng ý</b> rồi mới làm. Chị có thể xem báo giá trước khi quyết định sửa ạ.',
        dung: 'Làm rõ phần khách phải duyệt trước',
        khach: 'Vậy cho chị hỏi lịch 9h sáng mai nhé.'
      }
    },
    binhLuan: {
      post: '<b>Điều hòa ô tô lúc mát lúc không?</b> · Kiểm tra ban đầu miễn phí tại gara.',
      img: 'assets/img/u/1625047509248-ec889cbff17f_800x800.jpg',
      kav: 'MT',
      kten: 'Minh Tuấn',
      hoi: 'Xe 7 chỗ kiểm tra có mất phí không?',
      traLoi: 'Mình check ib shop nha',
      act2: 'Hỏi dòng xe và tình trạng qua inbox',
      nhan: 'Dạ anh Tuấn, bên em <b>miễn phí kiểm tra ban đầu</b> cho xe 7 chỗ. Anh thấy kém mát lúc xe chạy hay lúc dừng ạ?',
      sp: {
        ten: 'Kiểm tra điều hòa ô tô',
        gia: 'Kiểm tra ban đầu miễn phí',
        img: 'assets/img/u/1625047509248-ec889cbff17f_800x800.jpg'
      },
      khach: 'Lúc dừng em ạ, chiều nay anh qua được không?'
    },
    duLieu: {
      shopA: 'Gara A',
      sai: [
        'Kết luận nguyên nhân qua một tin nhắn',
        'Hứa chỉ cần nạp gas',
        'Khách tới xưởng mới biết chi phí khác'
      ],
      dung: [
        'Ghi nhận biểu hiện và đời xe',
        'Mời tới xưởng kiểm tra thực tế',
        'Báo giá từng hạng mục để khách duyệt'
      ],
      hoi: 'Xe dừng là bớt mát, thiếu gas đúng không em?',
      aiSai: 'Dạ <b>chắc chắn thiếu gas</b>, nạp là hết ngay chị nhé!',
      thucTe: '⚠ Chưa kiểm tra xe nên chưa xác định được nguyên nhân.',
      gian: 'Sao lúc nhắn em bảo chỉ nạp gas là xong?',
      cho: 'Em chưa thể kết luận qua tin nhắn. Chị cho em xin đời xe để chuyển cố vấn nhé.',
      nv: 'Minh · Cố vấn dịch vụ',
      nvTraLoi: 'Em ghi nhận xe kém mát khi dừng. Chị ghé gara để kỹ thuật kiểm tra, em báo lại từng phần trước khi chị quyết định nhé.'
    },
    tags: {
      rows: [
        {
          ten: 'Nguyễn Phương Thảo',
          av: 'PT',
          kenh: 'fb',
          msg: 'Dừng đèn đỏ là xe kém mát',
          gio: '14:47',
          tags: [
            [ 'FB Ads · Điều hòa', 'ng' ],
            [ '#DieuHoaOTo', 'qt' ],
            [ '#MatKhongDeu', 'qt' ],
            [ 'Đã cho SĐT', 'ht' ]
          ]
        },
        {
          ten: 'Trần Mai',
          av: 'TM',
          kenh: 'fb',
          msg: 'Bảo dưỡng xe 5 chỗ giá thế nào?',
          gio: '10:12',
          tags: [ [ '#BaoDuong', 'qt' ], [ 'Chờ tư vấn', 'sa' ] ]
        },
        {
          ten: 'Lê Khánh Linh',
          av: 'KL',
          kenh: 'tiktok',
          msg: 'Cuối tuần xưởng có làm không?',
          gio: '16:30',
          tags: [ [ '#HoiLich', 'qt' ], [ 'Đã cho SĐT', 'ht' ] ]
        },
        {
          ten: 'Phạm Thu Hà',
          av: 'TH',
          kenh: 'zalo',
          msg: 'Kiểm tra có tính phí không?',
          gio: '09:05',
          tags: [ [ '#HoiPhi', 'qt' ], [ 'Đang bám đuổi', 'ht' ] ]
        },
        {
          ten: 'Võ Ngọc Hân',
          av: 'NH',
          kenh: 'zalo',
          msg: 'Chị muốn vệ sinh ghế da',
          gio: 'Hôm qua',
          tags: [ [ '#GheDa', 'qt' ], [ 'Đã liên hệ', 'ht' ] ]
        }
      ],
      chanDung: {
        ten: 'Nguyễn Phương Thảo',
        av: 'PT',
        kenh: 'fb',
        sub: 'Messenger · 09xx xxx 716',
        nhom: [
          [ 'Nguồn', [ [ 'Ads · Điều hòa ô tô', 'ng' ] ] ],
          [ 'Quan tâm', [ [ '#DieuHoaOTo', 'qt' ], [ '#MatKhongDeu', 'qt' ] ] ],
          [ 'Hành trình', [ [ 'Nhắn 15/12', 'ht' ], [ 'Cho SĐT 20/12', 'ht' ] ] ],
          [ 'Cố vấn', [ [ 'Minh đã xác nhận', 'sa' ] ] ],
          [ 'Giờ nhận xe', [ [ '09h ngày 21/12', 'ht' ] ] ]
        ],
        ghiChu: 'SUV 7 chỗ đời 2020. Điều hòa lúc mát lúc không, rõ nhất khi dừng đèn đỏ. Muốn biết phí trước khi sửa. Anh Minh xác nhận 9h thứ Hai 21/12.'
      }
    },
    chotLai: [
      [ 'KHÁCH HÀNG', [ 'Quảng cáo', 'Bình luận', 'Khách gửi ảnh xe' ] ],
      [ 'AI CHATBOT', [ 'Hỏi dòng xe, đời xe', 'Ghi nhận biểu hiện', 'Xin SĐT và giờ ghé' ] ],
      [ 'BÁM ĐUỔI', [ '5 tin về tình trạng xe, phí kiểm tra và giờ nhận xe' ] ],
      [ 'TỚI GARA', [ 'Cố vấn chốt giờ', 'Thợ kiểm tra xe', 'Khách duyệt báo giá' ] ],
      [ 'QUAY LẠI', [ 'Hỏi sau bàn giao', 'Mời kiểm tra xe trước chuyến đi xa' ] ]
    ]
  }
};
