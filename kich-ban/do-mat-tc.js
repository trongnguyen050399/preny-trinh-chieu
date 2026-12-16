// Đo mắt miễn phí tại cửa hàng. Tên, chính sách bổ sung, giá và số liệu minh họa. Ảnh Unsplash.
window.KICH_BAN = {
  logo: 'https://preny.ai/images/logo.svg',
  shop: { name: 'Kính Mắt Nắng Mai 27', initials: 'NM' },
  headline: { pre: 'Preny AI cho cửa hàng kính mắt', em: 'Từ hỏi giá kính cận đến hẹn đo mắt miễn phí' },
  sub: 'Kính cận gọng tròn viền mảnh',
  cta: 'Dùng thử miễn phí tại **preny.ai**',
  images: {
    'thu-kinh': 'assets/img/u/1604781099561-c70393a38a6d_800x800.jpg',
    'khay-gong': 'assets/img/u/1608539733377-5557e02926b5_800x800.jpg',
    'tuong-kinh': 'assets/img/u/1486250944723-86bca2b15b06_800x800.jpg',
    'deo-manh': 'assets/img/u/1485875437342-9b39470b3d95_800x800.jpg',
    kl03: 'assets/img/u/1602703522866-fb486308da5d_800x800.jpg',
    kl05: 'assets/img/u/1614715838608-dd527c46231d_800x800.jpg',
    'gk-trong': 'assets/img/u/1625591339971-4c9a87a66871_800x800.jpg',
    'gk-den': 'assets/img/u/1483412468200-72182dbbc544_800x800.jpg',
    'doi-moi': 'assets/img/u/1760446031441-65f456460d59_800x800.jpg'
  },
  deck: {
    dashboard: [
      { ten: 'Kính cận · Minh họa', den: '15/12/2026', khach: 38, tyLe: 0.52 },
      { ten: 'Thay tròng kính · Minh họa', den: '15/12/2026', khach: 26, tyLe: 0.49 },
      { ten: 'Thử gọng mới · Minh họa', den: '15/12/2026', khach: 19, tyLe: 0.43 }
    ],
    chatbot: {
      y: [
        [ 'Báo giá rõ từng phần', 'Giá gọng, cặp tròng và cả bộ' ],
        [ 'Hỏi nhu cầu đeo kính', 'Thói quen, kiểu gọng và ngân sách' ],
        [ 'Mời đo mắt miễn phí', 'Thử gọng tại cửa hàng, xin giờ ghé và SĐT' ],
        [ 'Nhận ảnh mẫu khách thích', 'Gửi thông tin đúng mã gọng' ]
      ],
      chat: [
        {
          ref: { img: 'assets/img/u/1602703522866-fb486308da5d_800x800.jpg', ten: 'Kính cận gọng tròn viền mảnh' }
        },
        { kh: 'Em tư vấn kính cận cho chị với. Mẫu này cả gọng với tròng bao nhiêu em?' },
        {
          ai: 'Dạ gọng này **290.000đ**, cặp tròng cận cơ bản từ **250.000đ**. Cả bộ từ **540.000đ** chị nhé. Chị thường đeo kính cả ngày hay chỉ khi làm việc ạ?'
        },
        { kh: 'Chị đeo cả ngày, mặt nhỏ, thích gọng mảnh.' },
        { ai: 'Vậy chị thử mẫu **KL03** viền mảnh trong ảnh nhé. Chị dự tính khoảng bao nhiêu cho cả bộ ạ?' },
        { kh: 'Khoảng 600k em ạ. Chị cũng không nhớ độ cận hiện tại.' },
        {
          ai: 'Chị ghé **đo mắt miễn phí** và thử KL03 nhé. Bên em báo giá tròng theo kết quả đo. Chị tiện ghé lúc nào ạ?'
        },
        { kh: 'Tầm 6 rưỡi tối thứ Ba nhé.' },
        { ai: 'Chị cho em xin tên và SĐT để nhân viên kiểm tra lịch rồi gọi xác nhận nhé.' },
        { kh: 'Chị Thảo 09xx xxx 716 nhé.' },
        { ai: 'Dạ em chuyển chị Hà kiểm tra lịch **18h30 ngày 22/12** cho chị ạ.' },
        { don: true },
        { ok: true }
      ],
      lead: {
        ten: 'Chị Thảo',
        sdt: '09xx xxx 716',
        nhuCau: 'Đeo kính cả ngày, làm việc máy tính. Mặt nhỏ, thích gọng mảnh. Ngân sách khoảng 600.000đ.',
        the: [ [ '#KinhCan', 'qt' ], [ '#GongManh', 'qt' ], [ 'Đã cho SĐT', 'ht' ] ],
        lichNhan: 'Giờ khách muốn ghé',
        lich: [ 'Đo mắt miễn phí tại cửa hàng', '18:30 · Thứ Ba 22/12' ],
        sale: 'Chị Hà · Tư vấn viên',
        nut: 'Chuyển tư vấn viên',
        xong: 'Đã chuyển chị Hà',
        okTieuDe: 'Đã gửi yêu cầu đo mắt'
      },
      anh: {
        img: 'assets/img/u/1602703522866-fb486308da5d_800x800.jpg',
        nhan: 'Khách gửi ảnh mẫu kính',
        kh: 'Chị thích kiểu viền mảnh như này, giá cả bộ sao em?',
        ai: 'Dạ đây là gọng **KL03 giá 290.000đ**. Kèm cặp tròng cận cơ bản, cả bộ từ **540.000đ** ạ. Chị muốn ghé thử gọng và đo mắt miễn phí hôm nào?',
        pill: 'Tách rõ giá gọng và giá cả bộ'
      }
    },
    afterSale: {
      y1: 'Gửi mẫu khi khách muốn tham khảo thêm',
      y2: 'Hỏi trải nghiệm và mời khách thử gọng tại cửa hàng',
      gio: 'Nhân viên hoàn tất buổi đo tại cửa hàng',
      loi: 'Chị Thảo ơi, buổi đo hôm nay chị thấy thế nào ạ? Em gửi thêm các mẫu gọng chị hỏi để chị xem lúc rảnh nhé.',
      sp: [
        {
          img: 'assets/img/u/1602703522866-fb486308da5d_800x800.jpg',
          ten: 'Gọng tròn viền mảnh',
          gia: 290000,
          nut: 'Xem mẫu'
        },
        {
          img: 'assets/img/u/1614715838608-dd527c46231d_800x800.jpg',
          ten: 'Gọng kim loại bạc',
          gia: 320000,
          nut: 'Xem mẫu'
        },
        {
          img: 'assets/img/u/1625591339971-4c9a87a66871_800x800.jpg',
          ten: 'Gọng xám trong',
          gia: 250000,
          nut: 'Xem mẫu'
        },
        {
          img: 'assets/img/u/1483412468200-72182dbbc544_800x800.jpg',
          ten: 'Gọng tròn đen',
          gia: 220000,
          nut: 'Xem mẫu'
        },
        {
          img: 'assets/img/u/1760446031441-65f456460d59_800x800.jpg',
          ten: 'Gọng mắt mèo',
          gia: 350000,
          nut: 'Xem mẫu'
        }
      ],
      khach: 'Chị thích mẫu viền mảnh, cuối tuần ghé thử được không?',
      pill: 'Chuyển nhân viên kiểm tra mẫu và giờ thử gọng',
      fmm: {
        chao: 'Chị Thảo ơi, em gửi chị ảnh mẫu viền mảnh chị hỏi hôm trước nhé.',
        img: 'assets/img/u/1602703522866-fb486308da5d_800x800.jpg',
        nhan: 'MẪU GỌNG CHỊ QUAN TÂM',
        ten: 'Gọng tròn viền mảnh',
        mo: 'Giá gọng 290.000đ, chưa gồm tròng.',
        nut: 'Hỏi giờ thử gọng'
      },
      zbs: {
        ten: 'Hỗ trợ sau buổi đo mắt',
        mo: 'Nếu chị cần hỏi thêm về mẫu KL03 hoặc giá tròng, chị nhắn để bên em kết nối với tư vấn viên nhé.',
        dong: [ [ 'Mã phiếu', 'NM2212' ], [ 'Dịch vụ', 'Đo mắt miễn phí' ], [ 'Tư vấn viên', 'Chị Hà' ] ],
        nut: 'Gửi phản hồi'
      }
    },
    tieuDe6: 'Từ câu hỏi giá kính cận đến<br><span class="grad">lịch đo mắt miễn phí</span>',
    tinhNang: [
      [ 'AI tư vấn kính cận', 'Hỏi nhu cầu, báo giá và mời đến đo' ],
      [ 'Bám đuổi theo nhu cầu', 'Gửi mẫu gọng mảnh và giải thích giá tròng' ],
      [ 'Chăm sóc sau khi khách ghé', 'Hỏi trải nghiệm, hỗ trợ chỉnh gọng' ],
      [ 'Remarketing qua FMM và ZBS', 'Gửi mẫu gọng theo sở thích' ],
      [ 'Gửi Lead qua Meta CAPI', 'Ghi nhận khách để lại SĐT' ]
    ],
    chotDon: {
      nganh: 'cửa hàng kính mắt',
      nguoi: 'Nhân viên cửa hàng',
      chotLa: 'AI lấy SĐT và giờ khách muốn tới đo mắt',
      buoc: [
        {
          t: 'Quảng cáo',
          d: 'Thu hút khách đang tìm kính cận',
          icon: 'megaphone',
          own: 'Cửa hàng chạy Ads',
          mock: 'ad',
          img: 'assets/img/u/1602703522866-fb486308da5d_800x800.jpg',
          text: 'Kính cận gọng tròn viền mảnh',
          btn: 'Gửi tin nhắn'
        },
        {
          t: 'Tư vấn kính cận',
          d: 'Hỏi cách đeo và ngân sách',
          icon: 'chat',
          ai: true,
          mock: 'chat',
          msgs: [
            [ 'kh', 'Cả bộ kính cận giá sao em?' ],
            [ 'ai', 'Dạ từ 540.000đ. Chị đeo cả ngày hay lúc làm việc ạ?' ]
          ]
        },
        {
          t: 'Mời đo mắt',
          d: 'Mời đo miễn phí, xin SĐT',
          icon: 'phone',
          ai: true,
          chot: true,
          mock: 'form',
          fields: [ 'Thảo · 18h30 ngày 22/12', '09xx xxx 716' ],
          ok: 'Chờ nhân viên xác nhận'
        },
        {
          t: 'Gọi xác nhận',
          d: 'Kiểm tra lịch và chốt giờ',
          icon: 'call',
          mock: 'lich',
          ten: 'Chị Hà · Tư vấn viên',
          gio: '18:30 · Thứ Ba 22/12',
          ok: 'Đã xác nhận lịch đo'
        },
        {
          t: 'Tới cửa hàng',
          d: 'Đo mắt và thử gọng KL03',
          icon: 'users',
          mock: 'img',
          img: 'assets/img/u/1486250944723-86bca2b15b06_800x800.jpg',
          cap: 'Kỹ thuật viên tiếp nhận tại cửa hàng'
        },
        {
          t: 'Tư vấn sau đo',
          d: 'Khách quyết định có làm kính',
          icon: 'check',
          mock: 'img',
          img: 'assets/img/u/1602703522866-fb486308da5d_800x800.jpg',
          cap: 'Báo giá nếu khách cần thay tròng'
        }
      ],
      vong: {
        t: 'Chăm sóc sau buổi đo',
        d: 'Hỏi trải nghiệm tại cửa hàng, hỗ trợ chỉnh gọng và gửi mẫu khách quan tâm'
      }
    },
    bamDuoi: {
      nhan: 'Vì sao bám đuổi của Preny đặc biệt',
      shopB: 'Cửa hàng B',
      cmpSai: [
        'Khách im → hỏi “Chị chốt kính chưa?”',
        'Bỏ qua kiểu gọng khách thích',
        'Khách chưa rõ giá đã gồm tròng chưa'
      ],
      cmpDung: [
        'Thẻ <b>#GongManh</b> → gửi mẫu KL03 để khách xem kỹ',
        'Thẻ <b>#HoiGia</b> → báo riêng giá gọng và cặp tròng',
        'Mời khách tới đo miễn phí rồi thử gọng'
      ],
      hoi: 'Kính cận này giá cả bộ sao em?',
      traLoiThuong: 'Gọng 290.000đ chị nhé.',
      nhacChung: 'Chị chốt kính chưa ạ?',
      refImg: 'assets/img/u/1602703522866-fb486308da5d_800x800.jpg',
      refTen: 'Kính cận gọng tròn viền mảnh',
      vd1: {
        ten: 'Khách phân vân về kiểu gọng',
        kh: 'Mặt chị nhỏ, đeo gọng tròn có to quá không?',
        ai: 'Chị có thể thử mẫu KL03 viền mảnh ạ.',
        tag: '🏷 #GongManh',
        tagNote: 'khách thích gọng mảnh rồi im',
        nhac: 'Chị ơi, em gửi thêm <b>ảnh gọng KL03</b> nhé. Chị ghé thử để xem độ rộng và phần tựa mũi có vừa không ạ?',
        dung: 'Gợi ý thử đúng mẫu khách thích',
        khach: 'Chị qua sau giờ làm nhé.'
      },
      vd2: {
        ten: 'Khách lo vượt ngân sách',
        kh: 'Chị có tầm 600 nghìn, đủ cả tròng không?',
        ai: 'Dạ cả bộ cơ bản từ 540.000đ ạ.',
        tag: '🏷 #HoiGia',
        tagNote: 'khách im sau khi hỏi giá',
        nhac: 'Chị ơi, <b>540.000đ đã gồm gọng và cặp tròng cơ bản</b>. Chị ghé đo mắt miễn phí, bên em báo giá theo kết quả đo trước khi chị quyết định nhé.',
        dung: 'Giải thích giá khởi điểm và mời tới đo',
        khach: 'Mai 6 rưỡi tối còn nhận đo không em?'
      }
    },
    binhLuan: {
      post: '<b>Kính cận KL03</b> · Gọng tròn viền mảnh, thử gọng và đo mắt miễn phí tại cửa hàng.',
      img: 'assets/img/u/1602703522866-fb486308da5d_800x800.jpg',
      kav: 'MA',
      kten: 'Mai Anh',
      hoi: 'Báo chị giá cả gọng và tròng với!',
      traLoi: 'Mình check ib shop nha',
      act2: 'Gửi giá và hỏi nhu cầu qua inbox',
      nhan: 'Dạ chị Mai Anh, gọng KL03 <b>290.000đ</b>, cặp tròng từ <b>250.000đ</b>. Chị thường đeo kính cả ngày hay lúc làm việc ạ?',
      sp: {
        ten: 'Kính cận gọng tròn viền mảnh',
        gia: 'Từ 540.000đ',
        img: 'assets/img/u/1602703522866-fb486308da5d_800x800.jpg'
      },
      khach: 'Chị đeo cả ngày, muốn tìm gọng nhẹ.'
    },
    duLieu: {
      shopA: 'Cửa hàng A',
      sai: [ 'Chỉ dựa vào tin nhắn', 'Tự đoán độ kính', 'Khách lo phải thay tròng ngay' ],
      dung: [ 'Ghi nhận nhu cầu đo lại', 'Không tự suy đoán độ kính', 'Mời khách đến đo trực tiếp' ],
      hoi: 'Kính chị đeo hai năm rồi, chắc tăng độ phải không?',
      aiSai: 'Dạ <b>chắc chắn tăng độ</b>, chị thay tròng ngay nhé!',
      thucTe: 'Chưa đo trực tiếp nên chưa thể kết luận độ kính đã thay đổi.',
      gian: 'Chị chưa đo mà sao em biết phải thay tròng?',
      cho: 'Em chưa thể biết độ kính qua tin nhắn. Chị ghé cửa hàng đo miễn phí nhé.',
      nv: 'Hà · Tư vấn viên',
      nvTraLoi: 'Chị cứ mang theo kính đang đeo. Bên em sẽ đo và trao đổi kết quả với chị trước khi chị quyết định ạ.'
    },
    tags: {
      rows: [
        {
          ten: 'Nguyễn Phương Thảo',
          av: 'PT',
          kenh: 'fb',
          msg: 'Cả gọng và tròng tầm 600k được ko em?',
          gio: '14:47',
          tags: [
            [ 'FB Ads · Kính cận', 'ng' ],
            [ '#KinhCan', 'qt' ],
            [ '#GongManh', 'qt' ],
            [ 'Đã cho SĐT', 'ht' ]
          ]
        },
        {
          ten: 'Trần Mai',
          av: 'TM',
          kenh: 'fb',
          msg: 'Gọng tròn mảnh giá sao?',
          gio: '10:12',
          tags: [ [ '#GongManh', 'qt' ], [ 'Chờ tư vấn', 'sa' ] ]
        },
        {
          ten: 'Lê Khánh Linh',
          av: 'KL',
          kenh: 'tiktok',
          msg: 'Tối cửa hàng còn nhận đo không?',
          gio: '16:30',
          tags: [ [ '#DoBuoiToi', 'qt' ], [ 'Đã cho SĐT', 'ht' ] ]
        },
        {
          ten: 'Phạm Thu Hà',
          av: 'TH',
          kenh: 'zalo',
          msg: 'Đo thôi có mất phí không?',
          gio: '09:05',
          tags: [ [ '#HoiPhi', 'qt' ], [ 'Đang bám đuổi', 'ht' ] ]
        },
        {
          ten: 'Võ Ngọc Hân',
          av: 'NH',
          kenh: 'zalo',
          msg: 'Chị muốn thử gọng xám trong',
          gio: 'Hôm qua',
          tags: [ [ '#ThuGong', 'qt' ], [ 'Đã liên hệ', 'ht' ] ]
        }
      ],
      chanDung: {
        ten: 'Nguyễn Phương Thảo',
        av: 'PT',
        kenh: 'fb',
        sub: 'Messenger · 09xx xxx 716',
        nhom: [
          [ 'Nguồn', [ [ 'Ads · Kính cận KL03', 'ng' ] ] ],
          [ 'Quan tâm', [ [ '#KinhCan', 'qt' ], [ '#GongManh', 'qt' ] ] ],
          [ 'Hành trình', [ [ 'Nhắn 16/12', 'ht' ], [ 'Cho SĐT 21/12', 'ht' ] ] ],
          [ 'Tư vấn', [ [ 'Hà đã xác nhận', 'sa' ] ] ],
          [ 'Giờ đo', [ [ '18h30 ngày 22/12', 'ht' ] ] ]
        ],
        ghiChu: 'Đeo kính cả ngày, làm việc máy tính. Mặt nhỏ, thích gọng mảnh. Ngân sách khoảng 600.000đ. Hà xác nhận đo mắt 18h30 thứ Ba 22/12.'
      }
    },
    chotLai: [
      [ 'KHÁCH HÀNG', [ 'Quảng cáo', 'Bình luận', 'Khách gửi ảnh gọng' ] ],
      [ 'AI CHATBOT', [ 'Báo giá gọng và tròng', 'Hỏi nhu cầu, ngân sách', 'Mời đo miễn phí, xin SĐT' ] ],
      [ 'BÁM ĐUỔI', [ '5 tin về mẫu gọng, giá cả bộ, buổi đo và giờ ghé sau khi tan làm' ] ],
      [ 'TỚI ĐO MẮT', [ 'Nhân viên chốt giờ', 'Đo mắt miễn phí', 'Tư vấn theo kết quả' ] ],
      [ 'QUAY LẠI', [ 'Hỏi trải nghiệm', 'Hỗ trợ chỉnh gọng', 'Mời thử mẫu mới' ] ]
    ]
  }
};
