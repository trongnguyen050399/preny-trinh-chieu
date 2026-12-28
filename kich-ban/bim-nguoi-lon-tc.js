// Bỉm người lớn · Tên, giá và số liệu minh họa. Ảnh Carewell, Family Care DME, Walmart, Medline và BodyBest.
window.KICH_BAN = {
  logo: 'https://preny.ai/images/logo.svg',
  shop: { name: 'An Dịu', initials: 'AD' },
  headline: { pre: 'Preny AI cho cửa hàng bỉm người lớn', em: 'Tư vấn đúng loại, chốt đơn kín đáo' },
  sub: 'Hỏi loại bỉm và cỡ khách đang dùng, báo giá theo bịch và ghi chú gói kín.',
  cta: 'Dùng thử miễn phí tại **preny.ai**',
  images: {
    'bim-quan': 'assets/img/u/bim-quan-nl.jpg',
    'bim-dan': 'assets/img/u/bim-dan-nl.jpg',
    'tam-lot': 'assets/img/u/tam-lot-nl.jpg',
    'lot-giuong': 'assets/img/u/lot-giuong-nl.jpg',
    'khan-kho': 'assets/img/u/khan-kho-nl.jpg',
    'khan-lau': 'assets/img/u/khan-lau-nl.jpg'
  },
  deck: {
    tieuDe6: 'Từ bình luận hỏi giá đến<br><span class="grad">đơn bỉm giao kín đáo</span>',
    dashboard: [
      { ten: 'Bỉm quần người lớn · Minh họa', den: '27/12/2026', khach: 38, tyLe: 0.38 },
      { ten: 'Bỉm dán người lớn · Minh họa', den: '27/12/2026', khach: 25, tyLe: 0.32 },
      { ten: 'Tấm lót giường · Minh họa', den: '27/12/2026', khach: 19, tyLe: 0.27 }
    ],
    chatbot: {
      chat: [
        { ref: { img: 'assets/img/u/bim-quan-nl.jpg', ten: 'Bỉm quần người lớn' } },
        { kh: 'Anh mua cho mẹ, loại này bao nhiêu một bịch em?' },
        {
          ai: 'Dạ **bỉm quần 169.000đ/bịch 10 miếng**. Mẹ anh đang dùng loại mặc như quần hay loại có miếng dán hai bên ạ?'
        },
        { kh: 'Loại mặc như quần, cỡ L. Shop gói kín được không?' },
        { ai: 'Dạ được anh. Bên em dùng túi kín, không in hình sản phẩm bên ngoài. Anh lấy mấy bịch cỡ L ạ?' },
        { kh: 'Một bịch dùng thử nhé.' },
        { ai: 'Anh cho em xin SĐT và địa chỉ nhận hàng nhé.' },
        { kh: 'Dũng, 09xx 352 160, 45 đường Mẫu, Bắc Ninh' },
        {
          ai: 'Dạ **1 bịch bỉm quần L, 10 miếng**, gói kín, miễn phí giao. Tổng **169.000đ**. Anh xác nhận giúp em nhé.'
        },
        { kh: 'Đúng rồi em.' },
        { don: true },
        { ok: true }
      ],
      don: {
        ten: 'Dũng',
        sdt: '09xx 352 160',
        diaChi: '45 đường Mẫu, Bắc Ninh',
        ma: '#AD2812',
        phi: 'miễn phí',
        sp: [
          {
            img: 'assets/img/u/bim-quan-nl.jpg',
            ten: 'Bỉm quần L · 10 miếng · Gói kín',
            sl: 1,
            dv: 'bịch',
            gia: 169000
          }
        ]
      },
      anh: {
        img: 'assets/img/u/bim-dan-nl.jpg',
        kh: 'Anh muốn mua loại có miếng dán hai bên giống hình này.',
        ai: 'Dạ đây là **bỉm dán**, giá **145.000đ/bịch 10 miếng**. Anh cho em xin cỡ ghi trên bịch đang dùng nhé.'
      }
    },
    afterSale: {
      loi: 'Anh Dũng cần thêm khăn khô hay tấm lót để dùng cùng không ạ? Em gửi anh vài mẫu nhé.',
      sp: [
        { img: 'assets/img/u/khan-kho-nl.jpg', ten: 'Khăn khô · 100 tờ', gia: 35000 },
        { img: 'assets/img/u/tam-lot-nl.jpg', ten: 'Tấm lót · 10 miếng', gia: 79000 },
        { img: 'assets/img/u/khan-lau-nl.jpg', ten: 'Khăn lau · 50 tờ', gia: 25000 },
        { img: 'assets/img/u/lot-giuong-nl.jpg', ten: 'Lót giường · 5 tấm', gia: 59000 },
        { img: 'assets/img/u/bim-dan-nl.jpg', ten: 'Bỉm dán · 10 miếng', gia: 145000 }
      ],
      khach: 'Thêm cho anh gói khăn khô 100 tờ nhé.',
      pill: 'Thêm khăn khô 35.000đ · Tổng đơn 204.000đ',
      fmm: {
        chao: 'Anh Dũng ơi, em gửi anh mẫu khăn khô 100 tờ mình quan tâm nhé.',
        img: 'assets/img/u/khan-kho-nl.jpg',
        nhan: 'KHĂN KHÔ',
        ten: 'Khăn khô · 100 tờ',
        mo: '35.000đ/gói',
        nut: 'Xem thông tin'
      },
      zbs: {
        ten: 'Anh nhận đủ hàng chưa ạ?',
        mo: 'Nếu cần kiểm tra lại đơn, anh nhắn để bên em hỗ trợ nhé.',
        dong: [ [ 'Mã đơn', '#AD2812' ], [ 'Đóng gói', 'Túi kín' ], [ 'Cửa hàng', 'An Dịu' ] ],
        nut: 'Nhắn cửa hàng'
      }
    },
    bamDuoi: {
      cmpDung: [
        'Khách muốn gói kín → ghi chú <b>#GoiKin</b>',
        'Khách hỏi phí giao → báo tổng tiền theo <b>#HoiGia</b>',
        'Tin nhắn nhắc lại giữ riêng tư cho người mua'
      ],
      hoi: 'Shop gói kín được không?',
      traLoiThuong: 'Dạ được anh.',
      refImg: 'assets/img/u/bim-quan-nl.jpg',
      refTen: 'Bỉm quần người lớn',
      vd1: {
        kh: 'Bên ngoài có hình sản phẩm không?',
        ai: 'Dạ bên em dùng túi kín, không in hình ạ.',
        tag: '🏷 #GoiKin',
        tagNote: 'khách quan tâm sự riêng tư',
        nhac: 'Em đã ghi chú <b>gói kín</b>. Anh muốn nhận tại nhà hay ở cơ quan để em ghi đúng địa chỉ ạ?',
        dung: 'Giải đáp đúng lo ngại về đóng gói',
        khach: 'Anh nhận ở nhà nhé.'
      },
      vd2: {
        kh: 'Một bịch bao nhiêu em?',
        ai: 'Dạ 169.000đ/bịch 10 miếng anh nhé.',
        tag: '🏷 #HoiGia',
        tagNote: 'khách chưa rõ phí giao',
        nhac: 'Anh ơi, bên em miễn phí giao tại Bắc Ninh. Mẫu anh hỏi có tổng tiền <b>169.000đ</b> cho một bịch ạ.',
        dung: 'Làm rõ tổng số tiền cần trả',
        khach: 'Vậy gửi anh một bịch nhé.'
      }
    },
    binhLuan: {
      post: '<b>Bỉm quần người lớn</b> · 10 miếng/bịch, có cỡ M, L, XL. Nhận gói kín theo yêu cầu.',
      img: 'assets/img/u/bim-quan-nl.jpg',
      kav: 'TN',
      kten: 'Thành Nam',
      hoi: 'Loại này giá sao shop?',
      traLoi: 'Mình check ib shop nha',
      act2: 'Tư vấn riêng trong inbox',
      nhan: 'Dạ anh Nam, bỉm quần <b>169.000đ/bịch 10 miếng</b>. Anh đang tìm cỡ nào ạ?',
      sp: { ten: 'Bỉm quần người lớn', gia: '169.000đ', img: 'assets/img/u/bim-quan-nl.jpg' },
      khach: 'Cỡ L em nhé.'
    },
    duLieu: {
      sai: [ 'Chỉ biết cân nặng', 'Tự chọn cỡ cho khách', 'Dễ giao nhầm cỡ' ],
      hoi: 'Mẹ anh 55 kg thì lấy cỡ nào?',
      aiSai: 'Dạ <b>chắc chắn vừa cỡ L</b> anh nhé!',
      thucTe: 'Chưa biết cỡ đang dùng hoặc bảng cỡ của mẫu khách chọn.',
      gian: 'Anh chưa chọn cỡ mà sao shop đã gửi rồi?',
      cho: 'Anh xem giúp em ký hiệu cỡ trên bịch mẹ đang dùng nhé. Nếu chưa rõ, em nhờ nhân viên gửi bảng cỡ để anh đối chiếu ạ.',
      nv: 'Mai · Nhân viên cửa hàng',
      nvTraLoi: 'Em gửi anh bảng cỡ của mẫu này. Anh đối chiếu rồi xác nhận cỡ trước khi em gửi hàng nhé.'
    }
  }
};
