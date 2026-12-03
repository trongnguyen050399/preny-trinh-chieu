/* Kịch bản: BÁNH SU KEM GIAO TẬN NƠI — BẢN TRÌNH CHIẾU, nhóm THƯƠNG MẠI ĐIỆN TỬ.
   Làm 03/12/2026 theo yêu cầu đồng nghiệp "thêm kịch bản bánh kem, có thể chia ra trường hợp, đặt ship giao đi, xin sđt và địa chỉ"
   (tiệm bánh su kem Singapore ở TP.HCM: bán hộp 3 / 6 / 12 cái, tháp su kem sinh nhật từ 25 cái).
   Từ 23/11/2026 bỏ demo chat vào thẳng (&demo): file chỉ có phần deck cho Bài 1 (slide), không viết steps/features.
   2 trường hợp:
     1) Đặt hộp su kem ship giao đi (mạch chính, khớp Bài 2 demo/bai2/kich-ban-banh-su-kem-tc.js): chị My hỏi hộp 12 cái ship Q7
        → AI báo giá hộp 6 / hộp 12 + phí ship, hỏi vị → khách hỏi bánh để được bao lâu → AI nói đúng cách bảo quản
        → hộp mix 3 vị, AI hỏi mấy hộp → 2 hộp → xin SĐT + địa chỉ → lên đơn.
     2) Tháp su kem sinh nhật (slide "Bình luận" và ví dụ bám đuổi #HoiGia): anh Bảo hỏi tháp 40 cái → AI báo giá theo cái, hỏi ngày giờ giao.
   Theo quy tắc 25/11/2026: AI chỉ báo giá, gửi ảnh, hỏi vị, hỏi số lượng, xin SĐT + địa chỉ; không check khách cũ/mới, không tự tính số bánh cho khách.
   Slide "AI không trả lời bừa" lấy đúng ca AI sai hứa "để ngoài 2 ngày vẫn ngon, không cần tủ lạnh".
   Tên shop (Su Kem Bông Mây), mã, giá, khách, SĐT, địa chỉ: dữ liệu minh họa. Ảnh: Unsplash, ảnh thật, không nhãn hiệu; dùng đường dẫn trong máy. */
(function () {
  const L = id => 'assets/img/u/' + id + '_800x800.jpg';
  const IMG = {
    'quang-cao': '1791968858286-9582a3d1556d',  // su kem trên khay gỗ (ảnh quảng cáo)
    'me-banh': '1719637953713-c7230b621487',    // mẻ vỏ su vừa nướng trên vỉ
    'can-canh': '1786918467116-045c0f772b1f',   // cận cảnh su kem
    'vani': '1653941614335-6ff2e9cd459d',       // su kem nhân vani
    'socola': '1606163050754-05a6a7530815',     // su kem phủ socola
    'cat-doi': '1566760376180-761e3e2c6c98',    // su kem cắt đôi thấy nhân
    'lam-banh': '1625489461079-bcfdfe726d51',   // thợ bánh bơm kem
    'thap-su': '1786918466306-74a80ea8f3ab',    // tháp su kem trên đế bạc
    'thap-su-2': '1786918466787-9b2b740ee6d9',  // tháp su kem tiệc
    'eclair': '1582217308209-2207886c55bd',     // eclair socola
    'su-dau': '1617026061250-62b474264442',     // su kem dâu tây
    'tra-xanh': '1783141101164-595ee59bbb25',   // su kem nhân trà xanh
    'tart-trung': '1591107576521-87091dc07797', // bánh tart trứng
    'cuon': '1694449052833-57aebb388474',       // bông lan cuộn kem
    'hop': '1622071726728-c32575ae96a3',        // hộp giấy đựng su kem nhiều vị
    'tiec': '1621857524725-fdfeae3465dc',       // bàn tiệc bánh ngọt
    'noel': '1606589121315-122f5983c394',       // bánh Noel
  };

  window.KICH_BAN = {
    logo: 'https://preny.ai/images/logo.svg',
    shop: { name: 'Su Kem Bông Mây', initials: 'BM' },
    headline: { pre: 'Hệ thống AI chatbot giúp tăng trung bình', em: '55% tỷ lệ chốt đơn' },
    sub: 'Tự động hóa toàn bộ quy trình chốt đơn, bám đuổi, lên đơn và chăm sóc khách để tăng hiệu quả bán hàng.',
    cta: 'Dùng thử miễn phí tại **preny.ai**\nHotline **0389 647 778**',

    images: Object.fromEntries(Object.entries(IMG).map(([k, id]) => [k, L(id)])),

    deck: {
      demoDoc: {
        khach: 'My',
        sanPham: 'Su kem Singapore',
        binhLuan: 'Hộp 12 cái ship Q7 đc ko shop?',
        post: {
          tieuDe: 'SU KEM SINGAPORE, NHÂN KEM TƯƠI 🧁',
          dong: ['Vỏ giòn, kem không ngấy, làm mới mỗi sáng', 'Vani, socola, trà xanh', 'Hộp 6 cái 58K, hộp 12 cái 115K', 'Giao nhanh nội thành TP.HCM'],
          anh: ['quang-cao', 'vani', 'socola', 'tra-xanh'],
        },
      },
      dashboard: [
        { ten: 'Su kem <span class="grad">hộp 12 cái</span>', den: '15/06/2026', khach: 46, tyLe: 0.56 },
        { ten: 'Tháp su <span class="grad">sinh nhật</span>', den: '20/07/2026', khach: 31, tyLe: 0.52 },
        { ten: 'Su kem <span class="grad">trà xanh</span>', den: '25/08/2026', khach: 27, tyLe: 0.58 },
      ],
      chatbot: {
        chat: [
          { ref: { img: L(IMG['quang-cao']), ten: 'Su kem Singapore' } },
          { kh: 'Hộp 12 cái ship Q7 đc ko shop?' },
          { ai: 'Dạ hộp **12 cái 115.000đ**, ship Q7 được chị nha, phí ship **25.000đ**. Chị muốn lấy **vị nào** ạ: vani, socola, trà xanh hay mix 3 vị?', meta: '⚡ Preny AI trả lời sau 2 giây' },
          { kh: 'mix 3 vị, giao chiều mai đc ko e' },
          { ai: 'Dạ hộp mix 3 vị **125.000đ/hộp**, em làm mẻ sáng mai, giao **14h** kèm túi giữ lạnh ạ. Chị lấy **mấy hộp** ạ?' },
          { kh: '2 hộp nha' },
          { ai: 'Dạ 2 hộp mix 3 vị + phí ship Q7 25.000đ ạ. Chị gửi em **SĐT và địa chỉ** để em lên đơn nha.' },
          { kh: 'My, 0907 238 516, tầng 5, 23 Nguyễn Lương Bằng Q7' },
          { don: true },
          { ok: true },
        ],
        don: {
          ten: 'My', sdt: '0907 238 516', diaChi: 'Tầng 5, số 23 Nguyễn Lương Bằng, P. Tân Phong, Q.7', ma: '#BM26123', phi: '25.000đ',
          sp: [
            { img: L(IMG['hop']), ten: 'Su kem Singapore hộp 12 cái · mix 3 vị', sl: 2, dv: 'hộp', gia: 125000 },
          ],
        },
        anh: {
          img: L(IMG['thap-su']),
          kh: 'Có làm tháp su như vầy ko e?',
          ai: 'Dạ ảnh chị gửi là **tháp su kem sinh nhật**, bên em nhận làm từ **25 cái**, giá **12.000đ/cái**, trang trí theo chủ đề miễn phí ạ. Chị muốn đặt **bao nhiêu cái**, giao ngày nào ạ?',
        },
      },
      // Slide "Khách hỏi làm theo yêu cầu" (người dùng thêm 03/12/2026): khách gửi ảnh mẫu tháp su, muốn chủ đề + tên bé
      // → AI báo giá theo cái, hỏi số lượng, ngày giờ, vị, tên, màu → xin SĐT + địa chỉ → phiếu chuyển thợ bánh phác mẫu cho khách duyệt.
      theoYeuCau: {
        nhan: 'Làm theo yêu cầu',
        h2: 'Khách hỏi<br><span class="grad">làm theo yêu cầu</span>,<br>AI hỏi đủ ý,<br>chuyển thợ bánh',
        y: [['Xem ảnh mẫu khách gửi', 'Biết khách muốn tháp su kiểu nào'],
            ['Hỏi đủ ý để làm bánh', 'Số lượng, ngày giờ, vị, chủ đề, tên bé'],
            ['Ghi phiếu, chuyển thợ bánh', 'Thợ phác mẫu, khách duyệt rồi mới làm']],
        gio: 'Khách gửi ảnh mẫu lúc 21:15',
        chat: [
          { anh: L(IMG['thap-su-2']) },
          { kh: 'Shop làm tháp su như hình này cho sinh nhật bé 5 tuổi đc ko, chủ đề khủng long, có ghi tên bé' },
          { ai: 'Dạ được chị ạ 🥰 Bên em **nhận làm tháp su theo yêu cầu** từ **25 cái**, giá **12.000đ/cái**, trang trí chủ đề và **ghi tên bé** miễn phí ạ. Chị cần **bao nhiêu cái**, giao **ngày giờ nào** ạ?' },
          { kh: '40 cái, giao 5h chiều T7 12/12. Làm nhân dâu đc ko e, bé thích dâu' },
          { ai: 'Dạ nhân dâu bên em làm được ạ. Chị cho em **tên bé** và **màu chủ đạo** chị thích, thợ bánh sẽ phác mẫu gửi chị **duyệt trước khi làm** nha.' },
          { kh: 'Bé tên Bin, màu xanh lá nha' },
          { ai: 'Dạ em ghi lại: tháp su **40 cái nhân dâu**, khủng long xanh lá, ghi tên **Bin**, giao **17h thứ Bảy 12/12**. Chị gửi em **SĐT và địa chỉ** giao nha.' },
          { kh: 'Thảo, 0938 615 204, 45 Phan Xích Long, Phú Nhuận' },
          { don: true },
          { ok: true },
        ],
        lead: {
          ten: 'Chị Thảo', sdt: '0938 615 204',
          nhuCau: 'Tháp su **40 cái nhân dâu** · khủng long **xanh lá**, ghi tên **Bin**\nGiao: 45 Phan Xích Long, Phú Nhuận',
          the: [['FB · Tháp su sinh nhật', 'ng'], ['#LamTheoYeuCau', 'qt'], ['#SinhNhatBe', 'qt'], ['Đã cho SĐT', 'ht']],
          lichNhan: 'Ngày giao', lich: ['Giao tháp su', '17:00 · thứ Bảy 12/12'],
          sale: 'Thợ bánh Ngọc Tú', nut: 'Chuyển cho thợ bánh', xong: 'Đã chuyển thợ bánh phác mẫu',
          okTieuDe: 'Đã ghi phiếu, chuyển thợ bánh',
        },
      },
      afterSale: {
        loi: 'Cảm ơn chị My đã đặt bánh ở Su Kem Bông Mây 💛 Khách đặt su kem bên em hay lấy thêm mấy món này ạ:',
        sp: [
          { img: L(IMG['thap-su']), ten: 'Tháp su kem sinh nhật 25 cái', gia: 300000 },
          { img: L(IMG['eclair']), ten: 'Eclair socola hộp 4 cái', gia: 80000 },
          { img: L(IMG['su-dau']), ten: 'Su kem dâu tây hộp 6 cái', gia: 70000 },
          { img: L(IMG['tart-trung']), ten: 'Bánh tart trứng hộp 6 cái', gia: 60000 },
          { img: L(IMG['cuon']), ten: 'Bông lan cuộn kem tươi', gia: 81000, cu: 90000 },
        ],
        khach: 'Lấy thêm c hộp eclair nhé',
        pill: '🛍 Khách lấy thêm ngay: đơn tăng từ 275.000đ lên 355.000đ',
        fmm: {
          chao: 'Chào chị My 👋 Sắp Noel rồi, Su Kem Bông Mây có tháp su kem trang trí Noel cho tiệc công ty, em gửi chị xem nha!',
          img: L(IMG['noel']), nhan: 'TIỆC NOEL CÙNG SU KEM',
          ten: 'Tháp su kem Noel 25 cái', mo: 'Giảm 15% cho khách đã đặt.', nut: 'Đặt tháp su',
        },
        zbs: {
          ten: 'Tặng chị My voucher 30.000đ',
          mo: 'Cảm ơn chị đã đặt bánh tại Su Kem Bông Mây. Gửi chị ưu đãi cho lần đặt tiếp theo:',
          dong: [['Mã voucher', '**BONGMAY30**'], ['Ưu đãi', 'Giảm 30.000đ đơn từ 200.000đ'], ['Hạn dùng', '31/01/2027']],
          nut: 'Dùng voucher ngay',
        },
      },
      bamDuoi: {
        cmpDung: ['Khách nhắn xong im → nhắc đúng hộp bánh khách đã hỏi (thẻ <b>#sukem</b> từ quảng cáo)',
                  'Báo giá xong im → bám đuổi theo giá: miễn phí ship, quà tặng (thẻ <b>#HoiGia</b>)',
                  'Đúng nhu cầu, đúng lý do im → khách quay lại đặt bánh'],
        hoi: 'Hộp 12 cái ship Q7 đc ko shop?',
        traLoiThuong: 'Dạ được ạ.',
        refImg: L(IMG['quang-cao']), refTen: 'Su kem Singapore',
        vd1: {
          kh: 'Có loại nào ít ngọt cho ông bà ăn ko shop?',
          ai: 'Dạ có ạ, **su kem trà xanh** bên em ít ngọt hơn vani, hộp 6 cái **63.000đ**. Chị muốn giao ngày nào ạ?',
          tag: '🏷 #sukem', tagNote: 'thẻ từ quảng cáo · khách im 1 ngày',
          nhac: 'Chị ơi, em gửi chị <b>ảnh su kem trà xanh ít ngọt</b> bên em vừa làm sáng nay, vỏ mềm hơn, ông bà ăn dễ ạ 🍵',
          dung: '🎯 Theo thẻ #sukem: nhắc đúng nhu cầu khách hỏi',
          khach: 'Ok, lấy c 1 hộp 6 trà xanh giao chiều nay nha',
        },
        vd2: {
          kh: 'Tháp su 30 cái bao nhiêu shop?',
          ai: 'Dạ tháp su kem 30 cái giá <b>360.000đ</b> ạ.',
          tag: '🏷 #HoiGia', tagNote: 'báo giá xong khách im 1 ngày',
          nhac: 'Anh ơi, tháp su 30 cái anh hỏi hôm qua, đặt trước 2 ngày bên em <b>tặng nến, thiệp chúc mừng và miễn phí ship nội thành</b> ạ. Em lên đơn cho anh nha?',
          dung: '🎯 Theo thẻ #HoiGia: bám đuổi theo giá, đúng lý do khách im',
          khach: 'Ok đặt a tháp 30 cái, giao 17h T7 nha',
        },
      },
      binhLuan: {
        post: '<b>Tháp su kem sinh nhật</b> · từ 25 cái, trang trí theo chủ đề 🎂 Chỉ 12K/cái, giao tận nơi nội thành',
        img: L(IMG['thap-su']),
        kav: 'GB', kten: 'Anh Bảo', hoi: 'Đặt tháp su sinh nhật 40 cái được không shop? Giá sao?',
        traLoi: 'Dạ chào anh Bảo! Shop vừa nhắn tin tư vấn chi tiết cho anh, anh xem tin nhắn nhé 💬',
        act2: 'Nhắn tin riêng tư vấn tháp su sinh nhật',
        nhan: 'Chào anh Bảo! Tháp su kem sinh nhật bên em <b>12.000đ/cái</b>, 40 cái là <b>480.000đ</b>, trang trí theo chủ đề miễn phí ạ. Anh muốn giao <b>ngày nào, giờ nào</b> ạ?',
        sp: { ten: 'Tháp su kem sinh nhật', gia: '12.000đ/cái', img: L(IMG['thap-su']) },
        khach: '40 cái, giao 17h CN này nha',
      },
      duLieu: {
        sai: ['Không có dữ liệu thì tự suy đoán', 'Hứa sai: để ngoài 2 ngày vẫn ngon, không cần tủ lạnh', 'Bánh chua, khách đau bụng, shop mất uy tín'],
        hoi: 'Bánh su để ngoài tới tối mai ăn được ko e?',
        aiSai: 'Dạ để ngoài <b>2 ngày vẫn ngon</b> chị, không cần cho tủ lạnh đâu ạ 🥰',
        thucTe: '⚠ Thực tế: su kem nhân kem tươi phải để ngăn mát tủ lạnh, ngon nhất trong ngày, dùng trong 24 giờ; để ngoài lâu kem dễ chua',
        gian: 'Bánh để ngoài tới hôm sau bị chua hết! Sao nói không cần tủ lạnh? 😠',
        cho: 'Dạ chị chờ em một chút để em kiểm tra chính xác cho chị nhé!',
        nv: 'Quản lý tiệm Hằng · người thật',
        nvTraLoi: 'Dạ em xin lỗi chị ạ. Su kem nhân kem tươi phải để ngăn mát và dùng trong 24 giờ. Chị đừng dùng số bánh đó nữa, chiều nay em gửi chị hộp bánh mới miễn phí nhé!',
      },
    },
  };
})();
