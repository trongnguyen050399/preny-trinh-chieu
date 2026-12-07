/* Kịch bản: SPA ĐÔNG Y — BẢN TRÌNH CHIẾU, nhóm CÂN NHẮC NHIỀU. Làm 04/12/2026 theo người dùng:
   "thêm ngành spa đông y cân nhắc nhiều (châm cứu, massage thảo mộc, đông y, giác hơi..)".
   "AI chốt đơn = lấy tên + SĐT + giữ suất buổi trải nghiệm đầu tiên": không bán liệu trình qua tin nhắn; kỹ thuật viên hỏi tình trạng,
   huyết áp, bệnh nền, mang thai rồi mới làm; gửi sự kiện Lead (không gửi tình trạng sức khỏe lên Facebook).
   Từ 23/11/2026 bỏ demo chat vào thẳng (&demo): file chỉ có phần deck cho Bài 1 (slide), không viết steps/features.
   Mạch ngắn (khớp Bài 2 demo/bai2/kich-ban-spa-dong-y-tc.js): chị Phương Thảo bấm quảng cáo massage thảo mộc + giác hơi cổ vai gáy, hỏi giá
   → AI báo buổi lẻ 390.000đ, liệu trình 5 buổi 1.750.000đ, buổi trải nghiệm 249.000đ → hỏi mỏi ở đâu, bao lâu, đã khám chưa
   → mỏi cổ vai gáy gần 1 năm, hay tê tay, hỏi giác hơi có chữa dứt thoát vị không → AI không hứa chữa khỏi, khuyên đi khám bác sĩ
   → mời buổi trải nghiệm, xin tên + SĐT → bám đuổi 5 tin → hẹn 19h thứ Năm 10/12 → chuyển lễ tân Bảo Vy
   → sau buổi đầu: hỏi thăm + dặn sau giác hơi, gợi ý buổi tiếp theo, ưu đãi khách quen.
   Châm cứu chỉ do lương y có chứng chỉ hành nghề thực hiện. Không check khách cũ/mới. Không có tin nhắc trước giờ hẹn. Không hứa kết quả.
   Tên spa, giá, khách, SĐT, địa chỉ, feedback, nhân viên: dữ liệu minh họa. Ảnh: Unsplash (ảnh thật, không logo). */
(function () {
  const L = id => 'assets/img/u/' + id + '_800x800.jpg';
  const IMG = {
    'quang-cao': '1639162906614-0603b0ae95fd',   // massage vai gáy trên giường spa (ảnh quảng cáo, đổi 07/12/2026)
    'giac-hoi': '1745327883389-17150e99dcf7',    // giác hơi trên lưng
    'giac-hoi-2': '1598555748505-ccca0d9b9f7b',  // nhiều cốc giác hơi
    'giac-hoi-3': '1740689593879-b44e3eeaef31',  // kỹ thuật viên đặt cốc giác hơi
    'cham-cuu': '1598555763574-dca77e10427e',    // kim châm cứu
    'ktv': '1709755491926-f7aa83748967',         // kỹ thuật viên massage lưng
    'khay-thao-moc': '1544161558-d5fa96ee28c6',  // khay túi chườm thảo mộc, đá nóng
    'xoa-lung': '1752071368979-e26605337768',    // massage lưng
    'ngam-chan': '1577117633143-a2437fb9bdda',   // ngâm chân chậu gỗ
    'thao-duoc': '1742762212843-3179bb580be1',   // thảo dược khô
    'phong': '1787651343620-8d5303006ecb',       // phòng massage
    'xong': '1761470575018-135c213340eb',        // phòng xông hơi
    'massage-vai': '1741522509438-a120c0bb5e88', // massage vai lưng
    'massage-2': '1775133262667-316bd4d9e5b5',   // chườm túi thảo mộc lên vai (ảnh quảng cáo cũ)
    'da-nong': '1600334129128-685c5582fd35',     // massage đá nóng
    'hoa-kho': '1778423618436-75f7620ebd10',     // nụ hoa hồng khô, thảo mộc
    'tra-thao-moc': '1567922045116-2a00fae2ed03',// chén nước thảo mộc
    'tra': '1577016029703-cc22a7c0c28c',         // khay trà
    'bam-chan': '1675159364615-38e1f6b62282',    // bấm huyệt bàn chân
    'thao-moc-2': '1740250136478-de138c6b9f41',  // bát hoa lá khô
    'muoi-ngam': '1636333885549-86304699925f',   // muối ngâm chân với hoa
    'dau-co': '1615997380705-504484cd99c4',      // người ôm cổ vì mỏi
    'van-phong': '1690384058153-09d5cfe13690',   // ngồi máy tính văn phòng
    'xoa-vai': '1519824145371-296894a0daa9',     // massage vai gáy
  };

  window.KICH_BAN = {
    logo: 'https://preny.ai/images/logo.svg',
    badge: 'AI CHATBOT · SPA ĐÔNG Y',
    shop: { name: 'Đông Y Mộc Lan', initials: 'ML' },
    headline: { pre: 'AI chatbot tư vấn liệu trình đông y và', em: 'mời khách tới buổi trải nghiệm đầu tiên' },
    sub: 'Báo giá buổi lẻ và liệu trình, hỏi mỏi ở đâu, bao lâu, đã đi khám chưa, không chẩn đoán, không hứa chữa khỏi, mời khách tới buổi trải nghiệm, xin SĐT và giữ suất sau giờ làm.',
    cta: 'Dùng thử miễn phí tại **preny.ai**\nHotline **0389 647 778**',

    images: Object.fromEntries(Object.entries(IMG).map(([k, id]) => [k, L(id)])),

    deck: {
      demoDoc: {
        khach: 'Phương Thảo Trần',
        sanPham: 'Massage thảo mộc + giác hơi cổ vai gáy · Trải nghiệm 249K',
        ngay: '04/12/2026',
        gio: '20:14',
        binhLuan: [
          { ten: 'Hồng Nhung', noiDung: 'Đang mang bầu 5 tháng massage được không spa ơi?', traLoi: 'Dạ bên em vừa nhắn tin tư vấn chi tiết cho chị, chị xem inbox nha!' },
        ],
        post: {
          tieuDe: 'CỔ VAI GÁY MỎI CỨNG VÌ NGỒI MÁY TÍNH? 🌿',
          dong: ['Massage túi chườm thảo mộc nóng, giác hơi', 'Ngâm chân, xông thảo dược · 90 phút', 'Buổi trải nghiệm đầu 249.000đ', 'Mở cửa tới 21h, có khung sau giờ làm'],
          anh: ['quang-cao', 'giac-hoi', 'xong', 'phong'],
        },
        quangCao: {
          tieuDe: 'MASSAGE THẢO MỘC + GIÁC HƠI · TRẢI NGHIỆM 249K',
          mo: 'Kỹ thuật viên hỏi kỹ tình trạng trước khi làm. 90 phút ngâm chân, chườm thảo mộc, giác hơi, xông thảo dược.',
          anh: 'quang-cao', nhan: 'MESSENGER', dong: 'Tư vấn 24/7 · Giữ suất sau giờ làm', nut: 'Gửi tin nhắn',
        },
        ket: {
          tieuDe: 'PRENY AI – TƯ VẤN SPA ĐÔNG Y, MỜI BUỔI TRẢI NGHIỆM',
          y: ['Trả lời ngay 24/7', 'Giá buổi lẻ, liệu trình', 'Không chẩn đoán, không hứa chữa khỏi', 'Lấy SĐT, giữ suất trải nghiệm',
              'Bám đuổi 5 tin trong 7 ngày', 'Báo ngay lễ tân', 'Đồng hành khách qua Zalo', 'Meta CAPI Lead'],
        },
      },
      dashboard: [
        { ten: 'Massage <span class="grad">thảo mộc</span>', den: '14/08/2026', khach: 26, tyLe: 0.56 },
        { ten: 'Giác hơi <span class="grad">cổ vai gáy</span>', den: '22/09/2026', khach: 21, tyLe: 0.54 },
        { ten: 'Ngâm chân <span class="grad">thảo dược</span>', den: '30/10/2026', khach: 15, tyLe: 0.52 },
      ],
      chatbot: {
        y: [
          ['Trả lời ngay tức thì, 24/7', 'Khách nhắn lúc nào, AI trả lời sau 2 giây'],
          ['Giá buổi lẻ, liệu trình', 'Hỏi mỏi ở đâu, bao lâu, đã khám chưa'],
          ['Chốt đơn = lấy SĐT + giữ suất trải nghiệm', 'Giữ suất sau giờ làm, chuyển lễ tân'],
          ['Hiểu hình ảnh khách gửi', 'Khách gửi ảnh vết giác hơi, AI không đoán bệnh'],
        ],
        chat: [
          { ref: { img: L(IMG['quang-cao']), ten: 'Massage thảo mộc + giác hơi · Trải nghiệm 249K' } },
          { kh: 'c hay tê tay, giác hơi chữa dứt thoát vị đc ko e, mấy buổi thì khỏi' },
          {
            ai: 'Dạ massage, giác hơi giúp **thư giãn cơ, đỡ mỏi**, **không chữa dứt thoát vị** ạ. Chị hay tê tay thì nên **đi khám bác sĩ** trước nha 🌿',
            meta: '⚡ Preny AI trả lời sau 2 giây',
          },
          { kh: 'v c qua thư giãn cổ vai gáy thôi' },
          {
            ai: 'Dạ chị qua **buổi trải nghiệm 249K** ạ, kỹ thuật viên hỏi huyết áp, bệnh nền trước khi làm. Chị cho em xin **tên, SĐT** để giữ suất nha.',
          },
          { kh: 'Phương Thảo - 0938 472 615. 7h tối T5 10/12 nha' },
          { ai: 'Dạ được ạ! Em giữ suất **19h thứ Năm 10/12**, lễ tân Bảo Vy gọi xác nhận liền nha ⚡' },
          { don: true },
          { ok: true },
        ],
        lead: {
          ten: 'Chị Phương Thảo',
          sdt: '0938 472 615',
          nhuCau: '**Mỏi cổ vai gáy gần 1 năm** · ngồi máy tính, hay **tê tay**',
          the: [['FB Ads · Massage thảo mộc + giác hơi', 'ng'], ['#covaigay', 'qt'], ['#TeTay', 'qt'], ['Đã cho SĐT', 'ht']],
          lichNhan: 'Hẹn trải nghiệm',
          lich: ['Buổi trải nghiệm', '19:00 · thứ Năm 10/12'],
          sale: 'Bảo Vy · Lễ tân',
          nut: 'Chuyển cho Lễ tân',
          xong: 'Đã chuyển cho Bảo Vy',
          okTieuDe: 'Đã giữ suất trải nghiệm 10/12',
        },
        anh: {
          img: L(IMG['giac-hoi-2']),
          nhan: 'Khách gửi ảnh vết giác hơi',
          kh: 'C giác hơi chỗ khác về bị thâm như vầy, có sao ko e?',
          ai: 'Dạ em nhận được **ảnh lưng chị sau giác hơi** rồi ạ. Vết thâm sau giác hơi thường mờ dần sau vài ngày, nhưng em **không dám đoán qua ảnh**. Nếu chị thấy **đau, sưng, phồng rộp** thì nên đi khám bác sĩ nha.',
          pill: '🔍 AI nhìn ảnh, không chẩn đoán thay bác sĩ',
        },
      },
      afterSale: {
        y1: 'AI gửi tiếp 5 dịch vụ, món thảo mộc để khách mua thêm',
        y2: 'Ngâm chân thảo dược, châm cứu với lương y, gói đá nóng',
        gio: 'Sau buổi trải nghiệm, chị Thảo đăng ký liệu trình 5 buổi',
        don: { ma: '#ML26121', phi: 'thanh toán tại spa', sp: [{ ten: 'Liệu trình massage thảo mộc + giác hơi cổ vai gáy', sl: 1, dv: 'liệu trình 5 buổi', gia: 1750000 }] },
        loi: 'Cảm ơn chị Thảo đã chọn Đông Y Mộc Lan 🌿 Khách làm liệu trình cổ vai gáy hay dùng thêm mấy dịch vụ, món thảo mộc này, chị xem nha:',
        sp: [
          { img: L(IMG['ngam-chan']), ten: 'Ngâm chân thảo dược 30 phút', gia: 120000, nut: 'Thêm' },
          { img: L(IMG['muoi-ngam']), ten: 'Gói muối thảo mộc ngâm chân tại nhà', gia: 90000, nut: 'Thêm' },
          { img: L(IMG['tra-thao-moc']), ten: 'Trà gừng thảo mộc hộp 20 gói', gia: 85000, cu: 100000, nut: 'Thêm' },
          { img: L(IMG['da-nong']), ten: 'Massage đá nóng 60 phút', gia: 350000, nut: 'Đặt lịch' },
          { img: L(IMG['cham-cuu']), ten: 'Châm cứu với lương y (khám trước)', gia: 300000, nut: 'Đặt lịch' },
        ],
        khach: 'Thêm c ngâm chân với hộp trà gừng nha e',
        pill: '🛍 Khách mua thêm 2 món: tăng thêm 205.000đ',
        fmm: {
          sep: '1 tháng sau · tin Facebook FMM',
          chao: 'Chào chị Thảo 👋 Trời se lạnh, Mộc Lan có gói ngâm chân + bấm huyệt bàn chân buổi tối, mời chị xem nha!',
          img: L(IMG['bam-chan']),
          nhan: 'NGÂM CHÂN MÙA LẠNH',
          ten: 'Ngâm chân thảo dược + bấm huyệt bàn chân',
          mo: 'Ưu tiên khung tối cho khách đang làm liệu trình.',
          nut: 'Xem lịch',
        },
        zbs: {
          ten: 'Ưu đãi khách quen',
          mo: 'Khách đã làm liệu trình tại Mộc Lan được ưu đãi:',
          dong: [
            ['Dịch vụ', '**Liệu trình 5 buổi massage thảo mộc + giác hơi**'],
            ['Ưu đãi', 'Giảm 15%, tặng 1 lần ngâm chân'],
            ['Hạn dùng', '31/01/2027'],
          ],
          nut: 'Đặt liệu trình',
        },
      },
      tieuDe6: 'Hệ thống AI chatbot giúp tăng<br><span class="grad">số khách tới buổi trải nghiệm</span>',
      tinhNang: [
        ['AI tư vấn, chủ động mời buổi trải nghiệm', 'Lấy SĐT, giữ suất sau giờ làm'],
        ['Bám đuổi khách cân nhắc lâu', 'Gửi ảnh không gian thật, khách kể'],
        ['AI đồng hành khách sau buổi đầu', 'Hỏi thăm, gợi ý buổi tiếp theo, ưu đãi'],
        ['Bộ công cụ Remarketing FMM và ZBS', 'Khai thác lại dữ liệu khách cũ'],
        ['Gửi sự kiện Lead qua Meta CAPI', 'Hỗ trợ tối ưu quảng cáo Facebook'],
      ],

      chotDon: {
        nganh: 'spa đông y',
        nguoi: 'Lễ tân',
        chotLa: 'AI chốt đơn = lấy SĐT + giữ suất trải nghiệm',
        buoc: [
          { t: 'Chạy quảng cáo', d: 'Thu hút khách mỏi cổ vai gáy', icon: 'megaphone', own: 'Spa chạy quảng cáo', mock: 'ad', img: L(IMG['quang-cao']), text: 'Massage thảo mộc + giác hơi cổ vai gáy, trải nghiệm 249K 🌿', btn: 'Gửi tin nhắn' },
          { t: 'Bắt đầu chat', d: 'Báo giá, hỏi tình trạng', icon: 'chat', ai: true, mock: 'chat',
            msgs: [['kh', 'massage giác hơi cổ vai gáy giá sao e'], ['ai', 'Dạ buổi lẻ 390.000đ, trải nghiệm đầu 249.000đ ạ. Chị mỏi bao lâu rồi ạ? 🌿']] },
          { t: 'Mời buổi trải nghiệm', d: 'Lấy SĐT, giữ suất', icon: 'phone', ai: true, chot: true, mock: 'form', fields: ['Chị Phương Thảo · mỏi cổ vai gáy, tê tay', '0938 472 615'], ok: 'Đã giữ suất 10/12' },
          { t: 'Lễ tân gọi xác nhận', d: 'Xác nhận giờ, dặn ăn nhẹ trước', icon: 'call', mock: 'lich', ten: 'Cơ sở Phú Nhuận', gio: '19:00 · thứ Năm 10/12', ok: 'Đã xác nhận lịch' },
          { t: 'Kỹ thuật viên hỏi tình trạng', d: 'Huyết áp, bệnh nền, mang thai', icon: 'users', mock: 'img', img: L(IMG['ktv']), cap: 'Hỏi kỹ trước khi làm' },
          { t: 'Massage thảo mộc, giác hơi', d: '90 phút, có trà gừng sau buổi', icon: 'check', mock: 'img', img: L(IMG['giac-hoi']), cap: '✓ Chị Thảo đăng ký liệu trình 5 buổi' },
        ],
        vong: { t: 'Đồng hành khách & Remarketing', d: 'Hỏi thăm sau buổi, gợi ý buổi tiếp theo, ngâm chân mùa lạnh, ưu đãi khách quen' },
      },

      bamDuoi: {
        nhan: 'Vì sao bám đuổi của Preny đặc biệt', shopB: 'Spa B',
        cmpSai: ['Khách im → gửi “Chị còn quan tâm không ạ?”', 'Không biết khách mỏi ở đâu, vì sao im', 'Khách thấy phiền, bỏ qua tin nhắn'],
        cmpDung: ['Khách nhắn xong im → nhắc đúng vùng mỏi đã hỏi (thẻ <b>#covaigay</b> từ quảng cáo)',
                  'Báo giá xong im → bám đuổi theo giá: buổi trải nghiệm 249K, chưa cần mua gói (thẻ <b>#hoigia</b>)',
                  'Đúng nhu cầu, đúng lý do im → khách quay lại hẹn buổi trải nghiệm'],
        hoi: 'Massage giác hơi 1 buổi bao nhiêu vậy em?',
        traLoiThuong: 'Dạ 390.000đ/buổi ạ.',
        nhacChung: 'Chị còn quan tâm không ạ? 😊',
        refImg: L(IMG['quang-cao']), refTen: 'Massage thảo mộc + giác hơi',
        vd1: {
          ten: 'Khách nhắn xong im',
          kh: 'Anh hay mỏi lưng, tối ngủ không sâu, bên em có làm không?',
          ai: 'Dạ bên em có massage thảo mộc vùng lưng ạ, kỹ thuật viên sẽ hỏi tình trạng trước. Anh mỏi bao lâu rồi, có bệnh nền gì không ạ?',
          tag: '🏷 #covaigay', tagNote: 'thẻ từ quảng cáo · khách im 1 ngày',
          nhac: 'Anh ơi, em gửi anh <b>ảnh phòng massage và khu xông thảo dược thật</b> bên em nè 🌿 Anh qua <b>buổi trải nghiệm sau giờ làm</b> để kỹ thuật viên làm thử cho anh nha.',
          dung: '🎯 Theo thẻ #covaigay: nhắc đúng vùng mỏi khách hỏi',
          khach: 'Tối T6 này a qua được ko e?',
        },
        vd2: {
          ten: 'Báo giá xong im',
          kh: 'Massage giác hơi 1 buổi bao nhiêu vậy em?',
          ai: 'Dạ buổi lẻ <b>390.000đ</b>, liệu trình 5 buổi <b>1.750.000đ</b> ạ.',
          tag: '🏷 #hoigia', tagNote: 'báo giá xong khách im 2 ngày',
          nhac: 'Chị ơi, buổi đầu bên em chỉ <b>249.000đ</b>: đủ 90 phút ngâm chân, chườm thảo mộc, giác hơi, <b>chưa cần mua gói</b> ạ. Em giữ cho chị 1 suất 19h nha?',
          dung: '🎯 Theo thẻ #hoigia: bám đuổi theo giá, đúng lý do khách im',
          khach: 'Ok giữ giúp c T5',
        },
      },

      binhLuan: {
        post: '<b>Trải nghiệm 249K</b>: massage túi chườm thảo mộc, giác hơi cổ vai gáy, xông thảo dược 🌿 Mở cửa tới 21h',
        img: L(IMG['massage-vai']),
        kav: 'HN', kten: 'Hồng Nhung', hoi: 'Đang mang bầu 5 tháng massage được không spa ơi?',
        traLoi: 'Dạ chào chị Nhung! Spa vừa nhắn tin tư vấn chi tiết cho chị, chị xem tin nhắn nhé 💬',
        act2: 'Nhắn riêng, tư vấn đúng cho mẹ bầu',
        nhan: 'Chào chị Nhung! Mẹ bầu thì bên em <b>không làm giác hơi</b> ạ. Massage nhẹ thì chị nên <b>hỏi bác sĩ khám thai</b> trước, đồng ý rồi kỹ thuật viên mới làm. Chị cho em xin SĐT để tư vấn kỹ hơn nha!',
        sp: { ten: 'Ngâm chân thảo dược 30 phút', gia: '120.000đ', img: L(IMG['ngam-chan']) },
        khach: 'Số chị 0907 315 268 nhé',
      },

      duLieu: {
        shopA: 'Spa A',
        sai: ['Không có dữ liệu thì tự suy đoán', 'Hứa sai: giác hơi 3 buổi khỏi hẳn thoát vị, khỏi cần đi bác sĩ', 'Khách thất vọng, spa mất uy tín'],
        dung: ['Chỉ trả lời theo dữ liệu spa cung cấp', 'Không chắc chắn → xin khách chờ, AI tạm dừng', 'Báo ngay người phụ trách vào trả lời'],
        hoi: 'Anh bị thoát vị đĩa đệm, giác hơi mấy buổi thì khỏi hẳn em?',
        aiSai: 'Dạ anh giác hơi <b>3 buổi là khỏi hẳn thoát vị</b>, <b>khỏi cần đi bác sĩ</b> luôn anh 🥰',
        thucTe: '⚠ Thực tế: massage, giác hơi chỉ giúp thư giãn, đỡ mỏi; thoát vị đĩa đệm phải do bác sĩ khám và điều trị',
        gian: 'Làm 3 buổi rồi mà vẫn tê chân! Sao hồi đó nói khỏi hẳn, khỏi đi bác sĩ? 😠',
        cho: 'Dạ anh chờ em một chút để em kiểm tra chính xác thông tin cho mình nhé!',
        nv: 'Lương y Minh Đức · Đông Y Mộc Lan · người thật',
        nvTraLoi: 'Dạ em xin lỗi anh, bên em không chữa khỏi thoát vị ạ. Anh nên đi khám bác sĩ chuyên khoa cột sống, em hoàn lại phần buổi chưa dùng cho anh nhé!',
      },

      tags: {
        rows: [
          { ten: 'Trần Phương Thảo', av: 'PT', kenh: 'fb', msg: 'giác hơi chữa dứt thoát vị đc ko e?', gio: '20:15',
            tags: [['FB Ads · Massage thảo mộc + giác hơi', 'ng'], ['#covaigay', 'qt'], ['#TeTay', 'qt'], ['Hẹn trải nghiệm 10/12', 'ht']] },
          { ten: 'Hồng Nhung', av: 'HN', kenh: 'fb', msg: 'Đang mang bầu 5 tháng massage được không?', gio: '10:12',
            tags: [['Bình luận bài viết', 'ng'], ['#MeBau', 'qt'], ['Đã cho SĐT', 'ht'], ['Gọi lần 1 ✓', 'sa']] },
          { ten: 'Lâm Quốc Bảo', av: 'QB', kenh: 'tiktok', msg: 'Châm cứu mất ngủ bên mình có lương y không?', gio: '16:30',
            tags: [['TikTok · Video châm cứu', 'ng'], ['#ChamCuu', 'qt'], ['Đã cho SĐT', 'ht'], ['Gọi lần 2 · không bắt máy', 'sa']] },
          { ten: 'Vũ Thanh Tâm', av: 'TT', kenh: 'zalo', msg: 'Ngâm chân thảo dược có khung tối không em?', gio: '09:05',
            tags: [['Zalo OA', 'ng'], ['#NgamChan', 'qt'], ['Đang bám đuổi', 'ht']] },
          { ten: 'Đặng Mai Anh', av: 'MA', kenh: 'zalo', msg: 'Cho chị đặt thêm liệu trình 5 buổi nha', gio: 'Hôm qua',
            tags: [['Zalo · Khách đang làm liệu trình', 'ng'], ['#covaigay', 'qt'], ['Đang làm liệu trình', 'ht'], ['Đã kết nối Zalo', 'za']] },
        ],
        chanDung: {
          ten: 'Trần Phương Thảo', av: 'PT', kenh: 'fb', sub: 'Facebook Messenger · 0938 472 615',
          nhom: [
            ['Nguồn khách', [['Facebook Ads', 'ng'], ['Bài: Massage thảo mộc + giác hơi', 'ng']]],
            ['Quan tâm', [['#covaigay', 'qt'], ['#TeTay', 'qt']]],
            ['Hành trình', [['Nhắn tin 04/12', 'ht'], ['Cho SĐT 09/12', 'ht'], ['Hẹn trải nghiệm 10/12', 'ht']]],
            ['Sale gọi', [['Bảo Vy · lần 1 ✓', 'sa']]],
            ['Kết nối', [['Đã kết nối Zalo', 'za'], ['Khách mới · L1', 'lv']]],
          ],
          ghiChu: 'Mỏi cổ vai gáy gần 1 năm, ngồi máy tính cả ngày, hay tê tay, chưa đi khám. Hỏi giác hơi có chữa dứt thoát vị không (AI không hứa, khuyên đi khám bác sĩ). Hẹn trải nghiệm 19h thứ Năm 10/12, kỹ thuật viên hỏi huyết áp, bệnh nền trước khi làm.',
        },
      },

      chotLai: [
        ['KHÁCH HÀNG', ['Data thô', 'Sự kiện', 'Ads', 'Giới thiệu', 'Tự tìm đến']],
        ['AI CHATBOT', ['Phản hồi nhanh tức thì', 'Giá buổi lẻ, liệu trình, buổi trải nghiệm', 'Không chẩn đoán, không hứa chữa khỏi', 'Lấy SĐT, giữ suất sau giờ làm']],
        ['BÁM ĐUỔI', ['Gửi 5 tin nhắn trong 7 ngày: không gian thật, quy trình, khách kể, người làm']],
        ['TỚI TRẢI NGHIỆM', ['Kỹ thuật viên hỏi tình trạng trước', 'Massage thảo mộc, giác hơi 90 phút']],
        ['ĐỒNG HÀNH', ['Hỏi thăm sau buổi, gợi ý buổi tiếp theo, ưu đãi khách quen qua FB và Zalo']],
      ],
    },
  };
})();
