/* Kịch bản: SƠN CHỐNG THẤM (khoảng 10 mã sản phẩm, có fanpage chạy quảng cáo) — BẢN TRÌNH CHIẾU, nhóm THƯƠNG MẠI ĐIỆN TỬ.
   Làm 10/12/2026 theo đồng nghiệp: "kinh doanh sơn chống thấm tầm 10 mã sản phẩm, có page FB chạy quảng cáo, TMĐT".
   Không có link trang, nên sản phẩm, giá là minh họa theo mặt bằng sơn chống thấm bán online:
   mã chính là sơn chống thấm sân thượng gốc PU thùng 5kg, 1 thùng 520K / 2 thùng 990K, miễn phí ship, tặng bộ con lăn,
   các mã khác: sơn chống thấm tường ngoài, keo chống thấm trong suốt, sơn lót chống kiềm, chống thấm nhà vệ sinh, con lăn, cọ quét…
   Từ 23/11/2026 bỏ demo chat vào thẳng (&demo): file chỉ có phần deck cho Bài 1 (slide).
   Mạch ngắn trên slide: anh Tuấn hỏi giá, sơn lên nền gạch cũ được không → AI báo 2 mức giá, hỏi lấy mấy thùng → khách lấy 2 thùng 990.000đ
     → xin SĐT + địa chỉ → lên đơn → chăm sóc sau bán: keo trong suốt, sơn tường ngoài, con lăn.
   Theo quy tắc 25/11/2026: AI chỉ báo giá, gửi ảnh, hỏi số lượng, xin SĐT + địa chỉ; không check khách cũ/mới, không tự tính số lượng
   (khách hỏi diện tích thì AI không tự tính số thùng).
   Tên shop (Sơn Chống Thấm An Gia), khách, SĐT, địa chỉ: dữ liệu minh họa. Ảnh: Unsplash, ảnh thật, đã bỏ ảnh có chữ, nhãn hãng. */
(function () {
  const L = id => 'assets/img/u/' + id + '_800x800.jpg';
  const IMG = {
    'thung': '1671538131768-15af1e3de10b',      // 2 thùng sơn trắng không nhãn (ảnh quảng cáo)
    'lon-bac': '1629397545188-cf2da30db99b',    // lon sơn bạc trơn
    'son-trang': '1621685682093-3b8016dcb57d',  // lon sơn trắng mở nắp, cọ quét
    'khay-lan': '1652829069968-4ded3e30f411',   // khay sơn + con lăn
    'co-quet': '1652829069839-f77dd553dee5',    // cọ quét dính sơn trắng
    'lan-tuong': '1693985120993-e9b203ce7631',  // con lăn sơn tường trắng
    'phun-san': '1674485169641-bcb2bf6f1df9',   // thợ phun chống thấm sân thượng
    'phun-san-2': '1674485117944-08d58861b2ba', // thợ phun chống thấm sân thượng, núi phía sau
    'giot-nuoc': '1604073337682-49380351f3ad',  // giọt nước đọng trên bề mặt
    'giot-xanh': '1697206863113-556e71b9f955',  // giọt nước trên bề mặt xanh
    'giot-vai': '1585564737783-8ae50757c246',   // giọt nước không thấm trên vải
    'giot-gach': '1767607657840-638e329506b8',  // giọt nước li ti
    'tran-tham': '1770385589589-30cbe109a6dd',  // trần bị thấm loang quanh đèn
    'tuong-nut': '1669027108349-a9bea2bec1d5',  // tường nứt, bong sơn
    'mua-mai': '1669295359711-6c0c464ce3e8',    // mưa chảy từ mái tôn
    'san-uot': '1593981211728-41e4e796ec96',    // sân thượng ướt mưa
    'san-thuong': '1613891186868-eebda780cc8a', // sân thượng lát gạch, cây xanh
    'lan-tuong-2': '1789841417999-67a24a247c90',// người lăn sơn tường
    'khay': '1652829069862-87874e119527',       // con lăn trong khay sơn trắng
    'lan-trang': '1516962080544-eac695c93791',  // con lăn trắng
    'bon-tam': '1580398562556-d33329a0f29b',    // gạch ốp nhà tắm
    'mai-ngoi': '1563174499-c1a4e1aa55ee',      // mưa trên mái ngói
  };

  window.KICH_BAN = {
    logo: 'https://preny.ai/images/logo.svg',
    shop: { name: 'Sơn Chống Thấm An Gia', initials: 'AG' },
    headline: { pre: 'Hệ thống AI chatbot giúp tăng trung bình', em: '60% tỷ lệ chốt đơn' },
    sub: 'Khách bấm quảng cáo hỏi giá sơn chống thấm: AI trả lời ngay, gửi ảnh, chốt đơn, bám đuổi, lên đơn và chăm sóc khách.',
    cta: 'Dùng thử miễn phí tại **preny.ai**\nHotline **0389 647 778**',

    images: Object.fromEntries(Object.entries(IMG).map(([k, id]) => [k, L(id)])),

    deck: {
      demoDoc: {
        khach: 'Tuấn',
        sanPham: 'Sơn chống thấm sân thượng gốc PU 5kg',
        binhLuan: 'Thùng này giá sao shop?',
        post: {
          tieuDe: 'SƠN CHỐNG THẤM SÂN THƯỢNG GỐC PU 💧',
          dong: ['1 thùng 5kg 520K · 2 thùng 990K', 'Quét thẳng lên nền gạch, bê tông cũ', 'Tặng bộ con lăn, bảo hành chống thấm 5 năm', 'Miễn phí ship toàn quốc'],
          anh: ['thung', 'phun-san', 'giot-nuoc', 'khay-lan'],
        },
      },
      dashboard: [
        { ten: 'Sơn chống thấm <span class="grad">sân thượng</span>', den: '19/08/2026', khach: 46, tyLe: 0.6 },
        { ten: 'Keo chống thấm <span class="grad">trong suốt</span>', den: '23/09/2026', khach: 29, tyLe: 0.57 },
        { ten: 'Sơn chống thấm <span class="grad">tường ngoài</span>', den: '28/10/2026', khach: 21, tyLe: 0.55 },
      ],
      chatbot: {
        chat: [
          { ref: { img: L(IMG['thung']), ten: 'Sơn chống thấm sân thượng gốc PU 5kg' } },
          { kh: 'Thùng này giá sao shop? sơn lên gạch cũ đc ko' },
          { ai: 'Dạ sơn chống thấm sân thượng gốc PU thùng 5kg: **1 thùng 520.000đ**, **2 thùng 990.000đ**, miễn phí ship, tặng bộ con lăn ạ. Sơn **quét thẳng lên nền gạch, bê tông cũ** được, nền sạch và khô là được ạ. Anh lấy **mấy thùng** ạ?', meta: '⚡ Preny AI trả lời sau 2 giây' },
          { kh: 'lấy 2 thùng' },
          { ai: 'Dạ em ghi **2 thùng sơn chống thấm sân thượng**, **990.000đ**, miễn phí ship ạ. Anh gửi em SĐT, địa chỉ để em lên đơn nha.' },
          { kh: 'Tuấn, 0912 468 205, 18 Lê Lợi, P. Hạc Thành, Thanh Hóa' },
          { ai: 'Dạ em lên đơn, gửi hàng cho anh trong hôm nay ạ 💧' },
          { don: true },
          { ok: true },
        ],
        don: {
          ten: 'Tuấn', sdt: '0912 468 205', diaChi: '18 Lê Lợi, P. Hạc Thành, Thanh Hóa', ma: '#AG26140', phi: 'miễn phí',
          sp: [{ img: L(IMG['thung']), ten: 'Sơn chống thấm sân thượng PU 5kg · 2 thùng', sl: 1, dv: 'combo', gia: 990000 }],
        },
        anh: {
          img: L(IMG['tran-tham']),
          kh: 'Trần nhà a bị loang như này thì dùng loại nào e?',
          ai: 'Dạ vết loang trên trần thường do nước thấm từ sân thượng, mái phía trên xuống ạ. Bên em có **sơn chống thấm sân thượng gốc PU, 520.000đ/thùng 5kg**, quét ở mặt sân thượng phía trên ạ. Anh lấy mấy thùng ạ?',
        },
      },
      afterSale: {
        loi: 'Cảm ơn anh Tuấn đã chọn Sơn Chống Thấm An Gia 💧 Khách bên em hay lấy kèm mấy món này ạ:',
        sp: [
          { img: L(IMG['giot-gach']), ten: 'Keo chống thấm trong suốt 1 lít', gia: 220000 },
          { img: L(IMG['lan-tuong']), ten: 'Sơn chống thấm tường ngoài 5kg', gia: 450000 },
          { img: L(IMG['lon-bac']), ten: 'Sơn lót chống kiềm 4 lít', gia: 320000 },
          { img: L(IMG['khay-lan']), ten: 'Bộ con lăn + khay sơn', gia: 90000 },
          { img: L(IMG['bon-tam']), ten: 'Chống thấm nhà vệ sinh 4kg', gia: 350000, cu: 390000 },
        ],
        khach: 'Lấy thêm a 1 keo trong suốt nha e',
        pill: '🛍 Khách lấy thêm ngay: đơn tăng từ 990.000đ lên 1.210.000đ',
        fmm: {
          chao: 'Chào anh Tuấn 👋 Mùa mưa sắp tới, An Gia có sơn chống thấm tường ngoài cho mặt tường hướng mưa, em gửi anh xem trước nha!',
          img: L(IMG['lan-tuong']), nhan: 'TRƯỚC MÙA MƯA',
          ten: 'Sơn chống thấm tường ngoài', mo: 'Khách cũ đặt trước giảm 10%.', nut: 'Xem sản phẩm',
        },
        zbs: {
          ten: 'Tặng anh Tuấn voucher 50.000đ',
          mo: 'Cảm ơn anh đã mua sơn chống thấm tại An Gia. Gửi anh ưu đãi cho lần mua tiếp theo:',
          dong: [['Mã voucher', '**ANGIA50**'], ['Ưu đãi', 'Giảm 50.000đ đơn từ 400.000đ'], ['Hạn dùng', '31/01/2027']],
          nut: 'Dùng voucher ngay',
        },
      },
      bamDuoi: {
        cmpDung: ['Khách nhắn xong im → nhắc đúng loại sơn khách đã hỏi (thẻ <b>#SanThuong</b> từ quảng cáo)',
                  'Báo giá xong im → bám đuổi theo giá: miễn phí ship, tặng con lăn, bảo hành 5 năm (thẻ <b>#HoiGia</b>)',
                  'Đúng nhu cầu, đúng lý do im → khách quay lại đặt hàng'],
        hoi: 'Thùng này giá sao shop?',
        traLoiThuong: 'Dạ 520.000đ ạ.',
        refImg: L(IMG['thung']), refTen: 'Sơn chống thấm sân thượng gốc PU 5kg',
        vd1: {
          kh: 'Sơn này có phải cạo hết gạch cũ ko e?',
          ai: 'Dạ không cần cạo gạch ạ, anh vệ sinh sạch, để nền khô rồi quét 2 lớp là được. Anh lấy mấy thùng ạ?',
          tag: '🏷 #SanThuong', tagNote: 'thẻ từ quảng cáo · khách im 1 ngày',
          nhac: 'Anh ơi, em gửi anh <b>ảnh thật sân thượng khách vừa quét</b> bằng đúng loại sơn này tuần rồi ạ 💧',
          dung: '🎯 Theo thẻ #SanThuong: nhắc đúng loại sơn khách hỏi',
          khach: 'Lấy a 2 thùng nha e',
        },
        vd2: {
          kh: '2 thùng bao nhiêu vậy shop?',
          ai: 'Dạ 2 thùng <b>990.000đ</b>, miễn phí ship ạ.',
          tag: '🏷 #HoiGia', tagNote: 'báo giá xong khách im 1 ngày',
          nhac: 'Anh ơi, 2 thùng anh hỏi hôm qua, bên em <b>tặng bộ con lăn</b>, <b>bảo hành chống thấm 5 năm</b> ạ. Em lên đơn cho anh nha?',
          dung: '🎯 Theo thẻ #HoiGia: bám đuổi theo giá, đúng lý do khách im',
          khach: 'Ok lên đơn cho a 2 thùng nha e',
        },
      },
      binhLuan: {
        post: '<b>Sơn chống thấm sân thượng gốc PU 5kg</b> · 1 thùng 520K, 2 thùng 990K, miễn phí ship, tặng con lăn 💧',
        img: L(IMG['phun-san-2']),
        kav: 'MH', kten: 'Minh Hằng', hoi: 'Ban công lát gạch bị thấm qua ron thì dùng loại nào shop?',
        traLoi: 'Dạ chào chị Hằng! Shop vừa nhắn tin gửi mẫu cho chị, chị xem tin nhắn nhé 💬',
        act2: 'Nhắn tin riêng gửi keo trong suốt',
        nhan: 'Chào chị Hằng! Ban công lát gạch bên em có <b>keo chống thấm trong suốt</b>, quét lên mặt gạch không cần đục, <b>220.000đ/1 lít</b> ạ. Chị muốn lấy mấy lít ạ?',
        sp: { ten: 'Keo chống thấm trong suốt 1 lít', gia: '220.000đ', img: L(IMG['giot-gach']) },
        khach: 'Lấy c 2 lít nha',
      },
      duLieu: {
        sai: ['Không có dữ liệu thì tự suy đoán', 'Hứa sai: quét 1 lớp là chống thấm vĩnh viễn', 'Sân thượng thấm lại, shop mất uy tín'],
        hoi: 'Quét 1 lớp là hết thấm luôn đúng ko e?',
        aiSai: 'Dạ <b>1 lớp là chống thấm vĩnh viễn</b> luôn anh 💪',
        thucTe: '⚠ Thực tế: cần quét 2 lớp trên nền khô, bảo hành chống thấm 5 năm',
        gian: 'Mới mưa to đã thấm lại xuống trần! Sao em bảo 1 lớp là vĩnh viễn? 😠',
        cho: 'Dạ anh chờ em một chút để em kiểm tra chính xác cho anh nhé!',
        nv: 'Nhân viên Hoa · người thật',
        nvTraLoi: 'Dạ em xin lỗi anh ạ. Sơn cần quét đủ 2 lớp, mỗi lớp cách nhau 4–6 tiếng mới kín. Em gửi tặng anh 1 thùng 5kg để quét thêm lớp 2 và cử kỹ thuật gọi hướng dẫn anh, mong anh thông cảm cho em nhé!',
      },
    },
  };
})();
