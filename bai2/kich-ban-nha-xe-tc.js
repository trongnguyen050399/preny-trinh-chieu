// Nhà xe · Thông tin, giá và quy trình minh họa. Ảnh Unsplash. Chủ xe quyết định nhận chuyến và thu tiền.
window.VN_KB = {
  ten: 'Nhà xe du lịch · Trực chat 24/7',
  ketSub: 'AI thu thông tin và gắn thẻ, chủ xe gọi chốt chuyến',
  shop: { ten: 'Nhà xe Mây Biển 27', av: 'MB', mau: '#095B84', sub: 'Trực tin nhắn 24/7' },
  anh: {
    xe: '../assets/img/u/1760713164476-7eb5063b3d07_800x800.jpg',
    trang: '../assets/img/u/1789044488410-839d90ac9061_800x800.jpg',
    duong: '../assets/img/u/1690278289651-895463644114_800x800.jpg',
    ghe: '../assets/img/u/1770290405640-5daf7593c92a_800x800.jpg',
    vali: '../assets/img/u/1660082120861-952dc7ad9652_800x800.jpg',
    hang: '../assets/img/u/1607166452427-7e4477079cb9_800x800.jpg',
    bay: '../assets/img/u/1603792835233-f4f7c2497d4f_800x800.jpg'
  },
  beats: [
    { k: 'intro', d: 4200 },
    { k: 'canh', nhan: 'Bình luận quảng cáo → Inbox', gio: '15:20' },
    {
      k: 'ad',
      ad: {
        img: 'xe',
        nhan: 'MESSENGER',
        tieuDe: 'Xe ghép Tiền Hải → Hà Nội',
        nut: 'Gửi tin nhắn',
        text: 'Xe 5 và 7 chỗ Tiền Hải ⇄ Hà Nội. Đi ghép, bao xe riêng hoặc gửi hàng? Nhắn điểm đón, điểm trả và giờ đi để nhà xe kiểm tra nhé. #TienHai #HaNoi #NhaXe'
      },
      d: 1500
    },
    {
      k: 'cap',
      e: 'Khách từ quảng cáo',
      t: 'Một khách đi ghép, một khách bao xe',
      s: 'AI trực 24/7 kể cả khi chủ xe đang lái'
    },
    { k: 'cmt', i: 0, ten: 'Phương Thảo', av: 'PT', text: 'Tiền Hải đi Hà Nội ghép mấy tiền 1 người em?' },
    { k: 'cmt', i: 1, ten: 'Thành Nam', av: 'TN', text: 'Bao xe 7 chỗ đi về trong ngày báo sao anh?' },
    {
      k: 'cap',
      e: 'Phản hồi bình luận',
      t: 'Mời từng khách vào inbox',
      s: 'Tư vấn riêng theo nhu cầu từng người'
    },
    { k: 'rep', i: 0, text: 'Mình check ib shop nha' },
    { k: 'rep', i: 1, text: 'Mình check ib shop nha' },
    {
      k: 'ms',
      ref: {
        loai: 'cmt',
        img: 'xe',
        dong1: 'Bạn đã bình luận về quảng cáo của Nhà xe Mây Biển 27',
        dong2: 'Tiền Hải đi Hà Nội ghép mấy tiền 1 người em?'
      },
      gio: '15:21'
    },
    {
      k: 'cap',
      e: 'AI nhắn trước',
      t: 'Báo giá ghép theo người, gửi ảnh xe',
      s: 'Ghi nhận đúng tuyến khách hỏi'
    },
    {
      k: 'ai',
      text: 'Dạ chào chị Thảo, tuyến Tiền Hải đi Hà Nội bên em có xe 5 và 7 chỗ. Giá đi ghép từ **250.000đ/người** ạ.'
    },
    { k: 'ai', img: 'xe' },
    { k: 'ai', text: 'Chị đi ngày nào và cần mấy chỗ ạ?' },
    {
      k: 'cap',
      e: 'Làm rõ chuyến đi',
      t: 'Hỏi ngày giờ, số khách và hai đầu tuyến',
      s: 'Chưa xác nhận khi chưa biết lịch xe'
    },
    { k: 'kh', text: 'Nhà chị 2 người đi ghép sáng thứ Bảy 19/12. Khoảng 6h có xe không em?' },
    {
      k: 'ai',
      text: 'Em ghi **2 chỗ lúc 6h sáng 19/12**. Để chủ xe kiểm tra đúng tuyến, chị muốn đón ở đâu và xuống chỗ nào tại Hà Nội ạ?'
    },
    { k: 'ai', text: 'Chị có mang theo hành lý cồng kềnh không để em ghi chú cho anh Nam nhé?' },
    {
      k: 'cap',
      e: 'Ghi nhận hành lý',
      t: 'Hỏi điểm đón và trả trước khi báo chủ xe',
      s: 'Khách muốn biết có cần cọc trước không'
    },
    { k: 'kh', text: 'Đón ở thị trấn Tiền Hải, xuống Mỹ Đình. Chị có một vali. Cần cọc trước bao nhiêu?' },
    { k: 'cap', e: 'Xin SĐT', t: 'Chủ xe quyết định giá và tiền cọc', s: 'AI thu thông tin để chủ xe gọi lại' },
    {
      k: 'ai',
      text: 'Tiền cọc nếu có sẽ do anh Nam chủ xe trao đổi khi chốt chuyến ạ. Chị cho em xin SĐT để anh Nam chủ xe kiểm tra chỗ rồi gọi chốt giờ đón và giá vé nhé.'
    },
    { k: 'seen', d: 1200 },
    {
      k: 'cap',
      e: 'Khách chưa để lại số',
      t: 'Gắn thẻ tuyến và nhu cầu đi ghép',
      s: 'Chủ xe phân biệt khách đi ghép với khách bao xe'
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
      t: '3 tin sau 15 phút, 3 giờ và 20 giờ',
      s: 'Nhắc đúng tuyến, giờ đi và hành lý'
    },
    { k: 'time', nhan: '15 phút sau', gio: '15:38', ngay: 'T4 16/12/2026', d: 700 },
    {
      k: 'ai',
      text: 'Chị Thảo ơi, em đã ghi **2 khách từ thị trấn Tiền Hải đi Mỹ Đình**. Nếu chị cần đón ở một điểm cụ thể trong thị trấn, chị gửi vị trí giúp em nhé.'
    },
    { k: 'p', a: 'r1', d: 900 },
    { k: 'time', nhan: '3 tiếng sau', gio: '18:23', ngay: 'T4 16/12/2026', d: 700 },
    {
      k: 'ai',
      text: 'Em gửi chị ảnh hàng ghế tham khảo. Em cũng ghi chú nhóm mình có **một vali** để anh Nam xem xe còn chỗ hành lý trước khi nhận chuyến ạ.'
    },
    { k: 'ai', img: 'ghe' },
    { k: 'p', a: 'r2', d: 900 },
    { k: 'time', nhan: '20 tiếng sau', gio: '11:23', ngay: 'T5 17/12/2026', d: 700 },
    {
      k: 'ai',
      text: 'Chị ơi, nếu mình vẫn cần đi lúc **6h sáng thứ Bảy**, chị gửi em số liên hệ nhé. Chủ xe sẽ gọi báo chỗ trống và giá theo điểm đón trước khi chị quyết định.'
    },
    { k: 'p', a: 'r3', d: 1000 },
    {
      k: 'cap',
      e: 'Khách để lại SĐT',
      t: 'Dừng bám đuổi và chuyển sang nhóm chờ gọi',
      s: 'Chủ xe thấy ngay yêu cầu gọi trước 12h'
    },
    { k: 'kh', text: 'Chị Thảo 09xx xxx 716 nhé, nhờ anh ấy gọi chị trước 12h trưa nay.' },
    { k: 'p', a: 'reply', d: 1600 },
    { k: 'panel', v: null, d: 500 },
    {
      k: 'cap',
      e: 'Bàn giao cho chủ xe',
      t: 'Gắn thẻ #ChoGoi khi đã có SĐT',
      s: 'Giữ nguyên tuyến, giờ đi, số khách và hành lý'
    },
    {
      k: 'ai',
      text: 'Dạ em đã chuyển anh Nam yêu cầu gọi trước 12h. Anh sẽ xác nhận giờ đón, giá và cách thanh toán với chị nhé.'
    },
    {
      k: 'cap',
      e: 'Chủ xe gọi chốt',
      t: 'Anh Nam kiểm tra xe, chỗ và tuyến đón',
      s: 'Chủ xe thống nhất với khách việc đặt cọc hoặc thanh toán'
    },
    { k: 'panel', v: 'sale', d: 800 },
    { k: 'p', a: 's1', d: 700 },
    { k: 'p', a: 's2', d: 500 },
    { k: 'p', a: 's3', d: 500 },
    { k: 'p', a: 's4', d: 1800 },
    { k: 'p', a: 's5', d: 1600 },
    { k: 'p', a: 's6', d: 4900 },
    {
      k: 'cap',
      e: 'Gửi Lead về Facebook',
      t: 'Khách để lại SĐT: gửi sự kiện Lead lên Facebook',
      s: 'Quảng cáo tìm thêm khách giống khách thật'
    },
    { k: 'panel', v: 'capi', d: 900 },
    { k: 'p', a: 'flow', d: 1500 },
    { k: 'p', a: 'event', d: 1300 },
    { k: 'p', a: 'ok', d: 3200 },
    { k: 'panel', v: null, d: 600 },
    {
      k: 'cap',
      e: 'Sau chuyến đi',
      t: 'Hỏi trải nghiệm của hai hành khách',
      s: 'Chăm sóc qua Zalo sau khi khách tới nơi'
    },
    { k: 'zalo', gio: '12:30', ngay: 'T7 19/12/2026', chip: 'Sau chuyến Tiền Hải → Mỹ Đình', d: 1500 },
    {
      k: 'zns',
      zns: {
        img: 'ghe',
        tieuDe: 'Chị Thảo đi xe sáng nay thấy thế nào ạ?',
        noiDung: 'Cảm ơn hai chị đã chọn Mây Biển 27. Chị góp ý giúp em về giờ đón, chỗ ngồi và hành lý để nhà xe phục vụ tốt hơn nhé.',
        nut: 'Gửi phản hồi'
      },
      d: 4800
    },
    {
      k: 'cap',
      e: 'Chiều về',
      t: 'Ghi nhận nhu cầu từ Hà Nội về Tiền Hải',
      s: 'Chủ xe gọi lại khi nhận được thông tin'
    },
    { k: 'zstamp', gio: '18:30', ngay: 'T7 19/12/2026', chip: 'Tối cùng ngày', d: 800 },
    {
      k: 'zns',
      zns: {
        img: 'xe',
        tieuDe: 'Chị có cần xe chiều về không ạ?',
        noiDung: 'Nếu chị cần về Tiền Hải, chị gửi em ngày giờ, số người và điểm đón bên Hà Nội để anh Nam xem chuyến nhé.',
        nut: 'Hỏi xe chiều về'
      },
      d: 4400
    },
    {
      k: 'cap',
      e: 'Khách quay lại',
      t: 'Giới thiệu dịch vụ bao xe cho cả gia đình',
      s: 'Phân loại theo nhu cầu mới của khách'
    },
    { k: 'zstamp', gio: '10:00', ngay: 'T7 16/01/2027', chip: '4 tuần sau', d: 800 },
    {
      k: 'zns',
      zns: {
        img: 'trang',
        tieuDe: 'Gia đình mình cần xe riêng dịp Tết?',
        noiDung: 'Nhà xe nhận yêu cầu bao xe 5 và 7 chỗ. Chị nhắn tuyến đi, ngày về và số người để chủ xe liên hệ báo giá nhé.',
        nut: 'Hỏi giá bao xe'
      },
      d: 4600
    },
    { k: 'tongket', d: 8500 },
    { k: 'outro', d: 5200 }
  ],
  tongKet: {
    tieuDe: 'Quy trình Preny AI giúp',
    em: 'chủ xe chốt chuyến',
    cot: [
      { ten: 'TIN NHẮN', icon: 'users', dong: [ 'Quảng cáo', 'Bình luận', 'Inbox ngoài giờ' ] },
      {
        ten: 'AI TRỰC 24/7',
        icon: 'bot',
        dong: [ 'Hỏi tuyến, ngày giờ', 'Số khách, hành lý', 'Điểm đón và trả' ]
      },
      {
        ten: 'GẮN THẺ',
        icon: 'heart',
        dong: [ 'Đi ghép, bao xe, gửi hàng', 'Bám đuổi 3 tin', 'Xin SĐT, gắn #ChoGoi' ]
      },
      {
        ten: 'CHỦ XE CHỐT',
        icon: 'calendar',
        dong: [ 'Gọi lại kiểm tra lịch', 'Chốt giá và điểm đón', 'Nhận cọc hoặc thanh toán' ]
      },
      { ten: 'CHIỀU VỀ', icon: 'refresh', dong: [ 'Hỏi sau chuyến đi', 'Ghi nhận nhu cầu đi tiếp' ] }
    ]
  },
  panels: {
    tag: {
      av: 'PT',
      ten: 'Nguyễn Phương Thảo',
      sub: 'Quảng cáo Tiền Hải ⇄ Hà Nội → Messenger',
      nhom: [
        [ 'Thẻ từ quảng cáo', [ [ '#TienHai', 'qt hot' ], [ '#HaNoi', 'qt hot' ], [ '#NhaXe', 'ng' ] ] ],
        [ 'Thẻ từ cuộc chat', [ [ '#XeGhep', 'ht' ], [ '#2Khach', 'qt' ] ] ]
      ],
      im: 'Khách im từ 15:23, còn thiếu SĐT',
      rule: {
        lb: 'Bám đuổi theo thẻ #XeGhep',
        tieuDe: '3 tin cho khách cần 2 chỗ đi Mỹ Đình',
        dong: [
          [ '15 phút', 'Xác nhận lại hai điểm đón trả' ],
          [ '3 tiếng', 'Gửi ảnh ghế, ghi chú một vali' ],
          [ '20 tiếng', 'Xin SĐT để chủ xe kiểm tra chỗ' ]
        ]
      },
      reply: 'Đã có SĐT · Dừng bám đuổi · #ChoGoi'
    },
    sale: {
      tieuDe: 'Chủ xe nhận khách chờ gọi',
      ntTieuDe: 'Gọi chị Thảo trước 12h hôm nay',
      khNhan: 'Khách hàng · Số điện thoại',
      lichNhan: 'Giờ khách muốn đi',
      nguon: 'Quảng cáo Tiền Hải ⇄ Hà Nội → Messenger',
      ten: 'Nguyễn Phương Thảo',
      sdt: '09xx xxx 716',
      nhuCau: '2 khách, 1 vali · Thị trấn Tiền Hải → Mỹ Đình. Khách hỏi tiền cọc.',
      lich: '06:00 · Thứ Bảy 19/12',
      the: [ [ '#XeGhep', 'qt' ], [ '#TH_HN', 'ng' ], [ '#ChoGoi', 'ht' ] ],
      sale: { av: 'AN', ten: 'Anh Nam · Chủ xe', sub: 'Xác nhận giá, cọc hoặc thanh toán' },
      ok: 'Đã chuyển chủ xe · Chờ gọi chốt chuyến'
    },
    capi: {
      tieuDe: 'Gửi khách tiềm năng cho Facebook',
      event: 'Lead',
      nhan: 'SỰ KIỆN KHÁCH TIỀM NĂNG',
      giaTri: 'Có SĐT',
      pk: 'Lead · khách để lại SĐT',
      dong: [
        [ 'Khách', 'Nguyễn Phương Thảo · đã để lại SĐT' ],
        [ 'Nguồn khách', 'Quảng cáo Tiền Hải ⇄ Hà Nội → Messenger' ],
        [ 'Nhu cầu', '2 chỗ Tiền Hải → Mỹ Đình' ],
        [ 'Event ID', 'MB1712-LEAD' ]
      ],
      ok: 'Facebook đã nhận sự kiện Lead',
      khong: 'Khách để lại SĐT, chủ xe chưa xác nhận thanh toán'
    }
  }
};
