// Thuê xe máy Hà Giang · Tên, giá, chính sách, đánh giá và số liệu minh họa. Ảnh Unsplash.
window.KICH_BAN = {
  logo: 'https://preny.ai/images/logo.svg',
  shop: { name: 'Xe Máy Mây Đá 27', initials: 'MĐ' },
  headline: { pre: 'Preny AI cho điểm thuê xe máy', em: 'Từ hỏi giá đến hẹn nhận xe ở Hà Giang' },
  sub: 'Thuê xe máy tự lái tại Hà Giang',
  cta: 'Dùng thử miễn phí tại **preny.ai**',
  images: {
    mu: 'assets/img/u/1649027421785-6827863f0891_800x800.jpg',
    xe: 'assets/img/u/1790577845163-81439c43c902_800x800.jpg',
    doi: 'assets/img/u/1790577845226-79cc2a3324cc_800x800.jpg',
    deo: 'assets/img/u/1790577845230-ef7f32107829_800x800.jpg',
    duong: 'assets/img/u/1790577845143-6e9b7a245482_800x800.jpg',
    nui: 'assets/img/u/1790577845318-c8cae9777029_800x800.jpg'
  },
  deck: {
    dashboard: [
      { ten: 'Thuê xe số · Minh họa', den: '15/12/2026', khach: 34, tyLe: 0.51 },
      { ten: 'Thuê xe theo nhóm · Minh họa', den: '15/12/2026', khach: 21, tyLe: 0.46 },
      { ten: 'Nhận xe sớm · Minh họa', den: '15/12/2026', khach: 19, tyLe: 0.54 }
    ],
    chatbot: {
      y: [
        [ 'Báo đúng giá thuê xe máy', 'Nêu rõ giá theo xe và theo ngày' ],
        [ 'Hỏi lịch trình thuê', 'Ngày nhận, ngày trả và số xe' ],
        [ 'Xin SĐT để kiểm tra xe trống', 'Chuyển nhân viên xác nhận giờ nhận' ],
        [ 'Nhận ảnh khách gửi', 'Đối chiếu nhu cầu với loại xe cho thuê' ]
      ],
      chat: [
        {
          ref: {
            img: 'assets/img/u/1790577845163-81439c43c902_800x800.jpg',
            ten: 'Thuê xe máy tự lái tại Hà Giang'
          }
        },
        { kh: 'Cho chị hỏi thuê xe máy tự lái ở Hà Giang bao nhiêu một ngày em?' },
        {
          ai: 'Dạ xe số **150.000đ/xe/ngày**, có mũ bảo hiểm đi kèm ạ. Chị cần mấy xe và thuê từ ngày nào đến ngày nào ạ?'
        },
        { kh: 'Chị cần 2 xe số từ 25 đến 27/12. Xe khách tới bến lúc 5h sáng, nhận sớm được ko?' },
        {
          ai: 'Dạ để em nhờ bạn trực kiểm tra cả **2 xe số** và ca giao lúc **5h**. Chị cho em xin tên và SĐT để bên em kiểm tra xe trống rồi gọi xác nhận nhé.'
        },
        { kh: 'Chị Thảo 09xx xxx 716 nhé.' },
        { ai: 'Dạ em chuyển anh Nam gọi lại chị để thống nhất điểm nhận và giờ trả xe ạ.' },
        { don: true },
        { ok: true }
      ],
      lead: {
        ten: 'Chị Thảo',
        sdt: '09xx xxx 716',
        nhuCau: '2 xe số tự lái, từ 25 đến 27/12. Xe khách tới bến Hà Giang lúc 5h sáng, muốn nhận xe sớm.',
        the: [ [ '#XeSo', 'qt' ], [ '#NhanSom', 'qt' ], [ 'Đã cho SĐT', 'ht' ] ],
        lichNhan: 'Giờ nhận xe đề nghị',
        lich: [ '2 xe số · trả ngày 27/12', '05:00 · Thứ Sáu 25/12' ],
        sale: 'Anh Nam · Điều phối xe',
        nut: 'Chuyển điều phối',
        xong: 'Đã chuyển anh Nam',
        okTieuDe: 'Đã gửi yêu cầu thuê xe'
      },
      anh: {
        img: 'assets/img/u/1790577845163-81439c43c902_800x800.jpg',
        nhan: 'Khách gửi ảnh từ bài quảng cáo',
        kh: 'Chị muốn thuê xe số tự chạy như hình, bên em cho thuê lẻ không?',
        ai: 'Dạ mình thuê riêng xe máy được ạ. Xe số **150.000đ/xe/ngày**. Chị cần mấy xe và nhận ngày nào ạ?',
        pill: 'Ghi nhận thuê xe tự lái theo ngày'
      }
    },
    afterSale: {
      y1: 'Hỏi trải nghiệm nhận xe sáng sớm',
      y2: 'Mời khách quay lại và gửi giá thuê theo ngày',
      gio: 'Sau khi nhóm trả xe ngày 27/12',
      loi: 'Chị Thảo ơi, hôm nhận xe lúc 5h nhóm mình tìm điểm hẹn có dễ không ạ? Em gửi bảng giá thuê một xe số theo số ngày để chị lưu cho lần sau nhé.',
      sp: [
        {
          img: 'assets/img/u/1790577845163-81439c43c902_800x800.jpg',
          ten: '1 xe số · 1 ngày',
          gia: 150000,
          nut: 'Hỏi xe trống'
        },
        {
          img: 'assets/img/u/1790577845226-79cc2a3324cc_800x800.jpg',
          ten: '1 xe số · 2 ngày',
          gia: 300000,
          nut: 'Hỏi xe trống'
        },
        {
          img: 'assets/img/u/1790577845230-ef7f32107829_800x800.jpg',
          ten: '1 xe số · 3 ngày',
          gia: 450000,
          nut: 'Hỏi xe trống'
        },
        {
          img: 'assets/img/u/1790577845143-6e9b7a245482_800x800.jpg',
          ten: '1 xe số · 4 ngày',
          gia: 600000,
          nut: 'Hỏi xe trống'
        },
        {
          img: 'assets/img/u/1790577845318-c8cae9777029_800x800.jpg',
          ten: '1 xe số · 5 ngày',
          gia: 750000,
          nut: 'Hỏi xe trống'
        }
      ],
      khach: 'Lần sau chị đi nhóm đông hơn, hỏi xe trước ở đây được chứ?',
      pill: 'Khách muốn thuê lại cho nhóm đông người',
      fmm: {
        sep: 'Ba tháng sau · Facebook',
        chao: 'Chị Thảo ơi, nếu nhóm mình định quay lại Hà Giang, chị gửi em ngày đi và số xe cần thuê nhé.',
        img: 'assets/img/u/1790577845226-79cc2a3324cc_800x800.jpg',
        nhan: 'HÀ GIANG MÙA XANH',
        ten: 'Thuê xe số tự lái',
        mo: 'Giá tham khảo 150.000đ/xe/ngày.',
        nut: 'Hỏi xe trống'
      },
      zbs: {
        sep: 'Sau khi trả xe · Zalo',
        ten: 'Cảm ơn nhóm chị Thảo',
        mo: 'Chị góp ý giúp em về khâu bàn giao xe sáng sớm nhé.',
        dong: [ [ 'Mã phiếu', 'MD2512' ], [ 'Thời gian', '25–27/12' ], [ 'Số xe', '2 xe số' ] ],
        nut: 'Gửi đánh giá'
      }
    },
    tieuDe6: 'Từ tin nhắn hỏi giá thuê đến<br><span class="grad">lịch nhận xe ở Hà Giang</span>',
    tinhNang: [
      [ 'AI trả lời khách từ quảng cáo', 'Báo giá theo xe, hỏi ngày thuê và trả' ],
      [ 'Bám đuổi theo nhu cầu', 'Giải đáp việc nhận xe lúc sáng sớm' ],
      [ 'Chăm sóc sau khi trả xe', 'Hỏi trải nghiệm của cả nhóm' ],
      [ 'Remarketing qua FMM và ZBS', 'Mời khách quay lại vào mùa khác' ],
      [ 'Gửi Lead qua Meta CAPI', 'Ghi nhận khách đã để lại SĐT' ]
    ],
    chotDon: {
      nganh: 'cho thuê xe máy',
      nguoi: 'Nhân viên điều phối',
      chotLa: 'AI lấy SĐT, số xe và ngày thuê',
      buoc: [
        {
          t: 'Quảng cáo',
          d: 'Khách cần thuê xe ở Hà Giang',
          icon: 'megaphone',
          own: 'Điểm thuê xe chạy Ads',
          mock: 'ad',
          img: 'assets/img/u/1790577845163-81439c43c902_800x800.jpg',
          text: 'Thuê xe máy tự lái tại Hà Giang',
          btn: 'Gửi tin nhắn'
        },
        {
          t: 'Khách hỏi giá',
          d: 'Hỏi số xe và ngày thuê',
          icon: 'chat',
          ai: true,
          mock: 'chat',
          msgs: [ [ 'kh', 'Xe số bao nhiêu một ngày em?' ], [ 'ai', 'Dạ 150.000đ/xe/ngày. Chị cần mấy xe ạ?' ] ]
        },
        {
          t: 'Xin thông tin',
          d: 'Ghi nhận giờ tới bến và SĐT',
          icon: 'phone',
          ai: true,
          chot: true,
          mock: 'form',
          fields: [ 'Thảo · 2 xe số · 25–27/12', '09xx xxx 716' ],
          ok: 'Chờ kiểm tra xe trống'
        },
        {
          t: 'Điều phối gọi lại',
          d: 'Kiểm tra xe và ca trực sớm',
          icon: 'call',
          mock: 'lich',
          ten: 'Anh Nam · Điều phối xe',
          gio: '05:00 · Thứ Sáu 25/12',
          ok: 'Đã thống nhất giờ và điểm nhận'
        },
        {
          t: 'Nhận xe',
          d: 'Đối chiếu giấy tờ và tình trạng xe',
          icon: 'users',
          mock: 'img',
          img: 'assets/img/u/1649027421785-6827863f0891_800x800.jpg',
          cap: 'Bàn giao 2 xe số và mũ bảo hiểm'
        },
        {
          t: 'Trả xe',
          d: 'Kiểm tra xe, đối soát tiền thuê',
          icon: 'check',
          mock: 'img',
          img: 'assets/img/u/1790577845143-6e9b7a245482_800x800.jpg',
          cap: 'Nhóm trả xe ngày 27/12'
        }
      ],
      vong: {
        t: 'Chăm sóc sau chuyến đi',
        d: 'Hỏi trải nghiệm nhận và trả xe, xin phản hồi và mời khách quay lại Hà Giang'
      }
    },
    bamDuoi: {
      nhan: 'Vì sao bám đuổi của Preny đặc biệt',
      shopB: 'Điểm thuê B',
      cmpSai: [
        'Khách im → hỏi “Chị thuê nữa không?”',
        'Bỏ qua giờ xe khách tới bến',
        'Khách chưa biết có người giao xe sớm không'
      ],
      cmpDung: [
        'Thẻ <b>#NhanSom</b> → hỏi giờ xe khách dự kiến tới bến',
        'Thẻ <b>#XeSo</b> → báo rõ giá từng xe và đồ đi kèm',
        'Xin số liên hệ để điều phối kiểm tra ca trực'
      ],
      hoi: 'Thuê xe máy bao nhiêu một ngày?',
      traLoiThuong: '150.000đ chị ạ.',
      nhacChung: 'Chị còn thuê không ạ?',
      refImg: 'assets/img/u/1790577845163-81439c43c902_800x800.jpg',
      refTen: 'Thuê xe máy tự lái tại Hà Giang',
      vd1: {
        ten: 'Khách tới bến lúc sáng sớm',
        kh: 'Xe khách lên tới nơi lúc 5h thì sao em?',
        ai: 'Dạ chị đến Hà Giang ngày nào để em hỏi ca trực ạ?',
        tag: '🏷 #NhanSom',
        tagNote: 'khách lo phải chờ ở bến',
        nhac: 'Chị ơi, nếu nhà xe báo giờ tới bến rồi, chị gửi em <b>ngày và giờ dự kiến</b> để bên em kiểm tra người giao xe nhé.',
        dung: 'Nhắc đúng việc khách lo khi tới sớm',
        khach: '5h sáng 25/12 em nhé.'
      },
      vd2: {
        ten: 'Khách im sau khi hỏi giá',
        kh: 'Giá xe số tính thế nào em?',
        ai: 'Dạ 150.000đ một xe mỗi ngày ạ.',
        tag: '🏷 #XeSo',
        tagNote: 'khách hỏi giá theo nhóm',
        nhac: 'Chị ơi, giá <b>150.000đ/xe/ngày</b> có kèm mũ bảo hiểm. Nhóm mình cần mấy xe để em nhờ kiểm tra đúng số lượng ạ?',
        dung: 'Tách rõ giá mỗi xe và số xe cần thuê',
        khach: 'Chị cần 2 xe từ 25 đến 27/12.'
      }
    },
    binhLuan: {
      post: '<b>Cho thuê xe máy ở Hà Giang</b> · Nhắn ngày nhận và trả để kiểm tra xe trống.',
      img: 'assets/img/u/1790577845163-81439c43c902_800x800.jpg',
      kav: 'MA',
      kten: 'Mai Anh',
      hoi: 'Có cho thuê riêng xe máy tự lái không?',
      traLoi: 'Mình check ib shop nha',
      act2: 'Gửi giá xe số và hỏi ngày nhận',
      nhan: 'Dạ chị Mai Anh thuê riêng xe được ạ. Xe số <b>150.000đ/xe/ngày</b>. Chị dự định nhận xe hôm nào ạ?',
      sp: { ten: 'Xe số tự lái', gia: '150.000đ/ngày', img: 'assets/img/u/1790577845163-81439c43c902_800x800.jpg' },
      khach: 'Sáng 25/12 chị nhận hai xe nhé.'
    },
    duLieu: {
      shopA: 'Điểm thuê A',
      sai: [ 'Chưa kiểm tra lịch xe', 'Hứa đủ xe và có người trực', 'Khách đến bến phải chờ' ],
      dung: [
        'Ghi đủ số xe, giờ nhận và ngày trả',
        'Chuyển nhân viên kiểm tra ca giao',
        'Gọi xác nhận trước khi khách lên đường'
      ],
      hoi: '5h sáng 25/12 có sẵn 2 xe ở bến không em?',
      aiSai: 'Dạ <b>chắc chắn đủ 2 xe</b>, chị xuống bến là có người giao ngay!',
      thucTe: 'Chưa kiểm tra lịch xe và ca trực lúc 5h.',
      gian: 'Chị xuống bến rồi mà không có ai giao xe cả!',
      cho: 'Chị cho em xin SĐT để điều phối kiểm tra xe và giờ giao trước nhé.',
      nv: 'Nam · Điều phối xe',
      nvTraLoi: 'Em vừa kiểm tra, bên em có hai xe số. Ca trực nhận khách ở cửa hàng, em gửi chị vị trí để mình thống nhất điểm nhận nhé.'
    },
    tags: {
      rows: [
        {
          ten: 'Nguyễn Phương Thảo',
          av: 'PT',
          kenh: 'fb',
          msg: '5h sáng nhận được hai xe không?',
          gio: '14:47',
          tags: [ [ 'FB Ads · Xe máy', 'ng' ], [ '#XeSo', 'qt' ], [ '#NhanSom', 'qt' ], [ 'Đã cho SĐT', 'ht' ] ]
        },
        {
          ten: 'Trần Mai',
          av: 'TM',
          kenh: 'fb',
          msg: 'Thuê riêng xe số giá sao?',
          gio: '10:12',
          tags: [ [ '#XeSo', 'qt' ], [ 'Chờ tư vấn', 'sa' ] ]
        },
        {
          ten: 'Lê Khánh Linh',
          av: 'KL',
          kenh: 'tiktok',
          msg: 'Trả xe tối Chủ nhật được không?',
          gio: '16:30',
          tags: [ [ '#TraMuon', 'qt' ], [ 'Đã cho SĐT', 'ht' ] ]
        },
        {
          ten: 'Phạm Thu Hà',
          av: 'TH',
          kenh: 'zalo',
          msg: 'Giá có kèm mũ không?',
          gio: '09:05',
          tags: [ [ '#HoiGia', 'qt' ], [ 'Đang bám đuổi', 'ht' ] ]
        },
        {
          ten: 'Võ Ngọc Hân',
          av: 'NH',
          kenh: 'zalo',
          msg: 'Tháng sau nhóm chị muốn thuê lại',
          gio: 'Hôm qua',
          tags: [ [ '#ThueLai', 'qt' ], [ 'Đã liên hệ', 'ht' ] ]
        }
      ],
      chanDung: {
        ten: 'Nguyễn Phương Thảo',
        av: 'PT',
        kenh: 'fb',
        sub: 'Messenger · 09xx xxx 716',
        nhom: [
          [ 'Nguồn', [ [ 'Ads · Thuê xe máy', 'ng' ] ] ],
          [ 'Quan tâm', [ [ '#XeSo', 'qt' ], [ '#NhanSom', 'qt' ] ] ],
          [ 'Hành trình', [ [ 'Nhắn 16/12', 'ht' ], [ 'Cho SĐT 21/12', 'ht' ] ] ],
          [ 'Điều phối', [ [ 'Nam đã xác nhận', 'sa' ] ] ],
          [ 'Giờ nhận', [ [ '05h ngày 25/12', 'ht' ] ] ]
        ],
        ghiChu: '2 xe số tự lái, từ 25 đến 27/12. Xe khách tới bến Hà Giang lúc 5h sáng, muốn nhận xe sớm. Anh Nam đã gọi thống nhất nhận xe tại cửa hàng.'
      }
    },
    chotLai: [
      [ 'KHÁCH HÀNG', [ 'Quảng cáo', 'Bình luận', 'Tin nhắn Facebook' ] ],
      [ 'AI CHATBOT', [ 'Báo giá thuê mỗi ngày', 'Hỏi ngày đi, số xe', 'Xin SĐT và giờ tới bến' ] ],
      [ 'BÁM ĐUỔI', [ '5 tin về xe số, đồ đi kèm, thủ tục và giờ nhận sớm' ] ],
      [ 'NHẬN XE', [ 'Điều phối kiểm tra xe', 'Gọi chốt giờ và địa điểm', 'Bàn giao tại cửa hàng' ] ],
      [ 'QUAY LẠI', [ 'Hỏi sau khi trả xe', 'Mời thuê lại cho chuyến sau' ] ]
    ]
  }
};
