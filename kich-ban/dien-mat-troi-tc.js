// Tên và số liệu minh họa. Ảnh mái tôn từ Báo Hưng Yên, ảnh lắp đặt từ Unsplash.
window.KICH_BAN = {
  logo: 'https://preny.ai/images/logo.svg',
  shop: { name: 'Nắng Đồi Solar', initials: 'NĐ' },
  headline: { pre: 'Preny AI cho ngành điện mặt trời', em: 'Từ tin nhắn hỏi giá đến cuộc gọi khảo sát' },
  sub: 'Hỏi nhu cầu dùng điện, xin SĐT và chuyển kỹ thuật viên trao đổi phương án.',
  cta: 'Dùng thử miễn phí tại **preny.ai**',
  images: { mai: 'assets/img/u/dien-mat-troi-mai-ton.jpg', lap: 'assets/img/u/1624397640148-949b1732bb0a_800x800.jpg' },
  deck: {
    traoDoi: {
      nhan: 'Khách cân nhắc phương án lắp đặt',
      so: '2',
      h2: 'nhóm tin nhắn cần theo dõi <span class="grad">mỗi ngày</span>',
      mo: 'Khách mới thường hỏi giá. Khi quay lại, họ có thể cần so sánh thêm chi phí pin lưu trữ hoặc muốn hẹn khảo sát mái.'
    },
    dashboard: [
      { ten: 'Điện mặt trời hộ gia đình · Minh họa', den: '27/12/2026', khach: 38, tyLe: 0.52 },
      { ten: 'Điện mặt trời cho cơ sở kinh doanh · Minh họa', den: '27/12/2026', khach: 26, tyLe: 0.49 },
      { ten: 'Hệ có pin lưu trữ · Minh họa', den: '27/12/2026', khach: 19, tyLe: 0.43 }
    ],
    chatbot: {
      y: [
        [ 'Hỏi khu vực và loại mái', 'Nhà ở, cửa hàng hay nhà xưởng?' ],
        [ 'Tìm hiểu cách dùng điện', 'Tiền điện mỗi tháng và thiết bị dùng ban ngày' ],
        [ 'Xin SĐT và giờ gọi', 'Kỹ thuật viên liên hệ để hẹn khảo sát' ],
        [ 'Nhận ảnh khách gửi', 'Chuyển kỹ thuật viên xem hiện trạng mái' ]
      ],
      chat: [
        { ref: { img: 'assets/img/u/dien-mat-troi-mai-ton.jpg', ten: 'Điện mặt trời mái nhà tại Lâm Đồng' } },
        { kh: 'Nhà chị ở Bảo Lộc, tháng hết 2 triệu tiền điện, lắp hết bao nhiêu em?' },
        {
          ai: 'Dạ, cùng mức tiền điện nhưng mỗi nhà dùng vào giờ khác nhau. Nhà chị dùng nhiều ban ngày hay buổi tối ạ?'
        },
        { kh: 'Ngày chạy bơm, tối cả nhà dùng nhiều hơn.' },
        {
          ai: 'Dạ chị muốn xem cả phương án có pin lưu trữ để dùng buổi tối không ạ? Nhà mình là mái tôn hay mái ngói chị nhỉ?'
        },
        { kh: 'Mái tôn em. Báo chị cả hai để so sánh nhé.' },
        {
          ai: 'Dạ, chị cho em xin **tên, SĐT và giờ tiện nghe máy** để kỹ thuật viên trao đổi hai phương án và hẹn xem mái nhé.'
        },
        { kh: 'Chị Thảo, 09xx xxx 716, sau 18h nhé.' },
        {
          ai: 'Dạ em chuyển chị Hà gọi sau 18h. Em đã ghi rõ chị muốn so sánh chi phí có và không có pin lưu trữ ạ.'
        },
        { don: true },
        { ok: true }
      ],
      lead: {
        ten: 'Chị Thảo',
        sdt: '09xx xxx 716',
        nhuCau: 'Bảo Lộc · Nhà mái tôn, điện khoảng 2 triệu/tháng. Bơm nước ban ngày, dùng nhiều điện buổi tối. Muốn so sánh hai phương án có và không có pin lưu trữ.',
        the: [ [ '#BaoLoc', 'qt' ], [ '#MaiTon', 'qt' ], [ '#LuuTru', 'qt' ], [ '#ChoGoi', 'ht' ] ],
        lichNhan: 'Giờ tiện nghe máy',
        lich: [ 'Tư vấn qua điện thoại', 'Sau 18h theo đề nghị của chị Thảo' ],
        sale: 'Hà · Kỹ thuật viên',
        nut: 'Chuyển kỹ thuật viên',
        xong: 'Đã chuyển chị Hà',
        okTieuDe: 'Đã chuyển kỹ thuật viên'
      },
      anh: {
        img: 'assets/img/u/dien-mat-troi-mai-ton.jpg',
        nhan: 'Khách gửi ảnh tham khảo',
        kh: 'Mái nhà chị cũng là mái tôn. Lắp được như ảnh này không?',
        ai: 'Dạ để em chuyển kỹ thuật viên xem ảnh. Bên em cần kiểm tra phần mái có thể sử dụng và chỗ bị che nắng trước khi đề xuất cách bố trí ạ.',
        pill: 'Gửi ảnh và nhu cầu cho kỹ thuật viên'
      }
    },
    afterSale: {
      nhan: 'Sau cuộc gọi tư vấn',
      h2: 'Giúp khách<br><span class="grad">so sánh</span><br>hai phương án',
      b1: 'Ghi nhận câu hỏi còn lại',
      b2: 'Hỗ trợ trước khi khảo sát',
      y1: 'Làm rõ các khoản trong báo giá',
      y2: 'Kết nối khách với người phụ trách',
      gio: 'Sau cuộc gọi tư vấn',
      loi: 'Chị Thảo muốn xem kỹ phần nào trong hai phương án ạ?',
      khach: 'Chị muốn biết thêm pin lưu trữ thì chi phí chênh bao nhiêu.',
      pill: 'Chuyển yêu cầu tách chi phí pin cho Hà',
      fmm: {
        chao: 'Em gửi chị ảnh bố trí tấm pin trên mái tôn để tham khảo nhé.',
        img: 'assets/img/u/dien-mat-troi-mai-ton.jpg',
        nhan: 'ẢNH THAM KHẢO',
        ten: 'Điện mặt trời mái tôn',
        mo: 'Cách bố trí thực tế tùy kết quả khảo sát.',
        nut: 'Trao đổi về mái nhà'
      },
      zbs: {
        ten: 'Yêu cầu tư vấn của chị Thảo',
        mo: 'Chị có thể nhắn thêm thiết bị muốn dùng buổi tối để kỹ thuật viên xem xét phương án lưu trữ.',
        dong: [ [ 'Khu vực', 'Bảo Lộc' ], [ 'Loại mái', 'Mái tôn' ], [ 'Phụ trách', 'Chị Hà' ] ],
        nut: 'Bổ sung thông tin'
      }
    },
    tieuDe6: 'Từ câu hỏi “Lắp hết bao nhiêu?”<br><span class="grad">đến cuộc gọi khảo sát mái nhà</span>',
    tinhNang: [
      [ 'Tư vấn điện mặt trời', 'Hỏi khu vực, tiền điện và giờ dùng điện' ],
      [ 'Bám đuổi theo nhu cầu', 'Giải đáp thắc mắc về pin lưu trữ' ],
      [ 'Chuyển kỹ thuật viên', 'SĐT, loại mái và giờ khách tiện nghe' ],
      [ 'Chăm sóc qua FMM và ZBS', 'Hỗ trợ so sánh phương án sau tư vấn' ],
      [ 'Meta CAPI', 'Ghi nhận Lead khi khách để lại SĐT' ]
    ],
    chotDon: {
      nganh: 'điện mặt trời',
      nguoi: 'Kỹ thuật viên',
      chotLa: 'AI lấy SĐT và nhu cầu khảo sát',
      buoc: [
        {
          t: 'Quảng cáo',
          d: 'Hộ gia đình ở Lâm Đồng',
          icon: 'megaphone',
          own: 'Fanpage chạy quảng cáo',
          mock: 'ad',
          img: 'assets/img/u/dien-mat-troi-mai-ton.jpg',
          text: 'Điện mặt trời mái nhà tại Lâm Đồng',
          btn: 'Gửi tin nhắn'
        },
        {
          t: 'Hỏi nhu cầu',
          d: 'Tiền điện và thời gian sử dụng',
          icon: 'chat',
          ai: true,
          mock: 'chat',
          msgs: [ [ 'kh', 'Nhà chị hết 2 triệu/tháng.' ], [ 'ai', 'Nhà mình dùng nhiều vào giờ nào ạ?' ] ]
        },
        {
          t: 'Xin tên và SĐT',
          d: 'Hỏi giờ thuận tiện',
          icon: 'phone',
          ai: true,
          chot: true,
          mock: 'form',
          fields: [ 'Thảo · Mái tôn, Bảo Lộc', '09xx xxx 716' ],
          ok: 'Gọi sau 18h'
        },
        {
          t: 'Gọi tư vấn',
          d: 'Trao đổi và hẹn xem mái',
          icon: 'call',
          mock: 'lich',
          ten: 'Hà · Kỹ thuật viên',
          gio: 'Sau 18h',
          ok: 'Đã trao đổi nhu cầu'
        },
        {
          t: 'Khảo sát',
          d: 'Kiểm tra mái và bóng che',
          icon: 'users',
          mock: 'img',
          img: 'assets/img/u/dien-mat-troi-mai-ton.jpg',
          cap: 'Xem hiện trạng tại nhà khách'
        },
        {
          t: 'Gửi báo giá',
          d: 'So sánh hai phương án',
          icon: 'check',
          mock: 'img',
          img: 'assets/img/u/1624397640148-949b1732bb0a_800x800.jpg',
          cap: 'Kỹ thuật viên giải thích từng hạng mục'
        }
      ],
      vong: { t: 'Chăm sóc sau tư vấn', d: 'Giải đáp thêm về thiết bị, bảo hành và phương án lưu trữ' }
    },
    bamDuoi: {
      nhan: 'Vì sao bám đuổi của Preny đặc biệt',
      shopB: 'Fanpage B',
      cmpSai: [ 'Chỉ hỏi khách đã quyết định chưa', 'Bỏ qua thời gian dùng điện', 'Không làm rõ chi phí pin lưu trữ' ],
      cmpDung: [
        'Hỏi thiết bị khách cần dùng buổi tối',
        'Gợi ý so sánh hai phương án',
        'Chuyển kỹ thuật viên kiểm tra mái'
      ],
      hoi: 'Nhà chị dùng nhiều buổi tối thì sao?',
      traLoiThuong: 'Dạ bên em có nhiều gói.',
      nhacChung: 'Chị chốt gói nào rồi ạ?',
      refImg: 'assets/img/u/dien-mat-troi-mai-ton.jpg',
      refTen: 'Điện mặt trời mái nhà tại Lâm Đồng',
      vd1: {
        ten: 'Khách hỏi về pin lưu trữ',
        kh: 'Chị đi làm cả ngày, tối mới dùng nhiều.',
        ai: 'Dạ mình có thể xem thêm phương án lưu trữ ạ.',
        tag: '🏷 #LuuTru',
        tagNote: 'khách dùng nhiều điện buổi tối',
        nhac: 'Chị muốn dùng những <b>thiết bị nào vào buổi tối</b> để em ghi rõ cho kỹ thuật viên ạ?',
        dung: 'Hỏi đúng nhu cầu lưu trữ',
        khach: 'Tủ lạnh, đèn và quạt em nhé.'
      },
      vd2: {
        ten: 'Khách băn khoăn về mái',
        kh: 'Mái nhà chị có cây che một bên.',
        ai: 'Dạ em ghi chú phần bị che nắng ạ.',
        tag: '🏷 #MaiTon',
        tagNote: 'khách cần kiểm tra hiện trạng',
        nhac: 'Chị có sẵn <b>ảnh mái chụp từ dưới sân</b> không ạ? Nếu chưa có, bên em có thể hẹn đến xem trực tiếp.',
        dung: 'Chuyển ảnh để kỹ thuật viên kiểm tra',
        khach: 'Gọi chị sau 18h để hẹn nhé.'
      }
    },
    binhLuan: {
      post: '<b>Điện mặt trời mái nhà Lâm Đồng</b> · Tìm hiểu phương án phù hợp với giờ dùng điện của gia đình.',
      img: 'assets/img/u/dien-mat-troi-mai-ton.jpg',
      kav: 'MA',
      kten: 'Mai Anh',
      hoi: 'Mỗi tháng hết 2 triệu tiền điện, lắp bao nhiêu vậy?',
      traLoi: 'Mình check ib shop nha',
      act2: 'Hỏi giờ sử dụng điện trong inbox',
      nhan: 'Dạ chị Mai Anh, nhà mình ở khu vực nào và dùng điện nhiều ban ngày hay buổi tối ạ?',
      sp: {
        ten: 'Điện mặt trời mái nhà tại Lâm Đồng',
        gia: 'Báo giá sau khảo sát',
        img: 'assets/img/u/dien-mat-troi-mai-ton.jpg'
      },
      khach: 'Chị ở Bảo Lộc, tối dùng nhiều hơn.'
    },
    duLieu: {
      shopA: 'Fanpage A',
      sai: [ 'Chỉ nhìn tiền điện một tháng', 'Đoán công suất và giá lắp', 'Hứa mức tiết kiệm chưa kiểm chứng' ],
      dung: [ 'Hỏi thời điểm dùng điện', 'Ghi nhận nhu cầu lưu trữ', 'Chuyển kỹ thuật viên khảo sát' ],
      hoi: 'Nhà chị lắp xong có hết tiền điện không?',
      aiSai: 'Dạ <b>chắc chắn hết tiền điện</b> chị nhé!',
      thucTe: 'Chưa có dữ liệu sử dụng điện theo giờ và hiện trạng mái.',
      gian: 'Sao chưa xem nhà mà em biết chắc vậy?',
      cho: 'Dạ chưa thể kết luận chỉ từ tiền điện tháng này. Em nhờ kỹ thuật viên trao đổi cách nhà mình dùng điện nhé.',
      nv: 'Hà · Kỹ thuật viên',
      nvTraLoi: 'Em sẽ xem mức dùng điện ban ngày và khảo sát mái rồi gửi chị phương án kèm các giả định để chị so sánh ạ.'
    },
    tags: {
      rows: [
        {
          ten: 'Nguyễn Phương Thảo',
          av: 'PT',
          kenh: 'fb',
          msg: 'Chị cần so sánh hai phương án.',
          gio: '14:47',
          tags: [ [ '#BaoLoc', 'qt' ], [ '#MaiTon', 'qt' ], [ '#LuuTru', 'qt' ], [ '#ChoGoi', 'ht' ] ]
        },
        {
          ten: 'Trần Mai',
          av: 'TM',
          kenh: 'fb',
          msg: 'Mái ngói có lắp được không em?',
          gio: '10:12',
          tags: [ [ '#MaiNgoi', 'qt' ], [ 'Cần tư vấn', 'ht' ] ]
        },
        {
          ten: 'Lê Khánh Linh',
          av: 'KL',
          kenh: 'tiktok',
          msg: 'Xưởng bên anh chạy máy ban ngày.',
          gio: '16:30',
          tags: [ [ '#NhaXuong', 'qt' ], [ 'Cần tư vấn', 'ht' ] ]
        },
        {
          ten: 'Phạm Thu Hà',
          av: 'TH',
          kenh: 'zalo',
          msg: 'Chị muốn hỏi về pin lưu trữ.',
          gio: '09:05',
          tags: [ [ '#LuuTru', 'qt' ], [ 'Cần tư vấn', 'ht' ] ]
        },
        {
          ten: 'Võ Ngọc Hân',
          av: 'NH',
          kenh: 'zalo',
          msg: 'Cuối tuần có qua xem mái được không?',
          gio: 'Hôm qua',
          tags: [ [ '#KhaoSat', 'qt' ], [ 'Cần tư vấn', 'ht' ] ]
        }
      ],
      chanDung: {
        ten: 'Nguyễn Phương Thảo',
        av: 'PT',
        kenh: 'fb',
        sub: 'Messenger · 09xx xxx 716',
        nhom: [
          [ 'Nguồn', [ [ 'Facebook Ads', 'ng' ] ] ],
          [ 'Khu vực', [ [ '#BaoLoc', 'qt' ] ] ],
          [ 'Nhu cầu', [ [ '#MaiTon', 'qt' ], [ '#LuuTru', 'qt' ] ] ],
          [ 'Giờ gọi', [ [ 'Sau 18h', 'ht' ] ] ],
          [ 'Phụ trách', [ [ 'Hà', 'sa' ] ] ]
        ],
        ghiChu: 'Bảo Lộc · Nhà mái tôn, điện khoảng 2 triệu/tháng. Bơm nước ban ngày, dùng nhiều điện buổi tối. Muốn so sánh hai phương án có và không có pin lưu trữ.'
      }
    },
    chotLai: [
      [ 'FANPAGE', [ 'Quảng cáo', 'Bình luận', 'Tin nhắn riêng' ] ],
      [ 'NHU CẦU', [ 'Khu vực và loại mái', 'Tiền điện', 'Giờ dùng điện', 'Nhu cầu lưu trữ' ] ],
      [ 'BÁM ĐUỔI', [ 'Gửi ảnh tham khảo', 'Gợi ý so sánh chi phí', 'Hỏi giờ liên hệ' ] ],
      [ 'LIÊN HỆ', [ 'Xin tên và SĐT', 'Ghi giờ tiện nghe', 'Chuyển kỹ thuật viên' ] ],
      [ 'KHẢO SÁT', [ 'Xem thực tế mái', 'Đề xuất công suất', 'Gửi báo giá chi tiết' ] ]
    ]
  }
};
