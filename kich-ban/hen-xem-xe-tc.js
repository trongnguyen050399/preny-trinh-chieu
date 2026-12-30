// Xe điện và xe máy · Mẫu xe, giá, lịch và số liệu minh họa. Ảnh Unsplash.
window.KICH_BAN = {
  logo: 'https://preny.ai/images/logo.svg',
  shop: { name: 'Xe máy Mây Xanh', initials: 'MX' },
  headline: { pre: 'Preny AI cho cửa hàng xe điện, xe máy', em: 'Từ hỏi giá đến hẹn xem xe' },
  sub: 'Tìm hiểu nhu cầu đi lại, xin SĐT và chuyển nhân viên gọi xác nhận lịch xem xe.',
  cta: 'Dùng thử miễn phí tại **preny.ai**',
  images: {
    xe: 'assets/img/u/1642665129048-4440bf8f97db_800x800.jpg',
    shop: 'assets/img/u/1671354925315-229af5178a83_800x800.jpg'
  },
  deck: {
    traoDoi: {
      nhan: 'Khách cân nhắc trước khi mua xe',
      so: '2',
      h2: 'nhóm tin nhắn cần theo dõi <span class="grad">mỗi ngày</span>',
      mo: 'Khách mới thường hỏi giá. Khi quay lại, họ có thể muốn xem màu xe, hỏi về pin hoặc tới cửa hàng ngồi thử.'
    },
    dashboard: [
      { ten: 'Xe máy điện · Minh họa', den: '29/12/2026', khach: 38, tyLe: 0.52 },
      { ten: 'Xe tay ga · Minh họa', den: '29/12/2026', khach: 26, tyLe: 0.49 },
      { ten: 'Xe số · Minh họa', den: '29/12/2026', khach: 19, tyLe: 0.43 }
    ],
    chatbot: {
      y: [
        [ 'Báo giá mẫu khách hỏi', 'Gửi đúng ảnh xe trong quảng cáo' ],
        [ 'Hỏi nhu cầu đi lại', 'Quãng đường mỗi ngày, chỗ sạc và ngân sách' ],
        [ 'Mời xem xe tại cửa hàng', 'Xin SĐT và giờ ghé để nhân viên xác nhận' ],
        [ 'Nhận ảnh xe khách thích', 'Kiểm tra mẫu trưng bày trước khi khách tới' ]
      ],
      chat: [
        { ref: { img: 'assets/img/u/1642665129048-4440bf8f97db_800x800.jpg', ten: 'Xe máy điện E20 · Trắng' } },
        { kh: 'Xe trắng này giá sao em? Chị đang phân vân xe điện với xe tay ga đi làm.' },
        {
          ai: 'Dạ **E20 màu trắng giá 16.900.000đ**. Mỗi ngày chị đi về khoảng bao nhiêu km, ở nhà mình có chỗ sạc không ạ?'
        },
        { kh: 'Cả đi về 20 km, nhà có chỗ sạc. Chị tính dưới 18 triệu, sợ yên cao.' },
        {
          ai: 'E20 nằm trong mức chị dự tính. Chị ghé cửa hàng ngồi thử cả E20 và xe tay ga để so độ cao yên nhé. Chị tiện lúc nào ạ?'
        },
        { kh: '18h30 thứ Ba 05/01 được không em?' },
        {
          ai: 'Dạ chị cho em xin **tên và SĐT** để nhân viên kiểm tra xe màu trắng rồi gọi xác nhận lịch nhé.'
        },
        { kh: 'Chị Thảo, 09xx xxx 716. Gọi sau 18h nhé.' },
        { ai: 'Dạ chị Thảo, em chuyển chị Hà gọi sau 18h để xác nhận giờ xem xe và gửi đường đi ạ.' },
        { don: true },
        { ok: true }
      ],
      lead: {
        ten: 'Chị Thảo',
        sdt: '09xx xxx 716',
        nhuCau: 'Đi làm 20 km cả đi và về, có chỗ sạc ở nhà. Ngân sách 18 triệu. Muốn ngồi thử E20 trắng, so chiều cao yên với xe tay ga. Ghé lúc 18h30 thứ Ba 05/01.',
        the: [ [ '#E20', 'qt' ], [ '#MauTrang', 'qt' ], [ '#HenXemXe', 'ht' ] ],
        lichNhan: 'Lịch khách đề nghị',
        lich: [ 'Xem E20 và xe tay ga', '18h30 thứ Ba 05/01 · Chờ xác nhận' ],
        sale: 'Hà · Tư vấn xe',
        nut: 'Chuyển nhân viên',
        xong: 'Đã chuyển chị Hà',
        okTieuDe: 'Đã gửi yêu cầu hẹn xem xe'
      },
      anh: {
        img: 'assets/img/u/1642665129048-4440bf8f97db_800x800.jpg',
        nhan: 'Khách gửi ảnh xe',
        kh: 'Cửa hàng có chiếc màu trắng như hình cho chị xem không?',
        ai: 'Dạ để em nhờ nhân viên kiểm tra xe trưng bày màu trắng. Chị muốn ghé xem hôm nào ạ?',
        pill: 'Ghi nhận màu xe khách muốn xem'
      }
    },
    afterSale: {
      nhan: 'Sau buổi xem xe',
      h2: 'Khách đã thử,<br><span class="grad">còn băn khoăn</span><br>điều gì?',
      b1: 'Hỏi cảm nhận sau khi thử',
      b2: 'Gửi lại thông tin khách cần',
      y1: 'Độ cao yên và tư thế ngồi',
      y2: 'Giúp khách so sánh trước khi quyết định',
      gio: 'Sau buổi xem xe',
      loi: 'Chị Thảo thấy yên E20 khi ngồi thử có vừa tầm không ạ?',
      khach: 'Chị chống chân được rồi. Cho chị xem thêm chính sách bảo hành pin nhé.',
      pill: 'Chuyển yêu cầu về bảo hành cho Hà',
      fmm: {
        chao: 'Em gửi lại chị ảnh E20 màu trắng mình đã xem nhé.',
        img: 'assets/img/u/1642665129048-4440bf8f97db_800x800.jpg',
        nhan: 'MẪU ĐÃ XEM',
        ten: 'Xe máy điện E20 · Trắng',
        mo: 'Giá xe 16.900.000đ',
        nut: 'Hỏi về bảo hành'
      },
      zbs: {
        ten: 'Cảm ơn chị đã ghé xem xe',
        mo: 'Nếu chị cần đối chiếu chi phí hai mẫu đã thử, chị nhắn để Hà hỗ trợ nhé.',
        dong: [ [ 'Mẫu xe', 'E20' ], [ 'Màu', 'Trắng' ], [ 'Phụ trách', 'Chị Hà' ] ],
        nut: 'Gửi câu hỏi'
      }
    },
    tieuDe6: 'Từ câu hỏi “Xe này giá bao nhiêu?”<br><span class="grad">đến lịch hẹn xem xe tại cửa hàng</span>',
    tinhNang: [
      [ 'Tư vấn chọn xe', 'Hỏi quãng đường, chỗ sạc và ngân sách' ],
      [ 'Bám đuổi theo nhu cầu', 'Gửi ảnh đúng màu, giải đáp về pin' ],
      [ 'Mời tới cửa hàng', 'Xin SĐT và giờ khách muốn xem xe' ],
      [ 'Chăm sóc qua FMM và ZBS', 'Hỏi cảm nhận sau khi ngồi thử' ],
      [ 'Meta CAPI', 'Ghi nhận Lead khi khách để lại SĐT' ]
    ],
    chotDon: {
      nganh: 'xe điện, xe máy',
      nguoi: 'Nhân viên cửa hàng',
      chotLa: 'Lấy SĐT và giờ khách muốn ghé xem xe',
      buoc: [
        {
          t: 'Quảng cáo',
          d: 'Khách tìm xe đi làm',
          icon: 'megaphone',
          own: 'Fanpage chạy quảng cáo',
          mock: 'ad',
          img: 'assets/img/u/1642665129048-4440bf8f97db_800x800.jpg',
          text: 'Xe máy điện E20 · Trắng',
          btn: 'Gửi tin nhắn'
        },
        {
          t: 'Hỏi nhu cầu',
          d: 'Quãng đường, ngân sách',
          icon: 'chat',
          ai: true,
          mock: 'chat',
          msgs: [ [ 'kh', 'Chị cần xe dưới 18 triệu.' ], [ 'ai', 'Chị đi khoảng bao nhiêu km mỗi ngày ạ?' ] ]
        },
        {
          t: 'Hẹn xem xe',
          d: 'Xin tên, SĐT và giờ ghé',
          icon: 'phone',
          ai: true,
          chot: true,
          mock: 'form',
          fields: [ 'Thảo · 18h30 thứ Ba', '09xx xxx 716' ],
          ok: 'Chờ xác nhận lịch'
        },
        {
          t: 'Gọi xác nhận',
          d: 'Kiểm tra xe trưng bày',
          icon: 'call',
          mock: 'lich',
          ten: 'Hà · Tư vấn viên',
          gio: '18h30 thứ Ba 05/01',
          ok: 'Đã xác nhận lịch'
        },
        {
          t: 'Tới cửa hàng',
          d: 'Xem E20 màu trắng',
          icon: 'users',
          mock: 'img',
          img: 'assets/img/u/1671354925315-229af5178a83_800x800.jpg',
          cap: 'Nhân viên đón khách theo lịch'
        },
        {
          t: 'Ngồi thử xe',
          d: 'So sánh chiều cao yên',
          icon: 'check',
          mock: 'img',
          img: 'assets/img/u/1642665129048-4440bf8f97db_800x800.jpg',
          cap: 'Tư vấn chi phí theo từng mẫu'
        }
      ],
      vong: { t: 'Sau buổi xem xe', d: 'Hỏi cảm nhận và hỗ trợ so sánh các mẫu khách đã thử' }
    },
    bamDuoi: {
      nhan: 'Vì sao bám đuổi của Preny đặc biệt',
      shopB: 'Fanpage B',
      cmpSai: [ 'Hỏi khách đã chốt chưa', 'Bỏ qua màu xe khách thích', 'Không giải đáp nỗi lo yên cao' ],
      cmpDung: [ 'Gửi ảnh đúng mẫu E20 trắng', 'Hỏi điều khách cần so sánh', 'Mời ngồi thử vào giờ khách tiện' ],
      hoi: 'Chị thấp, sợ yên cao quá.',
      traLoiThuong: 'Dạ xe dễ đi chị nhé.',
      nhacChung: 'Chị mua xe chưa ạ?',
      refImg: 'assets/img/u/1642665129048-4440bf8f97db_800x800.jpg',
      refTen: 'Xe máy điện E20 · Trắng',
      vd1: {
        ten: 'Khách lo chiều cao yên',
        kh: 'Chị sợ ngồi lên không chống chân được.',
        ai: 'Dạ chị nên thử trực tiếp để biết có vừa tầm ạ.',
        tag: '🏷 #ThuYen',
        tagNote: 'khách còn ngại yên cao',
        nhac: 'Chị muốn ghé <b>ngồi thử E20 và xe tay ga</b> cùng lúc để so độ cao yên không ạ?',
        dung: 'Mời thử đúng điều khách lo',
        khach: 'Sau giờ làm chị mới rảnh.'
      },
      vd2: {
        ten: 'Khách hỏi về pin',
        kh: 'Pin xe này được bảo hành thế nào?',
        ai: 'Em nhờ nhân viên kiểm tra theo đúng phiên bản xe nhé.',
        tag: '🏷 #HoiPin',
        tagNote: 'khách cần xem điều kiện bảo hành',
        nhac: 'Chị muốn nhân viên gửi trước <b>điều kiện bảo hành pin</b> hay trao đổi lúc chị ghé xem xe ạ?',
        dung: 'Để khách chọn cách nhận thông tin',
        khach: 'Lúc xem xe luôn nhé.'
      }
    },
    binhLuan: {
      post: '<b>Xe máy điện E20</b> · Mời đến cửa hàng xem xe màu trắng và ngồi thử.',
      img: 'assets/img/u/1642665129048-4440bf8f97db_800x800.jpg',
      kav: 'MA',
      kten: 'Mai Anh',
      hoi: 'Chiếc trắng giá bao nhiêu shop?',
      traLoi: 'Mình check ib shop nha',
      act2: 'Báo giá và hỏi nhu cầu đi lại',
      nhan: 'Dạ chị Mai Anh, E20 màu trắng giá <b>16.900.000đ</b>. Chị tìm xe đi làm hay đi học ạ?',
      sp: {
        ten: 'Xe máy điện E20 · Trắng',
        gia: '16.900.000đ',
        img: 'assets/img/u/1642665129048-4440bf8f97db_800x800.jpg'
      },
      khach: 'Chị mua đi làm.'
    },
    duLieu: {
      shopA: 'Cửa hàng A',
      sai: [ 'Chỉ biết quãng đường đi làm', 'Tự đoán số ngày giữa hai lần sạc', 'Khách hiểu nhầm khả năng của pin' ],
      dung: [
        'Ghi nhận quãng đường hằng ngày',
        'Kiểm tra đúng phiên bản pin',
        'Mời khách xem thông số tại cửa hàng'
      ],
      hoi: 'Đi 20 km mỗi ngày thì cả tuần mới sạc một lần được không?',
      aiSai: 'Dạ <b>chắc chắn đủ cả tuần</b> chị nhé!',
      thucTe: 'Chưa xác minh phiên bản pin và điều kiện sử dụng.',
      gian: 'Sao lúc hỏi em lại khẳng định đi được cả tuần?',
      cho: 'Dạ em chưa thể hứa số ngày dùng giữa hai lần sạc. Em nhờ nhân viên kiểm tra đúng phiên bản chị hỏi nhé.',
      nv: 'Hà · Nhân viên cửa hàng',
      nvTraLoi: 'Em sẽ gửi chị thông số của đúng mẫu pin và giải thích điều kiện thử để chị tham khảo trước khi ghé.'
    },
    tags: {
      rows: [
        {
          ten: 'Nguyễn Phương Thảo',
          av: 'PT',
          kenh: 'fb',
          msg: 'Chị muốn thử E20 lúc 18h30 thứ Ba.',
          gio: '14:47',
          tags: [ [ '#E20', 'qt' ], [ '#MauTrang', 'qt' ], [ '#HenXemXe', 'ht' ] ]
        },
        {
          ten: 'Trần Mai',
          av: 'TM',
          kenh: 'fb',
          msg: 'Có xe tay ga dưới 25 triệu không?',
          gio: '10:12',
          tags: [ [ '#XeTayGa', 'qt' ], [ 'Cần tư vấn', 'ht' ] ]
        },
        {
          ten: 'Lê Khánh Linh',
          av: 'KL',
          kenh: 'tiktok',
          msg: 'Anh muốn xem xe số đi làm.',
          gio: '16:30',
          tags: [ [ '#XeSo', 'qt' ], [ 'Cần tư vấn', 'ht' ] ]
        },
        {
          ten: 'Phạm Thu Hà',
          av: 'TH',
          kenh: 'zalo',
          msg: 'Chị hỏi bảo hành pin.',
          gio: '09:05',
          tags: [ [ '#HoiPin', 'qt' ], [ 'Cần tư vấn', 'ht' ] ]
        },
        {
          ten: 'Võ Ngọc Hân',
          av: 'NH',
          kenh: 'zalo',
          msg: 'Cho chị thử xe yên thấp nhé.',
          gio: 'Hôm qua',
          tags: [ [ '#ThuYen', 'qt' ], [ 'Cần tư vấn', 'ht' ] ]
        }
      ],
      chanDung: {
        ten: 'Nguyễn Phương Thảo',
        av: 'PT',
        kenh: 'fb',
        sub: 'Messenger · 09xx xxx 716',
        nhom: [
          [ 'Nguồn', [ [ 'Facebook Ads', 'ng' ] ] ],
          [ 'Mẫu', [ [ '#E20', 'qt' ], [ '#MauTrang', 'qt' ] ] ],
          [ 'Lịch hẹn', [ [ '18h30 thứ Ba 05/01', 'ht' ] ] ],
          [ 'Giờ gọi', [ [ 'Sau 18h', 'ht' ] ] ],
          [ 'Phụ trách', [ [ 'Hà · Đã xác nhận', 'sa' ] ] ]
        ],
        ghiChu: 'Đi làm 20 km cả đi và về, có chỗ sạc ở nhà. Ngân sách 18 triệu. Muốn ngồi thử E20 trắng, so chiều cao yên với xe tay ga. Ghé lúc 18h30 thứ Ba 05/01.'
      }
    },
    chotLai: [
      [ 'FANPAGE', [ 'Quảng cáo', 'Bình luận', 'Tin nhắn riêng' ] ],
      [ 'TƯ VẤN', [ 'Mẫu xe và giá', 'Quãng đường', 'Chỗ sạc', 'Ngân sách' ] ],
      [ 'BÁM ĐUỔI', [ 'Gửi ảnh xe', 'Giải đáp về pin', 'Mời ngồi thử' ] ],
      [ 'HẸN XEM XE', [ 'Xin tên và SĐT', 'Hỏi giờ ghé', 'Nhân viên gọi xác nhận' ] ],
      [ 'CỬA HÀNG', [ 'Xem xe thật', 'Thử chiều cao yên', 'So sánh các mẫu' ] ]
    ]
  }
};
