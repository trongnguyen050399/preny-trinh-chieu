// Trái cây nhập khẩu · Tên, giá, xuất xứ và số liệu minh họa. Ảnh Unsplash.
window.KICH_BAN = {
  logo: 'https://preny.ai/images/logo.svg',
  shop: { name: 'Vườn Mây Fruit', initials: 'VM' },
  headline: { pre: 'Preny AI cho shop trái cây nhập khẩu', em: 'Từ hỏi giá giỏ quà đến chốt đơn' },
  sub: 'Tư vấn theo ngân sách, xác nhận loại trái cây, ghi thiệp và địa chỉ giao quà.',
  cta: 'Dùng thử miễn phí tại **preny.ai**',
  images: {
    gio: 'assets/img/u/1773823307113-2dcc3609aa79_800x800.jpg',
    tao: 'assets/img/u/1560806887-1e4cd0b6cbd6_800x800.jpg',
    cam: 'assets/img/u/1580052614034-c55d20bfee3b_800x800.jpg',
    le: 'assets/img/u/1615484477778-ca3b77940c25_800x800.jpg',
    kiwi: 'assets/img/u/1585059895524-72359e06133a_800x800.jpg',
    viet: 'assets/img/u/1498557850523-fd3d118b962e_800x800.jpg'
  },
  deck: {
    tieuDe6: 'Từ bình luận hỏi giá đến<br><span class="grad">đơn giỏ trái cây nhập khẩu</span>',
    dashboard: [
      { ten: 'Giỏ quà nhập khẩu · Minh họa', den: '28/12/2026', khach: 38, tyLe: 0.38 },
      { ten: 'Táo Mỹ · Minh họa', den: '28/12/2026', khach: 25, tyLe: 0.32 },
      { ten: 'Kiwi New Zealand · Minh họa', den: '28/12/2026', khach: 19, tyLe: 0.27 }
    ],
    chatbot: {
      chat: [
        {
          ref: { img: 'assets/img/u/1773823307113-2dcc3609aa79_800x800.jpg', ten: 'Giỏ trái cây nhập khẩu G05' }
        },
        { kh: 'Anh mua biếu ba mẹ, khoảng 500k. Giỏ này có những quả gì?' },
        {
          ai: 'Dạ **G05 giá 470.000đ/giỏ**, có nho xanh, nho đỏ, lê và mận nhập khẩu. Anh muốn lấy mấy giỏ ạ?'
        },
        { kh: 'Một giỏ. Nhớ bỏ giá ra, ghi thiệp “Chúc ba mẹ luôn vui khỏe” nhé.' },
        {
          ai: 'Dạ em ghi thiệp và để hóa đơn riêng. Anh cho em xin tên, SĐT người nhận, địa chỉ và giờ muốn giao nhé.'
        },
        { kh: 'Anh nhận 17h ngày 30/12, Dũng 09xx 352 160, 45 đường Mẫu, Quận 3, TP.HCM.' },
        {
          ai: 'Dạ **1 giỏ G05, 470.000đ**, miễn phí giao Quận 3. Thiệp “Chúc ba mẹ luôn vui khỏe”, không kèm giá. Anh xác nhận giúp em nhé.'
        },
        { kh: 'Đúng rồi em.' },
        { don: true },
        { ok: true }
      ],
      don: {
        ten: 'Dũng',
        sdt: '09xx 352 160',
        diaChi: '45 đường Mẫu, Quận 3, TP.HCM',
        ma: '#VM3012',
        phi: 'miễn phí',
        sp: [
          {
            img: 'assets/img/u/1773823307113-2dcc3609aa79_800x800.jpg',
            ten: 'G05 · Thiệp tặng ba mẹ · Không kèm giá',
            sl: 1,
            dv: 'giỏ',
            gia: 470000
          }
        ]
      },
      anh: {
        img: 'assets/img/u/1560806887-1e4cd0b6cbd6_800x800.jpg',
        kh: 'Shop có táo đỏ như này không, giá bao nhiêu em?',
        ai: 'Dạ shop có **táo đỏ Mỹ 129.000đ/kg**. Anh mua ăn hay muốn gói làm quà ạ?'
      }
    },
    afterSale: {
      loi: 'Anh Dũng cần mua thêm trái cây ăn ở nhà không ạ? Em gửi anh các mẫu bán lẻ, shop để túi riêng với giỏ quà nhé.',
      sp: [
        { img: 'assets/img/u/1560806887-1e4cd0b6cbd6_800x800.jpg', ten: 'Táo Mỹ · 1 kg', gia: 129000 },
        { img: 'assets/img/u/1498557850523-fd3d118b962e_800x800.jpg', ten: 'Việt quất · 125 g', gia: 89000 },
        { img: 'assets/img/u/1585059895524-72359e06133a_800x800.jpg', ten: 'Kiwi xanh · 1 kg', gia: 159000 },
        { img: 'assets/img/u/1580052614034-c55d20bfee3b_800x800.jpg', ten: 'Cam Úc · 1 kg', gia: 99000 },
        { img: 'assets/img/u/1615484477778-ca3b77940c25_800x800.jpg', ten: 'Lê · 1 kg', gia: 119000 }
      ],
      khach: 'Thêm anh một hộp việt quất 125 g, để riêng nhé.',
      pill: 'Thêm việt quất 89.000đ · Tổng đơn 559.000đ',
      fmm: {
        chao: 'Em gửi anh mẫu táo đỏ Mỹ bán theo kg để anh tham khảo nhé.',
        img: 'assets/img/u/1560806887-1e4cd0b6cbd6_800x800.jpg',
        nhan: 'TRÁI CÂY BÁN LẺ',
        ten: 'Táo đỏ Mỹ',
        mo: '129.000đ/kg',
        nut: 'Xem táo'
      },
      zbs: {
        ten: 'Anh nhận giỏ quà nguyên vẹn chứ ạ?',
        mo: 'Nếu có quả bị dập, anh gửi ảnh để shop kiểm tra giúp anh nhé.',
        dong: [ [ 'Mã đơn', '#VM3012' ], [ 'Mẫu quà', 'Giỏ G05' ], [ 'Ghi chú', 'Không kèm giá' ] ],
        nut: 'Gửi phản hồi'
      }
    },
    bamDuoi: {
      cmpDung: [
        'Hỏi thành phần → gửi lại ảnh và danh sách trái cây',
        'Mua biếu → ghi thiệp, để hóa đơn riêng',
        'Khách nắm rõ giá giỏ và phí giao'
      ],
      hoi: 'Giỏ này có những quả gì?',
      traLoiThuong: 'Dạ giỏ 470.000đ anh nhé.',
      refImg: 'assets/img/u/1773823307113-2dcc3609aa79_800x800.jpg',
      refTen: 'Giỏ trái cây nhập khẩu G05',
      vd1: {
        kh: 'Giỏ này có lê không em?',
        ai: 'Dạ có lê, mận và hai loại nho ạ.',
        tag: '🏷 #GioG05',
        tagNote: 'khách hỏi thành phần',
        nhac: 'Anh xem lại <b>mẫu G05</b> nhé. Nếu cần đổi loại quả nào, bên em sẽ hỏi ý anh trước khi gói ạ.',
        dung: 'Giải đáp nỗi lo đổi loại trái cây',
        khach: 'Đúng mẫu này là được nhé.'
      },
      vd2: {
        kh: 'Giao Quận 3 có vượt 500k không?',
        ai: 'Dạ giá giỏ là 470.000đ ạ.',
        tag: '🏷 #QuaBieu',
        tagNote: 'khách còn cân nhắc phí giao',
        nhac: 'Anh ơi, <b>470.000đ đã gồm thiệp và phí giao Quận 3</b>. Bên em để hóa đơn riêng để anh mang biếu nhé.',
        dung: 'Nêu rõ tổng tiền và cách gói',
        khach: 'Vậy cho anh một giỏ.'
      }
    },
    binhLuan: {
      post: '<b>Giỏ quà G05</b> · Nho xanh, nho đỏ, lê và mận nhập khẩu. Kèm thiệp viết tay.',
      img: 'assets/img/u/1773823307113-2dcc3609aa79_800x800.jpg',
      kav: 'TN',
      kten: 'Thành Nam',
      hoi: 'Giỏ này giá sao shop?',
      traLoi: 'Mình check ib shop nha',
      act2: 'Báo giá và hỏi nhu cầu mua biếu',
      nhan: 'Dạ anh Nam, giỏ G05 giá <b>470.000đ</b> kèm thiệp ạ. Anh muốn gửi tặng ai để em ghi lời chúc nhé?',
      sp: {
        ten: 'Giỏ trái cây nhập khẩu G05',
        gia: '470.000đ',
        img: 'assets/img/u/1773823307113-2dcc3609aa79_800x800.jpg'
      },
      khach: 'Anh tặng ba mẹ.'
    },
    duLieu: {
      sai: [ 'Chỉ nhìn ảnh trái cây', 'Đoán xuất xứ của lô nho', 'Khách nhận hàng khác thông tin tư vấn' ],
      hoi: 'Nho xanh trong giỏ này là nho Úc đúng không em?',
      aiSai: 'Dạ <b>chắc chắn nho Úc</b> anh nhé!',
      thucTe: 'Chưa kiểm tra tem xuất xứ của lô đang bán.',
      gian: 'Anh cần nho Úc mà trên tem lại ghi nơi khác.',
      cho: 'Dạ để em nhờ nhân viên kiểm tra tem trên thùng nho rồi báo anh trước khi gói nhé.',
      nv: 'Mai · Nhân viên cửa hàng',
      nvTraLoi: 'Em vừa kiểm tra, lô hiện tại là nho Mỹ. Em gửi ảnh tem để anh xem và xác nhận trước khi gói ạ.'
    }
  }
};
