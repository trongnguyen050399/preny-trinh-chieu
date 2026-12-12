// Demo Preny cho người trưởng thành. Shop, giá, khách và số liệu đều minh họa. Ảnh Unsplash.
window.VN_KB = {
  beats: [
    { k: 'intro', d: 4200 },
    { k: 'canh', nhan: 'Bình luận quảng cáo → Inbox', gio: '15:20' },
    {
      k: 'ad',
      ad: {
        img: 'vang',
        nhan: 'MESSENGER',
        tieuDe: 'Vang đỏ Pháp 13% · 750 ml',
        nut: 'Gửi tin nhắn',
        text: 'DEMO PRENY · 18+ | Vang đỏ Pháp 13%, 750 ml · Hộp quà một chai. Người dưới 18 tuổi không được uống rượu, bia. #VangPhap #QuaBieu #HopDen'
      },
      d: 1500
    },
    {
      k: 'cap',
      e: 'Quảng cáo ra bình luận',
      t: 'Khách hỏi giá bộ quà',
      s: 'Tình huống minh họa · khách từ 18 tuổi'
    },
    { k: 'cmt', i: 0, ten: 'Văn Dũng', av: 'VD', text: 'Chai này kèm hộp giá sao shop?' },
    { k: 'cmt', i: 1, ten: 'Thành Nam', av: 'TN', text: 'Có nhãn phụ tiếng Việt không ạ?' },
    {
      k: 'cap',
      e: 'Trả lời cả 2 bình luận',
      t: 'Trả lời ngắn gọn, mời khách vào inbox',
      s: 'Báo giá chi tiết trong tin nhắn riêng'
    },
    { k: 'rep', i: 0, text: 'Mình check ib shop nha' },
    { k: 'rep', i: 1, text: 'Mình check ib shop nha' },
    {
      k: 'ms',
      ref: {
        loai: 'cmt',
        img: 'vang',
        dong1: 'Bạn đã bình luận về quảng cáo của Vang Mộc Lam',
        dong2: 'Chai này kèm hộp giá sao shop?'
      },
      gio: '15:21'
    },
    { k: 'cap', e: 'AI nhắn trước', t: 'Báo giá kèm ảnh quảng cáo', s: 'Hỏi số hộp khách cần' },
    { k: 'ai', text: 'Dạ anh Dũng, **470.000đ** gồm một chai vang đỏ Pháp **13%, 750 ml** và hộp đen ạ.' },
    { k: 'ai', img: 'vang' },
    { k: 'ai', text: 'Anh cần mấy hộp để em soạn ạ?' },
    {
      k: 'cap',
      e: 'Khách hỏi thêm',
      t: 'Khách hỏi về nguồn gốc và hộp quà',
      s: 'AI trả lời theo thông tin của shop'
    },
    { k: 'kh', text: 'Anh 35 tuổi, định mua biếu. Có tem phụ tiếng Việt ko? Cho a xem hộp với.' },
    {
      k: 'ai',
      text: 'Dạ chai có nhãn phụ tiếng Việt ghi thông tin đơn vị nhập khẩu. Em gửi anh ảnh hộp đen thắt dây nhé.'
    },
    { k: 'ai', img: 'den' },
    { k: 'cap', e: 'Khách chọn cỡ, số lượng', t: 'Khách chọn một hộp', s: 'Ghi nhận yêu cầu để riêng phiếu giá' },
    { k: 'kh', text: 'Lấy 1 hộp đen nhé, đừng để giá trong quà nha e' },
    { k: 'cap', e: 'Xin thông tin lên đơn', t: 'Có số lượng: AI xin SĐT, địa chỉ' },
    {
      k: 'ai',
      text: 'Dạ em ghi **1 hộp đen, phiếu giá để riêng**. Anh cho em xin số điện thoại và địa chỉ giao hàng nhé.'
    },
    { k: 'seen', d: 1200 },
    {
      k: 'cap',
      e: 'Khách im',
      t: 'Chưa gửi SĐT: Preny tự gắn thẻ khách',
      s: 'Hashtag của bài quảng cáo thành thẻ của khách'
    },
    { k: 'panel', v: 'tag', d: 900 },
    { k: 'p', a: 'tag1', d: 450 },
    { k: 'p', a: 'tag2', d: 450 },
    { k: 'p', a: 'tag3', d: 750 },
    { k: 'p', a: 'tag4', d: 650 },
    { k: 'p', a: 'tag5', d: 900 },
    { k: 'p', a: 'im', d: 1300 },
    { k: 'p', a: 'rule', d: 2600 },
    {
      k: 'cap',
      e: 'Bám đuổi theo thẻ',
      t: '3 tin ngắn sau 15 phút, 3 giờ và 20 giờ',
      s: 'Bám sát điều khách lo khi mua quà'
    },
    { k: 'time', nhan: '15 phút sau', gio: '15:38', ngay: 'T6 11/12/2026', d: 700 },
    { k: 'ai', text: 'Anh Dũng ơi, phiếu giá sẽ để ngoài hộp. Phần nhãn phụ trên chai vẫn giữ nguyên anh nhé.' },
    { k: 'p', a: 'r1', d: 900 },
    { k: 'time', nhan: '3 tiếng sau', gio: '18:23', ngay: 'T6 11/12/2026', d: 700 },
    {
      k: 'ai',
      text: 'Em gửi lại mẫu gói bên dưới. Bên trong hộp có ngăn cố định chai để lúc mang đi biếu không bị xô ạ.'
    },
    { k: 'ai', img: 'den' },
    { k: 'p', a: 'r2', d: 900 },
    { k: 'time', nhan: '20 tiếng sau', gio: '11:23', ngay: 'T7 12/12/2026', d: 700 },
    {
      k: 'ai',
      text: 'Anh ơi, **470.000đ đã gồm phí gói và giao tại Bắc Ninh**. Anh gửi em SĐT cùng địa chỉ nếu vẫn cần hộp này nhé.'
    },
    { k: 'p', a: 'r3', d: 1000 },
    {
      k: 'cap',
      e: 'Khách quay lại',
      t: 'Sau tin thứ 3, khách gửi SĐT, địa chỉ',
      s: 'AI kiểm tra thông tin trước khi lên đơn'
    },
    { k: 'kh', text: 'Dũng 09xx35216, 45 đường Mẫu, Bắc Ninh' },
    { k: 'p', a: 'reply', d: 1600 },
    { k: 'panel', v: null, d: 500 },
    { k: 'cap', e: 'Kiểm tra dữ liệu', t: 'SĐT thiếu 1 số: AI hỏi lại trước khi lên đơn' },
    { k: 'ai', text: 'Dạ SĐT anh gửi mới có **9 số**, anh kiểm tra lại giúp em để shipper gọi được nha 😊' },
    { k: 'kh', text: 'À anh thiếu số cuối, 09xx352160 nhé' },
    { k: 'cap', e: 'Chốt đơn', t: 'Tự tổng hợp đơn: sản phẩm, SĐT, địa chỉ' },
    {
      k: 'ai',
      text: 'Anh kiểm tra giúp em nhé.\n' +
        '**1 vang đỏ Pháp 13%, 750 ml** · hộp đen\n' +
        'Phiếu giá riêng · **470.000đ**\n' +
        'Dũng · 09xx352160\n' +
        '45 đường Mẫu, Bắc Ninh'
    },
    { k: 'cap', e: 'Xong', t: 'Khách chỉ cần nói "Ok e"' },
    { k: 'kh', text: 'Ok e' },
    { k: 'ai', text: 'Dạ em lên đơn ạ. Shop kiểm tra người nhận đủ 18 tuổi khi giao nhé anh.' },
    {
      k: 'cap',
      e: 'Gửi đơn về Facebook',
      t: 'Sự kiện mua hàng gửi ngay lên Facebook',
      s: 'Minh họa sự kiện Purchase theo giá trị đơn quà biếu'
    },
    { k: 'panel', v: 'capi', d: 900 },
    { k: 'p', a: 'flow', d: 1500 },
    { k: 'p', a: 'event', d: 1300 },
    { k: 'p', a: 'ok', d: 2200 },
    {
      k: 'cap',
      e: 'Đơn hàng tự động',
      t: 'Preny tạo đơn chờ xác nhận',
      s: 'Nhân viên kiểm tra thông tin và điều kiện giao'
    },
    { k: 'panel', v: 'don', d: 900 },
    { k: 'p', a: 'f1', d: 550 },
    { k: 'p', a: 'f2', d: 550 },
    { k: 'p', a: 'f3', d: 550 },
    { k: 'p', a: 'f4', d: 550 },
    { k: 'p', a: 'cho', d: 900 },
    {
      k: 'cap',
      e: 'Nhân viên xác nhận',
      t: 'Báo nhân viên: bấm 1 lần là đơn lên',
      s: 'Người thật kiểm tra lại trước khi gửi'
    },
    { k: 'p', a: 'nv', d: 1700 },
    { k: 'p', a: 'bam', d: 1100 },
    { k: 'p', a: 'xn', d: 3000 },
    { k: 'panel', v: null, d: 500 },
    {
      k: 'cap',
      e: 'Bán thêm sau mua',
      t: 'Gợi ý phụ kiện và quà tặng',
      s: 'Khách có thể chọn thêm quà cho gia đình'
    },
    { k: 'ai', text: 'Cảm ơn anh Dũng. Nếu cần thêm quà riêng cho gia đình, anh xem thử các mẫu này nhé.' },
    {
      k: 'car',
      sp: [
        { img: 'den', ten: 'Hộp quà đen', gia: '90.000đ', cu: '100.000đ', giam: '-10%' },
        { img: 'trang', ten: 'Hộp trắng nơ lụa', gia: '135.000đ', cu: '150.000đ', giam: '-10%' },
        { img: 'kraft', ten: 'Gói giấy kraft', gia: '45.000đ', cu: '50.000đ', giam: '-10%' },
        { img: 'hong', ten: 'Hộp hồng nơ vàng', gia: '108.000đ', cu: '120.000đ', giam: '-10%' },
        { img: 'trai', ten: 'Giỏ nho và lê', gia: '270.000đ', cu: '300.000đ', giam: '-10%' }
      ],
      d: 5200
    },
    { k: 'zalo', gio: '19:30', ngay: 'T4 16/12/2026', chip: '2 ngày sau khi khách nhận hàng', d: 1500 },
    {
      k: 'cap',
      e: 'Chăm sóc sau bán qua Zalo',
      t: 'Hỏi tình trạng hộp sau khi nhận',
      s: 'Hỗ trợ nếu hộp bị móp hoặc dây bị bung'
    },
    {
      k: 'zns',
      zns: {
        img: 'den',
        tieuDe: 'Hộp quà đến tay anh nguyên vẹn chứ ạ?',
        noiDung: 'Anh Dũng ơi, nếu hộp của đơn **#ML26103** bị móp hoặc bung dây, anh gửi ảnh để Mộc Lam hỗ trợ nhé.',
        nut: 'Gửi phản hồi'
      },
      d: 4200
    },
    {
      k: 'cap',
      e: 'ZBS · Sản phẩm bán chạy',
      t: '1 tuần sau: gửi sản phẩm bán chạy qua Zalo',
      s: 'Khách không cần trả lời'
    },
    { k: 'zstamp', gio: '19:30', ngay: 'T4 23/12/2026', chip: '1 tuần sau', d: 800 },
    {
      k: 'zns',
      zns: {
        banner: [ 'den', 'trang', 'kraft', 'hong' ],
        nhan: 'MẪU GÓI QUÀ',
        tieuDe: 'Ba kiểu gói quà được chọn nhiều tuần này',
        noiDung: 'Anh thích hộp đen thắt dây, hộp trắng nơ lụa hay giấy kraft mộc mạc? Em gửi anh ảnh từng mẫu nhé.',
        nut: 'Xem mẫu'
      },
      d: 4600
    },
    { k: 'cap', e: 'ZBS · Cuối năm', t: 'Gợi ý gói quà cuối năm', s: 'Gửi mẫu giấy kraft và thiệp viết tay' },
    { k: 'zstamp', gio: '19:30', ngay: 'T4 30/12/2026', chip: '1 tuần sau', d: 800 },
    {
      k: 'zns',
      zns: {
        img: 'kraft',
        tieuDe: 'Thiệp viết tay cho quà cuối năm',
        noiDung: 'Anh gửi lời chúc, Mộc Lam sẽ viết thiệp và đặt dưới dây buộc để người nhận thấy ngay khi mở quà.',
        nut: 'Xem cách gói'
      },
      d: 4800
    },
    { k: 'tongket', d: 8500 },
    { k: 'outro', d: 5200 }
  ],
  tongKet: {
    tieuDe: 'Quy trình Preny AI giúp',
    em: 'tăng tỷ lệ chốt đơn',
    cot: [
      { ten: 'Khách hàng', icon: 'users', dong: [ 'Data thô', 'Sự kiện', 'Ads', 'Giới thiệu', 'Tự tìm đến' ] },
      {
        ten: 'AI Chatbot',
        icon: 'bot',
        dong: [ 'Phản hồi nhanh tức thì', 'Kêu gọi khách hàng mua hàng', 'Lấy thông tin và chốt đơn' ]
      },
      { ten: 'Bám đuổi', icon: 'bell', dong: [ '3 tin theo thẻ quà biếu', '15 phút · 3 giờ · 20 giờ' ] },
      { ten: 'Chốt đơn', icon: 'check', dong: [ 'Lên đơn', 'Gửi sự kiện mua hàng lên Facebook' ] },
      { ten: 'Mua lại', icon: 'refresh', dong: [ 'Hỏi tình trạng hộp', 'Gửi mẫu quà qua Facebook và Zalo' ] }
    ]
  },
  panels: {
    tag: {
      av: 'VD',
      ten: 'Nguyễn Văn Dũng',
      sub: 'Messenger · Quà biếu',
      nhom: [
        [ 'Thẻ từ quảng cáo', [ [ '#VangPhap', 'qt hot' ], [ '#QuaBieu', 'qt hot' ], [ '#HopDen', 'ng' ] ] ],
        [ 'Thẻ từ cuộc chat', [ [ '#HoiGia', 'ht' ], [ '#PhieuRieng', 'qt' ] ] ]
      ],
      im: 'Khách im từ 15:23, sau khi được xin SĐT, địa chỉ',
      rule: {
        lb: 'Bám đuổi theo thẻ #QuaBieu',
        tieuDe: '3 tin về hộp quà khách đã chọn',
        dong: [
          [ '15 phút', 'Xác nhận để phiếu giá riêng' ],
          [ '3 tiếng', 'Gửi ảnh hộp, giải thích cách gói' ],
          [ '20 tiếng', 'Làm rõ phí giao và gói quà' ]
        ]
      },
      reply: 'Khách gửi SĐT, địa chỉ · dừng bám đuổi'
    },
    capi: {
      tieuDe: 'Gửi đơn hàng cho Facebook',
      event: 'Purchase',
      nhan: 'SỰ KIỆN MUA HÀNG',
      giaTri: '470.000đ',
      pk: 'Purchase · 470.000đ',
      dong: [
        [ 'Đơn hàng', '#ML26103 · Vang đỏ Pháp 13% · 750 ml' ],
        [ 'Nguồn khách', 'Bình luận quảng cáo → Messenger' ],
        [ 'Giá trị', '470.000 VND' ],
        [ 'Event ID', 'ML26103-PURCHASE (chống trùng)' ]
      ],
      ok: 'Facebook đã nhận sự kiện mua hàng'
    }
  },
  donHang: {
    ma: '#ML26103',
    sp: 'Vang đỏ Pháp 13% · 750 ml',
    bien: '1 hộp đen · phiếu giá riêng',
    img: 'vang',
    gia: '470.000đ',
    nv: { ten: 'Nhân viên Hoa', av: 'NH' },
    ten: 'Nguyễn Văn Dũng',
    sdt: '09xx352160',
    dc: '45 đường Mẫu, Bắc Ninh',
    gio: '11:36 · 12/12/2026'
  },
  ten: 'Rượu ngoại · Demo 18+',
  ketSub: 'Preny AI cho cửa hàng vang nhập khẩu',
  shop: { ten: 'Vang Mộc Lam', av: 'ML', mau: '#77243D', sub: 'Demo · Chỉ dành cho người từ 18 tuổi' },
  anh: {
    vang: '../assets/img/u/1474722883778-792e7990302f_800x800.jpg',
    vuon: '../assets/img/u/1506377247377-2a5b3b417ebb_800x800.jpg',
    kraft: '../assets/img/u/1512909006721-3d6018887383_800x800.jpg',
    den: '../assets/img/u/1608755727748-dfa2e44f255b_800x800.jpg',
    trang: '../assets/img/u/1625552186152-668cd2f0b707_800x800.jpg',
    go: '../assets/img/u/1773450970959-cef81e9b1053_800x800.jpg',
    trai: '../assets/img/u/1773823307113-2dcc3609aa79_800x800.jpg',
    hong: '../assets/img/u/1549465220-1a8b9238cd48_800x800.jpg'
  }
};
