// Đo mắt miễn phí tại cửa hàng. Tên, chính sách bổ sung, giá và số liệu minh họa. Ảnh Unsplash.
window.KICH_BAN = {
  logo: 'https://preny.ai/images/logo.svg',
  shop: { name: 'Kính Mắt Nắng Mai 27', initials: 'NM' },
  headline: { pre: 'Preny AI cho cửa hàng kính mắt', em: 'Từ hỏi phí đến hẹn đo mắt' },
  sub: 'Đo mắt miễn phí tại cửa hàng',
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
      { ten: 'Đo mắt miễn phí · Minh họa', den: '15/12/2026', khach: 38, tyLe: 0.52 },
      { ten: 'Thay tròng kính · Minh họa', den: '15/12/2026', khach: 26, tyLe: 0.49 },
      { ten: 'Thử gọng mới · Minh họa', den: '15/12/2026', khach: 19, tyLe: 0.43 }
    ],
    chatbot: {
      y: [
        [ 'Phản hồi khách từ quảng cáo', 'Giải đáp điều kiện đo miễn phí' ],
        [ 'Ghi nhận nhu cầu', 'Khách muốn giữ lại gọng đang đeo' ],
        [ 'Mời khách đến đo mắt', 'Xin SĐT và giờ thuận tiện' ],
        [ 'Nhận ảnh gọng cũ', 'Chuyển nhân viên xem trước' ]
      ],
      chat: [
        {
          ref: { img: 'assets/img/u/1604781099561-c70393a38a6d_800x800.jpg', ten: 'Đo mắt miễn phí tại cửa hàng' }
        },
        { kh: 'Chị chỉ đo lại mắt, chưa cắt kính thì mất phí không em?' },
        { ai: 'Dạ **đo mắt miễn phí** kể cả khi chị chưa mua kính ạ. Chị đang đeo kính rồi phải không ạ?' },
        { kh: 'Ừ, chị thích gọng này lắm. Nếu thay tròng có giữ gọng lại được ko?' },
        { ai: 'Chị mang kính cũ qua để bên em kiểm tra gọng nhé. Chị tiện ghé lúc nào ạ?' },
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
        nhuCau: 'Đo lại mắt sau giờ làm. Muốn giữ gọng cũ nếu thay tròng, chưa quyết định mua.',
        the: [ [ '#DoMat', 'qt' ], [ '#GiuGongCu', 'qt' ], [ 'Đã cho SĐT', 'ht' ] ],
        lichNhan: 'Giờ khách muốn ghé',
        lich: [ 'Đo mắt miễn phí tại cửa hàng', '18:30 · Thứ Ba 22/12' ],
        sale: 'Chị Hà · Tư vấn viên',
        nut: 'Chuyển tư vấn viên',
        xong: 'Đã chuyển chị Hà',
        okTieuDe: 'Đã gửi yêu cầu đo mắt'
      },
      anh: {
        img: 'assets/img/u/1602703522866-fb486308da5d_800x800.jpg',
        nhan: 'Khách gửi ảnh gọng đang đeo',
        kh: 'Gọng này thay tròng được không em?',
        ai: 'Em nhận được ảnh rồi ạ. Chị mang theo **kính đang đeo** khi đến đo mắt để kỹ thuật viên kiểm tra gọng trực tiếp nhé.',
        pill: 'Chuyển ảnh cùng yêu cầu giữ gọng cũ'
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
        mo: 'Nếu cần trao đổi thêm về gọng đang dùng, chị nhắn để bên em kết nối với tư vấn viên nhé.',
        dong: [ [ 'Mã phiếu', 'NM2212' ], [ 'Dịch vụ', 'Đo mắt miễn phí' ], [ 'Tư vấn viên', 'Chị Hà' ] ],
        nut: 'Gửi phản hồi'
      }
    },
    tieuDe6: 'Từ một câu hỏi về phí đo đến<br><span class="grad">lịch hẹn tại cửa hàng</span>',
    tinhNang: [
      [ 'AI giải đáp và mời đo mắt', 'Hỏi giờ muốn ghé, xin SĐT' ],
      [ 'Bám đuổi theo nhu cầu', 'Gỡ băn khoăn về phí đo và gọng cũ' ],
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
          d: 'Mời khách tới đo miễn phí',
          icon: 'megaphone',
          own: 'Cửa hàng chạy Ads',
          mock: 'ad',
          img: 'assets/img/u/1604781099561-c70393a38a6d_800x800.jpg',
          text: 'Đo mắt miễn phí tại cửa hàng',
          btn: 'Gửi tin nhắn'
        },
        {
          t: 'Khách hỏi phí',
          d: 'Chưa định cắt kính',
          icon: 'chat',
          ai: true,
          mock: 'chat',
          msgs: [ [ 'kh', 'Chỉ đo thôi có mất phí không?' ], [ 'ai', 'Dạ đo miễn phí, chị chưa cần mua kính ạ.' ] ]
        },
        {
          t: 'Mời đo mắt',
          d: 'Xin SĐT và giờ muốn ghé',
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
          d: 'Đo mắt và kiểm tra gọng cũ',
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
        'Khách chỉ muốn đo lại mắt',
        'Chưa giải đáp lo ngại phải mua kính'
      ],
      cmpDung: [
        'Thẻ <b>#DoMat</b> → nói rõ đo miễn phí kể cả khi chưa mua',
        'Thẻ <b>#GiuGongCu</b> → mời mang kính đang đeo tới kiểm tra',
        'Xin giờ khách tiện ghé sau khi tan làm'
      ],
      hoi: 'Chỉ đo mắt có mất phí không?',
      traLoiThuong: 'Chị cứ đến cửa hàng nhé.',
      nhacChung: 'Chị chốt kính chưa ạ?',
      refImg: 'assets/img/u/1604781099561-c70393a38a6d_800x800.jpg',
      refTen: 'Đo mắt miễn phí tại cửa hàng',
      vd1: {
        ten: 'Khách chưa định mua kính',
        kh: 'Chị muốn đo lại thôi có được không?',
        ai: 'Dạ được chị nhé. Chị tiện ghé lúc nào ạ?',
        tag: '🏷 #DoMat',
        tagNote: 'khách hỏi phí rồi im',
        nhac: 'Chị Thảo ơi, mình <b>đo miễn phí kể cả khi chưa mua kính</b>. Chị muốn ghé sau giờ làm để em hỏi lịch giúp chị không ạ?',
        dung: 'Trả lời đúng điều khách còn ngại',
        khach: '6 rưỡi tối được không em?'
      },
      vd2: {
        ten: 'Khách muốn giữ gọng cũ',
        kh: 'Có nhất thiết phải đổi gọng không em?',
        ai: 'Dạ bên em cần xem gọng thực tế trước ạ.',
        tag: '🏷 #GiuGongCu',
        tagNote: 'khách chưa muốn đổi gọng',
        nhac: 'Chị mang theo <b>kính đang dùng</b> nhé. Kỹ thuật viên sẽ kiểm tra xem gọng còn phù hợp để thay tròng không ạ.',
        dung: 'Nói rõ cần mang gì khi đến đo',
        khach: 'Vậy mai chị mang kính qua nhé.'
      }
    },
    binhLuan: {
      post: '<b>Đo mắt miễn phí tại cửa hàng</b> · Mang theo kính cũ nếu bạn muốn kiểm tra gọng.',
      img: 'assets/img/u/1604781099561-c70393a38a6d_800x800.jpg',
      kav: 'MA',
      kten: 'Mai Anh',
      hoi: 'Chưa mua kính có đo miễn phí được không?',
      traLoi: 'Mình check ib shop nha',
      act2: 'Mời khách chọn giờ đo qua inbox',
      nhan: 'Dạ chị Mai Anh, bên em <b>đo mắt miễn phí</b> kể cả khi chị chưa mua kính. Chị muốn ghé trong giờ làm hay buổi tối ạ?',
      sp: {
        ten: 'Đo mắt miễn phí tại cửa hàng',
        gia: 'Miễn phí',
        img: 'assets/img/u/1604781099561-c70393a38a6d_800x800.jpg'
      },
      khach: 'Chị ghé sau 6 giờ tối nhé.'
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
          msg: 'Đo xong chị giữ gọng cũ được không?',
          gio: '14:47',
          tags: [ [ 'FB Ads · Đo mắt', 'ng' ], [ '#DoMat', 'qt' ], [ '#GiuGongCu', 'qt' ], [ 'Đã cho SĐT', 'ht' ] ]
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
          [ 'Nguồn', [ [ 'Ads · Đo mắt miễn phí', 'ng' ] ] ],
          [ 'Quan tâm', [ [ '#DoMat', 'qt' ], [ '#GiuGongCu', 'qt' ] ] ],
          [ 'Hành trình', [ [ 'Nhắn 16/12', 'ht' ], [ 'Cho SĐT 21/12', 'ht' ] ] ],
          [ 'Tư vấn', [ [ 'Hà đã xác nhận', 'sa' ] ] ],
          [ 'Giờ đo', [ [ '18h30 ngày 22/12', 'ht' ] ] ]
        ],
        ghiChu: 'Đo lại mắt sau giờ làm. Muốn giữ gọng cũ nếu thay tròng, chưa quyết định mua. Chị Hà xác nhận 18h30 thứ Ba 22/12.'
      }
    },
    chotLai: [
      [ 'KHÁCH HÀNG', [ 'Quảng cáo', 'Bình luận', 'Khách gửi ảnh gọng' ] ],
      [ 'AI CHATBOT', [ 'Giải đáp phí đo', 'Hỏi về kính cũ', 'Xin SĐT và giờ ghé' ] ],
      [ 'BÁM ĐUỔI', [ '5 tin về buổi đo, gọng cũ và giờ ghé sau khi tan làm' ] ],
      [ 'TỚI ĐO MẮT', [ 'Nhân viên chốt giờ', 'Đo mắt miễn phí', 'Tư vấn theo kết quả' ] ],
      [ 'QUAY LẠI', [ 'Hỏi trải nghiệm', 'Hỗ trợ chỉnh gọng', 'Mời thử mẫu mới' ] ]
    ]
  }
};
