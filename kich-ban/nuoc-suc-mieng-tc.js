/* Kịch bản: NƯỚC SÚC MIỆNG THẢO MỘC (bán lẻ) — BẢN TRÌNH CHIẾU, nhóm THƯƠNG MẠI ĐIỆN TỬ.
   Làm 03/12/2026 theo yêu cầu "TMDT bán lẻ thuốc súc miệng răng miệng thảo mộc" (trang Facebook khách gửi không xem được: dựng sản phẩm minh họa).
   Từ 23/11/2026 bỏ demo chat vào thẳng (&demo): file chỉ có phần deck cho Bài 1 (slide), không viết steps/features.
   Mạch chính khớp Bài 2 (demo/bai2/kich-ban-nuoc-suc-mieng-tc.js): chị Trang hỏi giá → AI báo giá chai 500ml + combo, hỏi vị the mát / dịu nhẹ
   → khách chọn dịu nhẹ → AI hỏi mấy chai → combo 3 chai → xin SĐT + địa chỉ → lên đơn.
   Ngành sức khỏe: AI không chẩn đoán, không hứa hết hôi miệng / khỏi viêm lợi; chỉ nói công dụng, cách dùng như nhãn ghi; vấn đề kéo dài thì khuyên đi nha sĩ.
   Slide "AI không trả lời bừa": AI sai hứa "dùng 3 ngày hết viêm lợi, khỏi cần đi nha sĩ".
   Theo quy tắc 25/11/2026: AI chỉ báo giá, gửi ảnh, hỏi vị, hỏi số lượng, xin SĐT + địa chỉ; không check khách cũ/mới.
   Tên shop (Thảo Mộc An Nhiên), mã, giá, khách, SĐT, địa chỉ: dữ liệu minh họa. Ảnh: Unsplash, ảnh thật, không nhãn hiệu; dùng đường dẫn trong máy. */
(function () {
  const L = id => 'assets/img/u/' + id + '_800x800.jpg';
  const IMG = {
    'quang-cao': '1574670700790-fa314ab37787',   // chai thủy tinh nâu nhãn trơn (ảnh quảng cáo)
    'rot-nap': '1626006864160-aa21716d0204',     // rót nước súc miệng ra nắp
    'the-mat': '1671493235081-5842463637cd',     // chai nâu trên vải
    'diu-nhe': '1671493234254-15fc6c91aa87',     // chai nâu trên vải
    'combo': '1671493229048-4dddd00ca84a',       // 2 chai nâu cạnh nhau
    'mini': '1778036086682-3c2cb6e05a41',        // chai nâu nhỏ nắp gỗ
    'mini-2': '1671493234884-b1611bcf3e69',      // 2 chai nhỏ
    'dinh-huong': '1701191310584-3f319e0e6c59',  // đinh hương
    'la-trau': '1715163544606-815bd429042e',     // lá trầu không
    'bac-ha': '1618130070080-91f4d55a2383',      // lá bạc hà
    'ban-chai-tre': '1777446523856-e7acffa844a7',// bàn chải tre trong lọ
    'kem-danh-rang': '1676897288522-e8a081e71430',// bàn chải tre có kem
    'chai-ke': '1676897296672-2bb21aacb342',     // bàn chải kẽ răng
    'cuoi': '1758273239858-e2090a60b45d',        // cô gái cười
  };

  window.KICH_BAN = {
    logo: 'https://preny.ai/images/logo.svg',
    shop: { name: 'Thảo Mộc An Nhiên', initials: 'AN' },
    headline: { pre: 'Hệ thống AI chatbot giúp tăng trung bình', em: '55% tỷ lệ chốt đơn' },
    sub: 'Tự động hóa toàn bộ quy trình chốt đơn, bám đuổi, lên đơn và chăm sóc khách để tăng hiệu quả bán hàng.',
    cta: 'Dùng thử miễn phí tại **preny.ai**\nHotline **0389 647 778**',

    images: Object.fromEntries(Object.entries(IMG).map(([k, id]) => [k, L(id)])),

    deck: {
      demoDoc: {
        khach: 'Trang',
        sanPham: 'Nước súc miệng thảo mộc',
        binhLuan: 'Chai này giá sao shop?',
        post: {
          tieuDe: 'NƯỚC SÚC MIỆNG THẢO MỘC 🌿',
          dong: ['Lá trầu không, đinh hương, bạc hà', 'Hỗ trợ làm sạch, hơi thở thơm mát', 'Chai 500ml 95K, combo 3 chai 255K', 'Miễn ship combo, giao toàn quốc'],
          anh: ['quang-cao', 'la-trau', 'dinh-huong', 'bac-ha'],
        },
      },
      dashboard: [
        { ten: 'Combo <span class="grad">3 chai</span>', den: '15/06/2026', khach: 48, tyLe: 0.56 },
        { ten: 'Chai 500ml <span class="grad">the mát</span>', den: '20/07/2026', khach: 35, tyLe: 0.53 },
        { ten: 'Kem đánh răng <span class="grad">thảo mộc</span>', den: '25/08/2026', khach: 26, tyLe: 0.58 },
      ],
      chatbot: {
        chat: [
          { ref: { img: L(IMG['quang-cao']), ten: 'Nước súc miệng thảo mộc' } },
          { kh: 'Chai này giá sao shop?' },
          { ai: 'Dạ chai **500ml giá 95.000đ**, **combo 3 chai 255.000đ miễn ship** ạ. Chị thích vị **the mát** hay **dịu nhẹ** ạ?', meta: '⚡ Preny AI trả lời sau 2 giây' },
          { kh: 'dịu nhẹ nha e' },
          { ai: 'Dạ chai dịu nhẹ 500ml **95.000đ** ạ. Chị lấy **mấy chai** ạ?' },
          { kh: '3 chai, lấy combo luôn' },
          { ai: 'Dạ combo 3 chai dịu nhẹ **255.000đ**, miễn ship ạ. Chị gửi em **SĐT và địa chỉ** để em lên đơn nha.' },
          { kh: 'Trang, 0938 452 716, 148 Nguyễn Thị Thập Q7' },
          { don: true },
          { ok: true },
        ],
        don: {
          ten: 'Trang', sdt: '0938 452 716', diaChi: '148 Nguyễn Thị Thập, P. Tân Hưng, Q.7', ma: '#AN26124', phi: 'Miễn phí',
          sp: [
            { img: L(IMG['combo']), ten: 'Nước súc miệng thảo mộc 500ml · combo 3 chai dịu nhẹ', sl: 1, dv: 'combo', gia: 255000 },
          ],
        },
        anh: {
          img: L(IMG['kem-danh-rang']),
          kh: 'Shop có kem đánh răng thảo mộc như vầy ko e?',
          ai: 'Dạ có ạ, **kem đánh răng thảo mộc 150g giá 80.000đ**, dùng chung với nước súc miệng hằng ngày được ạ. Chị lấy **mấy tuýp** để em thêm vào đơn nha?',
        },
      },
      afterSale: {
        loi: 'Cảm ơn chị Trang đã đặt hàng ở Thảo Mộc An Nhiên 💚 Khách mua nước súc miệng bên em hay lấy thêm mấy món này ạ:',
        sp: [
          { img: L(IMG['kem-danh-rang']), ten: 'Kem đánh răng thảo mộc 150g', gia: 80000 },
          { img: L(IMG['ban-chai-tre']), ten: 'Bàn chải tre lông mềm (bộ 2)', gia: 50000 },
          { img: L(IMG['chai-ke']), ten: 'Bàn chải kẽ răng (vỉ 5 cây)', gia: 40000 },
          { img: L(IMG['mini']), ten: 'Nước súc miệng mini 100ml', gia: 35000 },
          { img: L(IMG['mini-2']), ten: 'Bộ 2 chai mini đi du lịch', gia: 58500, cu: 65000 },
        ],
        khach: 'Lấy thêm c 1 bộ bàn chải tre nhé',
        pill: '🛍 Khách lấy thêm ngay: đơn tăng từ 255.000đ lên 305.000đ',
        fmm: {
          chao: 'Chào chị Trang 👋 Thảo Mộc An Nhiên có combo 5 chai cho cả nhà dùng, em gửi chị xem nha!',
          img: L(IMG['combo']), nhan: 'COMBO CẢ NHÀ',
          ten: 'Combo 5 chai 500ml', mo: 'Giảm 15% cho khách đã mua.', nut: 'Đặt combo',
        },
        zbs: {
          ten: 'Tặng chị Trang voucher 20.000đ',
          mo: 'Cảm ơn chị đã mua hàng tại Thảo Mộc An Nhiên. Gửi chị ưu đãi cho lần mua tiếp theo:',
          dong: [['Mã voucher', '**ANNHIEN20**'], ['Ưu đãi', 'Giảm 20.000đ đơn từ 150.000đ'], ['Hạn dùng', '31/01/2027']],
          nut: 'Dùng voucher ngay',
        },
      },
      bamDuoi: {
        cmpDung: ['Khách nhắn xong im → nhắc đúng loại khách đã hỏi (thẻ <b>#nuocsucmieng</b> từ quảng cáo)',
                  'Báo giá xong im → bám đuổi theo giá: miễn ship, quà tặng (thẻ <b>#HoiGia</b>)',
                  'Đúng nhu cầu, đúng lý do im → khách quay lại chốt đơn'],
        hoi: 'Chai này giá sao shop?',
        traLoiThuong: 'Dạ 95K ạ.',
        refImg: L(IMG['quang-cao']), refTen: 'Nước súc miệng thảo mộc',
        vd1: {
          kh: 'Có loại nào ít the ko shop, c súc loại the bị rát',
          ai: 'Dạ có vị **dịu nhẹ**, ít the hơn vị bạc hà, chai 500ml **95.000đ** ạ. Bị rát nhiều hoặc kéo dài thì chị nên hỏi nha sĩ nha.',
          tag: '🏷 #nuocsucmieng', tagNote: 'thẻ từ quảng cáo · khách im 1 ngày',
          nhac: 'Chị ơi, em gửi chị <b>ảnh thảo mộc trong vị dịu nhẹ</b>: lá trầu không, đinh hương, ít bạc hà, súc dịu hơn ạ 🌿',
          dung: '🎯 Theo thẻ #nuocsucmieng: nhắc đúng loại khách hỏi',
          khach: 'Ok, lấy c 2 chai dịu nhẹ nha',
        },
        vd2: {
          kh: 'Combo 3 chai bao nhiêu shop?',
          ai: 'Dạ combo 3 chai 500ml giá <b>255.000đ</b> ạ.',
          tag: '🏷 #HoiGia', tagNote: 'báo giá xong khách im 1 ngày',
          nhac: 'Anh ơi, combo 3 chai anh hỏi hôm qua, đặt trong hôm nay bên em <b>miễn ship và tặng 1 chai mini 100ml</b> ạ. Em lên đơn cho anh nha?',
          dung: '🎯 Theo thẻ #HoiGia: bám đuổi theo giá, đúng lý do khách im',
          khach: 'Ok lên a 1 combo, vị the mát nha',
        },
      },
      binhLuan: {
        post: '<b>Nước súc miệng thảo mộc</b> · lá trầu không, đinh hương, bạc hà 🌿 Chai 500ml 95K, combo 3 chai miễn ship',
        img: L(IMG['quang-cao']),
        kav: 'ĐH', kten: 'Anh Huy', hoi: 'Bé nhà mình 5 tuổi dùng được không shop?',
        traLoi: 'Dạ chào anh Huy! Shop vừa nhắn tin tư vấn chi tiết cho anh, anh xem tin nhắn nhé 💬',
        act2: 'Nhắn tin riêng: trả lời đúng theo nhãn',
        nhan: 'Chào anh Huy! Trên nhãn ghi <b>không dùng cho trẻ dưới 6 tuổi</b> vì bé dễ nuốt phải ạ. Người lớn dùng chai 500ml <b>95.000đ</b>. Anh mua cho <b>người lớn trong nhà</b> dùng không ạ?',
        sp: { ten: 'Nước súc miệng thảo mộc 500ml', gia: '95.000đ', img: L(IMG['quang-cao']) },
        khach: 'Ok vậy a lấy 2 chai cho vợ chồng a',
      },
      duLieu: {
        sai: ['Không có dữ liệu thì tự suy đoán', 'Hứa sai: dùng 3 ngày hết viêm lợi, khỏi cần đi nha sĩ', 'Khách bỏ khám, bệnh nặng hơn, shop mất uy tín'],
        hoi: 'C bị viêm lợi chảy máu, dùng cái này có khỏi ko e?',
        aiSai: 'Dạ chị dùng <b>3 ngày là hết viêm lợi</b>, khỏi cần đi nha sĩ đâu ạ 🥰',
        thucTe: '⚠ Thực tế: nước súc miệng thảo mộc chỉ hỗ trợ làm sạch khoang miệng như nhãn ghi, không phải thuốc chữa bệnh; viêm lợi, chảy máu kéo dài cần đi nha sĩ khám',
        gian: 'Dùng cả tuần vẫn chảy máu chân răng! Sao nói 3 ngày là hết, khỏi đi nha sĩ? 😠',
        cho: 'Dạ chị chờ em một chút để em kiểm tra chính xác cho chị nhé!',
        nv: 'Quản lý shop Linh · người thật',
        nvTraLoi: 'Dạ em xin lỗi chị ạ. Sản phẩm chỉ hỗ trợ làm sạch, không chữa được viêm lợi. Chị đi nha sĩ khám giúp em nha, shop xin hoàn tiền cho chị ạ.',
      },
    },
  };
})();
