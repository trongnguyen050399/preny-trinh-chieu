// Demo Preny cho người trưởng thành. Shop, giá, khách và số liệu đều minh họa. Ảnh Unsplash.
window.KICH_BAN = {
  logo: 'https://preny.ai/images/logo.svg',
  shop: { name: 'Vang Mộc Lam', initials: 'ML' },
  headline: { pre: 'Preny AI cho cửa hàng rượu ngoại', em: 'Từ hỏi giá đến đặt quà' },
  sub: 'Tư vấn vang nhập khẩu, bám đuổi theo nhu cầu tặng quà và lên đơn.',
  cta: 'Dùng thử miễn phí tại **preny.ai**',
  images: {
    vang: 'assets/img/u/1474722883778-792e7990302f_800x800.jpg',
    vuon: 'assets/img/u/1506377247377-2a5b3b417ebb_800x800.jpg',
    kraft: 'assets/img/u/1512909006721-3d6018887383_800x800.jpg',
    den: 'assets/img/u/1608755727748-dfa2e44f255b_800x800.jpg',
    trang: 'assets/img/u/1625552186152-668cd2f0b707_800x800.jpg',
    go: 'assets/img/u/1773450970959-cef81e9b1053_800x800.jpg',
    trai: 'assets/img/u/1773823307113-2dcc3609aa79_800x800.jpg',
    hong: 'assets/img/u/1549465220-1a8b9238cd48_800x800.jpg'
  },
  deck: {
    tieuDe6: 'Từ bình luận hỏi giá đến<br><span class="grad">đơn quà biếu</span>',
    demoDoc: {
      khach: 'Dũng',
      sanPham: 'Vang đỏ Pháp 13% · 750 ml',
      binhLuan: 'Mẫu này kèm hộp bao nhiêu shop?',
      post: {
        tieuDe: 'VANG ĐỎ PHÁP · DEMO 18+',
        dong: [
          '750 ml · 13%',
          'Hộp đen một chai',
          '470.000đ gồm hộp',
          'Người dưới 18 tuổi không được uống rượu, bia'
        ],
        anh: [ 'vang', 'den', 'vuon', 'kraft' ]
      }
    },
    dashboard: [
      { ten: 'Vang đỏ Pháp · Minh họa', den: '10/12/2026', khach: 38, tyLe: 0.38 },
      { ten: 'Hộp quà vang · Minh họa', den: '10/12/2026', khach: 25, tyLe: 0.32 },
      { ten: 'Quà doanh nghiệp · Minh họa', den: '10/12/2026', khach: 19, tyLe: 0.27 }
    ],
    chatbot: {
      chat: [
        { ref: { img: 'assets/img/u/1474722883778-792e7990302f_800x800.jpg', ten: 'Vang đỏ Pháp 13% · 750 ml' } },
        { kh: 'Anh 35 tuổi, mua biếu. Giá đã có hộp chưa em?' },
        { ai: 'Dạ **470.000đ** gồm một chai vang đỏ Pháp 750 ml và **hộp đen** ạ. Anh lấy mấy hộp?' },
        { kh: 'Một hộp nhé, đừng để giá trong quà.' },
        { ai: 'Dạ phiếu giá để riêng ạ. Anh cho em xin SĐT và địa chỉ giao nhé.' },
        { kh: 'Dũng, 09xx 352 160, 45 đường Mẫu, Bắc Ninh' },
        { ai: 'Dạ em lên đơn. Shop kiểm tra tuổi người nhận khi giao ạ.' },
        { don: true },
        { ok: true }
      ],
      don: {
        ten: 'Dũng',
        sdt: '09xx 352 160',
        diaChi: '45 đường Mẫu, Bắc Ninh',
        ma: '#ML26103',
        phi: 'miễn phí',
        sp: [
          {
            img: 'assets/img/u/1474722883778-792e7990302f_800x800.jpg',
            ten: 'Vang đỏ Pháp 13% · 750 ml · hộp đen',
            sl: 1,
            dv: 'hộp',
            gia: 470000
          }
        ]
      },
      anh: {
        img: 'assets/img/u/1608755727748-dfa2e44f255b_800x800.jpg',
        kh: 'Hộp này có đi kèm chai vang Pháp không em?',
        ai: 'Dạ đúng mẫu **hộp đen thắt dây** ạ. Bộ một chai vang Pháp kèm hộp là **470.000đ**. Anh cần mấy bộ ạ?'
      }
    },
    afterSale: {
      loi: 'Cảm ơn anh Dũng đã đặt quà tại Vang Mộc Lam. Nếu cần quà riêng cho gia đình, anh xem thêm các mẫu này nhé.',
      sp: [
        { img: 'assets/img/u/1608755727748-dfa2e44f255b_800x800.jpg', ten: 'Hộp quà đen', gia: 90000 },
        { img: 'assets/img/u/1625552186152-668cd2f0b707_800x800.jpg', ten: 'Hộp trắng nơ lụa', gia: 135000 },
        { img: 'assets/img/u/1512909006721-3d6018887383_800x800.jpg', ten: 'Gói giấy kraft', gia: 45000 },
        { img: 'assets/img/u/1549465220-1a8b9238cd48_800x800.jpg', ten: 'Hộp hồng nơ vàng', gia: 108000 },
        { img: 'assets/img/u/1773823307113-2dcc3609aa79_800x800.jpg', ten: 'Giỏ nho và lê', gia: 270000 }
      ],
      khach: 'Thêm cho anh một giỏ nho và lê nhé.',
      pill: 'Giỏ trái cây 270.000đ · Tổng đơn từ 470.000đ lên 740.000đ',
      fmm: {
        chao: 'Anh Dũng ơi, em gửi anh mẫu gói quà giấy kraft cho dịp cuối năm nhé!',
        img: 'assets/img/u/1512909006721-3d6018887383_800x800.jpg',
        nhan: 'GÓI QUÀ',
        ten: 'Giấy kraft thắt dây',
        mo: 'Kèm thiệp viết tay theo yêu cầu.',
        nut: 'Xem mẫu'
      },
      zbs: {
        ten: 'Anh Dũng nhận hộp quà nguyên vẹn chứ ạ?',
        mo: 'Nếu hộp bị móp, anh gửi ảnh để Mộc Lam kiểm tra giúp anh nhé.',
        dong: [ [ 'Mã đơn', '#ML26103' ], [ 'Quy cách', 'Hộp đen một chai' ], [ 'Ghi chú', 'Phiếu giá để riêng' ] ],
        nut: 'Phản hồi về hộp quà'
      }
    },
    bamDuoi: {
      cmpDung: [
        'Hỏi hộp rồi im → gửi ảnh hộp thật theo thẻ <b>#QuaBieu</b>',
        'Im sau báo giá → tách rõ giá trọn bộ và phí giao theo thẻ <b>#HoiGia</b>',
        'Khách biết quà trông thế nào và tổng tiền cần trả'
      ],
      hoi: 'Hộp này bao nhiêu?',
      traLoiThuong: 'Dạ 470.000đ ạ.',
      refImg: 'assets/img/u/1474722883778-792e7990302f_800x800.jpg',
      refTen: 'Vang đỏ Pháp 13% · 750 ml',
      vd1: {
        kh: 'Hộp trông thế nào em?',
        ai: 'Dạ hộp đen thắt dây, vừa một chai ạ.',
        tag: '🏷 #QuaBieu',
        tagNote: 'khách hỏi hộp rồi im',
        nhac: 'Anh xem <b>ảnh hộp khi gói xong</b> nhé. Bên em để phiếu giá riêng để anh mang biếu ạ.',
        dung: '🎯 #QuaBieu · Giải quyết nỗi lo lộ giá',
        khach: 'Đúng kiểu anh cần rồi.'
      },
      vd2: {
        kh: 'Cả chai với hộp bao nhiêu?',
        ai: 'Dạ trọn bộ <b>470.000đ</b> ạ.',
        tag: '🏷 #HoiGia',
        tagNote: 'im sau báo giá',
        nhac: 'Anh ơi, <b>470.000đ đã gồm hộp và phí giao</b> tại Bắc Ninh. Anh không mất thêm phí gói quà ạ.',
        dung: '🎯 #HoiGia · Làm rõ chi phí trọn bộ',
        khach: 'Vậy cho anh một hộp nhé.'
      }
    },
    binhLuan: {
      post: '<b>Demo 18+ · Vang đỏ Pháp 13%</b> · Người dưới 18 tuổi không được uống rượu, bia.',
      img: 'assets/img/u/1474722883778-792e7990302f_800x800.jpg',
      kav: 'TN',
      kten: 'Thành Nam',
      hoi: 'Giá có hộp chưa shop?',
      traLoi: 'Mình check ib shop nha',
      act2: 'Nhắn riêng báo giá cả bộ',
      nhan: 'Dạ anh Nam, bộ vang đỏ Pháp 750 ml <b>470.000đ đã gồm hộp đen</b> ạ. Anh lấy mấy bộ?',
      sp: {
        ten: 'Vang đỏ Pháp 13% · 750 ml',
        gia: '470.000đ',
        img: 'assets/img/u/1474722883778-792e7990302f_800x800.jpg'
      },
      khach: 'Một bộ nhé.'
    },
    duLieu: {
      sai: [ 'Không có dữ liệu lô hàng vẫn đoán', 'Hứa đúng niên vụ 2019', 'Giao sai năm khách cần để làm quà' ],
      hoi: 'Chai này có đúng niên vụ 2019 không em?',
      aiSai: 'Dạ <b>chắc chắn năm 2019</b> anh nhé!',
      thucTe: '⚠ Shop chưa cập nhật niên vụ của lô mới.',
      gian: 'Anh cần đúng năm kỷ niệm mà chai nhận lại ghi 2021!',
      cho: 'Dạ để em nhờ kho kiểm tra năm trên nhãn chai cho anh nhé.',
      nv: 'Nhân viên Hoa · người thật',
      nvTraLoi: 'Em vừa kiểm tra, lô này ghi năm 2021. Em gửi ảnh nhãn để anh xem trước khi quyết định ạ.'
    }
  }
};
