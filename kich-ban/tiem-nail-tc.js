// Tiệm nail · Dữ liệu minh họa, ảnh Unsplash. Lễ tân xác nhận lịch sau khi kiểm tra thợ.
window.KICH_BAN = {
  logo: 'https://preny.ai/images/logo.svg',
  shop: { name: 'Nail Mây Hồng', initials: 'MH' },
  headline: { pre: 'Preny AI cho tiệm nail', em: 'Từ hỏi mẫu đến hẹn giờ làm móng' },
  sub: 'Sơn gel hồng sữa trên móng thật',
  cta: 'Dùng thử miễn phí tại **preny.ai**',
  images: {
    hong: 'assets/img/u/1610992015732-2449b76344bc_800x800.jpg',
    tho: 'assets/img/u/1632345031435-8727f6897d53_800x800.jpg',
    do: 'assets/img/u/1519014816548-bf5fe059798b_800x800.jpg',
    nhu: 'assets/img/u/1607779097040-26e80aa78e66_800x800.jpg',
    den: 'assets/img/u/1604654894610-df63bc536371_800x800.jpg',
    ombre: 'assets/img/u/1604902396830-aca29e19b067_800x800.jpg'
  },
  deck: {
    dashboard: [
      { ten: 'Sơn gel tay · Minh họa', den: '14/12/2026', khach: 29, tyLe: 0.55 },
      { ten: 'Nail dự tiệc · Minh họa', den: '14/12/2026', khach: 21, tyLe: 0.52 },
      { ten: 'Chăm sóc móng · Minh họa', den: '14/12/2026', khach: 18, tyLe: 0.47 }
    ],
    chatbot: {
      y: [
        [ 'Trả lời ngay cả ngoài giờ', 'Khách hỏi mẫu nào, gửi đúng mẫu đó' ],
        [ 'Báo rõ chi phí', 'Phân biệt sơn mới và tháo gel cũ' ],
        [ 'Lấy SĐT và giờ mong muốn', 'Lễ tân kiểm tra lịch thợ rồi xác nhận' ],
        [ 'Xem mẫu khách gửi', 'Đối chiếu ảnh với mẫu của tiệm' ]
      ],
      chat: [
        {
          ref: {
            img: 'assets/img/u/1610992015732-2449b76344bc_800x800.jpg',
            ten: 'Sơn gel hồng sữa trên móng thật'
          }
        },
        { kh: 'Móng chị ngắn, làm màu này bao nhiêu em?' },
        { ai: 'Dạ mẫu hồng sữa **180.000đ** cho hai bàn tay ạ. Chị có cần tháo gel cũ không ạ?' },
        { kh: 'Có em. 6 rưỡi tối thứ Hai chị ghé được không?' },
        {
          ai: 'Dạ tháo gel thường thêm **30.000đ**, gói tháo và sơn lại là **210.000đ** ạ. Chị cho em xin tên và SĐT để lễ tân kiểm tra lịch thợ rồi gọi xác nhận nhé.'
        },
        { kh: 'Chị Thảo, 09xx xxx 716 nhé.' },
        { ai: 'Em chuyển lễ tân kiểm tra **18h30 thứ Hai 21/12** cho chị nhé.' },
        { don: true },
        { ok: true }
      ],
      lead: {
        ten: 'Chị Thảo',
        sdt: '09xx xxx 716',
        nhuCau: 'Móng ngắn, giữ độ dài, tháo gel cũ và sơn hồng sữa',
        the: [ [ '#SonGel', 'qt' ], [ '#ThaoGel', 'qt' ], [ 'Đã cho SĐT', 'ht' ] ],
        lichNhan: 'Giờ khách đề nghị',
        lich: [ 'Tháo gel và sơn hồng sữa', '18:30 · Thứ Hai 21/12' ],
        sale: 'Chị Vy · Lễ tân',
        nut: 'Chuyển lễ tân',
        xong: 'Đã chuyển chị Vy',
        okTieuDe: 'Đã gửi yêu cầu đặt lịch'
      },
      anh: {
        img: 'assets/img/u/1610992015732-2449b76344bc_800x800.jpg',
        nhan: 'Khách gửi ảnh mẫu muốn làm',
        kh: 'Chị muốn kiểu hồng nhẹ như hình, không nối móng nhé.',
        ai: 'Dạ đây là mẫu **hồng sữa**. Tiệm sơn trên móng thật, **180.000đ** hai tay ạ. Chị muốn ghé hôm nào?',
        pill: 'Đối chiếu ảnh với bảng mẫu của tiệm'
      }
    },
    afterSale: {
      y1: 'Gửi bộ mẫu để khách lưu cho lần tới',
      y2: 'Mời khách chọn màu mới và giờ ghé tiệm',
      gio: 'Lễ tân vừa ghi nhận thanh toán tại tiệm',
      don: {
        ma: '#MH2112',
        phi: 'đã gồm tháo gel',
        sp: [ { ten: 'Tháo gel và sơn hồng sữa', sl: 1, dv: 'lần', gia: 210000 } ]
      },
      loi: 'Chị Thảo ơi, màu hồng sữa lên tay chị vừa ý không ạ? Em gửi vài mẫu để chị lưu cho lần sau nhé.',
      sp: [
        { img: 'assets/img/u/1610992015732-2449b76344bc_800x800.jpg', ten: 'Hồng sữa', gia: 180000 },
        { img: 'assets/img/u/1607779097040-26e80aa78e66_800x800.jpg', ten: 'Nhũ tím pastel', gia: 230000 },
        { img: 'assets/img/u/1519014816548-bf5fe059798b_800x800.jpg', ten: 'Đỏ vẽ tim', gia: 250000 },
        { img: 'assets/img/u/1604654894610-df63bc536371_800x800.jpg', ten: 'Đen ánh đồng', gia: 260000 },
        { img: 'assets/img/u/1604902396830-aca29e19b067_800x800.jpg', ten: 'Hồng chuyển sắc', gia: 240000 }
      ],
      khach: 'Lần tới chị muốn thử nhũ tím, gửi chị ảnh nhé.',
      pill: 'Khách chọn mẫu cho lần ghé sau',
      fmm: {
        chao: 'Chị Thảo xem bộ nhũ tím mới về nhé. Chị thích nhấn một ngón hay cả bộ ạ?',
        img: 'assets/img/u/1607779097040-26e80aa78e66_800x800.jpg',
        nhan: 'MẪU MỚI',
        ten: 'Nhũ tím pastel',
        mo: 'Sơn gel hai tay từ 230.000đ.',
        nut: 'Xem bảng màu'
      },
      zbs: {
        ten: 'Chị Thảo muốn đổi màu móng?',
        mo: 'Tiệm gửi chị thông tin mẫu nhũ tím chị đã hỏi.',
        dong: [ [ 'Mẫu', 'Nhũ tím pastel' ], [ 'Giá hai tay', '230.000đ' ], [ 'Tháo gel thường', '30.000đ' ] ],
        nut: 'Gửi giờ muốn ghé'
      }
    },
    tieuDe6: 'Từ một tin hỏi mẫu đến<br><span class="grad">lịch hẹn tại tiệm nail</span>',
    tinhNang: [
      [ 'AI tư vấn mẫu và giá', 'Xin SĐT và giờ khách muốn ghé' ],
      [ 'Bám đuổi theo nhu cầu', 'Gửi mẫu móng ngắn, phí tháo gel' ],
      [ 'Chăm sóc sau khi làm nail', 'Hỏi thăm bộ móng, nhận phản hồi' ],
      [ 'Remarketing qua FMM và ZBS', 'Gửi bảng màu và bộ sưu tập mới' ],
      [ 'Gửi Lead qua Meta CAPI', 'Ghi nhận khách đã để lại SĐT' ]
    ],
    chotDon: {
      nganh: 'tiệm nail',
      nguoi: 'Lễ tân và thợ nail',
      chotLa: 'AI lấy SĐT và giờ hẹn mong muốn',
      buoc: [
        {
          t: 'Quảng cáo mẫu nail',
          d: 'Thu hút khách thích màu nhẹ',
          icon: 'megaphone',
          own: 'Tiệm chạy quảng cáo',
          mock: 'ad',
          img: 'assets/img/u/1610992015732-2449b76344bc_800x800.jpg',
          text: 'Sơn gel hồng sữa trên móng thật',
          btn: 'Gửi tin nhắn'
        },
        {
          t: 'Khách hỏi giá',
          d: 'Hỏi thêm nhu cầu tháo gel',
          icon: 'chat',
          ai: true,
          mock: 'chat',
          msgs: [ [ 'kh', 'Mẫu này bao nhiêu em?' ], [ 'ai', 'Dạ 180.000đ hai tay. Chị cần tháo gel cũ không ạ?' ] ]
        },
        {
          t: 'Xin thông tin',
          d: 'Ghi nhận giờ khách muốn tới',
          icon: 'phone',
          ai: true,
          chot: true,
          mock: 'form',
          fields: [ 'Thảo · 18h30 ngày 21/12', '09xx xxx 716' ],
          ok: 'Chờ tiệm xác nhận'
        },
        {
          t: 'Lễ tân gọi lại',
          d: 'Kiểm tra lịch thợ, chốt giờ',
          icon: 'call',
          mock: 'lich',
          ten: 'Chị Vy · Lễ tân',
          gio: '18:30 · Thứ Hai 21/12',
          ok: 'Tiệm đã xác nhận'
        },
        {
          t: 'Tới tiệm',
          d: 'Thử màu trên một móng',
          icon: 'users',
          mock: 'img',
          img: 'assets/img/u/1632345031435-8727f6897d53_800x800.jpg',
          cap: 'Thợ xác nhận màu và dáng móng'
        },
        {
          t: 'Làm móng',
          d: 'Tháo gel, sơn mới, thanh toán',
          icon: 'check',
          mock: 'img',
          img: 'assets/img/u/1610992015732-2449b76344bc_800x800.jpg',
          cap: 'Khách chọn hồng sữa · 210.000đ'
        }
      ],
      vong: { t: 'Chăm sóc sau khi làm móng', d: 'Hỏi thăm bộ móng, gửi mẫu mới và mời khách chọn giờ cho lần sau' }
    },
    bamDuoi: {
      nhan: 'Vì sao bám đuổi của Preny đặc biệt',
      shopB: 'Tiệm B',
      cmpSai: [
        'Khách im → hỏi “Chị còn quan tâm không?”',
        'Không nhắc tới dáng móng hay phí tháo gel',
        'Khách vẫn chưa biết tổng chi phí'
      ],
      cmpDung: [
        'Thẻ <b>#SonGel</b> → gửi mẫu hồng sữa trên móng ngắn',
        'Thẻ <b>#ThaoGel</b> → báo trọn gói tháo và sơn lại',
        'Khách chọn giờ, lễ tân kiểm tra lịch thợ'
      ],
      hoi: 'Mẫu này bao nhiêu em?',
      traLoiThuong: '180.000đ chị nhé.',
      nhacChung: 'Chị còn quan tâm không ạ?',
      refImg: 'assets/img/u/1610992015732-2449b76344bc_800x800.jpg',
      refTen: 'Sơn gel hồng sữa trên móng thật',
      vd1: {
        ten: 'Khách phân vân về dáng móng',
        kh: 'Móng chị ngắn, có cần nối không?',
        ai: 'Dạ mẫu này sơn trên móng thật được ạ.',
        tag: '🏷 #SonGel',
        tagNote: 'khách hỏi mẫu rồi im',
        nhac: 'Em gửi chị <b>ảnh hồng sữa trên móng ngắn</b> nhé. Thợ có thể giữ nguyên độ dài cho chị.',
        dung: 'Gửi đúng dáng móng khách quan tâm',
        khach: 'Ừ, chị thích ngắn thế này.'
      },
      vd2: {
        ten: 'Khách im sau khi hỏi phí tháo gel',
        kh: 'Có tính thêm phí tháo gel không?',
        ai: 'Dạ tháo gel thường thêm 30.000đ ạ.',
        tag: '🏷 #ThaoGel',
        tagNote: 'khách im sau báo giá',
        nhac: 'Chị ơi, gói <b>210.000đ đã gồm tháo gel thường và sơn hồng sữa</b> cả hai tay. Chị định ghé lúc nào ạ?',
        dung: 'Báo rõ giá trọn gói trước khi xin lịch',
        khach: 'Thứ Hai 6 rưỡi tối còn chỗ không em?'
      }
    },
    binhLuan: {
      post: '<b>Hồng sữa trên móng ngắn</b> · Sơn gel hai tay 180.000đ',
      img: 'assets/img/u/1610992015732-2449b76344bc_800x800.jpg',
      kav: 'MA',
      kten: 'Mai Anh',
      hoi: 'Móng ngắn làm được không tiệm?',
      traLoi: 'Mình check ib shop nha',
      act2: 'Gửi ảnh mẫu và giá qua inbox',
      nhan: 'Dạ mẫu này sơn trên móng thật được ạ. Giá hai tay <b>180.000đ</b>. Chị cần tháo gel cũ không ạ?',
      sp: {
        ten: 'Sơn gel hồng sữa trên móng thật',
        gia: '180.000đ',
        img: 'assets/img/u/1610992015732-2449b76344bc_800x800.jpg'
      },
      khach: 'Có nhé, chị muốn ghé sau giờ làm.'
    },
    duLieu: {
      shopA: 'Tiệm A',
      sai: [ 'Chưa kiểm tra lịch thợ', 'Tự hứa còn chỗ lúc 18h30', 'Khách tới phải chờ' ],
      dung: [ 'Ghi nhận khung giờ mong muốn', 'Chuyển yêu cầu cho lễ tân', 'Lễ tân kiểm tra rồi gọi xác nhận' ],
      hoi: '18h30 thứ Hai chị tới làm ngay được không?',
      aiSai: 'Dạ <b>chắc chắn có thợ trống</b> chị cứ tới ạ!',
      thucTe: '⚠ Cả hai thợ đều đã có khách lúc 18h30.',
      gian: 'Chị tới rồi mà phải đợi tới 19h à em?',
      cho: 'Chị cho em xin SĐT để lễ tân kiểm tra giờ trống rồi gọi lại nhé.',
      nv: 'Vy · Lễ tân',
      nvTraLoi: 'Em vừa kiểm tra, 18h30 đã kín. Chị ghé lúc 19h hoặc 18h30 tối mai được không ạ?'
    },
    tags: {
      rows: [
        {
          ten: 'Nguyễn Phương Thảo',
          av: 'PT',
          kenh: 'fb',
          msg: '18h30 thứ Hai còn chỗ không em?',
          gio: '14:47',
          tags: [ [ 'FB Ads · Hồng sữa', 'ng' ], [ '#SonGel', 'qt' ], [ '#ThaoGel', 'qt' ], [ 'Đã cho SĐT', 'ht' ] ]
        },
        {
          ten: 'Trần Mai',
          av: 'TM',
          kenh: 'fb',
          msg: 'Có màu nhũ tím không ạ?',
          gio: '10:12',
          tags: [ [ '#NhuTim', 'qt' ], [ 'Đã gọi', 'sa' ] ]
        },
        {
          ten: 'Lê Khánh Linh',
          av: 'KL',
          kenh: 'tiktok',
          msg: 'Sơn gel chân giá sao em?',
          gio: '16:30',
          tags: [ [ '#GelChan', 'qt' ], [ 'Đã cho SĐT', 'ht' ] ]
        },
        {
          ten: 'Phạm Thu Hà',
          av: 'TH',
          kenh: 'zalo',
          msg: 'Chị cần tháo gel cũ nhé',
          gio: '09:05',
          tags: [ [ '#ThaoGel', 'qt' ], [ 'Đang bám đuổi', 'ht' ] ]
        },
        {
          ten: 'Võ Ngọc Hân',
          av: 'NH',
          kenh: 'zalo',
          msg: 'Cho chị xem mẫu vẽ tim',
          gio: 'Hôm qua',
          tags: [ [ '#VeTim', 'qt' ], [ 'Đã đến tiệm', 'ht' ] ]
        }
      ],
      chanDung: {
        ten: 'Nguyễn Phương Thảo',
        av: 'PT',
        kenh: 'fb',
        sub: 'Messenger · 09xx xxx 716',
        nhom: [
          [ 'Nguồn', [ [ 'Quảng cáo hồng sữa', 'ng' ] ] ],
          [ 'Quan tâm', [ [ '#SonGel', 'qt' ], [ '#ThaoGel', 'qt' ] ] ],
          [ 'Hành trình', [ [ 'Nhắn 15/12', 'ht' ], [ 'Cho SĐT 20/12', 'ht' ] ] ],
          [ 'Lễ tân', [ [ 'Vy đã gọi xác nhận', 'sa' ] ] ],
          [ 'Lịch hẹn', [ [ '18h30 ngày 21/12', 'ht' ] ] ]
        ],
        ghiChu: 'Móng ngắn, giữ độ dài, tháo gel cũ và sơn hồng sữa. Khách muốn ghé sau giờ làm. Vy xác nhận 18h30 thứ Hai 21/12.'
      }
    },
    chotLai: [
      [ 'KHÁCH HÀNG', [ 'Quảng cáo', 'Bình luận', 'Khách gửi ảnh mẫu' ] ],
      [ 'AI CHATBOT', [ 'Gửi ảnh và báo giá', 'Hỏi nhu cầu tháo gel', 'Xin SĐT và giờ muốn ghé' ] ],
      [ 'BÁM ĐUỔI', [ '5 tin về mẫu móng ngắn, trải nghiệm, giá và cách đặt lịch' ] ],
      [ 'TỚI TIỆM', [ 'Lễ tân gọi chốt giờ', 'Thợ thử màu, làm móng' ] ],
      [ 'QUAY LẠI', [ 'Hỏi thăm sau khi làm', 'Gửi mẫu mới qua Facebook và Zalo' ] ]
    ]
  }
};
