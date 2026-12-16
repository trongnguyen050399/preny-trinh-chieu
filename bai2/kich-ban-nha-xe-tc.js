// Nhà xe · Thông tin, giá và quy trình minh họa. Ảnh Unsplash. Chủ xe quyết định nhận chuyến và thu tiền.
window.VN_KB = {
  ten: 'Thuê xe du lịch · Trực chat 24/7',
  ketSub: 'AI thu thông tin và gắn thẻ, chủ xe gọi chốt chuyến',
  shop: { ten: 'Nhà xe Mây Biển 27', av: 'MB', mau: '#095B84', sub: 'Trực tin nhắn 24/7' },
  anh: {
    xe: '../assets/img/u/1760713164476-7eb5063b3d07_800x800.jpg',
    trang: '../assets/img/u/1789044488410-839d90ac9061_800x800.jpg',
    duong: '../assets/img/u/1690278289651-895463644114_800x800.jpg',
    ghe: '../assets/img/u/1770290405640-5daf7593c92a_800x800.jpg',
    vali: '../assets/img/u/1660082120861-952dc7ad9652_800x800.jpg'
  },
  beats: [
    { k: 'intro', d: 4200 },
    { k: 'canh', nhan: 'Bình luận quảng cáo → Inbox', gio: '15:20' },
    {
      k: 'ad',
      ad: {
        img: 'xe',
        nhan: 'MESSENGER',
        tieuDe: 'Thuê xe du lịch 7 chỗ đi Ninh Bình',
        nut: 'Gửi tin nhắn',
        text: 'Thuê xe du lịch 5 và 7 chỗ có tài xế, đón tại Tiền Hải. Gia đình muốn đi đâu cuối tuần này? Nhắn ngày đi và lịch trình để nhận báo giá riêng cho cả chuyến. #DuLich #TienHai #NinhBinh'
      },
      d: 1500
    },
    {
      k: 'cap',
      e: 'Khách hỏi thuê xe',
      t: 'Khách muốn thuê xe đi du lịch cuối tuần',
      s: 'AI trực 24/7 kể cả khi chủ xe đang lái'
    },
    {
      k: 'cmt',
      i: 0,
      ten: 'Phương Thảo',
      av: 'PT',
      text: 'Nhà mình muốn thuê xe 7 chỗ đi Ninh Bình trong ngày, giá sao em?'
    },
    { k: 'cmt', i: 1, ten: 'Thành Nam', av: 'TN', text: 'Có xe đi Tràng An hai ngày cuối tuần không ạ?' },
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
        dong2: 'Nhà mình muốn thuê xe 7 chỗ đi Ninh Bình trong ngày, giá sao em?'
      },
      gio: '15:21'
    },
    { k: 'cap', e: 'AI nhắn trước', t: 'Báo giá tham khảo theo chuyến', s: 'Gửi ảnh xe 7 chỗ trên quảng cáo' },
    {
      k: 'ai',
      text: 'Dạ chị Thảo, xe 7 chỗ có tài xế từ Tiền Hải đi Ninh Bình trong ngày giá từ **1.800.000đ/chuyến** ạ.'
    },
    { k: 'ai', img: 'xe' },
    { k: 'ai', text: 'Gia đình mình đi ngày nào và có bao nhiêu người ạ?' },
    {
      k: 'cap',
      e: 'Hỏi lịch trình',
      t: 'Ngày đi, số người và điểm đón',
      s: 'Khách muốn thuê xe riêng cho gia đình'
    },
    { k: 'kh', text: 'Nhà chị 5 người, đi thứ Bảy 19/12. Muốn đón ở thị trấn Tiền Hải lúc 6h sáng.' },
    {
      k: 'ai',
      text: 'Dạ em ghi nhận **xe 7 chỗ cho gia đình 5 người**. Nhà mình muốn ghé những điểm nào ở Ninh Bình ạ?'
    },
    { k: 'ai', text: 'Chị dự tính mấy giờ mình khởi hành về để bên em báo giá theo lịch trình nhé?' },
    {
      k: 'cap',
      e: 'Làm rõ các điểm tham quan',
      t: 'Tràng An buổi sáng, Bái Đính buổi chiều',
      s: 'Rời Bái Đính về Tiền Hải lúc 17h'
    },
    { k: 'kh', text: 'Sáng đi Tràng An, chiều qua Bái Đính, 5h chiều về. Cần cọc trước bao nhiêu em?' },
    { k: 'cap', e: 'Xin SĐT', t: 'Chủ xe quyết định giá và tiền cọc', s: 'AI thu thông tin để chủ xe gọi lại' },
    {
      k: 'ai',
      text: 'Dạ anh Nam chủ xe sẽ trao đổi mức cọc khi xác nhận lịch xe. Chị cho em xin SĐT để anh gọi báo giá cả chuyến nhé.'
    },
    { k: 'seen', d: 1200 },
    {
      k: 'cap',
      e: 'Khách chưa để lại số',
      t: 'Gắn thẻ xe 7 chỗ đi Ninh Bình',
      s: 'Phân loại khách theo loại xe và thời gian thuê'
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
      s: 'Nhắc đúng lịch trình và gửi ảnh khoang xe'
    },
    { k: 'time', nhan: '15 phút sau', gio: '15:38', ngay: 'T4 16/12/2026', d: 700 },
    {
      k: 'ai',
      text: 'Chị Thảo ơi, em đã ghi lịch **6h đón tại thị trấn Tiền Hải, tham quan Tràng An rồi qua Bái Đính**. Chị muốn ghé thêm điểm nào nữa không ạ?'
    },
    { k: 'p', a: 'r1', d: 900 },
    { k: 'time', nhan: '3 tiếng sau', gio: '18:23', ngay: 'T4 16/12/2026', d: 700 },
    {
      k: 'ai',
      text: 'Em gửi chị ảnh khoang xe 7 chỗ để cả nhà xem trước nhé. Nếu cần đón thêm người ở điểm khác, chị nhắn em ghi vào lịch trình luôn ạ.'
    },
    { k: 'ai', img: 'ghe' },
    { k: 'p', a: 'r2', d: 900 },
    { k: 'time', nhan: '20 tiếng sau', gio: '11:23', ngay: 'T5 17/12/2026', d: 700 },
    {
      k: 'ai',
      text: 'Chị ơi, nhà mình vẫn dự định thuê xe 7 chỗ đi Ninh Bình thứ Bảy này chứ ạ? Chị gửi em SĐT để chủ xe gọi báo giá và nói rõ các khoản đã gồm trong chuyến nhé.'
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
      s: 'Gửi loại xe, điểm tham quan, số người và giờ đi về'
    },
    {
      k: 'ai',
      text: 'Dạ em đã chuyển anh Nam lịch đi Tràng An và Bái Đính. Em ghi chú gọi trước 12h để anh trao đổi giá thuê xe và tiền cọc với chị ạ.'
    },
    {
      k: 'cap',
      e: 'Chủ xe gọi chốt',
      t: 'Anh Nam kiểm tra xe trống và lịch trình',
      s: 'Chủ xe thống nhất giá thuê, đặt cọc hoặc thanh toán'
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
      t: 'Hỏi trải nghiệm của gia đình chị Thảo',
      s: 'Chăm sóc qua Zalo sau khi về nhà'
    },
    { k: 'zalo', gio: '21:00', ngay: 'T7 19/12/2026', chip: 'Sau chuyến du lịch Ninh Bình', d: 1500 },
    {
      k: 'zns',
      zns: {
        img: 'xe',
        tieuDe: 'Gia đình chị Thảo về nhà ổn cả chứ ạ?',
        noiDung: 'Cảm ơn cả nhà đã chọn Mây Biển 27 cho chuyến đi Tràng An và Bái Đính. Giờ đón và thời gian tham quan hôm nay có vừa ý chị không ạ?',
        nut: 'Gửi phản hồi'
      },
      d: 4800
    },
    {
      k: 'cap',
      e: 'Lắng nghe khách',
      t: 'Xin góp ý về tài xế và xe 7 chỗ',
      s: 'Tiếp nhận phản hồi sau chuyến du lịch'
    },
    { k: 'zstamp', gio: '10:00', ngay: 'T2 21/12/2026', chip: 'Hai ngày sau', d: 800 },
    {
      k: 'zns',
      zns: {
        img: 'ghe',
        tieuDe: 'Chị thấy xe 7 chỗ ngồi thoải mái không ạ?',
        noiDung: 'Chị góp ý thêm về xe và tài xế để bên em phục vụ gia đình tốt hơn trong chuyến đi sau nhé.',
        nut: 'Đánh giá chuyến đi'
      },
      d: 4400
    },
    {
      k: 'cap',
      e: 'Mời khách quay lại',
      t: 'Gợi ý thuê xe du lịch cho kỳ nghỉ tiếp theo',
      s: 'Ghi nhận lịch trình mới của gia đình'
    },
    { k: 'zstamp', gio: '10:00', ngay: 'T7 16/01/2027', chip: '4 tuần sau', d: 800 },
    {
      k: 'zns',
      zns: {
        img: 'trang',
        tieuDe: 'Gia đình mình có kế hoạch du lịch dịp Tết chưa ạ?',
        noiDung: 'Nếu chị cần thuê xe có tài xế, chị gửi em điểm đến, số người và ngày đi về để anh Nam kiểm tra lịch xe nhé.',
        nut: 'Hỏi thuê xe'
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
        dong: [ 'Loại xe và số người', 'Lịch trình tham quan', 'Giờ đón và giờ về' ]
      },
      {
        ten: 'GẮN THẺ',
        icon: 'heart',
        dong: [ 'Loại xe, điểm đến, số ngày', 'Bám đuổi 3 tin', 'Xin SĐT, gắn #ChoGoi' ]
      },
      {
        ten: 'CHỦ XE CHỐT',
        icon: 'calendar',
        dong: [ 'Gọi lại kiểm tra lịch', 'Chốt giá và điểm đón', 'Nhận cọc hoặc thanh toán' ]
      },
      { ten: 'SAU CHUYẾN ĐI', icon: 'refresh', dong: [ 'Hỏi trải nghiệm', 'Tư vấn chuyến du lịch tiếp theo' ] }
    ]
  },
  panels: {
    tag: {
      av: 'PT',
      ten: 'Nguyễn Phương Thảo',
      sub: 'Quảng cáo thuê xe du lịch Ninh Bình → Messenger',
      nhom: [
        [ 'Thẻ từ quảng cáo', [ [ '#DuLich', 'qt hot' ], [ '#TienHai', 'qt hot' ], [ '#NinhBinh', 'ng' ] ] ],
        [ 'Thẻ từ cuộc chat', [ [ '#Xe7Cho', 'qt' ], [ '#TrongNgay', 'ht' ] ] ]
      ],
      im: 'Khách im từ 15:23, còn thiếu SĐT',
      rule: {
        lb: 'Bám đuổi theo thẻ #Xe7Cho',
        tieuDe: '3 tin cho gia đình đi Ninh Bình',
        dong: [
          [ '15 phút', 'Hỏi thêm điểm tham quan' ],
          [ '3 tiếng', 'Gửi ảnh khoang xe 7 chỗ' ],
          [ '20 tiếng', 'Xin SĐT để chủ xe báo giá' ]
        ]
      },
      reply: 'Đã có SĐT · Dừng bám đuổi · #ChoGoi'
    },
    sale: {
      tieuDe: 'Chủ xe nhận khách chờ gọi',
      ntTieuDe: 'Gọi chị Thảo trước 12h hôm nay',
      khNhan: 'Khách hàng · Số điện thoại',
      lichNhan: 'Giờ khách muốn đi',
      nguon: 'Quảng cáo thuê xe du lịch Ninh Bình → Messenger',
      ten: 'Nguyễn Phương Thảo',
      sdt: '09xx xxx 716',
      nhuCau: '5 người · Tiền Hải → Tràng An → Bái Đính. Khởi hành về 17h. Khách hỏi tiền cọc.',
      lich: '06:00 · Thứ Bảy 19/12',
      the: [ [ '#Xe7Cho', 'qt' ], [ '#NinhBinh', 'ng' ], [ '#TrongNgay', 'qt' ], [ '#ChoGoi', 'ht' ] ],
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
        [ 'Nguồn khách', 'Quảng cáo thuê xe du lịch Ninh Bình → Messenger' ],
        [ 'Nhu cầu', 'Thuê xe 7 chỗ đi Ninh Bình trong ngày' ],
        [ 'Event ID', 'MB1712-LEAD' ]
      ],
      ok: 'Facebook đã nhận sự kiện Lead',
      khong: 'Khách để lại SĐT, chủ xe chưa xác nhận thanh toán'
    }
  }
};
