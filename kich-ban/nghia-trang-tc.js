// Tên, số liệu và tình huống minh họa. Ảnh tham khảo từ https://congviennghiatrang.vn/bang-gia-thien-phuc/
window.KICH_BAN = {
  logo: 'https://preny.ai/images/logo.svg',
  shop: { name: 'Vườn An Mây', initials: 'AM' },
  headline: { pre: 'Preny AI cho công viên nghĩa trang', em: 'Tiếp nhận nhu cầu của từng gia đình' },
  sub: 'Từ quảng cáo Facebook đến cuộc gọi tư vấn theo giờ khách chọn.',
  cta: 'Dùng thử miễn phí tại **preny.ai**',
  images: { khu: 'assets/img/u/khuon-vien-gia-dinh.jpg', loi: 'assets/img/u/loi-di-khu-mo.jpg' },
  deck: {
    traoDoi: {
      nhan: 'Gia đình cần thời gian trao đổi',
      so: '2',
      h2: 'nhóm tin nhắn cần theo dõi <span class="grad">mỗi ngày</span>',
      mo: 'Khách mới hỏi thông tin và khách quay lại sau khi bàn với gia đình. Khi khách trả lời, hãy tiếp tục từ điều họ đang cân nhắc.'
    },
    dashboard: [
      { ten: 'Mộ đơn · Minh họa', den: '21/12/2026', khach: 38, tyLe: 0.52 },
      { ten: 'Mộ đôi · Minh họa', den: '21/12/2026', khach: 26, tyLe: 0.49 },
      { ten: 'Khuôn viên gia đình · Minh họa', den: '21/12/2026', khach: 19, tyLe: 0.43 }
    ],
    chatbot: {
      y: [
        [ 'Tiếp nhận khách từ quảng cáo', 'Hỏi mộ đơn, mộ đôi hay khuôn viên gia đình' ],
        [ 'Làm rõ nhu cầu', 'Khu vực, số phần mộ và lối đi' ],
        [ 'Xin tên, SĐT và giờ gọi', 'Chuyển yêu cầu báo phí cho tư vấn viên' ],
        [ 'Trao đổi qua ảnh', 'Ghi nhận điểm gia đình cần xem kỹ' ]
      ],
      chat: [
        { ref: { img: 'assets/img/u/khuon-vien-gia-dinh.jpg', ten: 'Khuôn viên gia đình tại Quảng Ninh' } },
        { kh: 'Chị đang tìm hiểu trước ở Quảng Ninh, bên em có những loại nào?' },
        { ai: 'Dạ chị cần tìm hiểu mộ đơn, mộ đôi hay khuôn viên chung cho gia đình ạ?' },
        { kh: 'Khu gia đình cho 4 phần mộ. Mẹ chị lớn tuổi nên cần lối đi dễ.' },
        { ai: 'Dạ, em ghi chú lối đi để bên em kiểm tra. Chị cần xem thêm thông tin gì ạ?' },
        { kh: 'Chị muốn biết cả phí xây và chăm sóc.' },
        {
          ai: 'Dạ, chi phí tùy từng vị trí. Chị cho em xin **tên, SĐT và giờ tiện nghe máy** để tư vấn viên trao đổi từng khoản nhé?'
        },
        { kh: 'Chị Thảo, 09xx xxx 716. Gọi sau 18h nhé.' },
        { ai: 'Dạ chị Thảo, em chuyển yêu cầu cho chị Hà gọi sau 18h ạ.' },
        { don: true },
        { ok: true }
      ],
      lead: {
        ten: 'Chị Thảo',
        sdt: '09xx xxx 716',
        nhuCau: 'Tìm hiểu trước cho gia đình, 4 phần mộ tại Quảng Ninh. Ưu tiên lối đi dễ cho người lớn tuổi. Muốn biết chi phí xây dựng và chăm sóc.',
        the: [ [ '#KhuonVienGiaDinh', 'qt' ], [ '#4PhanMo', 'qt' ], [ '#ChoGoi', 'ht' ] ],
        lichNhan: 'Giờ tiện nghe máy',
        lich: [ 'Tư vấn qua điện thoại', 'Sau 18h theo đề nghị của chị Thảo' ],
        sale: 'Chị Hà · Tư vấn viên',
        nut: 'Chuyển tư vấn viên',
        xong: 'Đã chuyển chị Hà',
        okTieuDe: 'Đã chuyển yêu cầu tư vấn'
      },
      anh: {
        img: 'assets/img/u/loi-di-khu-mo.jpg',
        nhan: 'Khách hỏi về lối đi',
        kh: 'Từ chỗ đỗ xe tới khu này có nhiều bậc không em?',
        ai: 'Dạ để em nhờ tư vấn viên kiểm tra lối đi từ bãi xe đến đúng khu chị hỏi nhé.',
        pill: 'Chuyển yêu cầu kiểm tra thực địa'
      }
    },
    afterSale: {
      nhan: 'Sau cuộc gọi tư vấn',
      h2: 'Gửi tài liệu<br>để <span class="grad">gia đình</span><br>cùng xem',
      b1: 'Sau khi trao đổi',
      b2: 'Khi gia đình yêu cầu',
      y1: 'Gửi nội dung gia đình muốn xem thêm',
      y2: 'Hỗ trợ trao đổi sau cuộc gọi',
      gio: 'Sau cuộc gọi tư vấn',
      loi: 'Chị Thảo muốn em gửi lại phần nào để gia đình cùng xem ạ?',
      khach: 'Gửi chị ảnh lối đi và các khoản phí nhé.',
      pill: 'Đã ghi nhận yêu cầu của gia đình',
      fmm: {
        chao: 'Em gửi chị ảnh lối đi tham khảo để gia đình cùng xem nhé.',
        img: 'assets/img/u/loi-di-khu-mo.jpg',
        nhan: 'ẢNH THAM KHẢO',
        ten: 'Lối đi trong khuôn viên',
        mo: 'Tư vấn viên kiểm tra đường đến từng vị trí.',
        nut: 'Hỏi thêm về lối đi'
      },
      zbs: {
        ten: 'Thông tin sau cuộc gọi',
        mo: 'Chị cần làm rõ khoản phí nào thì nhắn để chị Hà hỗ trợ thêm nhé.',
        dong: [ [ 'Nhu cầu', 'Khuôn viên gia đình' ], [ 'Số phần mộ', '4' ], [ 'Tư vấn viên', 'Chị Hà' ] ],
        nut: 'Trao đổi thêm'
      }
    },
    tieuDe6: 'Từ tin nhắn trên fanpage đến<br><span class="grad">cuộc gọi tư vấn cho gia đình</span>',
    tinhNang: [
      [ 'Trực fanpage 24/7', 'Hỏi loại hình và nhu cầu của gia đình' ],
      [ 'Bám đuổi theo nhu cầu', 'Gửi thông tin khách đồng ý nhận' ],
      [ 'Chuyển tư vấn viên', 'Tên, SĐT, nhu cầu và giờ gọi' ],
      [ 'Chăm sóc qua FMM và ZBS', 'Gửi tài liệu để gia đình cùng xem' ],
      [ 'Meta CAPI', 'Ghi nhận Lead khi khách để lại SĐT' ]
    ],
    chotDon: {
      nganh: 'công viên nghĩa trang',
      nguoi: 'Tư vấn viên',
      chotLa: 'AI lấy tên, SĐT và nhu cầu của gia đình',
      buoc: [
        {
          t: 'Quảng cáo',
          d: 'Gia đình tìm hiểu tại Quảng Ninh',
          icon: 'megaphone',
          own: 'Fanpage chạy quảng cáo',
          mock: 'ad',
          img: 'assets/img/u/khuon-vien-gia-dinh.jpg',
          text: 'Khuôn viên gia đình tại Quảng Ninh',
          btn: 'Gửi tin nhắn'
        },
        {
          t: 'Hỏi nhu cầu',
          d: 'Loại hình, số phần mộ',
          icon: 'chat',
          ai: true,
          mock: 'chat',
          msgs: [ [ 'kh', 'Chị cần khu gia đình.' ], [ 'ai', 'Chị dự kiến bao nhiêu phần mộ ạ?' ] ]
        },
        {
          t: 'Xin tên và SĐT',
          d: 'Hỏi giờ thuận tiện',
          icon: 'phone',
          ai: true,
          chot: true,
          mock: 'form',
          fields: [ 'Thảo · 4 phần mộ', '09xx xxx 716' ],
          ok: 'Gọi sau 18h'
        },
        {
          t: 'Gọi tư vấn',
          d: 'Trao đổi từng khoản phí',
          icon: 'call',
          mock: 'lich',
          ten: 'Chị Hà · Tư vấn viên',
          gio: 'Sau 18h',
          ok: 'Đã trao đổi nhu cầu'
        },
        {
          t: 'Xem thực tế',
          d: 'Nếu gia đình muốn tham quan',
          icon: 'users',
          mock: 'img',
          img: 'assets/img/u/loi-di-khu-mo.jpg',
          cap: 'Kiểm tra lối đi cho người lớn tuổi'
        },
        {
          t: 'Gia đình cân nhắc',
          d: 'Xem phương án và chi phí',
          icon: 'check',
          mock: 'img',
          img: 'assets/img/u/khuon-vien-gia-dinh.jpg',
          cap: 'Tư vấn viên giải đáp thêm khi cần'
        }
      ],
      vong: { t: 'Hỗ trợ sau tư vấn', d: 'Gửi ảnh và thông tin theo đề nghị của gia đình' }
    },
    bamDuoi: {
      nhan: 'Vì sao bám đuổi của Preny đặc biệt',
      shopB: 'Fanpage B',
      cmpSai: [ 'Nhắn lại khi khách chưa đồng ý', 'Chỉ hỏi khách đã quyết định chưa', 'Bỏ sót yêu cầu về lối đi' ],
      cmpDung: [
        'Hỏi khách muốn nhận thêm tài liệu nào',
        'Gửi ảnh phù hợp với nhu cầu',
        'Chuyển tư vấn viên khi cần xác minh'
      ],
      hoi: 'Nhà chị cần lối đi dễ cho mẹ.',
      traLoiThuong: 'Dạ chị tham khảo nhé.',
      nhacChung: 'Chị quyết định chưa ạ?',
      refImg: 'assets/img/u/khuon-vien-gia-dinh.jpg',
      refTen: 'Khuôn viên gia đình tại Quảng Ninh',
      vd1: {
        ten: 'Gia đình có người lớn tuổi',
        kh: 'Chị muốn xem lối đi trước.',
        ai: 'Dạ em gửi chị ảnh tham khảo nhé.',
        tag: '🏷 #LoiDi',
        tagNote: 'cần xem đường đi',
        nhac: 'Chị muốn bên em kiểm tra thêm <b>khoảng cách từ bãi xe</b> đến khu gia đình không ạ?',
        dung: 'Hỏi đúng điều gia đình cần',
        khach: 'Có em, xem giúp chị có bậc cao không.'
      },
      vd2: {
        ten: 'Gia đình hỏi chi phí',
        kh: 'Phí chăm sóc tính thế nào?',
        ai: 'Dạ em nhờ tư vấn viên đối chiếu từng phương án ạ.',
        tag: '🏷 #ChiPhi',
        tagNote: 'cần tách từng khoản',
        nhac: 'Chị muốn nhận bảng tách riêng <b>chi phí xây dựng và chăm sóc</b> để gia đình cùng xem không ạ?',
        dung: 'Chuyển câu hỏi cụ thể cho tư vấn viên',
        khach: 'Ừ, em nhờ bạn ấy gọi sau 18h nhé.'
      }
    },
    binhLuan: {
      post: '<b>Khuôn viên gia đình tại Quảng Ninh</b> · Tìm hiểu cách bố trí và đường đi.',
      img: 'assets/img/u/khuon-vien-gia-dinh.jpg',
      kav: 'MA',
      kten: 'Mai Anh',
      hoi: 'Cho chị xem thêm thông tin khu gia đình.',
      traLoi: 'Mình check ib shop nha',
      act2: 'Hỏi nhu cầu trong tin nhắn riêng',
      nhan: 'Dạ chị Mai Anh, gia đình mình dự kiến khoảng bao nhiêu phần mộ để em gửi thông tin phù hợp ạ?',
      sp: {
        ten: 'Khuôn viên gia đình tại Quảng Ninh',
        gia: 'Tư vấn theo nhu cầu',
        img: 'assets/img/u/khuon-vien-gia-dinh.jpg'
      },
      khach: 'Khoảng 4 phần em nhé.'
    },
    duLieu: {
      shopA: 'Fanpage A',
      sai: [ 'Chưa kiểm tra vị trí', 'Khẳng định còn chỗ', 'Gia đình mất công đi lại' ],
      dung: [ 'Ghi nhận vị trí khách hỏi', 'Chuyển tư vấn viên kiểm tra', 'Phản hồi sau khi xác minh' ],
      hoi: 'Khu sát đường chính còn chỗ cho 4 phần mộ không?',
      aiSai: 'Dạ <b>chắc chắn còn</b>, chị cứ đến nhé!',
      thucTe: 'Tình trạng từng vị trí cần được kiểm tra lại.',
      gian: 'Chị đến nơi mới biết khu này đã hết chỗ.',
      cho: 'Dạ để em nhờ tư vấn viên kiểm tra đúng khu sát đường chính rồi báo chị nhé.',
      nv: 'Hà · Tư vấn viên',
      nvTraLoi: 'Em sẽ đối chiếu sơ đồ và tình trạng thực tế trước khi gia đình mình thu xếp đến xem ạ.'
    },
    tags: {
      rows: [
        {
          ten: 'Nguyễn Phương Thảo',
          av: 'PT',
          kenh: 'fb',
          msg: 'Chị cần khu gia đình 4 phần mộ.',
          gio: '14:47',
          tags: [ [ '#KhuonVienGiaDinh', 'qt' ], [ '#4PhanMo', 'qt' ], [ '#ChoGoi', 'ht' ] ]
        },
        {
          ten: 'Trần Mai',
          av: 'TM',
          kenh: 'fb',
          msg: 'Cho mình hỏi về mộ đôi.',
          gio: '10:12',
          tags: [ [ '#MoDoi', 'qt' ], [ 'Cần tư vấn', 'ht' ] ]
        },
        {
          ten: 'Lê Khánh Linh',
          av: 'KL',
          kenh: 'tiktok',
          msg: 'Tôi muốn xem đường vào khu mộ đơn.',
          gio: '16:30',
          tags: [ [ '#MoDon', 'qt' ], [ 'Cần tư vấn', 'ht' ] ]
        },
        {
          ten: 'Phạm Thu Hà',
          av: 'TH',
          kenh: 'zalo',
          msg: 'Phí chăm sóc tính thế nào?',
          gio: '09:05',
          tags: [ [ '#ChiPhi', 'qt' ], [ 'Cần tư vấn', 'ht' ] ]
        },
        {
          ten: 'Võ Ngọc Hân',
          av: 'NH',
          kenh: 'zalo',
          msg: 'Gia đình muốn tới xem cuối tuần.',
          gio: 'Hôm qua',
          tags: [ [ '#ThamQuan', 'qt' ], [ 'Cần tư vấn', 'ht' ] ]
        }
      ],
      chanDung: {
        ten: 'Nguyễn Phương Thảo',
        av: 'PT',
        kenh: 'fb',
        sub: 'Messenger · 09xx xxx 716',
        nhom: [
          [ 'Nguồn', [ [ 'Facebook Ads', 'ng' ] ] ],
          [ 'Nhu cầu', [ [ '#KhuonVienGiaDinh', 'qt' ], [ '#4PhanMo', 'qt' ] ] ],
          [ 'Ưu tiên', [ [ 'Lối đi dễ', 'qt' ] ] ],
          [ 'Giờ gọi', [ [ 'Sau 18h', 'ht' ] ] ],
          [ 'Phụ trách', [ [ 'Hà', 'sa' ] ] ]
        ],
        ghiChu: 'Tìm hiểu trước cho gia đình, 4 phần mộ tại Quảng Ninh. Ưu tiên lối đi dễ cho người lớn tuổi. Muốn biết chi phí xây dựng và chăm sóc.'
      }
    },
    chotLai: [
      [ 'FANPAGE', [ 'Quảng cáo', 'Bình luận', 'Tin nhắn riêng' ] ],
      [ 'NHU CẦU', [ 'Khu vực', 'Loại hình', 'Số phần mộ', 'Lối đi' ] ],
      [ 'BÁM ĐUỔI', [ 'Hỏi ý kiến trước', 'Gửi thông tin đã hẹn', 'Dừng khi khách trả lời' ] ],
      [ 'LIÊN HỆ', [ 'Xin tên và SĐT', 'Ghi giờ tiện nghe', 'Chuyển tư vấn viên' ] ],
      [ 'TƯ VẤN', [ 'Xác minh vị trí', 'Trao đổi chi phí', 'Hỗ trợ tham quan nếu cần' ] ]
    ]
  }
};
