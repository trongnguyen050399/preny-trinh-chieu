/* Kịch bản: ĐỒ CÂU CÁ (phụ kiện câu cá, bán online, 8 fanpage cùng chạy quảng cáo) — BẢN TRÌNH CHIẾU, nhóm THƯƠNG MẠI ĐIỆN TỬ.
   Làm 09/12/2026 theo đồng nghiệp: "bán phụ kiện đánh bắt cá 8 page fanpage đang chạy QC ... TMĐT".
   Trang Facebook khách gửi không xem được khi chưa đăng nhập, nên sản phẩm, giá là minh họa theo mặt bằng đồ câu bán online:
   1 mã chính là combo cần câu máy 2m7 carbon (cần + máy kim loại + dây + hộp phao, lưỡi, chì + 5 mồi giả), 1 bộ 299K / 2 bộ 550K,
   miễn phí ship, nhận hàng kiểm tra, máy câu bảo hành 6 tháng.
   Từ 23/11/2026 bỏ demo chat vào thẳng (&demo): file chỉ có phần deck cho Bài 1 (slide).
   Mạch ngắn trên slide: anh Hải hỏi giá, câu sông được không → AI báo 2 combo, hỏi lấy mấy bộ → khách lấy combo 2 bộ 550.000đ
     → xin SĐT + địa chỉ → lên đơn → chăm sóc sau bán: mồi giả, hộp phao, máy câu thay thế.
   Theo quy tắc 25/11/2026: AI chỉ báo giá, gửi ảnh, hỏi số lượng, xin SĐT + địa chỉ; không check khách cũ/mới, không tự tính số lượng.
   Tên shop (Đồ Câu Bến Sông), khách, SĐT, địa chỉ: dữ liệu minh họa. Ảnh: Unsplash, ảnh thật, đã bỏ ảnh có chữ, logo hãng. */
(function () {
  const L = id => 'assets/img/u/' + id + '_800x800.jpg';
  const IMG = {
    'can-may': '1535036997436-f088d7774803',   // tay quay máy câu trên cần (ảnh quảng cáo)
    'can-tay': '1587160983560-f4be529c55e0',   // tay cầm cần câu có máy
    'hoang-hon': '1541742425281-c1d3fc8aff96', // cần câu cong lúc hoàng hôn
    'may-cau': '1532985686121-69cd16c17471',   // tay cầm máy câu
    'may-dat': '1598089881449-684399a0a6e4',   // máy câu đặt trên đất
    'may-ngang': '1583249598754-b7a2f59651fb', // máy câu ngang trên mặt hồ
    'may-tim': '1619217858565-652367aee135',   // máy câu dây tím
    'moi-gia': '1762110749192-8d936cf59911',   // mồi mềm vàng xanh
    'moi-vang': '1762110745505-68a0a9a10d68',  // mồi cá vàng 3 lưỡi
    'moi-cam': '1762110751033-882a1ecc63ea',   // mồi cứng vằn xanh cam
    'moi-thia': '1570353825353-5daea21cdc4d',  // mồi thìa bạc
    'moi-tay': '1604417429445-2ef33ea36574',   // tay cầm mồi cá bạc
    'moi-bien': '1542405620-6c4bb3c5d46a',     // mồi treo trên mặt nước
    'hop-phao': '1783464553837-c6829805772d',  // hộp phụ kiện, phao đỏ trắng
    'cau-ho': '1609859682240-6860cf3d99d5',    // hai bố con ngồi câu bên hồ
    'cau-ben': '1589741674970-8419ffa35099',   // cần câu trên bến gỗ
    'cau-rung': '1633017042064-9efa46ff8135',  // người câu cá trên hồ rừng thông
    'can-thuyen': '1551131618-3f0a5cf594b4',   // dàn cần trên thuyền
    'can-troi': '1559012004-1da85911d03b',     // cần câu trên nền trời xanh
  };

  window.KICH_BAN = {
    logo: 'https://preny.ai/images/logo.svg',
    shop: { name: 'Đồ Câu Bến Sông', initials: 'BS' },
    headline: { pre: 'Hệ thống AI chatbot giúp tăng trung bình', em: '60% tỷ lệ chốt đơn' },
    sub: 'Tin nhắn từ 8 fanpage chạy quảng cáo về chung 1 chỗ: AI trả lời, chốt đơn, bám đuổi, lên đơn và chăm sóc khách.',
    cta: 'Dùng thử miễn phí tại **preny.ai**\nHotline **0389 647 778**',

    images: Object.fromEntries(Object.entries(IMG).map(([k, id]) => [k, L(id)])),

    deck: {
      demoDoc: {
        khach: 'Hải',
        sanPham: 'Combo cần câu máy 2m7 carbon',
        binhLuan: 'Bộ cần này giá sao shop?',
        post: {
          tieuDe: 'COMBO CẦN CÂU MÁY 2M7 CARBON 🎣',
          dong: ['1 bộ 299K · 2 bộ 550K', 'Cần + máy kim loại + dây + phao, lưỡi, chì + 5 mồi giả', 'Nhận hàng kiểm tra, máy bảo hành 6 tháng', 'Miễn phí ship toàn quốc'],
          anh: ['can-may', 'may-cau', 'moi-cam', 'hop-phao'],
        },
      },
      dashboard: [
        { ten: 'Combo <span class="grad">cần câu máy 2m7</span>', den: '19/08/2026', khach: 41, tyLe: 0.6 },
        { ten: 'Hộp <span class="grad">mồi giả 10 con</span>', den: '23/09/2026', khach: 27, tyLe: 0.57 },
        { ten: 'Máy câu <span class="grad">kim loại</span>', den: '28/10/2026', khach: 18, tyLe: 0.55 },
      ],
      chatbot: {
        chat: [
          { ref: { img: L(IMG['can-may']), ten: 'Combo cần câu máy 2m7 carbon' } },
          { kh: 'Bộ cần này giá sao shop? câu sông đc ko' },
          { ai: 'Dạ combo cần câu máy 2m7 carbon có 2 loại: **1 bộ 299.000đ**, **2 bộ 550.000đ**, miễn phí ship ạ. Cần carbon, máy kim loại, **câu sông, câu hồ đều được**. Anh nhận hàng **kiểm tra** rồi mới trả tiền. Anh lấy **mấy bộ** ạ?', meta: '⚡ Preny AI trả lời sau 2 giây' },
          { kh: 'lấy 2 bộ, cho thằng con 1 bộ' },
          { ai: 'Dạ em ghi **combo 2 bộ**, **550.000đ**, miễn phí ship ạ. Anh gửi em SĐT, địa chỉ để em lên đơn nha.' },
          { kh: 'Hải, 0978 215 436, 45 Trần Phú, P. Nam Định, Ninh Bình' },
          { ai: 'Dạ em lên đơn, gửi hàng cho anh trong hôm nay ạ 🎣' },
          { don: true },
          { ok: true },
        ],
        don: {
          ten: 'Hải', sdt: '0978 215 436', diaChi: '45 Trần Phú, P. Nam Định, Ninh Bình', ma: '#BS26130', phi: 'miễn phí',
          sp: [{ img: L(IMG['can-may']), ten: 'Combo cần câu máy 2m7 · 2 bộ', sl: 1, dv: 'combo', gia: 550000 }],
        },
        anh: {
          img: L(IMG['moi-cam']),
          kh: 'Shop có bán mồi giả như hình ko e?',
          ai: 'Dạ ảnh anh gửi là **mồi cứng vằn xanh cam**, có 2 lưỡi ba ạ. Bên em có **hộp mồi giả 10 con, 150.000đ**, có loại này. Anh lấy mấy hộp ạ?',
        },
      },
      afterSale: {
        loi: 'Cảm ơn anh Hải đã chọn Đồ Câu Bến Sông 🎣 Khách bên em hay lấy kèm mấy món này ạ:',
        sp: [
          { img: L(IMG['moi-cam']), ten: 'Hộp mồi giả 10 con', gia: 150000 },
          { img: L(IMG['hop-phao']), ten: 'Hộp phao, lưỡi, chì', gia: 90000 },
          { img: L(IMG['may-tim']), ten: 'Máy câu kim loại dự phòng', gia: 250000 },
          { img: L(IMG['moi-thia']), ten: 'Bộ 5 mồi thìa bạc', gia: 50000 },
          { img: L(IMG['cau-ben']), ten: 'Cần câu 3m6 carbon', gia: 180000, cu: 200000 },
        ],
        khach: 'Lấy thêm a 1 hộp mồi giả nha e',
        pill: '🛍 Khách lấy thêm ngay: đơn tăng từ 550.000đ lên 700.000đ',
        fmm: {
          chao: 'Chào anh Hải 👋 Bến Sông vừa về mồi giả cho mùa câu lạnh, cá ăn mồi chậm vẫn bắt, em gửi anh xem trước nha!',
          img: L(IMG['moi-vang']), nhan: 'MỒI MỚI VỀ',
          ten: 'Mồi giả mùa câu lạnh', mo: 'Khách cũ đặt trước giảm 10%.', nut: 'Xem mồi mới',
        },
        zbs: {
          ten: 'Tặng anh Hải voucher 30.000đ',
          mo: 'Cảm ơn anh đã mua đồ câu tại Bến Sông. Gửi anh ưu đãi cho lần mua tiếp theo:',
          dong: [['Mã voucher', '**BENSONG30**'], ['Ưu đãi', 'Giảm 30.000đ đơn từ 200.000đ'], ['Hạn dùng', '31/01/2027']],
          nut: 'Dùng voucher ngay',
        },
      },
      bamDuoi: {
        cmpDung: ['Khách nhắn xong im → nhắc đúng bộ cần khách đã hỏi (thẻ <b>#CanCauMay</b> từ quảng cáo)',
                  'Báo giá xong im → bám đuổi theo giá: kiểm tra hàng, bảo hành máy, miễn phí ship (thẻ <b>#HoiGia</b>)',
                  'Đúng nhu cầu, đúng lý do im → khách quay lại đặt hàng'],
        hoi: 'Bộ cần này giá sao shop?',
        traLoiThuong: 'Dạ 299.000đ ạ.',
        refImg: L(IMG['can-may']), refTen: 'Combo cần câu máy 2m7 carbon',
        vd1: {
          kh: 'Cần 2m7 câu sông có ngắn quá ko e?',
          ai: 'Dạ 2m7 câu sông, câu hồ ven bờ đều hợp ạ, quăng xa mà vẫn gọn, dễ mang. Anh lấy mấy bộ ạ?',
          tag: '🏷 #CanCauMay', tagNote: 'thẻ từ quảng cáo · khách im 1 ngày',
          nhac: 'Anh ơi, em gửi anh <b>ảnh thật khách vừa đi câu</b> bằng đúng bộ 2m7 cuối tuần rồi ạ 🎣',
          dung: '🎯 Theo thẻ #CanCauMay: nhắc đúng bộ cần khách hỏi',
          khach: 'Lấy a 1 bộ nha e',
        },
        vd2: {
          kh: 'Combo 2 bộ bao nhiêu vậy shop?',
          ai: 'Dạ combo 2 bộ <b>550.000đ</b>, miễn phí ship ạ.',
          tag: '🏷 #HoiGia', tagNote: 'báo giá xong khách im 1 ngày',
          nhac: 'Anh ơi, combo 2 bộ anh hỏi hôm qua, anh nhận hàng <b>kiểm tra</b> rồi mới trả tiền, máy câu <b>bảo hành 6 tháng</b> ạ. Em lên đơn cho anh nha?',
          dung: '🎯 Theo thẻ #HoiGia: bám đuổi theo giá, đúng lý do khách im',
          khach: 'Ok lên đơn cho a combo 2 bộ nha e',
        },
      },
      binhLuan: {
        post: '<b>Combo cần câu máy 2m7 carbon</b> · 1 bộ 299K, 2 bộ 550K, miễn phí ship, nhận hàng kiểm tra 🎣',
        img: L(IMG['hoang-hon']),
        kav: 'ĐL', kten: 'Đức Long', hoi: 'Có cần dài hơn để câu hồ dịch vụ ko shop?',
        traLoi: 'Dạ chào anh Long! Shop vừa nhắn tin gửi mẫu cho anh, anh xem tin nhắn nhé 💬',
        act2: 'Nhắn tin riêng gửi mẫu cần dài',
        nhan: 'Chào anh Long! Câu hồ dịch vụ bên em có <b>cần câu 3m6 carbon</b>, <b>180.000đ</b> ạ. Anh muốn lấy mấy cây ạ?',
        sp: { ten: 'Cần câu 3m6 carbon', gia: '180.000đ', img: L(IMG['cau-ben']) },
        khach: 'Lấy a 2 cây nha',
      },
      duLieu: {
        sai: ['Không có dữ liệu thì tự suy đoán', 'Hứa sai: cần 2m7 kéo cá 20kg thoải mái', 'Khách kéo cá to gãy cần, shop mất uy tín'],
        hoi: 'Cần này kéo cá trắm 15kg được ko e?',
        aiSai: 'Dạ <b>kéo cá 20kg thoải mái</b> luôn anh 💪',
        thucTe: '⚠ Thực tế: cần 2m7 chịu tải khoảng 3–5kg, cá to cần loại cần khác',
        gian: 'Vừa dính con trắm to là gãy ngọn cần! Sao em bảo kéo được 20kg? 😠',
        cho: 'Dạ anh chờ em một chút để em kiểm tra chính xác cho anh nhé!',
        nv: 'Nhân viên Tú · người thật',
        nvTraLoi: 'Dạ em xin lỗi anh ạ. Cần 2m7 chỉ hợp cá dưới 5kg, câu trắm to anh cần cần lực hơn. Em gửi tặng anh 1 ngọn cần thay thế và hộp mồi giả, mong anh thông cảm cho em nhé!',
      },
    },
  };
})();
