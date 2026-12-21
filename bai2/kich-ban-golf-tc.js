// Golf · Tên, giá, lịch và số liệu minh họa. Ảnh Unsplash.
window.VN_KB = {
  beats: [
    { k: 'intro', d: 4200 },
    { k: 'canh', nhan: 'Bình luận quảng cáo → Inbox', gio: '15:20' },
    {
      k: 'ad',
      ad: {
        img: 'gay',
        nhan: 'MESSENGER',
        tieuDe: 'Putter P34',
        nut: 'Gửi tin nhắn',
        text: 'Tập gạt bóng tại nhà với P34 tay phải, 34 inch. #Golf #Putter #P34'
      },
      d: 1500
    },
    { k: 'cap', e: 'Quảng cáo ra bình luận', t: 'Khách hỏi giá gậy gạt', s: 'Giá gậy và học phí minh họa' },
    { k: 'cmt', i: 0, ten: 'Văn Dũng', av: 'VD', text: 'Cây này giá sao shop?' },
    { k: 'cmt', i: 1, ten: 'Thành Nam', av: 'TN', text: 'Gậy dài bao nhiêu inch vậy?' },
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
        img: 'gay',
        dong1: 'Bạn đã bình luận về quảng cáo của Golf Đồi Mây',
        dong2: 'Cây này giá sao shop?'
      },
      gio: '15:21'
    },
    { k: 'cap', e: 'AI nhắn trước', t: 'Báo giá kèm ảnh quảng cáo', s: 'Hỏi tay thuận và chiều dài gậy' },
    { k: 'ai', text: 'Dạ anh Dũng, gậy gạt **P34 giá 1.890.000đ** ạ.' },
    { k: 'ai', img: 'gay' },
    { k: 'ai', text: 'Anh tìm gậy tay nào, dài bao nhiêu inch ạ?' },
    { k: 'cap', e: 'Tư vấn mua gậy', t: 'Kiểm tra đúng phiên bản', s: 'Khách đã thử gậy 34 inch' },
    { k: 'kh', text: 'Anh mới tập, đã thử gậy tay phải 34 inch. Muốn mua để tập gạt ở nhà.' },
    { k: 'ai', text: 'Dạ đúng mẫu P34 trong ảnh là bản **tay phải, 34 inch** anh nhé.' },
    { k: 'ai', text: 'Anh lấy mấy cây ạ?' },
    { k: 'cap', e: 'Chốt số lượng', t: 'Khách chọn một cây P34', s: 'Ghi nhận câu hỏi về phí giao' },
    { k: 'kh', text: 'Lấy anh một cây. Giao Bắc Ninh phí bao nhiêu?' },
    { k: 'cap', e: 'Xin thông tin lên đơn', t: 'Có số lượng: AI xin SĐT, địa chỉ' },
    { k: 'ai', text: 'Dạ giao Bắc Ninh miễn phí. Anh gửi em số điện thoại và địa chỉ nhận gậy nhé.' },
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
      s: 'Nhắc đúng phiên bản và phí giao'
    },
    { k: 'time', nhan: '15 phút sau', gio: '15:38', ngay: 'T5 17/12/2026', d: 700 },
    { k: 'ai', text: 'Anh Dũng ơi, em ghi đúng bản tay phải 34 inch như cây anh đã thử nhé.' },
    { k: 'p', a: 'r1', d: 900 },
    { k: 'time', nhan: '3 tiếng sau', gio: '18:23', ngay: 'T5 17/12/2026', d: 700 },
    { k: 'ai', text: 'Em gửi lại ảnh đầu gậy để anh đối chiếu với mẫu mình đã tập ạ.' },
    { k: 'ai', img: 'gay' },
    { k: 'p', a: 'r2', d: 900 },
    { k: 'time', nhan: '20 tiếng sau', gio: '11:23', ngay: 'T6 18/12/2026', d: 700 },
    {
      k: 'ai',
      text: 'Anh ơi, **1.890.000đ** đã gồm phí giao Bắc Ninh. Nếu lấy P34 anh gửi em địa chỉ và SĐT nhé.'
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
        '**1 cây P34 · Tay phải · 34 inch**\n' +
        '**1.890.000đ** · Miễn phí giao\n' +
        'Dũng · 09xx352160\n' +
        '45 đường Mẫu, Bắc Ninh'
    },
    { k: 'cap', e: 'Xong', t: 'Khách chỉ cần nói "Ok e"' },
    { k: 'kh', text: 'Ok e' },
    { k: 'ai', text: 'Dạ em lên đơn gậy P34 cho anh nhé.' },
    {
      k: 'cap',
      e: 'Gửi đơn về Facebook',
      t: 'Sự kiện mua hàng gửi ngay lên Facebook',
      s: 'Chỉ ghi nhận giao dịch mua gậy'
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
    { k: 'cap', e: 'Khách muốn học thêm', t: 'Từ mua gậy sang hỏi lớp', s: 'Gợi ý buổi tập và khóa cơ bản' },
    { k: 'ai', text: 'Anh Dũng ơi, em gửi thêm vài mẫu bóng, gậy và buổi tập để anh tham khảo nhé.' },
    {
      k: 'car',
      sp: [
        { img: 'bong', ten: 'Bóng tập · 3 quả', gia: '120.000đ' },
        { img: 'sat', ten: 'Gậy sắt số 7', gia: '1.650.000đ' },
        { img: 'tap', ten: 'Buổi tập gạt', nut: 'Hỏi lịch', gia: '350.000đ' },
        { img: 'hoc', ten: 'Lớp cơ bản · 8 buổi', nut: 'Hỏi lịch', gia: '4.800.000đ' },
        { img: 'gay', ten: 'Putter P34', gia: '1.890.000đ' }
      ],
      d: 5200
    },
    { k: 'kh', text: 'Lớp cơ bản có học cuối tuần không em?' },
    { k: 'cap', e: 'Tư vấn khóa học', t: 'Hỏi mục tiêu và lịch rảnh', s: 'Tách yêu cầu học khỏi đơn gậy' },
    {
      k: 'ai',
      text: 'Dạ lớp nhóm cơ bản **8 buổi, 4.800.000đ**, có gậy tập tại sân. Anh muốn học từ đầu hay luyện riêng phần gạt ạ?'
    },
    { k: 'kh', text: 'Anh học từ đầu, chỉ rảnh sáng thứ Bảy.' },
    {
      k: 'ai',
      text: 'Anh muốn bên em gọi tư vấn giờ nào? Em chuyển số nhận gậy cho bạn phụ trách lớp được không ạ?'
    },
    { k: 'kh', text: 'Được em, gọi sau 18h nhé.' },
    {
      k: 'cap',
      e: 'Chuyển tư vấn viên',
      t: 'Khách mới tập, rảnh sáng thứ Bảy',
      s: 'Tư vấn viên kiểm tra lớp và gọi sau 18h'
    },
    { k: 'ai', text: 'Dạ em chuyển thông tin cho bạn Hà kiểm tra lớp sáng thứ Bảy rồi gọi anh sau 18h nhé.' },
    { k: 'zalo', gio: '19:30', ngay: 'CN 20/12/2026', chip: '2 ngày sau khi khách nhận hàng', d: 1500 },
    { k: 'cap', e: 'Chăm sóc sau bán qua Zalo', t: 'Hỏi thăm sau khi nhận gậy', s: 'Hỗ trợ khách dùng P34' },
    {
      k: 'zns',
      zns: {
        img: 'gay',
        tieuDe: 'Anh tập với P34 thế nào rồi ạ?',
        noiDung: 'Nếu cần hỗ trợ về gậy, anh gửi ảnh cho shop nhé.',
        nut: 'Liên hệ shop'
      },
      d: 4200
    },
    { k: 'cap', e: 'ZBS · Khóa golf', t: 'Giới thiệu lớp nhóm', s: 'Khách xem nội dung khóa học' },
    { k: 'zstamp', gio: '19:30', ngay: 'CN 27/12/2026', chip: '1 tuần sau', d: 800 },
    {
      k: 'zns',
      zns: {
        img: 'hoc',
        tieuDe: 'Lớp golf cơ bản cho người mới',
        noiDung: '8 buổi tập từ cách cầm gậy đến thực hành trên sân. Học phí 4.800.000đ, có gậy cho mượn.',
        nut: 'Xem chương trình'
      },
      d: 4600
    },
    { k: 'cap', e: 'ZBS · Buổi tập', t: 'Gợi ý buổi tập gạt', s: 'Khách có thể hỏi lịch trước khi đăng ký' },
    { k: 'zstamp', gio: '19:30', ngay: 'CN 03/01/2027', chip: '1 tuần sau', d: 800 },
    {
      k: 'zns',
      zns: {
        img: 'tap',
        tieuDe: 'Buổi tập gạt bóng cùng huấn luyện viên',
        noiDung: 'Anh có thể mang P34 đến sân để tập kiểm soát hướng và lực gạt. Học phí 350.000đ/buổi.',
        nut: 'Hỏi lịch tập'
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
      { ten: 'KHÁCH GOLF', icon: 'users', dong: [ 'Hỏi giá gậy', 'Tìm lớp học' ] },
      { ten: 'AI TƯ VẤN', icon: 'bot', dong: [ 'Hỏi tay thuận, chiều dài gậy', 'Hỏi trình độ và lịch rảnh' ] },
      { ten: 'BÁN GẬY', icon: 'bell', dong: [ 'Báo giá đúng mẫu', 'Xin SĐT, địa chỉ', 'Lên đơn gậy' ] },
      { ten: 'KHÓA HỌC', icon: 'check', dong: [ 'Báo học phí', 'Xin SĐT và giờ gọi', 'Tư vấn viên chốt lớp' ] },
      {
        ten: 'ĐO KẾT QUẢ',
        icon: 'refresh',
        dong: [ 'Gậy · Tỷ lệ chốt đơn', 'Lớp · Tỷ lệ lấy SĐT', 'Theo dõi riêng từng nhóm' ]
      }
    ]
  },
  panels: {
    tag: {
      av: 'VD',
      ten: 'Nguyễn Văn Dũng',
      sub: 'Messenger · Putter P34',
      nhom: [
        [ 'Thẻ từ quảng cáo', [ [ '#Golf', 'qt hot' ], [ '#Putter', 'qt hot' ], [ '#P34', 'ng' ] ] ],
        [ 'Thẻ từ cuộc chat', [ [ '#TayPhai', 'ht' ], [ '#34inch', 'qt' ] ] ]
      ],
      im: 'Khách im từ 15:23, sau khi được xin SĐT, địa chỉ',
      rule: {
        lb: 'Bám đuổi theo thẻ #P34',
        tieuDe: '3 tin về gậy khách đã chọn',
        dong: [
          [ '15 phút', 'Xác nhận tay thuận, chiều dài' ],
          [ '3 tiếng', 'Gửi ảnh đầu gậy' ],
          [ '20 tiếng', 'Làm rõ phí giao' ]
        ]
      },
      reply: 'Khách gửi SĐT, địa chỉ · dừng bám đuổi'
    },
    capi: {
      tieuDe: 'Gửi đơn hàng cho Facebook',
      event: 'Purchase',
      nhan: 'SỰ KIỆN MUA HÀNG',
      giaTri: '1.890.000đ',
      pk: 'Purchase · 1.890.000đ',
      dong: [
        [ 'Đơn hàng', '#GM26103 · P34' ],
        [ 'Nguồn khách', 'Bình luận quảng cáo → Messenger' ],
        [ 'Giá trị', '1.890.000 VND' ],
        [ 'Event ID', 'GM26103-PURCHASE (chống trùng)' ]
      ],
      ok: 'Facebook đã nhận sự kiện mua hàng'
    }
  },
  donHang: {
    ma: '#GM26103',
    sp: 'Putter P34',
    bien: '1 cây · Tay phải · 34 inch',
    img: 'gay',
    gia: '1.890.000đ',
    nv: { ten: 'Nhân viên Hoa', av: 'NH' },
    ten: 'Nguyễn Văn Dũng',
    sdt: '09xx352160',
    dc: '45 đường Mẫu, Bắc Ninh',
    gio: '11:36 · 18/12/2026'
  },
  ten: 'Gậy golf và khóa học golf',
  ketSub: 'Preny AI cho shop golf',
  shop: { ten: 'Golf Đồi Mây', av: 'GM', mau: '#106950', sub: 'Dụng cụ và đào tạo golf' },
  anh: {
    gay: '../assets/img/u/1763043445102-0766411b505d_800x800.jpg',
    hoc: '../assets/img/u/1535131749006-b7f58c99034b_800x800.jpg',
    sat: '../assets/img/u/1593111774240-d529f12cf4bb_800x800.jpg',
    bong: '../assets/img/u/1587174486073-ae5e5cff23aa_800x800.jpg',
    tap: '../assets/img/u/1763105904042-9a3521ad7290_800x800.jpg'
  }
};
