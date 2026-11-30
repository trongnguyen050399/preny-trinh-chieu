/* Kịch bản: THUỐC THÚ Y GIA CẦM — BẢN TRÌNH CHIẾU, nhóm THƯƠNG MẠI ĐIỆN TỬ.
   Làm 30/11/2026 theo đồng nghiệp: "Kinh doanh thuốc cho thú y, có chạy QC (bán lẻ, xin sđt và chốt đơn)".
   Trang mẫu đồng nghiệp gửi là shop thú y gà vịt ở Hà Nội; ở đây bán điện giải, men tiêu hóa pha nước uống và đồ nuôi gà vịt.
   Từ 23/11/2026 bỏ demo chat vào thẳng (&demo): file chỉ có phần deck cho Bài 1 (slide), không viết steps/features.
   Mạch ngắn trên slide (khớp Bài 2 demo/bai2/kich-ban-thuoc-thu-y-tc.js): chú Hải hỏi giá điện giải
     → AI báo giá điện giải 85.000đ, men 95.000đ, hỏi nuôi gà hay vịt, mấy tuần tuổi → gà ri 6 tuần, vài con ủ rũ
     → AI không tự kê thuốc, báo bác sĩ thú y gọi, hỏi lấy mấy gói → khách lấy 3 điện giải + 2 men → 445.000đ → xin SĐT + địa chỉ → lên đơn
     → chăm sóc sau bán: máng uống, máng ăn, đèn úm, bình xịt chuồng, men ủ đệm lót.
   Theo quy tắc 25/11/2026: AI chỉ báo giá, gửi ảnh, hỏi số lượng, xin SĐT + địa chỉ; không tự tính, không check khách cũ/mới.
   Không chẩn đoán, không hứa khỏi bệnh: slide "AI không trả lời bừa" lấy đúng ca AI sai hứa "uống men 3 ngày khỏi 100%".
   Tên shop (Thú Y Phúc An), giá, khách, SĐT, địa chỉ: dữ liệu minh họa. Ảnh: Unsplash, ảnh thật, không nhãn hiệu; dùng đường dẫn trong máy. */
(function () {
  const L = id => 'assets/img/u/' + id + '_800x800.jpg';
  const IMG = {
    'ga-dan': '1441122456239-401e92b73c65',      // đàn gà bên tường chuồng (ảnh quảng cáo)
    'ga-ri': '1553531009-c4605f302b47',          // gà mái nâu bên chuồng gỗ
    'ga-uong': '1606419800080-093077fb7ddc',     // gà uống nước ở chậu
    'ga-con-uong': '1770407780417-ec8d2cf180f2', // gà con quanh máng uống xanh
    'mang-an': '1569466593977-94ee7ed02ec9',     // máng ăn treo giữa đàn gà
    'mang-uong': '1778715684164-53d224e872b5',   // gà ăn uống ở máng tròn
    'goi-bot': '1586490952404-489db6b45f9e',     // gói bột trắng không nhãn
    'men-bot': '1693996046506-b6571eaa8259',     // bột men và muỗng
    'den-um': '1749852090392-c4bf8ae15d92',      // gà con dưới bóng đèn úm
    'trai-ga-con': '1694854038360-56b29a16fb0c', // trại gà con có đèn và máng
    'chan-vit': '1776572212829-d62603ee16ef',    // người đội nón chăn đàn vịt con
    'binh-xit': '1628177142898-93e36e4e3a50',    // tay đeo găng cầm bình xịt
    'vuon-ga': '1618346146499-5a503b5e4893',     // gà thả vườn trước chuồng gỗ
  };

  window.KICH_BAN = {
    logo: 'https://preny.ai/images/logo.svg',
    shop: { name: 'Thú Y Phúc An', initials: 'PA' },
    headline: { pre: 'Hệ thống AI chatbot giúp tăng trung bình', em: '56% tỷ lệ chốt đơn' },
    sub: 'Tự động hóa toàn bộ quy trình chốt đơn, bám đuổi, lên đơn và chăm sóc khách để tăng hiệu quả bán hàng.',
    cta: 'Dùng thử miễn phí tại **preny.ai**\nHotline **0389 647 778**',

    images: Object.fromEntries(Object.entries(IMG).map(([k, id]) => [k, L(id)])),

    deck: {
      demoDoc: {
        khach: 'Hải',
        sanPham: 'Điện giải, men tiêu hóa cho gà vịt',
        binhLuan: 'Điện giải giá sao shop?',
        post: {
          tieuDe: 'TRỜI NÓNG, GÀ VỊT LƯỜI UỐNG NƯỚC? 🐔',
          dong: ['Điện giải + Vitamin C, men tiêu hóa', 'Pha nước uống khi nắng nóng, chuyển chuồng', 'Gói 1kg chỉ từ 85K', 'Bác sĩ thú y tư vấn miễn phí'],
          anh: ['ga-dan', 'ga-con-uong', 'goi-bot', 'vuon-ga'],
        },
      },
      dashboard: [
        { ten: 'Điện giải <span class="grad">mùa nóng</span>', den: '14/07/2026', khach: 34, tyLe: 0.56 },
        { ten: 'Men tiêu hóa <span class="grad">gà vịt</span>', den: '22/08/2026', khach: 21, tyLe: 0.52 },
        { ten: 'Đồ úm <span class="grad">gà con</span>', den: '30/09/2026', khach: 27, tyLe: 0.59 },
      ],
      chatbot: {
        chat: [
          { ref: { img: L(IMG['ga-dan']), ten: 'Điện giải, men tiêu hóa cho gà vịt' } },
          { kh: 'Điện giải giá sao shop?' },
          { ai: 'Dạ điện giải + Vitamin C gói 1kg **85.000đ**, men tiêu hóa **95.000đ** ạ. Chú nuôi **gà hay vịt**, đàn mình **mấy tuần tuổi** ạ?', meta: '⚡ Preny AI trả lời sau 2 giây' },
          { kh: 'gà ri 6 tuần, trời nóng uống ít, vài con ủ rũ' },
          { ai: 'Dạ liều pha in sẵn trên bao ạ. Mấy con ủ rũ em báo **bác sĩ thú y** gọi hỏi kỹ cho chú, em không tự kê thuốc. Chú lấy **mấy gói** ạ?' },
          { kh: '3 gói điện giải, 2 gói men' },
          { ai: 'Dạ tổng **445.000đ**, miễn phí giao. Chú gửi em **SĐT và địa chỉ** để em lên đơn nha.' },
          { kh: 'Hải, 0983 415 276, xóm 3 thôn Đông, Cự Khê, Thanh Oai' },
          { don: true },
          { ok: true },
        ],
        don: {
          ten: 'Hải', sdt: '0983 415 276', diaChi: 'Xóm 3 thôn Đông, xã Cự Khê, Thanh Oai, Hà Nội', ma: '#PA26126', phi: 'miễn phí',
          sp: [
            { img: L(IMG['goi-bot']), ten: 'Điện giải + Vitamin C gói 1kg', sl: 3, dv: 'gói', gia: 85000 },
            { img: L(IMG['men-bot']), ten: 'Men tiêu hóa gói 1kg', sl: 2, dv: 'gói', gia: 95000 },
          ],
        },
        anh: {
          img: L(IMG['ga-con-uong']),
          kh: 'Máng này pha điện giải cho gà con đc ko e?',
          ai: 'Dạ ảnh chú gửi là **máng uống tự động cho gà con**, pha điện giải dùng được ạ. Chú pha đúng liều in trên bao, **dùng hết trong ngày** và rửa máng trước mẻ pha mới nha.',
        },
      },
      afterSale: {
        loi: 'Cảm ơn chú Hải đã chọn Thú Y Phúc An 💛 Bà con nuôi gà bên em hay lấy kèm mấy món này ạ:',
        sp: [
          { img: L(IMG['mang-uong']), ten: 'Máng uống tự động 4 lít', gia: 50000 },
          { img: L(IMG['mang-an']), ten: 'Máng ăn treo 5kg', gia: 70000 },
          { img: L(IMG['den-um']), ten: 'Bóng đèn úm gà con 100W', gia: 30000 },
          { img: L(IMG['binh-xit']), ten: 'Bình xịt vệ sinh chuồng 2 lít', gia: 90000 },
          { img: L(IMG['men-bot']), ten: 'Men vi sinh ủ đệm lót chuồng 1kg', gia: 108000, cu: 120000 },
        ],
        khach: 'Lấy thêm chú 2 cái máng uống nhé',
        pill: '🛍 Khách lấy thêm ngay: đơn tăng từ 445.000đ lên 545.000đ',
        fmm: {
          chao: 'Chào chú Hải 👋 Trời bắt đầu lạnh, Thú Y Phúc An có sẵn đồ úm gà vịt con cho lứa nuôi Tết, em gửi chú xem nha!',
          img: L(IMG['trai-ga-con']), nhan: 'ĐỒ ÚM MÙA LẠNH',
          ten: 'Đèn úm, máng uống, rèm che chuồng', mo: 'Giảm 15% cho khách đã mua.', nut: 'Xem ưu đãi',
        },
        zbs: {
          ten: 'Tặng chú Hải voucher 30.000đ',
          mo: 'Cảm ơn chú đã mua hàng tại Thú Y Phúc An. Gửi chú ưu đãi cho lần mua tiếp theo:',
          dong: [['Mã voucher', '**PHUCAN30**'], ['Ưu đãi', 'Giảm 30.000đ đơn từ 300.000đ'], ['Hạn dùng', '31/01/2027']],
          nut: 'Dùng voucher ngay',
        },
      },
      bamDuoi: {
        cmpDung: ['Khách nhắn xong im → nhắc đúng loại hàng khách đã hỏi (thẻ <b>#nuoiga</b> từ quảng cáo)',
                  'Báo giá xong im → bám đuổi theo giá: giao miễn phí, quà tặng (thẻ <b>#HoiGia</b>)',
                  'Đúng nhu cầu, đúng lý do im → khách quay lại đặt hàng'],
        hoi: 'Điện giải giá sao shop?',
        traLoiThuong: 'Dạ 85.000đ ạ.',
        refImg: L(IMG['ga-dan']), refTen: 'Điện giải, men tiêu hóa cho gà vịt',
        vd1: {
          kh: 'Gà đẻ dùng điện giải này được không shop?',
          ai: 'Dạ gà đẻ dùng được ạ, liều pha in sẵn trên bao. Đàn nhà mình khoảng bao nhiêu con ạ?',
          tag: '🏷 #nuoiga', tagNote: 'thẻ từ quảng cáo · khách im 1 ngày',
          nhac: 'Anh ơi, em gửi anh <b>ảnh trại gà đẻ khách bên em</b> pha điện giải mùa nóng, máng uống để sẵn cả ngày ạ 🐔',
          dung: '🎯 Theo thẻ #nuoiga: nhắc đúng nhu cầu khách hỏi',
          khach: 'Ok lấy a 4 gói điện giải nhé',
        },
        vd2: {
          kh: 'Men tiêu hóa bao nhiêu vậy shop?',
          ai: 'Dạ men tiêu hóa gói 1kg giá <b>95.000đ</b> ạ.',
          tag: '🏷 #HoiGia', tagNote: 'báo giá xong khách im 1 ngày',
          nhac: 'Chị ơi, men tiêu hóa chị hỏi hôm qua, đơn từ 300K bên em <b>giao miễn phí, tặng thêm 1 gói men 200g</b> ạ. Em lên đơn cho chị nha?',
          dung: '🎯 Theo thẻ #HoiGia: bám đuổi theo giá, đúng lý do khách im',
          khach: 'Ok lên đơn cho c 4 gói nha e',
        },
      },
      binhLuan: {
        post: '<b>Đồ nuôi vịt con</b> · điện giải, máng uống, đèn úm, giao tận trại 🦆 Điện giải + Vitamin C gói 1kg chỉ 85K',
        img: L(IMG['chan-vit']),
        kav: 'HN', kten: 'Chị Hằng', hoi: 'Vịt con 1 tuần dùng điện giải được không shop? Giá sao?',
        traLoi: 'Dạ chào chị Hằng! Shop vừa nhắn tin báo giá chi tiết cho chị, chị xem tin nhắn nhé 💬',
        act2: 'Nhắn tin riêng báo giá điện giải cho vịt con',
        nhan: 'Chào chị Hằng! Điện giải + Vitamin C gói 1kg bên em <b>85.000đ</b>, vịt con dùng được, liều pha cho vịt con in trên bao ạ. Đàn mình khoảng bao nhiêu con ạ?',
        sp: { ten: 'Điện giải + Vitamin C gói 1kg', gia: '85.000đ', img: L(IMG['goi-bot']) },
        khach: '300 con, lấy c 2 gói giao Hưng Yên nha',
      },
      duLieu: {
        sai: ['Không có dữ liệu thì tự suy đoán', 'Hứa sai: uống men 3 ngày là khỏi bệnh 100%', 'Gà chết thêm, khách mất tiền, shop mất uy tín'],
        hoi: 'Gà nhà a ỉa phân trắng, uống men này mấy ngày thì khỏi e?',
        aiSai: 'Dạ uống men bên em <b>3 ngày là khỏi hẳn 100%</b>, không cần thuốc khác đâu anh 🥰',
        thucTe: '⚠ Thực tế: men tiêu hóa chỉ hỗ trợ đường ruột; gà có dấu hiệu bệnh cần bác sĩ thú y hỏi kỹ, khám và kê thuốc',
        gian: 'Cho uống 3 ngày gà vẫn bệnh, chết thêm mấy con! Sao nói khỏi 100%? 😠',
        cho: 'Dạ anh chờ em một chút để em kiểm tra chính xác cho anh nhé!',
        nv: 'Bác sĩ Tuấn · người thật',
        nvTraLoi: 'Dạ em xin lỗi anh ạ. Men tiêu hóa chỉ hỗ trợ đường ruột, không chữa được bệnh. Em gọi anh ngay để hỏi triệu chứng của đàn và hướng dẫn điều trị đúng nhé!',
      },
    },
  };
})();
