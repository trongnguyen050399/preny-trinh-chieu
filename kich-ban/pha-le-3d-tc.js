// Pha lê 3D · Hình ảnh, tên, quy cách, lịch và số liệu minh họa.
window.KICH_BAN = {
  logo: 'https://preny.ai/images/logo.svg',
  shop: { name: 'Pha Lê Lam Vân', initials: 'LV' },
  headline: { pre: 'Preny AI cho xưởng pha lê 3D', em: 'Từ ảnh công trình đến yêu cầu báo giá' },
  sub: 'Gửi mẫu, ghi nhận nội dung thiết kế, in khắc và xin SĐT để nhân viên báo giá, chốt đơn.',
  cta: 'Dùng thử miễn phí tại **preny.ai**',
  images: {
    cup: 'assets/img/u/pha-le-cup.webp',
    chuong: 'assets/img/u/pha-le-ky-niem-chuong.jpg',
    thap: 'assets/img/u/pha-le-thap.jpg',
    ngang: 'assets/img/u/pha-le-cong-trinh.jpg',
    chan: 'assets/img/u/pha-le-chan-giay.jpg',
    mh: 'assets/img/u/pha-le-mo-hinh.jpg'
  },
  deck: {
    traoDoi: {
      nhan: 'Khách cần duyệt thiết kế',
      so: '2',
      h2: 'nhóm tin nhắn cần theo dõi <span class="grad">mỗi ngày</span>',
      mo: 'Khách mới hỏi mẫu và chi phí. Khi quay lại, khách thường bổ sung ảnh, logo hoặc thay đổi số lượng trước khi xin báo giá.'
    },
    dashboard: [
      { ten: 'Cúp và kỷ niệm chương · Minh họa', den: '30/12/2026', khach: 38, tyLe: 0.52 },
      { ten: 'Khắc 3D công trình · Minh họa', den: '30/12/2026', khach: 26, tyLe: 0.49 },
      { ten: 'Chặn giấy và mô hình riêng · Minh họa', den: '30/12/2026', khach: 19, tyLe: 0.43 }
    ],
    chatbot: {
      y: [
        [ 'Tư vấn và gửi hình ảnh', 'Gợi ý khối đứng hoặc ngang theo dáng công trình' ],
        [ 'Ghi đúng yêu cầu in khắc', 'Hình 3D bên trong, logo và chữ bên ngoài' ],
        [ 'Xin SĐT để báo giá', 'Ghi số lượng, kích thước và hạn nhận' ],
        [ 'Tiếp nhận ảnh mẫu', 'Hỏi phần cần giữ và chi tiết muốn thay' ]
      ],
      chat: [
        { ref: { img: 'assets/img/u/pha-le-thap.jpg', ten: 'Pha lê khắc 3D tòa nhà' } },
        { kh: 'Công ty chị kỷ niệm 10 năm, muốn khắc tòa nhà trụ sở làm quà. Có mẫu nào không em?' },
        {
          ai: 'Dạ em gửi chị mẫu khối đứng cho tòa nhà cao tầng. Chị cần bao nhiêu phần quà, cao khoảng bao nhiêu ạ?'
        },
        { anh: 'assets/img/u/pha-le-thap.jpg' },
        { kh: '30 khối cao tầm 12 cm. Bên trong khắc tòa nhà, chân in logo màu và chữ “Kỷ niệm 10 năm”.' },
        { ai: 'Dạ chị có ảnh hoặc bản vẽ tòa nhà và file logo chưa ạ? Mình cần nhận khi nào, ở đâu chị nhỉ?' },
        { kh: 'Chị có ảnh chụp và logo. Cần nhận trước 25/01 ở TP.HCM.' },
        {
          ai: 'Chị gửi ảnh và logo vào đây nhé. Cho em xin **tên và SĐT** để nhân viên kiểm tra file, tư vấn thiết kế và báo giá 30 khối ạ.'
        },
        { kh: 'Chị Thảo, 09xx xxx 716. Gọi sau 15h nhé.' },
        {
          ai: 'Dạ chị Thảo, em chuyển chị Hà gọi sau 15h để trao đổi bản mẫu, chi phí và tiến độ trước khi mình chốt ạ.'
        },
        { don: true },
        { ok: true }
      ],
      lead: {
        ten: 'Chị Thảo',
        sdt: '09xx xxx 716',
        nhuCau: '30 khối đứng, cao khoảng 12 cm. Khắc 3D tòa nhà từ ảnh, in logo màu và dòng “Kỷ niệm 10 năm” ở chân. Cần nhận trước 25/01 tại TP.HCM.',
        the: [ [ '#ToaNha3D', 'qt' ], [ '#30Khoi', 'qt' ], [ '#InLogo', 'qt' ], [ '#ChoBaoGia', 'ht' ] ],
        lichNhan: 'Hạn khách cần',
        lich: [ 'Giao tại TP.HCM', 'Trước 25/01 · Chờ kiểm tra' ],
        sale: 'Hà · Tư vấn thiết kế',
        nut: 'Chuyển báo giá',
        xong: 'Đã chuyển Hà · Gọi sau 15h',
        okTieuDe: 'Đã gửi yêu cầu báo giá'
      },
      anh: {
        img: 'assets/img/u/pha-le-ky-niem-chuong.jpg',
        nhan: 'Khách gửi ảnh kỷ niệm chương',
        kh: 'Chị thích dáng này, muốn mỗi chiếc một tên khác nhau.',
        ai: 'Dạ chị gửi em logo, danh sách tên và lời vinh danh nhé. Chị cần bao nhiêu chiếc và muốn nhận ngày nào ạ?',
        pill: 'Chuyển thiết kế kiểm tra danh sách tên'
      },
      tieuDe: 'AI nhận yêu cầu,<br>nhân viên <span class="grad">báo giá<br>và chốt đơn</span>'
    },
    afterSale: {
      nhan: 'Sau khi nhân viên gửi bản mẫu',
      h2: 'Khách góp ý,<br>AI ghi nhận<br><span class="grad">đúng chi tiết</span>',
      b1: 'Ghi rõ phần cần sửa',
      b2: 'Kết nối lại với nhân viên',
      y1: 'Vị trí logo, dòng chữ và hình công trình',
      y2: 'Nhân viên gửi bản chỉnh sửa để khách duyệt',
      gio: 'Sau khi khách xem bản thiết kế',
      loi: 'Chị Thảo muốn điều chỉnh chi tiết nào trên bản mẫu ạ?',
      khach: 'Thu logo nhỏ lại, giữ nguyên dòng kỷ niệm và hình tòa nhà nhé.',
      pill: 'Chuyển Hà · Thu nhỏ logo, giữ nguyên hình và chữ',
      fmm: {
        chao: 'Em gửi chị ảnh mẫu đứng để mình trao đổi thêm với bên thiết kế nhé.',
        img: 'assets/img/u/pha-le-thap.jpg',
        nhan: 'ẢNH THAM KHẢO',
        ten: 'Khối đứng cho tòa nhà',
        mo: 'Trao đổi vị trí in logo và lời kỷ niệm.',
        nut: 'Góp ý thiết kế'
      },
      zbs: {
        ten: 'Yêu cầu khắc pha lê 3D',
        mo: 'Chị kiểm tra lại nội dung trước khi duyệt. Nếu cần sửa, chị nhắn để Hà cập nhật nhé.',
        dong: [ [ 'Mẫu', 'Khối đứng' ], [ 'Số lượng', '30 khối' ], [ 'Phụ trách', 'Chị Hà' ] ],
        nut: 'Gửi góp ý'
      }
    },
    tieuDe6: 'Từ ảnh mẫu pha lê đến<br><span class="grad">phiếu yêu cầu thiết kế và báo giá</span>',
    tinhNang: [
      [ 'Tư vấn và gửi ảnh', 'Chọn mẫu theo dịp tặng' ],
      [ 'Bám đuổi theo nhu cầu', 'Hỏi thêm ảnh, logo và nội dung khắc' ],
      [ 'Chuyển nhân viên báo giá', 'Gửi SĐT, số lượng và hạn nhận' ],
      [ 'Chăm sóc qua FMM và ZBS', 'Ghi nhận góp ý về bản thiết kế' ],
      [ 'Meta CAPI', 'Ghi nhận Lead khi khách để lại SĐT' ]
    ],
    chotDon: {
      nganh: 'pha lê 3D',
      nguoi: 'Nhân viên',
      chotLa: 'Lấy SĐT và yêu cầu thiết kế để nhân viên báo giá',
      buoc: [
        {
          t: 'Quảng cáo',
          d: 'Khách tìm quà kỷ niệm',
          icon: 'megaphone',
          own: 'Fanpage chạy quảng cáo',
          mock: 'ad',
          img: 'assets/img/u/pha-le-thap.jpg',
          text: 'Pha lê khắc 3D tòa nhà',
          btn: 'Gửi tin nhắn'
        },
        {
          t: 'Hỏi nhu cầu',
          d: 'Hình khắc, logo và số lượng',
          icon: 'chat',
          ai: true,
          mock: 'chat',
          msgs: [ [ 'kh', 'Chị cần khắc tòa nhà.' ], [ 'ai', 'Chị có ảnh công trình chưa ạ?' ] ]
        },
        {
          t: 'Xin SĐT',
          d: 'Ghi hạn nhận và giờ gọi',
          icon: 'phone',
          ai: true,
          chot: true,
          mock: 'form',
          fields: [ 'Thảo · 30 khối đứng', '09xx xxx 716' ],
          ok: 'Chờ nhân viên báo giá'
        },
        {
          t: 'Kiểm tra file',
          d: 'Gọi xác minh yêu cầu',
          icon: 'call',
          mock: 'lich',
          ten: 'Hà · Tư vấn thiết kế',
          gio: 'Gọi sau 15h',
          ok: 'Đối chiếu ảnh và logo'
        },
        {
          t: 'Báo giá',
          d: 'Kiểm tra chi phí và tiến độ',
          icon: 'users',
          mock: 'img',
          img: 'assets/img/u/pha-le-cong-trinh.jpg',
          cap: 'Nhân viên đề xuất phương án'
        },
        {
          t: 'Duyệt và chốt',
          d: 'Thống nhất bản mẫu và giá',
          icon: 'check',
          mock: 'img',
          img: 'assets/img/u/pha-le-thap.jpg',
          cap: 'Nhân viên chốt đơn với khách'
        }
      ],
      vong: { t: 'Chăm sóc sau khi giao quà', d: 'Hỏi phản hồi về thành phẩm và hỗ trợ nếu cần điều chỉnh' }
    },
    bamDuoi: {
      nhan: 'Vì sao bám đuổi của Preny đặc biệt',
      shopB: 'Fanpage B',
      cmpSai: [ 'Chỉ hỏi khách đã chốt chưa', 'Không biết khách thiếu file gì', 'Bỏ qua ngày tổ chức sự kiện' ],
      cmpDung: [
        'Hỏi ảnh công trình theo thẻ #ToaNha3D',
        'Xin nội dung in logo và lời kỷ niệm',
        'Ghi hạn nhận để nhân viên kiểm tra tiến độ'
      ],
      hoi: 'Chị chỉ có ảnh, chưa có file 3D.',
      traLoiThuong: 'Dạ gửi file cho em nhé.',
      nhacChung: 'Chị chốt chưa ạ?',
      refImg: 'assets/img/u/pha-le-thap.jpg',
      refTen: 'Pha lê khắc 3D tòa nhà',
      vd1: {
        ten: 'Khách chưa có file 3D',
        kh: 'Chị có ảnh mặt trước thôi.',
        ai: 'Chị gửi ảnh hiện có để bên thiết kế xem trước nhé.',
        tag: '🏷 #ToaNha3D',
        tagNote: 'khách chưa có bản vẽ',
        nhac: 'Nếu có thêm <b>ảnh góc nghiêng</b>, chị gửi giúp em để bên thiết kế xem rõ phần hông tòa nhà nhé.',
        dung: 'Hỏi đúng tư liệu cần bổ sung',
        khach: 'Chị có ảnh chụp từ cổng bên.'
      },
      vd2: {
        ten: 'Khách cần quà đúng ngày',
        kh: 'Chị sợ không kịp lễ kỷ niệm.',
        ai: 'Dạ chị cần nhận trước ngày nào ạ?',
        tag: '🏷 #HanNhan',
        tagNote: 'khách cần kiểm tra tiến độ',
        nhac: 'Chị cho em xin <b>số lượng và nơi nhận</b> để nhân viên đối chiếu thời gian làm mẫu, sản xuất và vận chuyển nhé.',
        dung: 'Kiểm tra trước khi hẹn ngày giao',
        khach: '30 khối, nhận tại TP.HCM trước 25/01.'
      }
    },
    binhLuan: {
      post: '<b>Cúp pha lê khắc 3D</b> · Thiết kế theo tên giải và từng hạng mục vinh danh.',
      img: 'assets/img/u/pha-le-cup.webp',
      kav: 'MA',
      kten: 'Mai Anh',
      hoi: 'Làm cúp theo logo công ty giá sao?',
      traLoi: 'Mình check ib shop nha',
      act2: 'Hỏi số lượng và nội dung khắc',
      nhan: 'Dạ chị Mai Anh, chị cần bao nhiêu cúp và muốn khắc những hạng mục nào để em chuyển nhân viên báo giá ạ?',
      sp: { ten: 'Cúp pha lê 3D', gia: 'Báo giá theo thiết kế', img: 'assets/img/u/pha-le-cup.webp' },
      khach: '12 cúp, mỗi cúp khắc tên một người.'
    },
    duLieu: {
      shopA: 'Xưởng A',
      sai: [ 'Chưa xem file thiết kế', 'Tự báo giá theo ảnh', 'Hứa ngày giao khi chưa kiểm tra' ],
      dung: [
        'Ghi nhận số lượng và kích thước',
        'Xin file ảnh, logo và hạn nhận',
        'Chuyển nhân viên kiểm tra và báo giá'
      ],
      hoi: '30 khối này làm kịp trước 25/01 không?',
      aiSai: 'Dạ <b>chắc chắn kịp</b> chị nhé!',
      thucTe: 'Chưa kiểm tra độ chi tiết hình khắc và lịch sản xuất.',
      gian: 'Nếu trễ ngày tổ chức thì chị không dùng được nữa.',
      cho: 'Dạ em ghi nhận hạn trước 25/01. Chị gửi ảnh để bên thiết kế kiểm tra và phản hồi tiến độ nhé.',
      nv: 'Hà · Nhân viên báo giá',
      nvTraLoi: 'Em sẽ kiểm tra file, thời gian duyệt mẫu và lịch xưởng rồi gửi chị báo giá kèm ngày có thể giao ạ.'
    },
    tags: {
      rows: [
        {
          ten: 'Nguyễn Phương Thảo',
          av: 'PT',
          kenh: 'fb',
          msg: '30 khối khắc tòa nhà, in logo màu.',
          gio: '14:47',
          tags: [ [ '#ToaNha3D', 'qt' ], [ '#30Khoi', 'qt' ], [ '#InLogo', 'qt' ], [ '#ChoBaoGia', 'ht' ] ]
        },
        {
          ten: 'Trần Mai',
          av: 'TM',
          kenh: 'fb',
          msg: 'Chị cần 12 cúp trao giải.',
          gio: '10:12',
          tags: [ [ '#Cup3D', 'qt' ], [ 'Cần tư vấn', 'ht' ] ]
        },
        {
          ten: 'Lê Khánh Linh',
          av: 'KL',
          kenh: 'tiktok',
          msg: 'Khắc tên riêng trên kỷ niệm chương được không?',
          gio: '16:30',
          tags: [ [ '#KyNiemChuong', 'qt' ], [ 'Cần tư vấn', 'ht' ] ]
        },
        {
          ten: 'Phạm Thu Hà',
          av: 'TH',
          kenh: 'zalo',
          msg: 'Cho chị xem chặn giấy hình địa cầu.',
          gio: '09:05',
          tags: [ [ '#ChanGiay', 'qt' ], [ 'Cần tư vấn', 'ht' ] ]
        },
        {
          ten: 'Võ Ngọc Hân',
          av: 'NH',
          kenh: 'zalo',
          msg: 'Chị cần mô hình máy bay theo ảnh.',
          gio: 'Hôm qua',
          tags: [ [ '#MoHinh', 'qt' ], [ 'Cần tư vấn', 'ht' ] ]
        }
      ],
      chanDung: {
        ten: 'Nguyễn Phương Thảo',
        av: 'PT',
        kenh: 'fb',
        sub: 'Messenger · 09xx xxx 716',
        nhom: [
          [ 'Nguồn', [ [ 'Facebook Ads', 'ng' ] ] ],
          [ 'Yêu cầu', [ [ '#ToaNha3D', 'qt' ], [ '#30Khoi', 'qt' ] ] ],
          [ 'Nội dung', [ [ '#InLogo', 'qt' ] ] ],
          [ 'Giờ gọi', [ [ 'Sau 15h', 'ht' ] ] ],
          [ 'Phụ trách', [ [ 'Hà · Chờ báo giá', 'sa' ] ] ]
        ],
        ghiChu: '30 khối đứng, cao khoảng 12 cm. Khắc 3D tòa nhà từ ảnh, in logo màu và dòng “Kỷ niệm 10 năm” ở chân. Cần nhận trước 25/01 tại TP.HCM.'
      }
    },
    chotLai: [
      [ 'FANPAGE', [ 'Quảng cáo', 'Bình luận', 'Tin nhắn riêng' ] ],
      [ 'GỬI MẪU', [ 'Dịp tặng', 'Loại sản phẩm', 'Hình ảnh tham khảo' ] ],
      [ 'THIẾT KẾ', [ 'Ảnh, logo và chữ', 'Số lượng, kích thước', 'Hạn và nơi nhận' ] ],
      [ 'XIN SĐT', [ 'Tên và số liên hệ', 'Giờ tiện gọi', 'Chuyển nhân viên' ] ],
      [ 'CHỐT ĐƠN', [ 'Kiểm tra file', 'Báo giá và tiến độ', 'Duyệt mẫu và chốt' ] ]
    ],
    boMau: {
      nhan: 'Quà tặng pha lê 3D',
      tieuDe: 'Khách cần gì, AI gửi <span class="grad">đúng mẫu đó</span>',
      sp: [
        {
          img: 'assets/img/u/pha-le-cup.webp',
          ten: 'Cúp pha lê khắc 3D',
          mo: 'Trao giải. Hỏi tên giải, hạng mục và số cúp từng hạng.'
        },
        {
          img: 'assets/img/u/pha-le-ky-niem-chuong.jpg',
          ten: 'Kỷ niệm chương pha lê 3D',
          mo: 'Vinh danh. Xin logo, lời tri ân và danh sách người nhận.'
        },
        {
          img: 'assets/img/u/pha-le-thap.jpg',
          ten: 'Công trình kiến trúc',
          mo: 'Khắc 3D tòa nhà. Xin ảnh các mặt hoặc bản vẽ công trình.'
        },
        {
          img: 'assets/img/u/pha-le-chan-giay.jpg',
          ten: 'Chặn giấy pha lê 3D',
          mo: 'Quà để bàn. Hỏi kích thước, số lượng và vị trí in logo.'
        },
        {
          img: 'assets/img/u/pha-le-mo-hinh.jpg',
          ten: 'Mô hình pha lê 3D',
          mo: 'Thiết kế riêng. Xin ảnh vật mẫu và chi tiết cần làm nổi bật.'
        }
      ]
    }
  }
};
