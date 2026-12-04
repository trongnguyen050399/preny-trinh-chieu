/* Kịch bản: PHÒNG GYM — BẢN TRÌNH CHIẾU, nhóm CÂN NHẮC NHIỀU. Làm 04/12/2026 theo người dùng:
   "kịch bản cho gym, Cân nhắc, AI chatbot tư vấn gói tập, báo giá, khai thác mục tiêu tập luyện, thu thập SĐT,
   đặt lịch tập thử, bám đuổi khách chưa đăng ký, nhắc gia hạn thẻ hội viên trong zbs".
   "AI chốt đơn = lấy tên + SĐT + giữ lịch tập thử": không bán thẻ qua tin nhắn; tư vấn viên gọi xác nhận, PT đo chỉ số rồi lên lộ trình;
   gửi sự kiện Lead (không gửi cân nặng, chỉ số cơ thể lên Facebook). Sau khi đăng ký: ZBS chào mừng hội viên, nhắc gia hạn thẻ, ưu đãi gia hạn sớm.
   Từ 23/11/2026 bỏ demo chat vào thẳng (&demo): file chỉ có phần deck cho Bài 1 (slide), không viết steps/features.
   Mạch ngắn (khớp Bài 2 demo/bai2/kich-ban-gym-tc.js): anh Minh Quân bấm quảng cáo tập thử miễn phí, hỏi giá thẻ
   → AI báo thẻ 1 tháng 450.000đ, 3 tháng 1.200.000đ, 12 tháng 3.990.000đ → hỏi mục tiêu, đã tập chưa, rảnh giờ nào
   → 85kg, muốn giảm mỡ bụng, từng bỏ ngang, hỏi 1 tháng giảm 10kg → AI không hứa số kg, gợi ý PT kèm 12 buổi 3.600.000đ
   → mời tập thử + đo chỉ số, xin tên + SĐT → bám đuổi 5 tin → hẹn 18h30 thứ Năm 10/12 → chuyển tư vấn viên Tuấn Kiệt
   → đăng ký thẻ 3 tháng → ZBS: chào mừng hội viên, nhắc gia hạn 7 ngày trước hạn, ưu đãi gia hạn sớm.
   Không check khách cũ/mới, không tự đếm số buổi đã tập. Không có tin nhắc trước giờ tập thử. Không hứa kết quả.
   Tên phòng tập, giá, khách, SĐT, địa chỉ, feedback, nhân viên: dữ liệu minh họa. Ảnh: Unsplash (ảnh thật, không logo). */
(function () {
  const L = id => 'assets/img/u/' + id + '_800x800.jpg';
  const IMG = {
    'quang-cao': '1648542036561-e1d66a5ae2b1',  // PT hướng dẫn hội viên tập tạ (ảnh quảng cáo)
    'pt-tablet': '1758875570137-8691b7c55033',  // PT xem lộ trình với hội viên trên máy tính bảng
    'pt-bung': '1758875569284-c57e79ef75e0',    // PT kèm hội viên tập bụng
    'pt-ta': '1758875569256-f37c438cac65',      // PT kèm hội viên tập tạ đòn
    'ta-don': '1745329532589-4f33352c4b10',     // hội viên nam tập tạ đơn
    'khu-ta': '1745329532608-bbda3b742e00',     // khu tạ đơn
    'phong-tap': '1689877020200-403d8542d95d',  // phòng tập nhiều máy
    'cardio': '1765728617805-b9f22d64e5b3',     // hàng máy cardio
    'phong-sang': '1767531309781-b61fe1edfe86', // phòng tập cửa kính, quầy lễ tân
    'may-chay': '1757924284732-4189190321cf',   // máy chạy cạnh cửa kính
    'ke-ta': '1597076537061-a6b58163aa45',      // kệ tạ đơn
    'dung-cu': '1771270786606-f5a0e57db762',    // dụng cụ treo tường
    'thuoc-day': '1523901839036-a3030662f220',  // thước dây
    'giay-ta': '1676312827534-21947df045ac',    // giày và tạ
    'khan-nuoc': '1638183130424-873c491cca1b',  // bình nước và khăn
    'nghi-nuoc': '1715333148718-b6221c8e0bfb',  // hội viên nghỉ uống nước
    'chay-bo': '1648995361141-30676a75fd27',    // chạy máy
    'lop-nhom': '1731325632701-90d4e869a98e',   // lớp nhóm tạ tay
    'lop-day': '1517130038641-a774d04afb3c',    // lớp nhóm dây kháng lực
    'lop-plank': '1731325632687-51e90609e700',  // lớp nhóm plank
  };

  window.KICH_BAN = {
    logo: 'https://preny.ai/images/logo.svg',
    badge: 'AI CHATBOT · PHÒNG GYM',
    shop: { name: 'Sức Bền Fitness', initials: 'SB' },
    headline: { pre: 'AI chatbot tư vấn gói tập, mời tập thử và', em: 'nhắc hội viên gia hạn thẻ' },
    sub: 'Báo giá thẻ tập và gói PT, hỏi mục tiêu, đã tập chưa, rảnh giờ nào, không hứa số kg, mời tập thử miễn phí, xin SĐT, bám đuổi khách chưa đăng ký và nhắc gia hạn thẻ qua ZBS.',
    cta: 'Dùng thử miễn phí tại **preny.ai**\nHotline **0389 647 778**',

    images: Object.fromEntries(Object.entries(IMG).map(([k, id]) => [k, L(id)])),

    deck: {
      demoDoc: {
        khach: 'Minh Quân Hoàng',
        sanPham: 'Tập thử miễn phí + đo chỉ số cơ thể',
        ngay: '04/12/2026',
        gio: '19:42',
        binhLuan: [
          { ten: 'Ngọc Trâm', noiDung: 'Mình đau gối, mới tập lần đầu thì tập được không ạ?', traLoi: 'Dạ bên em vừa nhắn tin tư vấn chi tiết cho chị, chị xem inbox nha!' },
        ],
        post: {
          tieuDe: 'TAN LÀM LÀ TỚI, TẬP ĐÚNG MỤC TIÊU 💪',
          dong: ['Phòng tập 1.200m², mở cửa 5h–22h', 'Buổi đầu PT kèm 1–1, đo chỉ số cơ thể', 'Thẻ tháng chỉ từ 450.000đ', 'Lớp nhóm buổi tối, khu tạ riêng'],
          anh: ['quang-cao', 'phong-tap', 'cardio', 'lop-nhom'],
        },
        quangCao: {
          tieuDe: 'TẬP THỬ MIỄN PHÍ + ĐO CHỈ SỐ CƠ THỂ',
          mo: 'PT kèm 1–1 buổi đầu, lên lộ trình theo mục tiêu. Khung 18h30 kịp sau giờ làm.',
          anh: 'quang-cao', nhan: 'MESSENGER', dong: 'Tư vấn 24/7 · Giữ lịch tập thử', nut: 'Gửi tin nhắn',
        },
        ket: {
          tieuDe: 'PRENY AI – TƯ VẤN GÓI TẬP, MỜI TẬP THỬ, NHẮC GIA HẠN',
          y: ['Trả lời ngay 24/7', 'Báo giá thẻ tập, gói PT', 'Hỏi mục tiêu, không hứa số kg', 'Lấy SĐT, giữ lịch tập thử',
              'Bám đuổi khách chưa đăng ký', 'Báo ngay tư vấn viên', 'Nhắc gia hạn thẻ qua ZBS', 'Meta CAPI Lead'],
        },
      },
      dashboard: [
        { ten: 'Tập thử <span class="grad">miễn phí</span>', den: '12/08/2026', khach: 34, tyLe: 0.58 },
        { ten: 'Gói PT <span class="grad">giảm mỡ</span>', den: '18/09/2026', khach: 27, tyLe: 0.55 },
        { ten: 'Lớp nhóm <span class="grad">buổi tối</span>', den: '26/10/2026', khach: 19, tyLe: 0.52 },
      ],
      chatbot: {
        y: [
          ['Trả lời ngay tức thì, 24/7', 'Khách nhắn lúc nào, AI trả lời sau 2 giây'],
          ['Báo giá thẻ tập, gói PT', 'Hỏi mục tiêu, đã tập chưa, rảnh giờ nào'],
          ['Chốt đơn = lấy SĐT + giữ lịch tập thử', 'Giữ khung sau giờ làm, chuyển tư vấn viên'],
          ['Hiểu hình ảnh khách gửi', 'Khách gửi ảnh kệ tạ, AI trả lời đúng'],
        ],
        chat: [
          { ref: { img: L(IMG['quang-cao']), ten: 'Tập thử miễn phí + đo chỉ số cơ thể' } },
          { kh: 'a 85kg muốn giảm mỡ bụng, tập 1 tháng giảm đc 10kg ko e' },
          {
            ai: 'Dạ em **không dám hứa số kg** ạ, còn tùy cơ địa, ăn uống. Anh qua **tập thử miễn phí**, PT đo chỉ số rồi **lên lộ trình giảm mỡ** cho anh nha 💪',
            meta: '⚡ Preny AI trả lời sau 2 giây',
          },
          { kh: 'ok tan làm 6h a qua đc ko' },
          {
            ai: 'Dạ được ạ, khung **18h30** kịp sau giờ làm. Anh cho em xin **tên, SĐT** để giữ lịch tập thử nha.',
          },
          { kh: 'Minh Quân - 0912 538 470. T5 10/12 nha' },
          { ai: 'Dạ được ạ! Em giữ lịch **18h30 thứ Năm 10/12**, tư vấn viên Tuấn Kiệt gọi xác nhận liền nha ⚡' },
          { don: true },
          { ok: true },
        ],
        lead: {
          ten: 'Anh Minh Quân',
          sdt: '0912 538 470',
          nhuCau: '**Giảm mỡ bụng** · 85kg, từng tập **bỏ ngang**',
          the: [['FB Ads · Tập thử miễn phí', 'ng'], ['#giammo', 'qt'], ['#BoNgang', 'qt'], ['Đã cho SĐT', 'ht']],
          lichNhan: 'Hẹn tập thử',
          lich: ['Tập thử + đo chỉ số', '18:30 · thứ Năm 10/12'],
          sale: 'Tuấn Kiệt · Tư vấn hội viên',
          nut: 'Chuyển cho tư vấn viên',
          xong: 'Đã chuyển cho Tuấn Kiệt',
          okTieuDe: 'Đã giữ lịch tập thử 10/12',
        },
        anh: {
          img: L(IMG['ke-ta']),
          nhan: 'Khách gửi ảnh kệ tạ',
          kh: 'Bên em có đủ tạ đơn như này ko? a tập tạ nặng',
          ai: 'Dạ em nhận được **ảnh kệ tạ đơn** rồi ạ. Bên em có tạ đơn **2–40kg** đủ cặp, có **khu tạ đòn riêng**. Anh qua tập thử xem tận nơi nha 💪',
          pill: '🔍 AI hiểu ảnh khách gửi',
        },
      },
      afterSale: {
        y1: 'AI gửi tiếp 5 món, dịch vụ để hội viên mua thêm',
        y2: 'Lớp nhóm mới, nhắc gia hạn thẻ, ưu đãi gia hạn sớm',
        gio: 'Sau buổi tập thử, anh Quân đăng ký thẻ 3 tháng + PT',
        don: { ma: '#SB26121', phi: 'thanh toán tại quầy', sp: [
          { ten: 'Thẻ hội viên 3 tháng', sl: 1, dv: 'thẻ', gia: 1200000 },
          { ten: 'Gói PT kèm 12 buổi', sl: 1, dv: 'gói', gia: 3600000 }] },
        loi: 'Chào mừng anh Quân tới Sức Bền 💪 Hội viên mới hay lấy thêm mấy món này cho tiện tập, anh xem nha:',
        sp: [
          { img: L(IMG['giay-ta']), ten: 'Găng tay tập tạ', gia: 150000, nut: 'Thêm' },
          { img: L(IMG['nghi-nuoc']), ten: 'Bình nước thể thao 750ml', gia: 120000, nut: 'Thêm' },
          { img: L(IMG['khan-nuoc']), ten: 'Khăn tập thấm hút', gia: 60000, cu: 80000, nut: 'Thêm' },
          { img: L(IMG['dung-cu']), ten: 'Tủ đồ riêng 3 tháng', gia: 150000, nut: 'Đăng ký' },
          { img: L(IMG['lop-day']), ten: 'Lớp nhóm buổi tối 3 tháng', gia: 300000, nut: 'Đăng ký' },
        ],
        khach: 'Lấy a găng tay với tủ đồ riêng nha',
        pill: '🛍 Khách mua thêm 2 món: tăng thêm 300.000đ',
        fmm: {
          sep: '1 tháng sau · tin Facebook FMM',
          chao: 'Chào anh Quân 👋 Sức Bền mở thêm lớp nhóm buổi tối, hội viên đang tập được tham gia thử miễn phí 1 buổi!',
          img: L(IMG['lop-nhom']),
          nhan: 'LỚP NHÓM BUỔI TỐI',
          ten: 'Lớp tạ tay + dây kháng lực 19h30',
          mo: 'Ưu tiên hội viên đang tập, mỗi lớp tối đa 15 người.',
          nut: 'Xem lịch',
        },
        zbs: {
          ten: 'Nhắc gia hạn thẻ hội viên',
          mo: 'Thẻ của anh sắp hết hạn, gia hạn sớm để lộ trình không gián đoạn:',
          dong: [
            ['Gói', '**Thẻ hội viên 3 tháng**'],
            ['Hết hạn', '09/03/2027'],
            ['Ưu đãi', 'Gia hạn 12 tháng tặng 1 tháng + 2 buổi PT'],
          ],
          nut: 'Gia hạn thẻ',
        },
      },
      tieuDe6: 'Hệ thống AI chatbot giúp tăng<br><span class="grad">khách tập thử và hội viên gia hạn</span>',
      tinhNang: [
        ['AI tư vấn gói tập, chủ động mời tập thử', 'Hỏi mục tiêu, lấy SĐT, giữ lịch'],
        ['Bám đuổi khách chưa đăng ký', 'Gửi ảnh phòng tập thật, hội viên kể'],
        ['Nhắc gia hạn thẻ hội viên qua ZBS', 'Tự gửi theo ngày hết hạn từng thẻ'],
        ['Bộ công cụ Remarketing FMM và ZBS', 'Khai thác lại dữ liệu khách cũ'],
        ['Gửi sự kiện Lead qua Meta CAPI', 'Hỗ trợ tối ưu quảng cáo Facebook'],
      ],

      chotDon: {
        nganh: 'phòng gym',
        nguoi: 'Tư vấn viên',
        chotLa: 'AI chốt đơn = lấy SĐT + giữ lịch tập thử',
        buoc: [
          { t: 'Chạy quảng cáo', d: 'Thu hút khách muốn giảm mỡ, tăng cơ', icon: 'megaphone', own: 'Phòng tập chạy quảng cáo', mock: 'ad', img: L(IMG['quang-cao']), text: 'Tập thử miễn phí + đo chỉ số cơ thể, thẻ tháng từ 450K 💪', btn: 'Gửi tin nhắn' },
          { t: 'Bắt đầu chat', d: 'Báo giá, hỏi mục tiêu', icon: 'chat', ai: true, mock: 'chat',
            msgs: [['kh', 'thẻ tập gym bên mình bn 1 tháng vậy e'], ['ai', 'Dạ thẻ 1 tháng 450.000đ, 3 tháng 1.200.000đ ạ. Anh tập để giảm mỡ hay tăng cơ ạ? 💪']] },
          { t: 'Mời tập thử', d: 'Lấy SĐT, giữ lịch', icon: 'phone', ai: true, chot: true, mock: 'form', fields: ['Anh Minh Quân · giảm mỡ bụng', '0912 538 470'], ok: 'Đã giữ lịch 10/12' },
          { t: 'Tư vấn viên gọi xác nhận', d: 'Xác nhận giờ, dặn mang giày, khăn', icon: 'call', mock: 'lich', ten: 'Cơ sở Quận 7', gio: '18:30 · thứ Năm 10/12', ok: 'Đã xác nhận lịch' },
          { t: 'Đo chỉ số, PT hướng dẫn', d: 'Lên lộ trình theo mục tiêu', icon: 'users', mock: 'img', img: L(IMG['pt-tablet']), cap: 'Đo chỉ số, lên lộ trình' },
          { t: 'Đăng ký hội viên', d: 'Thẻ 3 tháng + PT kèm 12 buổi', icon: 'check', mock: 'img', img: L(IMG['pt-ta']), cap: '✓ Anh Quân đăng ký thẻ 3 tháng + PT' },
        ],
        vong: { t: 'Nhắc gia hạn & Remarketing', d: 'Chào mừng hội viên, lớp nhóm mới, nhắc gia hạn thẻ trước hạn, ưu đãi gia hạn sớm qua ZBS' },
      },

      bamDuoi: {
        nhan: 'Vì sao bám đuổi của Preny đặc biệt', shopB: 'Phòng gym B',
        cmpSai: ['Khách im → gửi “Anh còn quan tâm không ạ?”', 'Không biết khách tập để làm gì, vì sao im', 'Khách thấy phiền, bỏ qua tin nhắn'],
        cmpDung: ['Khách nhắn xong im → nhắc đúng mục tiêu đã hỏi (thẻ <b>#giammo</b> từ quảng cáo)',
                  'Báo giá xong im → bám đuổi theo giá: tập thử miễn phí, chưa cần mua thẻ (thẻ <b>#hoigia</b>)',
                  'Đúng mục tiêu, đúng lý do im → khách quay lại hẹn tập thử'],
        hoi: 'Thẻ 3 tháng bao nhiêu vậy em?',
        traLoiThuong: 'Dạ 1.200.000đ ạ.',
        nhacChung: 'Anh còn quan tâm không ạ? 😊',
        refImg: L(IMG['quang-cao']), refTen: 'Tập thử miễn phí + đo chỉ số',
        vd1: {
          ten: 'Khách nhắn xong im',
          kh: 'Chị muốn giảm mỡ bụng sau sinh, bên em có lớp nhẹ nhàng không?',
          ai: 'Dạ bên em có PT kèm và lớp nhóm buổi tối ạ. Chị sinh bé được bao lâu rồi, bác sĩ đã cho tập lại chưa ạ?',
          tag: '🏷 #giammo', tagNote: 'thẻ từ quảng cáo · khách im 1 ngày',
          nhac: 'Chị ơi, em gửi chị <b>ảnh lớp nhóm buổi tối thật</b> bên em nè 💪 Chị qua <b>tập thử miễn phí</b>, PT đo chỉ số và chọn bài nhẹ cho chị nha.',
          dung: '🎯 Theo thẻ #giammo: nhắc đúng mục tiêu khách hỏi',
          khach: 'Tối T6 chị qua được không em?',
        },
        vd2: {
          ten: 'Báo giá xong im',
          kh: 'Thẻ 3 tháng bao nhiêu vậy em?',
          ai: 'Dạ thẻ 3 tháng <b>1.200.000đ</b>, 12 tháng <b>3.990.000đ</b> ạ.',
          tag: '🏷 #hoigia', tagNote: 'báo giá xong khách im 2 ngày',
          nhac: 'Anh ơi, buổi đầu bên em <b>miễn phí</b>: đo chỉ số cơ thể, PT hướng dẫn 60 phút, <b>chưa cần mua thẻ</b> ạ. Em giữ cho anh 1 suất 18h30 nha?',
          dung: '🎯 Theo thẻ #hoigia: bám đuổi theo giá, đúng lý do khách im',
          khach: 'Ok giữ giúp a T5',
        },
      },

      binhLuan: {
        post: '<b>Tập thử miễn phí</b>: PT kèm 1–1 buổi đầu, đo chỉ số cơ thể, lên lộ trình theo mục tiêu 💪 Mở cửa 5h–22h',
        img: L(IMG['pt-bung']),
        kav: 'NT', kten: 'Ngọc Trâm', hoi: 'Mình đau gối, mới tập lần đầu thì tập được không ạ?',
        traLoi: 'Dạ chào chị Trâm! Phòng tập vừa nhắn tin tư vấn chi tiết cho chị, chị xem tin nhắn nhé 💬',
        act2: 'Nhắn riêng, tư vấn đúng cho người đau gối',
        nhan: 'Chào chị Trâm! Chị đau gối thì nên <b>hỏi bác sĩ</b> trước ạ. Buổi tập thử, PT sẽ <b>hỏi kỹ chấn thương</b> và chọn bài <b>ít tác động lên gối</b> cho chị. Chị cho em xin SĐT để tư vấn kỹ hơn nha!',
        sp: { ten: 'Gói PT kèm 12 buổi', gia: '3.600.000đ', img: L(IMG['pt-tablet']) },
        khach: 'Số chị 0938 207 516 nhé',
      },

      duLieu: {
        shopA: 'Phòng gym A',
        sai: ['Không có dữ liệu thì tự suy đoán', 'Hứa sai: tập 1 tháng chắc chắn giảm 10kg, không cần ăn kiêng', 'Khách thất vọng, phòng tập mất uy tín'],
        dung: ['Chỉ trả lời theo dữ liệu phòng tập cung cấp', 'Không chắc chắn → xin khách chờ, AI tạm dừng', 'Báo ngay người phụ trách vào trả lời'],
        hoi: 'Anh đăng ký gói PT thì 1 tháng có chắc giảm 10kg không em?',
        aiSai: 'Dạ anh tập PT 1 tháng <b>chắc chắn giảm 10kg</b>, <b>không cần ăn kiêng</b> luôn anh 🥰',
        thucTe: '⚠ Thực tế: giảm được bao nhiêu tùy cơ địa, ăn uống, ngủ nghỉ; phòng tập không thể hứa số kg',
        gian: 'Tập đủ 1 tháng mới giảm 3kg! Sao hồi đó nói chắc chắn 10kg? 😠',
        cho: 'Dạ anh chờ em một chút để em kiểm tra chính xác thông tin cho mình nhé!',
        nv: 'Tuấn Kiệt · Sức Bền Fitness · người thật',
        nvTraLoi: 'Dạ em xin lỗi anh, tư vấn hứa số kg là sai ạ. Em tặng anh thêm 4 buổi PT để chỉnh lại lộ trình và chế độ ăn cho anh nhé!',
      },

      tags: {
        rows: [
          { ten: 'Hoàng Minh Quân', av: 'MQ', kenh: 'fb', msg: 'tập 1 tháng giảm đc 10kg ko e?', gio: '19:43',
            tags: [['FB Ads · Tập thử miễn phí', 'ng'], ['#giammo', 'qt'], ['#BoNgang', 'qt'], ['Hẹn tập thử 10/12', 'ht']] },
          { ten: 'Ngọc Trâm', av: 'NT', kenh: 'fb', msg: 'Mình đau gối, mới tập lần đầu được không?', gio: '10:12',
            tags: [['Bình luận bài viết', 'ng'], ['#DauGoi', 'qt'], ['Đã cho SĐT', 'ht'], ['Gọi lần 1 ✓', 'sa']] },
          { ten: 'Lê Gia Bảo', av: 'GB', kenh: 'tiktok', msg: 'Gói PT tăng cơ bên mình bao nhiêu?', gio: '16:30',
            tags: [['TikTok · Video PT', 'ng'], ['#TangCo', 'qt'], ['Đã cho SĐT', 'ht'], ['Gọi lần 2 · không bắt máy', 'sa']] },
          { ten: 'Vũ Thanh Hà', av: 'TH', kenh: 'zalo', msg: 'Lớp nhóm buổi tối còn chỗ không em?', gio: '09:05',
            tags: [['Zalo OA', 'ng'], ['#LopNhom', 'qt'], ['Đang bám đuổi', 'ht']] },
          { ten: 'Đặng Thành Huy', av: 'HU', kenh: 'zalo', msg: 'Gia hạn thẻ 12 tháng cho anh nha', gio: 'Hôm qua',
            tags: [['Zalo · Hội viên sắp hết hạn thẻ', 'ng'], ['#giammo', 'qt'], ['Đã gia hạn 12 tháng', 'ht'], ['Đã kết nối Zalo', 'za']] },
        ],
        chanDung: {
          ten: 'Hoàng Minh Quân', av: 'MQ', kenh: 'fb', sub: 'Facebook Messenger · 0912 538 470',
          nhom: [
            ['Nguồn khách', [['Facebook Ads', 'ng'], ['Bài: Tập thử miễn phí', 'ng']]],
            ['Quan tâm', [['#giammo', 'qt'], ['#BoNgang', 'qt']]],
            ['Hành trình', [['Nhắn tin 04/12', 'ht'], ['Cho SĐT 09/12', 'ht'], ['Hẹn tập thử 10/12', 'ht']]],
            ['Sale gọi', [['Tuấn Kiệt · lần 1 ✓', 'sa']]],
            ['Kết nối', [['Đã kết nối Zalo', 'za'], ['Khách mới · L1', 'lv']]],
          ],
          ghiChu: '85kg, cao 1m72, muốn giảm mỡ bụng, từng tập bỏ ngang 2 lần vì chưa biết tập gì, tan làm 18h. Hỏi 1 tháng giảm 10kg được không (AI không hứa số kg, gợi ý PT kèm). Hẹn tập thử 18h30 thứ Năm 10/12, PT đo chỉ số và hỏi chấn thương trước khi tập.',
        },
      },

      chotLai: [
        ['KHÁCH HÀNG', ['Data thô', 'Sự kiện', 'Ads', 'Giới thiệu', 'Tự tìm đến']],
        ['AI CHATBOT', ['Phản hồi nhanh tức thì', 'Báo giá thẻ tập, gói PT', 'Hỏi mục tiêu, không hứa số kg', 'Lấy SĐT, giữ lịch tập thử']],
        ['BÁM ĐUỔI', ['Gửi 5 tin nhắn trong 7 ngày cho khách chưa đăng ký: phòng tập thật, buổi tập thử, hội viên kể, PT']],
        ['TỚI TẬP THỬ', ['Đo chỉ số cơ thể', 'PT hướng dẫn, lên lộ trình']],
        ['GIA HẠN', ['Chào mừng hội viên, nhắc gia hạn thẻ trước hạn, ưu đãi gia hạn sớm qua ZBS']],
      ],
    },
  };
})();
