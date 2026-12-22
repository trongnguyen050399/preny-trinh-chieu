// Tên, số liệu và tình huống minh họa. Ảnh tham khảo từ https://congviennghiatrang.vn/bang-gia-thien-phuc/
window.VN_KB = {
  ten: 'Bất động sản nghĩa trang',
  ketSub: 'Preny AI cho công viên nghĩa trang',
  shop: { ten: 'Vườn An Mây', av: 'AM', sub: 'Tư vấn khuôn viên gia đình', mau: '#356958' },
  anh: { khu: '../assets/img/u/khuon-vien-gia-dinh.jpg', loi: '../assets/img/u/loi-di-khu-mo.jpg' },
  beats: [
    { k: 'intro', d: 4200 },
    { k: 'canh', nhan: 'Khách từ quảng cáo → Messenger', gio: '14:46' },
    {
      k: 'ad',
      ad: {
        img: 'khu',
        nhan: 'MESSENGER',
        tieuDe: 'Khuôn viên gia đình tại Quảng Ninh',
        nut: 'Gửi tin nhắn',
        text: 'Gia đình muốn tìm hiểu các khuôn viên tại Quảng Ninh? Nhắn tin để xem hình ảnh, lối đi và các khoản chi phí cần lưu ý. #QuangNinh #KhuonVien #GiaDinh'
      },
      d: 1500
    },
    { k: 'cap', e: 'Quảng cáo Facebook', t: 'Khách nhắn tin từ fanpage', s: 'AI tiếp nhận yêu cầu 24/7' },
    { k: 'tap', d: 1100 },
    {
      k: 'ms',
      ref: {
        loai: 'ad',
        img: 'khu',
        dong1: 'Thảo Nguyễn đã trả lời một quảng cáo',
        dong2: 'Khuôn viên gia đình tại Quảng Ninh'
      },
      gio: '14:47',
      d: 900
    },
    { k: 'kh', text: 'Chị muốn hỏi khu nghĩa trang ở Quảng Ninh. Bên em có những loại nào?' },
    { k: 'cap', e: 'Khách hỏi thông tin', t: 'Giới thiệu các loại hình', s: 'Gửi đúng ảnh khách đã xem' },
    {
      k: 'ai',
      text: 'Dạ có mộ đơn, mộ đôi và khuôn viên gia đình ạ. Em gửi chị ảnh tham khảo khu gia đình nhé.'
    },
    { k: 'ai', img: 'khu' },
    { k: 'cap', e: 'Tìm hiểu nhu cầu', t: 'Hỏi loại hình và số phần mộ', s: 'Để khách chia sẻ theo nhu cầu' },
    { k: 'ai', text: 'Chị đang tìm hiểu loại nào cho gia đình mình ạ?' },
    { k: 'kh', text: 'Chị tìm hiểu trước khu gia đình cho 4 phần mộ. Chi phí thế nào em?' },
    {
      k: 'cap',
      e: 'Tư vấn ban đầu',
      t: 'Làm rõ điều gia đình ưu tiên',
      s: 'Chi phí cụ thể do tư vấn viên kiểm tra'
    },
    {
      k: 'ai',
      text: 'Dạ chi phí tùy diện tích, vị trí và cách xây. Khi xem khuôn viên, chị muốn bên em lưu ý điều gì nhất ạ?'
    },
    {
      k: 'kh',
      text: 'Mẹ chị lớn tuổi nên cần lối đi dễ. Em cứ gửi dần ảnh với thông tin phí xây, chăm sóc trong tuần này nhé.'
    },
    {
      k: 'ai',
      text: 'Dạ em ghi chú **4 phần mộ, ưu tiên lối đi dễ**. Em sẽ gửi từng phần để chị tiện xem cùng gia đình.'
    },
    {
      k: 'ai',
      text: 'Nếu chị muốn trao đổi chi phí cụ thể, chị cho em xin tên và SĐT để tư vấn viên gọi lại nhé.'
    },
    { k: 'seen', d: 1200 },
    { k: 'cap', e: 'Chưa có SĐT', t: 'Gắn thẻ theo nhu cầu', s: 'Ghi nhận đề nghị gửi thêm thông tin' },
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
      t: '5 tin theo nội dung khách đã đồng ý',
      s: 'Dừng khi khách phản hồi'
    },
    { k: 'time', nhan: '15 phút sau', gio: '15:04', ngay: 'T3 22/12/2026', d: 700 },
    { k: 'ai', text: 'Em gửi chị hai ảnh tham khảo về cách bố trí khu gia đình và lối đi trong công viên ạ.' },
    { k: 'ai', imgs: [ 'khu', 'loi' ] },
    { k: 'p', a: 'r1', d: 800 },
    { k: 'time', nhan: '1 ngày sau', gio: '15:04', ngay: 'T4 23/12/2026', d: 700 },
    {
      k: 'ai',
      text: 'Với người lớn tuổi, mình nên xem cả đoạn từ bãi xe vào khuôn viên. Em ghi lại các điểm cần kiểm tra giúp chị nhé.'
    },
    {
      k: 'ai',
      checks: {
        tieuDe: 'Lối đi cho người lớn tuổi',
        dong: [ 'Khoảng cách từ bãi xe', 'Độ dốc và bậc lên xuống', 'Lối đi giữa các phần mộ' ]
      }
    },
    { k: 'p', a: 'r2', d: 800 },
    { k: 'time', nhan: '1 ngày sau', gio: '15:04', ngay: 'T5 24/12/2026', d: 700 },
    { k: 'ai', text: 'Để dễ so sánh, chị có thể đề nghị tách riêng các khoản này trong bảng chi phí ạ.' },
    {
      k: 'ai',
      checks: {
        tieuDe: 'Chi phí cần làm rõ',
        dong: [
          'Vị trí và diện tích khuôn viên',
          'Xây dựng theo phương án của gia đình',
          'Phí quản lý và thời hạn chăm sóc'
        ]
      }
    },
    { k: 'p', a: 'r3', d: 800 },
    { k: 'time', nhan: '1 ngày sau', gio: '15:04', ngay: 'T6 25/12/2026', d: 700 },
    {
      k: 'ai',
      text: 'Đây là ảnh lối đi tham khảo chị nhé. Đường vào từng vị trí có thể khác nhau, bên em sẽ kiểm tra riêng khu chị quan tâm.'
    },
    { k: 'ai', img: 'loi' },
    { k: 'p', a: 'r4', d: 800 },
    { k: 'time', nhan: '2 ngày sau', gio: '15:04', ngay: 'CN 27/12/2026', d: 700 },
    {
      k: 'ai',
      text: 'Chị muốn nhận thêm thông tin qua tin nhắn hay tiện để tư vấn viên gọi trao đổi từng khoản ạ?'
    },
    { k: 'p', a: 'r5', d: 1000 },
    { k: 'cap', e: 'Khách phản hồi', t: 'Khách chọn trao đổi qua điện thoại', s: 'Dừng chuỗi tin nhắn' },
    { k: 'kh', text: 'Cho chị nói chuyện với bạn tư vấn nhé, sau 18h chị mới tiện nghe.' },
    { k: 'p', a: 'reply', d: 1600 },
    { k: 'panel', v: null, d: 500 },
    {
      k: 'ai',
      text: 'Dạ, em ghi gọi sau 18h. Chị cho em xin **tên và số điện thoại** để bên em liên hệ đúng người nhé.'
    },
    { k: 'cap', e: 'Thông tin liên hệ', t: 'Ghi nhận tên và SĐT', s: 'Giữ nguyên giờ gọi khách đề nghị' },
    { k: 'kh', text: 'Chị Nguyễn Phương Thảo, 09xx xxx 716 nhé.' },
    {
      k: 'ai',
      text: 'Em cảm ơn chị Thảo. Em chuyển chị Hà gọi sau 18h để trao đổi về khu 4 phần mộ, lối đi và các khoản phí ạ.'
    },
    {
      k: 'cap',
      e: 'Chuyển tư vấn viên',
      t: 'Tên, SĐT và nhu cầu trong một phiếu',
      s: 'Tư vấn viên biết điều cần kiểm tra trước khi gọi'
    },
    { k: 'panel', v: 'sale', d: 800 },
    { k: 'p', a: 's1', d: 700 },
    { k: 'p', a: 's2', d: 500 },
    { k: 'p', a: 's3', d: 500 },
    { k: 'p', a: 's4', d: 600 },
    { k: 'p', a: 's5', d: 1600 },
    { k: 'p', a: 's6', d: 2600 },
    { k: 'cap', e: 'Meta CAPI', t: 'Ghi nhận khách để lại SĐT', s: 'Gửi sự kiện Lead từ quảng cáo' },
    { k: 'panel', v: 'capi', d: 900 },
    { k: 'p', a: 'flow', d: 1500 },
    { k: 'p', a: 'event', d: 1300 },
    { k: 'p', a: 'ok', d: 3200 },
    { k: 'panel', v: null, d: 600 },
    { k: 'cap', e: 'Sau cuộc gọi', t: 'Hỏi khách cần làm rõ điều gì', s: 'Hỗ trợ theo yêu cầu qua Zalo' },
    { k: 'zalo', gio: '20:30', ngay: 'CN 27/12/2026', chip: 'Sau cuộc gọi tư vấn', d: 1500 },
    {
      k: 'zns',
      zns: {
        img: 'khu',
        tieuDe: 'Thông tin sau cuộc gọi',
        noiDung: 'Chị Thảo cần làm rõ thêm khoản nào trong phương án khu gia đình thì nhắn cho chị Hà nhé.',
        nut: 'Trao đổi thêm'
      },
      d: 5000
    },
    { k: 'cap', e: 'Hỗ trợ gia đình', t: 'Gửi lại tài liệu khi khách yêu cầu', s: 'Giúp người thân cùng xem' },
    { k: 'zstamp', gio: '10:00', ngay: 'CN 03/01/2027', chip: 'Một tuần sau', d: 800 },
    {
      k: 'zns',
      zns: {
        img: 'loi',
        tieuDe: 'Thông tin về lối đi',
        noiDung: 'Theo đề nghị của chị, em gửi lại ảnh tham khảo để chị cùng gia đình xem trước khi đi thực tế.',
        nut: 'Xem hình ảnh'
      },
      d: 4400
    },
    {
      k: 'cap',
      e: 'Nếu khách muốn tham quan',
      t: 'Tư vấn viên thống nhất thời gian',
      s: 'Gia đình chủ động chọn ngày'
    },
    { k: 'zstamp', gio: '19:30', ngay: 'CN 17/01/2027', chip: 'Hai tuần sau', d: 800 },
    {
      k: 'zns',
      zns: {
        img: 'khu',
        tieuDe: 'Hỗ trợ xem thực tế',
        noiDung: 'Nếu gia đình muốn xem lối đi tại khuôn viên, chị nhắn ngày thuận tiện để chị Hà trao đổi với mình nhé.',
        nut: 'Hỏi về tham quan'
      },
      d: 4800
    },
    { k: 'tongket', d: 8500 },
    { k: 'outro', d: 5200 }
  ],
  tongKet: {
    tieuDe: 'Quy trình Preny AI giúp',
    em: 'tiếp nhận đúng nhu cầu của gia đình',
    cot: [
      { ten: 'FANPAGE', icon: 'users', dong: [ 'Quảng cáo', 'Bình luận', 'Tin nhắn riêng' ] },
      { ten: 'NHU CẦU', icon: 'bot', dong: [ 'Khu vực', 'Loại hình', 'Số phần mộ', 'Lối đi' ] },
      {
        ten: 'BÁM ĐUỔI',
        icon: 'heart',
        dong: [ 'Hỏi ý kiến trước', 'Gửi thông tin đã hẹn', 'Dừng khi khách trả lời' ]
      },
      {
        ten: 'LIÊN HỆ',
        icon: 'calendar',
        dong: [ 'Xin tên và SĐT', 'Ghi giờ tiện nghe', 'Chuyển tư vấn viên' ]
      },
      {
        ten: 'TƯ VẤN',
        icon: 'refresh',
        dong: [ 'Xác minh vị trí', 'Trao đổi chi phí', 'Hỗ trợ tham quan nếu cần' ]
      }
    ]
  },
  panels: {
    tag: {
      av: 'PT',
      ten: 'Nguyễn Phương Thảo',
      sub: 'Quảng cáo khuôn viên gia đình → Messenger',
      nhom: [
        [
          'Thẻ từ quảng cáo',
          [ [ '#QuangNinh', 'qt hot' ], [ '#KhuonVien', 'qt hot' ], [ '#GiaDinh', 'ng' ] ]
        ],
        [ 'Thẻ từ cuộc chat', [ [ '#4PhanMo', 'ht' ], [ '#LoiDi', 'qt' ] ] ]
      ],
      im: 'Khách im từ 14:49, chưa để lại SĐT',
      rule: {
        lb: 'Bám đuổi theo thẻ #LoiDi',
        tieuDe: 'Bám đuổi bằng 5 tin ngắn',
        dong: [
          [ '15 phút', 'Ảnh khu gia đình' ],
          [ '1 ngày', 'Các điểm cần xem trên lối đi' ],
          [ '1 ngày', 'Tách riêng từng khoản phí' ],
          [ '1 ngày', 'Ảnh lối đi tham khảo' ],
          [ '2 ngày', 'Hỏi cách liên hệ phù hợp' ]
        ]
      },
      reply: 'Khách đề nghị gọi sau 18h · dừng bám đuổi'
    },
    sale: {
      tieuDe: 'Báo khách mới cho nhân viên',
      ntTieuDe: 'Khách mới vừa để lại SĐT',
      khNhan: 'Khách hàng · Số điện thoại',
      lichNhan: 'Giờ tiện nghe máy',
      nguon: 'Quảng cáo khuôn viên gia đình → Messenger',
      ten: 'Nguyễn Phương Thảo',
      sdt: '09xx xxx 716',
      nhuCau: 'Tìm hiểu trước cho gia đình, 4 phần mộ tại Quảng Ninh. Ưu tiên lối đi dễ cho người lớn tuổi. Muốn biết chi phí xây dựng và chăm sóc.',
      lich: 'Sau 18h',
      the: [ [ '#KhuonVienGiaDinh', 'qt' ], [ '#4PhanMo', 'qt' ], [ '#ChoGoi', 'ht' ] ],
      sale: { av: 'TH', ten: 'Chị Hà · Tư vấn viên', sub: 'Phụ trách khuôn viên gia đình' },
      ok: 'Hà đã nhận yêu cầu · gọi sau 18h'
    },
    capi: {
      tieuDe: 'Gửi khách tiềm năng cho Facebook',
      event: 'Lead',
      nhan: 'SỰ KIỆN KHÁCH TIỀM NĂNG',
      giaTri: 'Có SĐT',
      pk: 'Lead · khách để lại SĐT',
      dong: [
        [ 'Khách', 'Nguyễn Phương Thảo · đã để lại SĐT' ],
        [ 'Nguồn khách', 'Quảng cáo khuôn viên gia đình → Messenger' ],
        [ 'Nhu cầu', 'Khu gia đình 4 phần mộ' ],
        [ 'Event ID', 'AM2712-LEAD' ]
      ],
      ok: 'Facebook đã nhận sự kiện Lead',
      khong: 'Khách đề nghị được tư vấn qua điện thoại'
    }
  }
};
