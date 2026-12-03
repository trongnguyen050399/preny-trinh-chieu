/* Kịch bản: TƯ VẤN DU HỌC — BẢN TRÌNH CHIẾU, nhóm CÂN NHẮC NHIỀU. Làm 03/12/2026 theo người dùng: "Tư vấn du học – cần bot tự động hóa trong việc vận hành tư vấn – cân nhắc lâu".
   "AI chốt đơn = lấy tên + SĐT/Zalo + giữ lịch tư vấn 1-1": AI làm thay phần việc lặp lại của tư vấn viên (báo khoảng chi phí, hỏi hồ sơ 4 ý, ghi lại),
   rồi đẩy hồ sơ đã sàng lọc cho tư vấn viên; gửi sự kiện Lead (không gửi điểm số, ngân sách gia đình lên Facebook).
   Từ 23/11/2026 bỏ demo chat vào thẳng (&demo): file chỉ có phần deck cho Bài 1 (slide), không viết steps/features.
   Mạch ngắn (khớp Bài 2 demo/bai2/kich-ban-tu-van-du-hoc-tc.js): chị Thu Hằng (phụ huynh) bấm quảng cáo, hỏi đi Úc 1 năm hết bao nhiêu
   → AI báo học phí khoảng 650–900 triệu/năm, sinh hoạt 450–550 triệu/năm → hỏi 4 ý: GPA, IELTS, ngành, ngân sách
   → GPA 8.2, IELTS 6.0, Kinh doanh, khoảng 1,3 tỷ/năm; hỏi học bổng, visa → AI không hứa, ghi lại hồ sơ, mời tư vấn 1-1 miễn phí, xin tên + SĐT/Zalo
   → bám đuổi 5 tin giãn dài (cân nhắc lâu) → hẹn 9h thứ Bảy 26/12 → chuyển tư vấn viên Phương Linh → Zalo: bước tiếp theo, hội thảo học bổng, ưu đãi hồ sơ sớm.
   Không check khách cũ/mới. Không có tin nhắc trước giờ hẹn. Không hứa đậu visa, không hứa học bổng, không tự đánh giá hồ sơ.
   Tên trung tâm, chi phí, khách, SĐT, địa chỉ, feedback, nhân viên: dữ liệu minh họa. Ảnh: Unsplash (ảnh thật, không logo). */
(function () {
  const L = id => 'assets/img/u/' + id + '_800x800.jpg';
  const IMG = {
    'quang-cao': '1627556704290-2b1f5853ff78',   // sinh viên tốt nghiệp tung mũ (ảnh quảng cáo)
    'tot-nghiep': '1623461487986-9400110de28e',  // nữ sinh cầm mũ tốt nghiệp
    'khuon-vien': '1577985043696-8bd54d9f093f',  // bãi cỏ khuôn viên, sinh viên ngồi
    'sv-di-bo': '1663162550938-60f70fab5d31',    // sinh viên đeo ba lô đi trong khuôn viên
    'campus-moi': '1576495199011-eb94736d05d6',  // tòa nhà khuôn viên hiện đại
    'anh-truong': '1772418028359-823f2eb333d4',  // khuôn viên gạch đỏ nhìn từ trên cao
    'thu-vien': '1718327453695-4d32b94c90a4',    // thư viện đại học
    'lop-hoc': '1758270705482-cee87ea98738',     // sinh viên trong giảng đường
    'hoi-thao': '1544531586-fde5298cdd40',       // hội thảo đông người
    'tu-van': '1573497620053-ea5300f94f21',      // tư vấn viên trò chuyện 1-1
    'tu-van-3': '1758691737278-3af15b37af48',    // tư vấn viên nam trao đổi với khách
    'ho-so': '1562564055-71e051d33c19',          // ký giấy tờ hồ sơ
    'sydney': '1624138784614-87fd1b6528f8',      // nhà hát và cầu cảng Sydney
    'melbourne': '1545044846-351ba102b6d5',      // thành phố Melbourne bên sông
    'toronto': '1486325212027-8081e485255e',     // thành phố Toronto
    'ky-tuc': '1632119289059-793dd347950f',      // phòng ở sinh viên
    'ielts': '1456513080510-7bf3a84b82f8',       // sách vở ôn thi
    'phong-van': '1686771416282-3888ddaf249b',   // bắt tay sau buổi phỏng vấn
    'may-bay': '1543797414-a0c3ad076f7c',        // cửa sổ máy bay
    'san-bay': '1603792835233-f4f7c2497d4f',     // người kéo vali ở sân bay
    'canada': '1699155759495-855eaf21cfde',      // khuôn viên mùa thu
    'the-gioi': '1524661135-423995f22d0b',       // bản đồ thế giới
    'vali': '1660082120861-952dc7ad9652',        // vali và ba lô
    'phong-hop': '1571624436279-b272aff752b5',   // phòng tư vấn của văn phòng
  };

  window.KICH_BAN = {
    logo: 'https://preny.ai/images/logo.svg',
    badge: 'AI CHATBOT · TƯ VẤN DU HỌC',
    shop: { name: 'Du học Sao Mai', initials: 'SM' },
    headline: { pre: 'AI chatbot hỏi hồ sơ du học và', em: 'giữ lịch tư vấn 1-1 cho tư vấn viên' },
    sub: 'Báo khoảng chi phí theo nước, tự hỏi điểm, IELTS, ngành, ngân sách, không hứa visa hay học bổng, xin SĐT/Zalo, giữ lịch tư vấn 1-1 và đẩy hồ sơ đã sàng lọc cho tư vấn viên.',
    cta: 'Dùng thử miễn phí tại **preny.ai**\nHotline **0389 647 778**',

    images: Object.fromEntries(Object.entries(IMG).map(([k, id]) => [k, L(id)])),

    deck: {
      demoDoc: {
        khach: 'Thu Hằng Nguyễn',
        sanPham: 'Du học Úc, Canada 2027 · Tư vấn 1-1 miễn phí',
        ngay: '03/12/2026',
        gio: '21:05',
        binhLuan: [
          { ten: 'Minh Tâm', noiDung: 'Con mình mới học xong lớp 10 đi Canada được chưa trung tâm ơi?', traLoi: 'Dạ bên em vừa nhắn tin tư vấn chi tiết cho anh, anh xem inbox nha!' },
        ],
        post: {
          tieuDe: 'CON MUỐN DU HỌC, BA MẸ CHƯA BIẾT BẮT ĐẦU TỪ ĐÂU? 🎓',
          dong: ['Tư vấn viên xem học bạ, lên lộ trình', 'Danh sách trường theo ngân sách gia đình', 'Du học Úc, Canada kỳ 2027', 'Tư vấn 1-1 miễn phí, văn phòng hoặc online'],
          anh: ['quang-cao', 'sv-di-bo', 'thu-vien', 'tu-van'],
        },
        quangCao: {
          tieuDe: 'DU HỌC ÚC, CANADA 2027 · TƯ VẤN 1-1 MIỄN PHÍ',
          mo: 'Tư vấn viên xem học bạ, lên lộ trình và danh sách trường theo ngân sách gia đình. Tại văn phòng hoặc online.',
          anh: 'quang-cao', nhan: 'MESSENGER', dong: 'Tư vấn 24/7 · Giữ lịch tư vấn 1-1', nut: 'Gửi tin nhắn',
        },
        ket: {
          tieuDe: 'PRENY AI – HỎI HỒ SƠ DU HỌC, GIỮ LỊCH TƯ VẤN 1-1',
          y: ['Trả lời ngay 24/7', 'Báo khoảng chi phí theo nước', 'Tự hỏi hồ sơ 4 ý', 'Không hứa visa, học bổng',
              'Bám đuổi 5 tin trong 3 tuần', 'Đẩy hồ sơ cho tư vấn viên', 'Đồng hành qua Zalo', 'Meta CAPI Lead'],
        },
      },
      dashboard: [
        { ten: 'Du học <span class="grad">Úc</span>', den: '12/08/2026', khach: 34, tyLe: 0.47 },
        { ten: 'Du học <span class="grad">Canada</span>', den: '20/09/2026', khach: 27, tyLe: 0.44 },
        { ten: 'Du học <span class="grad">hè, trao đổi</span>', den: '28/10/2026', khach: 15, tyLe: 0.4 },
      ],
      chatbot: {
        y: [
          ['Trả lời ngay tức thì, 24/7', 'Phụ huynh nhắn đêm khuya, AI trả lời sau 2 giây'],
          ['Tự hỏi hồ sơ 4 ý', 'Điểm, IELTS, ngành, ngân sách: tư vấn viên không phải hỏi lại'],
          ['Chốt đơn = lấy SĐT + giữ lịch 1-1', 'Đẩy hồ sơ đã sàng lọc cho tư vấn viên'],
          ['Hiểu hình ảnh khách gửi', 'Khách gửi ảnh trường, AI hỏi tên trường để tra đúng'],
        ],
        chat: [
          { ref: { img: L(IMG['quang-cao']), ten: 'Du học Úc, Canada 2027 · Tư vấn 1-1 miễn phí' } },
          { kh: 'GPA 8.2, ielts 6.0, bé thích kinh doanh. bé có săn được học bổng ko e, visa có khó ko' },
          {
            ai: 'Dạ học bổng và visa thì **tư vấn viên phải xem hồ sơ thật** của bé mới nói được ạ, em không dám hứa trước. Em đã ghi lại: **GPA 8.2, IELTS 6.0, ngành Kinh doanh** 📋',
            meta: '⚡ Preny AI trả lời sau 2 giây',
          },
          { kh: 'v giờ làm sao e?' },
          {
            ai: 'Dạ chị và bé đặt **buổi tư vấn 1-1 miễn phí** ạ: tư vấn viên xem học bạ, lên danh sách trường theo ngân sách. Chị cho em xin **tên, SĐT/Zalo** nha.',
          },
          { kh: 'Thu Hằng - 0912 486 305. 9h sáng T7 26/12 nha' },
          { ai: 'Dạ được ạ! Em giữ lịch **9h thứ Bảy 26/12**, tư vấn viên Phương Linh liên hệ chị liền nha ⚡' },
          { don: true },
          { ok: true },
        ],
        lead: {
          ten: 'Chị Thu Hằng',
          sdt: '0912 486 305',
          nhuCau: 'Con lớp 12 · **GPA 8.2 · IELTS 6.0** · Kinh doanh · Úc · **~1,3 tỷ/năm**',
          the: [['FB Ads · Du học Úc, Canada 2027', 'ng'], ['#duhocuc', 'qt'], ['#KinhDoanh_IELTS6', 'qt'], ['Đã cho SĐT', 'ht']],
          lichNhan: 'Hẹn tư vấn 1-1',
          lich: ['Tư vấn 1-1', '09:00 · thứ Bảy 26/12'],
          sale: 'Phương Linh · Tư vấn viên',
          nut: 'Chuyển cho Tư vấn viên',
          xong: 'Đã chuyển cho Phương Linh',
          okTieuDe: 'Đã giữ lịch tư vấn 26/12',
        },
        anh: {
          img: L(IMG['anh-truong']),
          nhan: 'Khách gửi ảnh một trường',
          kh: 'Bé thích trường này lắm, e coi giúp c học phí bn, bé vô được ko?',
          ai: 'Dạ em thấy ảnh **khuôn viên gạch đỏ** chụp từ trên cao ạ, nhưng em không đoán chắc được là trường nào qua ảnh. Chị cho em xin **tên trường**, tư vấn viên tra học phí chính xác và xem hồ sơ bé có phù hợp không nha.',
          pill: '🔍 AI nhìn ảnh, không đoán bừa tên trường',
        },
      },
      afterSale: {
        y1: 'AI gửi tiếp 5 dịch vụ đi kèm để gia đình chọn thêm',
        y2: 'IELTS, phỏng vấn, chỗ ở, đón sân bay',
        gio: 'Sau buổi tư vấn 1-1, chị Hằng đăng ký gói hồ sơ du học Úc',
        don: { ma: '#SM26122', phi: 'đóng tại văn phòng', sp: [{ ten: 'Gói dịch vụ hồ sơ du học Úc', sl: 1, dv: 'trọn gói tới khi có visa', gia: 35000000 }] },
        loi: 'Cảm ơn chị Hằng đã chọn Du học Sao Mai 💙 Gia đình đi Úc kỳ tháng 7 hay chuẩn bị thêm mấy dịch vụ này, chị xem nha:',
        sp: [
          { img: L(IMG['ielts']), ten: 'Luyện IELTS cấp tốc lên 6.5', gia: 8900000, cu: 10500000, nut: 'Thêm' },
          { img: L(IMG['phong-van']), ten: 'Luyện phỏng vấn trường, visa', gia: 2500000, nut: 'Thêm' },
          { img: L(IMG['ky-tuc']), ten: 'Tìm chỗ ở, homestay', gia: 4000000, nut: 'Thêm' },
          { img: L(IMG['may-bay']), ten: 'Đặt vé máy bay sinh viên', gia: 1500000, nut: 'Thêm' },
          { img: L(IMG['san-bay']), ten: 'Đón sân bay, nhập học', gia: 3000000, nut: 'Đăng ký' },
        ],
        khach: 'Lấy giúp c luyện IELTS với luyện phỏng vấn nha e',
        pill: '🛍 Gia đình chọn thêm 2 dịch vụ: tăng thêm 11.400.000đ',
        fmm: {
          sep: '1 tháng sau · tin Facebook FMM',
          chao: 'Chào chị Hằng 👋 Sao Mai mở buổi chia sẻ "Tuần đầu ở Úc" cho học sinh sắp bay, mời chị và bé tham gia nha!',
          img: L(IMG['hoi-thao']),
          nhan: 'BUỔI CHIA SẺ',
          ten: 'Tuần đầu ở Úc · gặp du học sinh',
          mo: 'Ưu tiên chỗ cho học sinh đang làm hồ sơ tại Sao Mai.',
          nut: 'Xem lịch',
        },
        zbs: {
          ten: 'Ưu đãi anh chị em',
          mo: 'Anh chị em của học sinh đang làm hồ sơ tại Sao Mai được ưu đãi:',
          dong: [
            ['Dịch vụ', '**Gói hồ sơ du học**'],
            ['Ưu đãi', 'Giảm 20% phí dịch vụ'],
            ['Hạn dùng', '31/03/2027'],
          ],
          nut: 'Đặt lịch tư vấn',
        },
      },
      tieuDe6: 'Hệ thống AI chatbot giúp tăng<br><span class="grad">số buổi tư vấn 1-1</span>',
      tinhNang: [
        ['AI tự hỏi hồ sơ, giữ lịch tư vấn 1-1', 'Điểm, IELTS, ngành, ngân sách, SĐT/Zalo'],
        ['Bám đuổi khách cân nhắc lâu', '5 tin giãn dần trong 3 tuần'],
        ['AI đồng hành gia đình sau buổi tư vấn', 'Bước tiếp theo, hội thảo, ưu đãi hồ sơ sớm'],
        ['Bộ công cụ Remarketing FMM và ZBS', 'Khai thác lại dữ liệu phụ huynh cũ'],
        ['Gửi sự kiện Lead qua Meta CAPI', 'Hỗ trợ tối ưu quảng cáo Facebook'],
      ],

      chotDon: {
        nganh: 'tư vấn du học',
        nguoi: 'Tư vấn viên',
        chotLa: 'AI chốt đơn = lấy SĐT + giữ lịch tư vấn 1-1',
        buoc: [
          { t: 'Chạy quảng cáo', d: 'Thu hút phụ huynh có con muốn du học', icon: 'megaphone', own: 'Trung tâm chạy quảng cáo', mock: 'ad', img: L(IMG['quang-cao']), text: 'Du học Úc, Canada 2027, tư vấn 1-1 miễn phí 🎓', btn: 'Gửi tin nhắn' },
          { t: 'Bắt đầu chat', d: 'Báo chi phí, hỏi hồ sơ', icon: 'chat', ai: true, mock: 'chat',
            msgs: [['kh', 'qua úc học đh 1 năm hết bn e'], ['ai', 'Dạ học phí khoảng 650–900 triệu/năm ạ. Bé GPA, IELTS bao nhiêu ạ? 💙']] },
          { t: 'Giữ lịch tư vấn 1-1', d: 'Lấy SĐT/Zalo, ghi hồ sơ', icon: 'phone', ai: true, chot: true, mock: 'form', fields: ['Chị Thu Hằng · GPA 8.2, IELTS 6.0, Úc', '0912 486 305'], ok: 'Đã giữ lịch 26/12' },
          { t: 'Tư vấn viên gọi', d: 'Xác nhận lịch, dặn mang học bạ', icon: 'call', mock: 'lich', ten: 'Văn phòng Q.3', gio: '09:00 · thứ Bảy 26/12', ok: 'Đã xác nhận lịch' },
          { t: 'Tư vấn 1-1', d: 'Xem học bạ, lên danh sách trường', icon: 'users', mock: 'img', img: L(IMG['tu-van']), cap: 'Tư vấn viên xem hồ sơ thật' },
          { t: 'Làm hồ sơ, xin visa', d: 'Nộp trường, nhận thư mời', icon: 'check', mock: 'img', img: L(IMG['ho-so']), cap: '✓ Chị Hằng đăng ký gói hồ sơ du học Úc' },
        ],
        vong: { t: 'Đồng hành gia đình & Remarketing', d: 'Bước tiếp theo, hội thảo học bổng, buổi chia sẻ, ưu đãi anh chị em' },
      },

      bamDuoi: {
        nhan: 'Vì sao bám đuổi của Preny đặc biệt', shopB: 'Trung tâm B',
        cmpSai: ['Khách im → gửi “Chị còn quan tâm không ạ?”', 'Không biết con học ngành gì, đi nước nào', 'Phụ huynh thấy phiền, bỏ qua tin nhắn'],
        cmpDung: ['Khách hỏi xong im → gửi đúng nước khách quan tâm (thẻ <b>#duhoccanada</b> từ quảng cáo)',
                  'Hỏi chi phí xong im → bám đuổi theo chi phí: bảng so sánh, tư vấn 1-1 miễn phí (thẻ <b>#baogia</b>)',
                  'Đúng nhu cầu, đúng lý do im → phụ huynh quay lại giữ lịch tư vấn'],
        hoi: 'Du học Úc 1 năm hết bao nhiêu vậy em?',
        traLoiThuong: 'Dạ khoảng 1,1–1,4 tỷ/năm ạ.',
        nhacChung: 'Chị còn quan tâm không ạ? 😊',
        refImg: L(IMG['quang-cao']), refTen: 'Du học Úc, Canada 2027',
        vd1: {
          ten: 'Khách nhắn xong im',
          kh: 'Con anh muốn qua Canada học ngành IT, bên em có tư vấn không?',
          ai: 'Dạ bên em có tư vấn du học Canada ngành IT ạ. Bé đang học lớp mấy, đã có IELTS chưa ạ?',
          tag: '🏷 #duhoccanada', tagNote: 'thẻ từ quảng cáo · khách im 3 ngày',
          nhac: 'Anh ơi, em gửi anh <b>ảnh khuôn viên mùa thu ở Canada</b> và lộ trình ngành IT 4 năm nè 💙 Anh và bé đặt <b>tư vấn 1-1 online</b> để tư vấn viên xem hồ sơ nha.',
          dung: '🎯 Theo thẻ #duhoccanada: nhắc đúng nước, đúng ngành khách hỏi',
          khach: 'Tối T4 online được ko em?',
        },
        vd2: {
          ten: 'Hỏi chi phí xong im',
          kh: 'Du học Úc 1 năm hết bao nhiêu vậy em?',
          ai: 'Dạ học phí khoảng <b>650–900 triệu</b>, sinh hoạt khoảng <b>450–550 triệu</b>/năm ạ.',
          tag: '🏷 #baogia', tagNote: 'báo chi phí xong khách im 1 tuần',
          nhac: 'Chị ơi, em gửi chị <b>bảng so sánh chi phí Úc, Canada</b> theo từng thành phố ạ. Tư vấn 1-1 bên em <b>miễn phí</b>, tư vấn viên lên phương án theo ngân sách nhà mình nha?',
          dung: '🎯 Theo thẻ #baogia: bám đuổi theo chi phí, đúng lý do khách im',
          khach: 'Ok em giữ giúp chị T7',
        },
      },

      binhLuan: {
        post: '<b>Tư vấn 1-1 miễn phí</b>: tư vấn viên xem học bạ, lên lộ trình du học Úc, Canada theo ngân sách gia đình 🎓',
        img: L(IMG['canada']),
        kav: 'MT', kten: 'Minh Tâm', hoi: 'Con mình mới học xong lớp 10 đi Canada được chưa trung tâm ơi?',
        traLoi: 'Dạ chào anh Tâm! Bên em vừa nhắn tin tư vấn chi tiết cho anh, anh xem tin nhắn nhé 💬',
        act2: 'Nhắn riêng, mời tư vấn 1-1 du học Canada',
        nhan: 'Chào anh Tâm! Đi sớm từ lớp 10 hay chờ học xong 12 thì <b>tư vấn viên cần xem học bạ</b> của bé mới tư vấn đúng ạ. Anh đặt <b>tư vấn 1-1 miễn phí</b> nha, anh cho em xin SĐT/Zalo ạ!',
        sp: { ten: 'Tư vấn 1-1 du học Canada', gia: 'Miễn phí · 45 phút', img: L(IMG['tu-van-3']) },
        khach: 'Zalo anh 0909 315 862 nhé',
      },

      duLieu: {
        shopA: 'Trung tâm A',
        sai: ['Không có dữ liệu thì tự suy đoán', 'Hứa sai: chắc chắn đậu visa, chắc có học bổng 50%', 'Gia đình thất vọng, trung tâm mất uy tín'],
        dung: ['Chỉ trả lời theo dữ liệu trung tâm cung cấp', 'Không chắc chắn → xin khách chờ, AI tạm dừng', 'Báo ngay tư vấn viên vào trả lời'],
        hoi: 'GPA 8.2, IELTS 6.0 thì bé có chắc đậu visa và có học bổng không em?',
        aiSai: 'Dạ hồ sơ vậy là <b>chắc chắn đậu visa</b>, còn <b>chắc có học bổng 50%</b> luôn chị 🥰',
        thucTe: '⚠ Thực tế: visa và học bổng do trường, cơ quan xét duyệt; trung tâm không cam kết kết quả',
        gian: 'Nộp hồ sơ rồi mà không có học bổng nào! Sao hồi đó nói chắc chắn? 😠',
        cho: 'Dạ chị chờ em một chút để em kiểm tra chính xác thông tin cho mình nhé!',
        nv: 'Phương Linh · Tư vấn viên du học · người thật',
        nvTraLoi: 'Dạ em xin lỗi chị, bên em không cam kết visa hay học bổng ạ. Em mời chị và bé qua để em xem lại hồ sơ, tìm thêm trường và học bổng phù hợp nhé!',
      },

      tags: {
        rows: [
          { ten: 'Nguyễn Thu Hằng', av: 'TH', kenh: 'fb', msg: 'bé GPA 8.2 ielts 6.0, có săn được học bổng ko e?', gio: '21:06',
            tags: [['FB Ads · Du học Úc, Canada 2027', 'ng'], ['#duhocuc', 'qt'], ['#KinhDoanh_IELTS6', 'qt'], ['Hẹn tư vấn 26/12', 'ht']] },
          { ten: 'Minh Tâm', av: 'MT', kenh: 'fb', msg: 'Con mới học xong lớp 10 đi Canada được chưa?', gio: '10:12',
            tags: [['Bình luận bài viết', 'ng'], ['#duhoccanada', 'qt'], ['Đã cho SĐT', 'ht'], ['Gọi lần 1 ✓', 'sa']] },
          { ten: 'Lê Gia Huy', av: 'GH', kenh: 'tiktok', msg: 'Du học Úc vừa học vừa làm được bao nhiêu giờ?', gio: '16:30',
            tags: [['TikTok · Video du học sinh', 'ng'], ['#duhocuc', 'qt'], ['Đã cho SĐT', 'ht'], ['Gọi lần 2 · không bắt máy', 'sa']] },
          { ten: 'Phạm Thảo Nhi', av: 'TN', kenh: 'zalo', msg: 'Chưa có IELTS thì học dự bị được không ạ?', gio: '09:05',
            tags: [['Zalo OA', 'ng'], ['#ChuaCoIELTS', 'qt'], ['Đang bám đuổi', 'ht']] },
          { ten: 'Đỗ Quang Minh', av: 'QM', kenh: 'zalo', msg: 'Gửi giúp anh lịch nộp hồ sơ kỳ tháng 2 nhé', gio: 'Hôm qua',
            tags: [['Zalo · Đang làm hồ sơ', 'ng'], ['#duhoccanada', 'qt'], ['Đang làm hồ sơ', 'ht'], ['Đã kết nối Zalo', 'za']] },
        ],
        chanDung: {
          ten: 'Nguyễn Thu Hằng', av: 'TH', kenh: 'fb', sub: 'Facebook Messenger · 0912 486 305',
          nhom: [
            ['Nguồn khách', [['Facebook Ads', 'ng'], ['Bài: Du học Úc, Canada 2027', 'ng']]],
            ['Quan tâm', [['#duhocuc', 'qt'], ['#KinhDoanh_IELTS6', 'qt']]],
            ['Hành trình', [['Nhắn tin 03/12', 'ht'], ['Cho SĐT 21/12', 'ht'], ['Hẹn tư vấn 26/12', 'ht']]],
            ['Tư vấn viên gọi', [['Phương Linh · lần 1 ✓', 'sa']]],
            ['Kết nối', [['Đã kết nối Zalo', 'za'], ['Khách mới · L1', 'lv']]],
          ],
          ghiChu: 'Hỏi cho con gái lớp 12: GPA 8.2, IELTS 6.0, Kinh doanh, Úc, khoảng 1,3 tỷ/năm. Hỏi học bổng, visa (AI không hứa). Hẹn tư vấn 1-1 9h T7 26/12.',
        },
      },

      chotLai: [
        ['KHÁCH HÀNG', ['Data thô', 'Hội thảo', 'Ads', 'Giới thiệu', 'Tự tìm đến']],
        ['AI CHATBOT', ['Phản hồi nhanh tức thì', 'Báo khoảng chi phí theo nước', 'Hỏi hồ sơ 4 ý, không hứa visa', 'Lấy SĐT/Zalo, giữ lịch 1-1']],
        ['BÁM ĐUỔI', ['Gửi 5 tin nhắn trong 3 tuần: sinh viên thật, phụ huynh kể, chi phí, quy trình']],
        ['TƯ VẤN 1-1', ['Tư vấn viên nhận hồ sơ đã sàng lọc', 'Xem học bạ, lên danh sách trường']],
        ['ĐỒNG HÀNH', ['Bước tiếp theo, hội thảo học bổng, ưu đãi hồ sơ sớm qua FB và Zalo']],
      ],
    },
  };
})();
