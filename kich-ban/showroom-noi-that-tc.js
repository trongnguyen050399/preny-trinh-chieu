// Nội thất · Tên, giá, lịch và số liệu minh họa. Ảnh Unsplash.
window.KICH_BAN = {
  logo: 'https://preny.ai/images/logo.svg',
  shop: { name: 'Nội thất Mộc Hiên', initials: 'MH' },
  headline: { pre: 'Preny AI cho showroom nội thất', em: 'Từ hỏi giá sofa đến hẹn ngồi thử' },
  sub: 'Hỏi nhu cầu, xin SĐT và chuyển nhân viên gọi xác nhận lịch ghé showroom.',
  cta: 'Dùng thử miễn phí tại **preny.ai**',
  images: {
    sofa: 'assets/img/u/1759722665610-e13e59aa117b_800x800.jpg',
    phong: 'assets/img/u/1759722668102-0d43a5696411_800x800.jpg'
  },
  deck: {
    traoDoi: {
      nhan: 'Khách cần xem và thử trước khi mua',
      so: '2',
      h2: 'nhóm tin nhắn cần theo dõi <span class="grad">mỗi ngày</span>',
      mo: 'Khách mới hỏi giá. Khi quay lại, họ thường muốn xem màu vải, thử độ êm hoặc hỏi cách bố trí trong phòng khách.'
    },
    dashboard: [
      { ten: 'Sofa phòng khách · Minh họa', den: '28/12/2026', khach: 38, tyLe: 0.52 },
      { ten: 'Bàn ghế ăn · Minh họa', den: '28/12/2026', khach: 26, tyLe: 0.49 },
      { ten: 'Tủ quần áo · Minh họa', den: '28/12/2026', khach: 19, tyLe: 0.43 }
    ],
    chatbot: {
      y: [
        [ 'Báo giá mẫu khách hỏi', 'Kích thước, màu vải và giá niêm yết' ],
        [ 'Tìm hiểu phòng khách', 'Chiều dài tường và khoảng chi dự kiến' ],
        [ 'Mời ngồi thử tại showroom', 'Xin tên, SĐT và giờ ghé để nhân viên xác nhận' ],
        [ 'Nhận ảnh khách gửi', 'Ghi nhận kiểu dáng khách thích' ]
      ],
      chat: [
        {
          ref: { img: 'assets/img/u/1759722665610-e13e59aa117b_800x800.jpg', ten: 'Sofa góc chữ L · Mẫu S24' }
        },
        { kh: 'Bộ sofa này bao nhiêu em? Chị ở Quảng Ngãi.' },
        {
          ai: 'Dạ mẫu **S24 giá 13.900.000đ**, dài 2,4 m, phần góc sâu 1,6 m. Chị định kê sát tường dài khoảng bao nhiêu ạ?'
        },
        { kh: 'Tường 3 m, chị muốn màu sáng, tầm 15 triệu thôi.' },
        {
          ai: 'Mẫu ghi sáng này trong mức chị dự tính ạ. Chị ghé showroom xem màu vải và ngồi thử độ êm nhé. Chị tiện hôm nào?'
        },
        { kh: '10h sáng Chủ nhật 03/01 được không em?' },
        {
          ai: 'Dạ chị cho em xin **tên và SĐT** để nhân viên kiểm tra mẫu trưng bày rồi gọi xác nhận giờ ghé nhé.'
        },
        { kh: 'Thảo, 09xx xxx 716, gọi chị sau 18h.' },
        { ai: 'Dạ chị Thảo, em chuyển chị Hà gọi sau 18h để xác nhận lịch và gửi chị đường đến showroom nhé.' },
        { don: true },
        { ok: true }
      ],
      lead: {
        ten: 'Chị Thảo',
        sdt: '09xx xxx 716',
        nhuCau: 'Quảng Ngãi · Tường dài 3 m, muốn thử sofa góc S24 màu ghi sáng. Ngân sách 15 triệu. Muốn xem vải và ngồi thử lúc 10h Chủ nhật 03/01.',
        the: [ [ '#SofaGoc', 'qt' ], [ '#GhiSang', 'qt' ], [ '#HenShowroom', 'ht' ] ],
        lichNhan: 'Lịch khách đề nghị',
        lich: [ 'Ngồi thử sofa S24', '10h Chủ nhật 03/01 · Chờ xác nhận' ],
        sale: 'Hà · Tư vấn showroom',
        nut: 'Chuyển nhân viên',
        xong: 'Đã chuyển chị Hà',
        okTieuDe: 'Đã gửi yêu cầu hẹn showroom'
      },
      anh: {
        img: 'assets/img/u/1759722668102-0d43a5696411_800x800.jpg',
        nhan: 'Khách gửi ảnh phòng mẫu',
        kh: 'Chị thích góc sofa như hình, có thể xem thực tế không?',
        ai: 'Dạ em nhờ nhân viên kiểm tra mẫu góc đang trưng bày. Chị tiện ghé showroom Quảng Ngãi ngày nào ạ?',
        pill: 'Ghi nhận mẫu khách muốn ngồi thử'
      }
    },
    afterSale: {
      nhan: 'Sau khi khách ghé showroom',
      h2: 'Khách đã thử,<br><span class="grad">điều gì</span> còn<br>khiến họ cân nhắc?',
      b1: 'Hỏi cảm nhận sau khi thử',
      b2: 'Gửi lại mẫu khách quan tâm',
      y1: 'Màu vải, độ êm và cách bố trí',
      y2: 'Giúp khách cùng gia đình xem lại',
      gio: 'Sau buổi xem sofa',
      loi: 'Chị Thảo thấy độ êm của S24 lúc ngồi thử thế nào ạ?',
      khach: 'Chị thích đệm này. Gửi lại chị ảnh màu ghi để bàn với nhà nhé.',
      pill: 'Ghi nhận yêu cầu xem lại màu ghi',
      fmm: {
        chao: 'Em gửi chị ảnh sofa góc màu ghi sáng để cả nhà cùng xem nhé.',
        img: 'assets/img/u/1759722665610-e13e59aa117b_800x800.jpg',
        nhan: 'MẪU ĐÃ XEM',
        ten: 'Sofa góc chữ L · Mẫu S24',
        mo: 'Dài 2,4 m · Góc sâu 1,6 m',
        nut: 'Nhắn tư vấn viên'
      },
      zbs: {
        ten: 'Cảm ơn chị đã ghé showroom',
        mo: 'Chị cần xem thêm màu vải nào thì nhắn để chị Hà hỗ trợ nhé.',
        dong: [ [ 'Khu vực', 'Quảng Ngãi' ], [ 'Mẫu đã thử', 'S24' ], [ 'Phụ trách', 'Chị Hà' ] ],
        nut: 'Xem thêm màu'
      }
    },
    tieuDe6: 'Từ tin nhắn hỏi giá sofa đến<br><span class="grad">lịch hẹn tại showroom</span>',
    tinhNang: [
      [ 'Tư vấn nội thất', 'Hỏi kích thước phòng và ngân sách' ],
      [ 'Bám đuổi theo nhu cầu', 'Gửi ảnh mẫu, giải đáp về chất liệu' ],
      [ 'Mời tới showroom', 'Xin SĐT và giờ khách muốn ghé' ],
      [ 'Chăm sóc qua FMM và ZBS', 'Hỏi cảm nhận sau khi ngồi thử' ],
      [ 'Meta CAPI', 'Ghi nhận Lead khi khách để lại SĐT' ]
    ],
    chotDon: {
      nganh: 'nội thất',
      nguoi: 'Nhân viên showroom',
      chotLa: 'Lấy SĐT và giờ khách muốn ghé showroom',
      buoc: [
        {
          t: 'Quảng cáo',
          d: 'Khách tìm sofa ở Quảng Ngãi',
          icon: 'megaphone',
          own: 'Fanpage chạy quảng cáo',
          mock: 'ad',
          img: 'assets/img/u/1759722665610-e13e59aa117b_800x800.jpg',
          text: 'Sofa góc chữ L · Mẫu S24',
          btn: 'Gửi tin nhắn'
        },
        {
          t: 'Hỏi nhu cầu',
          d: 'Kích thước và ngân sách',
          icon: 'chat',
          ai: true,
          mock: 'chat',
          msgs: [ [ 'kh', 'Chị muốn xem sofa tầm 15 triệu.' ], [ 'ai', 'Chị muốn kê ở tường dài bao nhiêu ạ?' ] ]
        },
        {
          t: 'Mời ngồi thử',
          d: 'Xin tên, SĐT và giờ ghé',
          icon: 'phone',
          ai: true,
          chot: true,
          mock: 'form',
          fields: [ 'Thảo · 10h Chủ nhật', '09xx xxx 716' ],
          ok: 'Chờ xác nhận lịch'
        },
        {
          t: 'Gọi xác nhận',
          d: 'Kiểm tra mẫu và giờ hẹn',
          icon: 'call',
          mock: 'lich',
          ten: 'Hà · Tư vấn viên',
          gio: '10h Chủ nhật 03/01',
          ok: 'Đã xác nhận lịch'
        },
        {
          t: 'Tới showroom',
          d: 'Xem vải và ngồi thử',
          icon: 'users',
          mock: 'img',
          img: 'assets/img/u/1759722665610-e13e59aa117b_800x800.jpg',
          cap: 'Khách thử độ êm của S24'
        },
        {
          t: 'Tư vấn tại chỗ',
          d: 'Trao đổi phương án kê sofa',
          icon: 'check',
          mock: 'img',
          img: 'assets/img/u/1759722668102-0d43a5696411_800x800.jpg',
          cap: 'Khách chọn màu và hướng góc'
        }
      ],
      vong: { t: 'Sau khi khách tới showroom', d: 'Hỏi cảm nhận và gửi lại mẫu khách quan tâm' }
    },
    bamDuoi: {
      nhan: 'Vì sao bám đuổi của Preny đặc biệt',
      shopB: 'Fanpage B',
      cmpSai: [ 'Hỏi khách đã chốt chưa', 'Bỏ qua màu vải khách thích', 'Không mời khách tới thử' ],
      cmpDung: [ 'Gửi ảnh đúng màu khách hỏi', 'Nêu rõ kích thước mẫu', 'Mời ngồi thử vào giờ khách tiện' ],
      hoi: 'Đệm ghế này có mềm quá không?',
      traLoiThuong: 'Dạ ngồi êm chị nhé.',
      nhacChung: 'Chị chốt bộ này chưa ạ?',
      refImg: 'assets/img/u/1759722665610-e13e59aa117b_800x800.jpg',
      refTen: 'Sofa góc chữ L · Mẫu S24',
      vd1: {
        ten: 'Khách muốn xem màu',
        kh: 'Màu này có tối quá không?',
        ai: 'Dạ đây là màu ghi sáng ạ.',
        tag: '🏷 #GhiSang',
        tagNote: 'khách phân vân màu vải',
        nhac: 'Chị ghé xem <b>mẫu vải thật</b> nhé. Màu trên màn hình có thể khác một chút tùy ánh sáng ạ.',
        dung: 'Mời xem vải thật',
        khach: 'Sáng Chủ nhật chị rảnh.'
      },
      vd2: {
        ten: 'Khách cần thử đệm',
        kh: 'Chị thích đệm chắc, không lún sâu.',
        ai: 'Dạ em ghi chú sở thích của chị ạ.',
        tag: '🏷 #ThuDem',
        tagNote: 'khách chưa rõ độ êm',
        nhac: 'Chị muốn ghé <b>ngồi thử hai kiểu đệm</b> cùng lúc để dễ so sánh không ạ?',
        dung: 'Mời khách so sánh tại showroom',
        khach: 'Gọi chị sau 18h để hẹn nhé.'
      }
    },
    binhLuan: {
      post: '<b>Sofa S24</b> · Góc chữ L màu ghi sáng. Mời ghé showroom Quảng Ngãi ngồi thử.',
      img: 'assets/img/u/1759722665610-e13e59aa117b_800x800.jpg',
      kav: 'MA',
      kten: 'Mai Anh',
      hoi: 'Mẫu này bao nhiêu vậy em?',
      traLoi: 'Mình check ib shop nha',
      act2: 'Báo giá và hỏi kích thước phòng',
      nhan: 'Dạ chị Mai Anh, mẫu S24 giá <b>13.900.000đ</b>. Tường chỗ chị định kê dài bao nhiêu ạ?',
      sp: {
        ten: 'Sofa góc chữ L · Mẫu S24',
        gia: '13.900.000đ',
        img: 'assets/img/u/1759722665610-e13e59aa117b_800x800.jpg'
      },
      khach: 'Khoảng 3 m em nhé.'
    },
    duLieu: {
      shopA: 'Showroom A',
      sai: [ 'Chỉ dựa trên chiều dài tường', 'Bỏ qua cửa và lối đi', 'Khẳng định chắc chắn kê vừa' ],
      dung: [ 'Nêu kích thước mẫu', 'Hỏi thêm vị trí cửa', 'Nhờ nhân viên xem sơ đồ' ],
      hoi: 'Tường 3 m thì kê bộ này vừa đúng không?',
      aiSai: 'Dạ <b>chắc chắn vừa</b> chị nhé!',
      thucTe: 'Chưa biết hướng góc sofa, cửa mở và khoảng đi lại.',
      gian: 'Phần góc lại chắn ngay cửa ban công nhà chị.',
      cho: 'Mẫu dài 2,4 m, phần góc sâu 1,6 m. Chị cho em biết cửa ban công ở phía nào nhé.',
      nv: 'Hà · Nhân viên showroom',
      nvTraLoi: 'Chị mang theo ảnh phòng khi tới showroom nhé. Em cùng chị xem hướng kê để chừa lối ra ban công.'
    },
    tags: {
      rows: [
        {
          ten: 'Nguyễn Phương Thảo',
          av: 'PT',
          kenh: 'fb',
          msg: 'Chị muốn thử S24 sáng Chủ nhật.',
          gio: '14:47',
          tags: [ [ '#SofaGoc', 'qt' ], [ '#GhiSang', 'qt' ], [ '#HenShowroom', 'ht' ] ]
        },
        {
          ten: 'Trần Mai',
          av: 'TM',
          kenh: 'fb',
          msg: 'Có bàn ăn 6 ghế không em?',
          gio: '10:12',
          tags: [ [ '#BanAn', 'qt' ], [ 'Cần tư vấn', 'ht' ] ]
        },
        {
          ten: 'Lê Khánh Linh',
          av: 'KL',
          kenh: 'tiktok',
          msg: 'Anh muốn xem tủ cửa lùa.',
          gio: '16:30',
          tags: [ [ '#TuAo', 'qt' ], [ 'Cần tư vấn', 'ht' ] ]
        },
        {
          ten: 'Phạm Thu Hà',
          av: 'TH',
          kenh: 'zalo',
          msg: 'Chị cần xem mẫu vải màu kem.',
          gio: '09:05',
          tags: [ [ '#MauKem', 'qt' ], [ 'Cần tư vấn', 'ht' ] ]
        },
        {
          ten: 'Võ Ngọc Hân',
          av: 'NH',
          kenh: 'zalo',
          msg: 'Cho chị thử đệm chắc hơn nhé.',
          gio: 'Hôm qua',
          tags: [ [ '#ThuDem', 'qt' ], [ 'Cần tư vấn', 'ht' ] ]
        }
      ],
      chanDung: {
        ten: 'Nguyễn Phương Thảo',
        av: 'PT',
        kenh: 'fb',
        sub: 'Messenger · 09xx xxx 716',
        nhom: [
          [ 'Nguồn', [ [ 'Facebook Ads', 'ng' ] ] ],
          [ 'Mẫu', [ [ '#SofaGoc', 'qt' ], [ '#GhiSang', 'qt' ] ] ],
          [ 'Lịch hẹn', [ [ '10h Chủ nhật 03/01', 'ht' ] ] ],
          [ 'Giờ gọi', [ [ 'Sau 18h', 'ht' ] ] ],
          [ 'Phụ trách', [ [ 'Hà · Đã xác nhận', 'sa' ] ] ]
        ],
        ghiChu: 'Quảng Ngãi · Tường dài 3 m, muốn thử sofa góc S24 màu ghi sáng. Ngân sách 15 triệu. Muốn xem vải và ngồi thử lúc 10h Chủ nhật 03/01.'
      }
    },
    chotLai: [
      [ 'FANPAGE', [ 'Quảng cáo', 'Bình luận', 'Tin nhắn riêng' ] ],
      [ 'TƯ VẤN', [ 'Mẫu và giá', 'Kích thước phòng', 'Màu vải', 'Ngân sách' ] ],
      [ 'BÁM ĐUỔI', [ 'Gửi ảnh sofa', 'Giải đáp về đệm', 'Mời tới ngồi thử' ] ],
      [ 'HẸN KHÁCH', [ 'Xin tên và SĐT', 'Hỏi giờ ghé', 'Nhân viên gọi xác nhận' ] ],
      [ 'SHOWROOM', [ 'Thử độ êm', 'Xem vải thật', 'Tư vấn bố trí' ] ]
    ]
  }
};
