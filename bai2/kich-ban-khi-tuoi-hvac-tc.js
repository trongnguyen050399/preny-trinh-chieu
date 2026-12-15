// HVAC · Tình huống, tên, giá và số liệu minh họa. Ảnh Unsplash dùng chung trong dự án.
window.VN_KB = {
  ten: 'HVAC · Cấp khí tươi và lọc không khí',
  ketSub: 'Từ tin nhắn quảng cáo đến lịch khảo sát tại nhà',
  shop: { ten: 'Lam Phong Khí Tươi', av: 'LP', mau: '#076C78', sub: 'Thường trả lời ngay' },
  anh: {
    tran: '../assets/img/u/1737012197886-7d5a52ded45b_800x800.jpg',
    nha: '../assets/img/u/1716846135834-ae0490d08c83_800x800.jpg',
    ngu: '../assets/img/u/1776348065117-02285a905b0b_800x800.jpg',
    tho: '../assets/img/u/1788855745756-94fce2addc69_800x800.jpg',
    loc: '../assets/img/u/1709745634912-2a79b938f3c2_800x800.jpg',
    ve: '../assets/img/u/1603901622056-0a5bee231395_800x800.jpg'
  },
  beats: [
    { k: 'intro', d: 4200 },
    { k: 'canh', nhan: 'Khách từ quảng cáo → Messenger', gio: '14:46' },
    {
      k: 'ad',
      ad: {
        img: 'tran',
        nhan: 'MESSENGER',
        tieuDe: 'Cấp khí tươi và lọc khí cho căn hộ',
        nut: 'Gửi tin nhắn',
        text: 'Đóng cửa bật điều hòa, phòng ngủ vẫn bí? Tìm hiểu giải pháp cấp khí tươi kết hợp lọc khí cho căn hộ đã hoàn thiện. Nhắn tin để hỏi lịch khảo sát. #KhiTuoi #LocKhi #CanHo'
      },
      d: 1500
    },
    {
      k: 'cap',
      e: 'Quảng cáo Facebook',
      t: 'Khách bấm "Gửi tin nhắn" từ quảng cáo',
      s: 'Hỏi gì, AI trả lời ngay lập tức'
    },
    { k: 'tap', d: 1100 },
    {
      k: 'ms',
      ref: {
        loai: 'ad',
        img: 'tran',
        dong1: 'Thảo Nguyễn đã trả lời một quảng cáo',
        dong2: 'Cấp khí tươi và lọc khí cho căn hộ'
      },
      gio: '14:47',
      d: 900
    },
    { k: 'kh', text: 'Nhà chị có điều hòa rồi mà đóng cửa vẫn bí. Lắp thêm khí tươi bao nhiêu em?' },
    {
      k: 'cap',
      e: 'Khách hỏi chi phí',
      t: 'Gửi ảnh quảng cáo và giá tham khảo',
      s: 'Chi phí thực tế phụ thuộc hiện trạng'
    },
    {
      k: 'ai',
      text: 'Dạ gói căn hộ bên em **từ 18 triệu đồng**. Giá trọn gói còn tùy đường ống và vị trí lắp ạ.'
    },
    { k: 'ai', img: 'tran' },
    {
      k: 'cap',
      e: 'Xác định nhu cầu',
      t: 'Khách cần cấp khí cho phòng nào?',
      s: 'Ghi nhận khu vực và hiện trạng trần'
    },
    { k: 'ai', text: 'Chị định lắp cho những phòng nào ạ?' },
    {
      k: 'kh',
      text: 'Căn chị 80m² ở Hà Đông, cần cho 2 phòng ngủ. Đóng trần xong rồi, có phải tháo hết ko em?'
    },
    { k: 'cap', e: 'Mời khảo sát', t: 'Khách lo phải tháo trần', s: 'Xin SĐT để kỹ thuật liên hệ' },
    {
      k: 'ai',
      text: 'Dạ em chưa thể kết luận qua diện tích được ạ. Kỹ thuật cần xem khoảng trống trên trần và vị trí lấy gió trước.'
    },
    {
      k: 'ai',
      text: 'Bên em có thể qua xem trực tiếp ở Hà Đông. Chị cho em xin tên và SĐT để kỹ thuật gọi xác nhận lịch khảo sát nhé.'
    },
    { k: 'seen', d: 1200 },
    {
      k: 'cap',
      e: 'Khách im',
      t: 'Preny tự gắn thẻ dịch vụ khách quan tâm',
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
      t: '5 tin cho khách đã hoàn thiện trần',
      s: 'Ảnh thực tế, chi phí và quy trình khảo sát'
    },
    { k: 'time', nhan: '15 phút sau', gio: '15:04', ngay: 'T3 15/12/2026', d: 700 },
    {
      k: 'ai',
      text: 'Chị Thảo ơi, đây là ảnh minh họa phòng đã hoàn thiện. Nếu có ảnh trần phòng ngủ, chị gửi em để kỹ thuật xem trước nhé.'
    },
    { k: 'ai', imgs: [ 'ngu', 'nha' ] },
    { k: 'p', a: 'r1', d: 800 },
    { k: 'time', nhan: '1 ngày sau', gio: '15:04', ngay: 'T4 16/12/2026', d: 700 },
    {
      k: 'ai',
      text: 'Có chị khách cũng lo phải tháo trần như nhà mình. Em gửi chị xem phần chị ấy chia sẻ sau buổi khảo sát nhé.'
    },
    {
      k: 'ai',
      review: {
        av: 'NH',
        ten: 'Ngọc Hân',
        sub: 'Phản hồi minh họa · Căn hộ đã đóng trần',
        mau: '#D97706',
        text: 'Nhà mình vừa sửa xong nên mình ngại đục trần. Bạn kỹ thuật chỉ rõ những chỗ cần mở trên bản vẽ, hai vợ chồng xem xong mới chọn phương án.'
      }
    },
    { k: 'p', a: 'r2', d: 800 },
    { k: 'time', nhan: '1 ngày sau', gio: '15:04', ngay: 'T5 17/12/2026', d: 700 },
    { k: 'ai', text: 'Để chị dễ so sánh chi phí, bên em sẽ tách từng phần trong báo giá sau khảo sát ạ.' },
    {
      k: 'ai',
      checks: {
        tieuDe: 'Báo giá theo hiện trạng căn hộ',
        dong: [
          'Thiết bị cấp khí tươi và bộ lọc',
          'Ống gió, cửa gió và phụ kiện',
          'Công lắp và phần hoàn thiện nếu có'
        ]
      }
    },
    { k: 'p', a: 'r3', d: 800 },
    { k: 'time', nhan: '1 ngày sau', gio: '15:04', ngay: 'T6 18/12/2026', d: 700 },
    {
      k: 'ai',
      text: 'Nếu không còn bản vẽ thì chị không cần tìm lại đâu ạ. Khi tới nhà, kỹ thuật sẽ xem tuyến ống và trao đổi với chị những vị trí cần mở trần, nếu có.'
    },
    { k: 'ai', img: 'tho' },
    { k: 'p', a: 'r4', d: 800 },
    { k: 'time', nhan: '2 ngày sau', gio: '15:04', ngay: 'CN 20/12/2026', d: 700 },
    {
      k: 'ai',
      text: 'Chị Thảo ơi, tuần tới chị tiện cho kỹ thuật qua xem hai phòng ngủ vào buổi sáng hay chiều ạ?'
    },
    { k: 'p', a: 'r5', d: 1000 },
    {
      k: 'cap',
      e: 'Khách quay lại',
      t: 'Khách đề nghị giờ khảo sát',
      s: 'Kỹ thuật kiểm tra lịch trước khi xác nhận'
    },
    { k: 'kh', text: 'Mai thứ Hai 9h sáng bên em qua Hà Đông được ko?' },
    { k: 'p', a: 'reply', d: 1600 },
    { k: 'panel', v: null, d: 500 },
    {
      k: 'ai',
      text: 'Dạ em ghi nhận **9h sáng thứ Hai 21/12**. Chị cho em xin tên và SĐT để kỹ thuật gọi xác nhận lịch khảo sát nhé.'
    },
    {
      k: 'cap',
      e: 'Lấy SĐT',
      t: 'Khách để lại tên, SĐT, giờ hẹn',
      s: 'Đây là lúc AI chốt: chuyển khách cho người thật'
    },
    { k: 'kh', text: 'Chị Thảo 09xx xxx 716, gọi chị để lấy địa chỉ cụ thể nhé.' },
    {
      k: 'ai',
      text: 'Dạ em đã chuyển anh Minh phụ trách khu Hà Đông. Anh Minh sẽ gọi lại chị để xác nhận giờ và địa chỉ ạ.'
    },
    {
      k: 'cap',
      e: 'Giao khách cho kỹ thuật',
      t: 'Chuyển thông tin căn hộ và giờ hẹn',
      s: 'Kỹ thuật gọi xác nhận địa chỉ và thời gian'
    },
    { k: 'panel', v: 'sale', d: 800 },
    { k: 'p', a: 's1', d: 700 },
    { k: 'p', a: 's2', d: 500 },
    { k: 'p', a: 's3', d: 500 },
    { k: 'p', a: 's4', d: 600 },
    { k: 'p', a: 's5', d: 1600 },
    { k: 'p', a: 's6', d: 2600 },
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
      e: 'Sau lắp đặt',
      t: 'Hỏi trải nghiệm sử dụng trong phòng ngủ',
      s: 'Chăm sóc qua Zalo sau bàn giao'
    },
    { k: 'zalo', gio: '19:30', ngay: 'T5 24/12/2026', chip: 'Sau khi lắp đặt', d: 1500 },
    {
      k: 'zns',
      zns: {
        img: 'ngu',
        tieuDe: 'Chị Thảo ơi, hai phòng ngủ dùng ổn chứ ạ?',
        noiDung: 'Khi bật máy buổi tối, chị có thấy phòng nào ồn hơn mong muốn không ạ? Chị nhắn tên phòng để em chuyển anh Minh kiểm tra nhé.',
        nut: 'Gửi phản hồi'
      },
      d: 5000
    },
    {
      k: 'cap',
      e: 'Hỗ trợ sử dụng',
      t: 'Hướng dẫn tìm thông tin bảo trì',
      s: 'Theo tài liệu của đúng thiết bị'
    },
    { k: 'zstamp', gio: '10:00', ngay: 'T5 07/01/2027', chip: '2 tuần sau', d: 800 },
    {
      k: 'zns',
      zns: {
        img: 've',
        tieuDe: 'Chị cần tìm lại hướng dẫn bảo trì?',
        noiDung: 'Chị gửi mã thiết bị trên phiếu bàn giao để kỹ thuật gửi đúng tài liệu và thông tin bộ lọc của nhà mình nhé.',
        nut: 'Gửi mã thiết bị'
      },
      d: 4400
    },
    {
      k: 'cap',
      e: 'Chăm sóc khách cũ',
      t: 'Tiếp nhận nhu cầu kiểm tra hệ thống',
      s: 'Chuyển yêu cầu cho bộ phận dịch vụ'
    },
    { k: 'zstamp', gio: '19:30', ngay: 'T4 24/03/2027', chip: 'Sau 3 tháng sử dụng', d: 800 },
    {
      k: 'zns',
      zns: {
        img: 'tran',
        tieuDe: 'Hỗ trợ kiểm tra hệ thống khí tươi',
        noiDung: 'Nếu chị cần kiểm tra lưu lượng gió ở hai phòng ngủ, chị gửi giờ thuận tiện để bộ phận dịch vụ liên hệ ạ.',
        nut: 'Yêu cầu kiểm tra'
      },
      d: 4800
    },
    { k: 'tongket', d: 8500 },
    { k: 'outro', d: 5200 }
  ],
  tongKet: {
    tieuDe: 'Quy trình Preny AI giúp',
    em: 'tăng số lịch khảo sát HVAC',
    cot: [
      { ten: 'KHÁCH HÀNG', icon: 'users', dong: [ 'Ads căn hộ', 'Nhà thầu', 'Khách gửi bản vẽ' ] },
      {
        ten: 'AI CHATBOT',
        icon: 'bot',
        dong: [ 'Báo giá tham khảo', 'Hỏi hiện trạng trần', 'Xin khu vực và SĐT' ]
      },
      { ten: 'BÁM ĐUỔI', icon: 'heart', dong: [ '5 tin về trần, tuyến ống, chi phí và lịch khảo sát' ] },
      {
        ten: 'KHẢO SÁT',
        icon: 'calendar',
        dong: [ 'Kỹ thuật xác nhận giờ', 'Khảo sát, báo giá', 'Khách duyệt thi công' ]
      },
      {
        ten: 'SAU LẮP',
        icon: 'refresh',
        dong: [ 'Hỏi trải nghiệm', 'Chuyển yêu cầu bảo trì qua Facebook và Zalo' ]
      }
    ]
  },
  panels: {
    tag: {
      av: 'PT',
      ten: 'Nguyễn Phương Thảo',
      sub: 'Quảng cáo khí tươi căn hộ → Messenger',
      nhom: [
        [ 'Thẻ từ quảng cáo', [ [ '#KhiTuoi', 'qt hot' ], [ '#LocKhi', 'qt hot' ], [ '#CanHo', 'ng' ] ] ],
        [ 'Thẻ từ cuộc chat', [ [ '#BaoGia', 'ht' ], [ '#DaDongTran', 'qt' ] ] ]
      ],
      im: 'Khách im từ 14:49, chưa để lại SĐT',
      rule: {
        lb: 'Bám đuổi theo thẻ #DaDongTran',
        tieuDe: 'Bám đuổi bằng 5 tin ngắn',
        dong: [
          [ '15 phút', 'Xin ảnh trần phòng ngủ' ],
          [ '1 ngày', 'Chia sẻ trải nghiệm khảo sát' ],
          [ '1 ngày', 'Chi phí thiết bị và phụ kiện' ],
          [ '1 ngày', 'Cách khảo sát khi thiếu bản vẽ' ],
          [ '2 ngày', 'Hỏi giờ tiện ghé nhà' ]
        ]
      },
      reply: 'Khách đề nghị giờ khảo sát · dừng bám đuổi'
    },
    sale: {
      tieuDe: 'Báo khách mới cho kỹ thuật',
      ntTieuDe: 'Khách mới vừa để lại SĐT',
      khNhan: 'Khách hàng · Số điện thoại',
      lichNhan: 'Giờ khảo sát đề nghị',
      nguon: 'Quảng cáo khí tươi căn hộ → Messenger',
      ten: 'Nguyễn Phương Thảo',
      sdt: '09xx xxx 716',
      nhuCau: 'Căn hộ 80 m² tại Hà Đông, 2 phòng ngủ, đã đóng trần. Muốn hạn chế tháo trần.',
      lich: '09:00 · Thứ Hai 21/12',
      the: [ [ '#KhiTuoi', 'qt' ], [ '#DaDongTran', 'qt' ], [ 'Đã cho SĐT', 'ht' ] ],
      sale: { av: 'KM', ten: 'Anh Minh · Kỹ thuật', sub: 'Phụ trách khu vực Hà Đông' },
      ok: 'Minh đã nhận khách · gọi xác nhận khảo sát'
    },
    capi: {
      tieuDe: 'Gửi khách tiềm năng cho Facebook',
      event: 'Lead',
      nhan: 'SỰ KIỆN KHÁCH TIỀM NĂNG',
      giaTri: 'Có SĐT',
      pk: 'Lead · khách để lại SĐT',
      dong: [
        [ 'Khách', 'Nguyễn Phương Thảo · đã để lại SĐT' ],
        [ 'Nguồn khách', 'Quảng cáo khí tươi căn hộ → Messenger' ],
        [ 'Nhu cầu', 'Cấp khí tươi cho hai phòng ngủ' ],
        [ 'Event ID', 'LP2012-LEAD' ]
      ],
      ok: 'Facebook đã nhận sự kiện Lead',
      khong: 'Khách mới đề nghị khảo sát, chưa ký hợp đồng'
    }
  }
};
