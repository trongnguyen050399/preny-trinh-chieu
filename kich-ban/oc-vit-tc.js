/* Kịch bản: CƠ KHÍ, ỐC VÍT CÁC KIỂU (bán online nhiều mã) — BẢN TRÌNH CHIẾU, nhóm THƯƠNG MẠI ĐIỆN TỬ.
   Làm 11/12/2026 theo yêu cầu "thêm ngành cơ khí TMDT bán ốc vít các kiểu". Không có link trang, nên mã hàng, giá là minh họa:
   mã chính là vít gỗ inox 304 đầu bằng túi 500 con, 1 túi 245K / 2 túi 470K, miễn phí ship, tặng mũi bắn vít;
   các mã khác: bulong kèm ê cu M8, ê cu inox, vít bắn tôn, vít thạch cao, vít gỗ mạ vàng, tua vít, lục giác…
   Mạch ngắn trên slide: anh Dũng (thợ mộc) hỏi giá, để ngoài trời có gỉ không → AI báo 2 mức giá, hỏi cỡ và lấy mấy túi → khách lấy 2 túi cỡ 4cm
     470.000đ → xin SĐT + địa chỉ → lên đơn → chăm sóc sau bán: bulong, vít bắn tôn, lục giác.
   Theo quy tắc 25/11/2026: AI chỉ báo giá, gửi ảnh, hỏi số lượng, xin SĐT + địa chỉ; không check khách cũ/mới, không tự tính số lượng
   (khách hỏi làm 1 tủ hết bao nhiêu con thì AI không tự tính).
   Tên shop (Ốc Vít Hưng Thịnh), khách, SĐT, địa chỉ: dữ liệu minh họa. Ảnh: Unsplash, ảnh thật, đã bỏ ảnh có chữ, nhãn hãng. */
(function () {
  const L = id => 'assets/img/u/' + id + '_800x800.jpg';
  const IMG = {
    'vit-inox': '1703868671123-3deab40f66c4',   // vít đầu bằng cận cảnh (ảnh quảng cáo)
    'vit-dong': '1562936291-bfe45093d49c',      // đống vít
    'bulong': '1605701249987-f0bb9b505d06',     // bulong lắp ê cu
    'bulong-nhieu': '1607733067403-a0396fa4d3d0', // bulong nhiều cỡ
    'ecu': '1597066157837-5084c251fa34',        // ê cu (đai ốc)
    'vit-ton': '1614424428282-b2b1e72c6a4e',    // vít đầu lục giác có vành
    'vit-den': '1617123623686-2b7b339785da',    // vít đen thạch cao
    'vit-vang': '1640958899295-957d780644e7',   // vít gỗ mạ vàng
    'tua-vit': '1524224313114-ebd9c49dde82',    // tua vít
    'luc-giac': '1596812783270-8552cb0b16ab',   // khóa lục giác
    'tong-hop': '1769971361558-3e32ddc52388',   // ốc vít, long đen đủ loại
    'bulong-cu': '1773213589005-5e2083137637',  // bulong cũ gỉ trên máy (ảnh khách gửi)
    'bulong-dai': '1645462478540-48da832a8e16', // bulong dài
    'vit-may': '1613945831677-383c19ad7721',    // vít máy đầu bằng
    'vit-to': '1647427060142-c18ea9536019',     // vít đầu trụ cận cảnh
    'tho-han': '1608126842524-7e10c3b18453',    // thợ hàn khung sắt
    'khoan': '1562052579-b30d05e1ec93',         // khoan bàn khoan thép
    'tho-moc': '1769353086138-19ee65291a04',    // thợ mộc
    'lap-san': '1773430273016-630960da6aa7',    // thợ lắp sàn gỗ ngoài trời
  };

  window.KICH_BAN = {
    logo: 'https://preny.ai/images/logo.svg',
    shop: { name: 'Ốc Vít Hưng Thịnh', initials: 'HT' },
    headline: { pre: 'Hệ thống AI chatbot giúp tăng trung bình', em: '60% tỷ lệ chốt đơn' },
    sub: 'Khách bấm quảng cáo hỏi giá ốc vít: AI trả lời ngay đúng loại, đúng cỡ, gửi ảnh, chốt đơn, bám đuổi, lên đơn và chăm sóc khách.',
    cta: 'Dùng thử miễn phí tại **preny.ai**\nHotline **0389 647 778**',

    images: Object.fromEntries(Object.entries(IMG).map(([k, id]) => [k, L(id)])),

    deck: {
      demoDoc: {
        khach: 'Dũng',
        sanPham: 'Vít gỗ inox 304 đầu bằng túi 500 con',
        binhLuan: 'Vít này giá sao shop?',
        post: {
          tieuDe: 'VÍT GỖ INOX 304 ĐẦU BẰNG 🔩',
          dong: ['1 túi 500 con 245K · 2 túi 470K', 'Đủ cỡ 3cm, 4cm, 5cm', 'Tặng mũi bắn vít, đổi cỡ trong 7 ngày', 'Miễn phí ship toàn quốc'],
          anh: ['vit-inox', 'vit-dong', 'bulong', 'lap-san'],
        },
      },
      dashboard: [
        { ten: 'Vít gỗ <span class="grad">inox 304</span>', den: '19/08/2026', khach: 48, tyLe: 0.6 },
        { ten: 'Bulong, ê cu <span class="grad">các cỡ</span>', den: '23/09/2026', khach: 31, tyLe: 0.57 },
        { ten: 'Vít <span class="grad">bắn tôn</span>', den: '28/10/2026', khach: 22, tyLe: 0.55 },
      ],
      chatbot: {
        chat: [
          { ref: { img: L(IMG['vit-inox']), ten: 'Vít gỗ inox 304 đầu bằng túi 500 con' } },
          { kh: 'Vít này giá sao shop? làm ngoài trời có gỉ ko' },
          { ai: 'Dạ vít gỗ inox 304 túi 500 con: **1 túi 245.000đ**, **2 túi 470.000đ**, miễn phí ship, tặng mũi bắn vít ạ. Inox 304 **chống gỉ tốt, dùng ngoài trời được** ạ. Anh cần cỡ **3cm, 4cm hay 5cm**, lấy **mấy túi** ạ?', meta: '⚡ Preny AI trả lời sau 2 giây' },
          { kh: 'cỡ 4cm, lấy 2 túi' },
          { ai: 'Dạ em ghi **2 túi vít inox 304 cỡ 4cm**, **470.000đ**, miễn phí ship ạ. Anh gửi em SĐT, địa chỉ để em lên đơn nha.' },
          { kh: 'Dũng, 0978 352 160, 45 Nguyễn Trãi, P. Võ Cường, Bắc Ninh' },
          { ai: 'Dạ em lên đơn, gửi hàng cho anh trong hôm nay ạ 🔩' },
          { don: true },
          { ok: true },
        ],
        don: {
          ten: 'Dũng', sdt: '0978 352 160', diaChi: '45 Nguyễn Trãi, P. Võ Cường, Bắc Ninh', ma: '#HT26141', phi: 'miễn phí',
          sp: [{ img: L(IMG['vit-inox']), ten: 'Vít gỗ inox 304 cỡ 4cm · 2 túi 500 con', sl: 1, dv: 'combo', gia: 470000 }],
        },
        anh: {
          img: L(IMG['bulong-cu']),
          kh: 'Con này trên máy a gỉ hết rồi, shop có loại thay ko?',
          ai: 'Dạ trong ảnh là **bulong lục giác kèm ê cu** ạ. Bên em có **bulong ê cu M8 mạ kẽm, 180.000đ/100 bộ**, còn các cỡ khác nữa ạ. Anh đo giúp em **đường kính thân bulong** để em gửi đúng cỡ nha.',
        },
      },
      afterSale: {
        loi: 'Cảm ơn anh Dũng đã chọn Ốc Vít Hưng Thịnh 🔩 Khách bên em hay lấy kèm mấy món này ạ:',
        sp: [
          { img: L(IMG['bulong']), ten: 'Bulong ê cu M8, 100 bộ', gia: 180000 },
          { img: L(IMG['vit-ton']), ten: 'Vít bắn tôn túi 500 con', gia: 165000 },
          { img: L(IMG['vit-den']), ten: 'Vít thạch cao hộp 1000 con', gia: 135000 },
          { img: L(IMG['luc-giac']), ten: 'Bộ 9 khóa lục giác', gia: 85000 },
          { img: L(IMG['tua-vit']), ten: 'Bộ 6 tua vít', gia: 120000, cu: 150000 },
        ],
        khach: 'Lấy thêm a 1 túi vít bắn tôn nha e',
        pill: '🛍 Khách lấy thêm ngay: đơn tăng từ 470.000đ lên 635.000đ',
        fmm: {
          chao: 'Chào anh Dũng 👋 Cuối năm thợ mình nhiều công trình, Hưng Thịnh có combo ốc vít đủ cỡ, em gửi anh xem trước nha!',
          img: L(IMG['tong-hop']), nhan: 'COMBO CHO THỢ',
          ten: 'Combo ốc vít đủ cỡ', mo: 'Khách cũ đặt trước giảm 10%.', nut: 'Xem sản phẩm',
        },
        zbs: {
          ten: 'Tặng anh Dũng voucher 40.000đ',
          mo: 'Cảm ơn anh đã mua hàng tại Ốc Vít Hưng Thịnh. Gửi anh ưu đãi cho lần mua tiếp theo:',
          dong: [['Mã voucher', '**HUNGTHINH40**'], ['Ưu đãi', 'Giảm 40.000đ đơn từ 300.000đ'], ['Hạn dùng', '31/01/2027']],
          nut: 'Dùng voucher ngay',
        },
      },
      bamDuoi: {
        cmpDung: ['Khách nhắn xong im → nhắc đúng loại vít khách đã hỏi (thẻ <b>#VitInox</b> từ quảng cáo)',
                  'Báo giá xong im → bám đuổi theo giá: miễn phí ship, tặng mũi bắn vít, đổi cỡ 7 ngày (thẻ <b>#HoiGia</b>)',
                  'Đúng nhu cầu, đúng lý do im → khách quay lại đặt hàng'],
        hoi: 'Vít này giá sao shop?',
        traLoiThuong: 'Dạ 245.000đ ạ.',
        refImg: L(IMG['vit-inox']), refTen: 'Vít gỗ inox 304 đầu bằng túi 500 con',
        vd1: {
          kh: 'Vít này bắn gỗ cứng có toét đầu ko e?',
          ai: 'Dạ gỗ cứng anh khoan mồi trước rồi bắn là không toét đầu ạ. Anh lấy mấy túi ạ?',
          tag: '🏷 #VitInox', tagNote: 'thẻ từ quảng cáo · khách im 1 ngày',
          nhac: 'Anh ơi, em gửi anh <b>ảnh thật sàn gỗ ngoài trời thợ vừa lắp</b> bằng đúng loại vít này tuần rồi ạ 🔩',
          dung: '🎯 Theo thẻ #VitInox: nhắc đúng loại vít khách hỏi',
          khach: 'Lấy a 2 túi nha e',
        },
        vd2: {
          kh: '2 túi bao nhiêu vậy shop?',
          ai: 'Dạ 2 túi <b>470.000đ</b>, miễn phí ship ạ.',
          tag: '🏷 #HoiGia', tagNote: 'báo giá xong khách im 1 ngày',
          nhac: 'Anh ơi, 2 túi anh hỏi hôm qua, bên em <b>tặng mũi bắn vít</b>, nhầm cỡ <b>đổi trong 7 ngày</b> ạ. Em lên đơn cho anh nha?',
          dung: '🎯 Theo thẻ #HoiGia: bám đuổi theo giá, đúng lý do khách im',
          khach: 'Ok lên đơn cho a 2 túi nha e',
        },
      },
      binhLuan: {
        post: '<b>Vít gỗ inox 304 đầu bằng túi 500 con</b> · 1 túi 245K, 2 túi 470K, miễn phí ship, tặng mũi bắn vít 🔩',
        img: L(IMG['vit-dong']),
        kav: 'TN', kten: 'Thành Nam', hoi: 'Có bulong bắt khung sắt không shop?',
        traLoi: 'Dạ chào anh Nam! Shop vừa nhắn tin gửi mẫu cho anh, anh xem tin nhắn nhé 💬',
        act2: 'Nhắn tin riêng gửi mẫu bulong',
        nhan: 'Chào anh Nam! Bắt khung sắt bên em có <b>bulong kèm ê cu M8 mạ kẽm</b>, <b>180.000đ/100 bộ</b> ạ. Anh muốn lấy bao nhiêu bộ ạ?',
        sp: { ten: 'Bulong ê cu M8 mạ kẽm, 100 bộ', gia: '180.000đ', img: L(IMG['bulong']) },
        khach: 'Lấy a 200 bộ nha',
      },
      duLieu: {
        sai: ['Không có dữ liệu thì tự suy đoán', 'Hứa sai: inox 304 ngoài biển không bao giờ gỉ', 'Khách dùng bị ố gỉ, shop mất uy tín'],
        hoi: 'Nhà hàng sát biển dùng loại 304 này được mãi đúng ko e?',
        aiSai: 'Dạ <b>inox 304 không bao giờ gỉ</b>, sát biển dùng vô tư luôn anh 💪',
        thucTe: '⚠ Thực tế: sát biển có muối nên dùng inox 316, inox 304 hợp trong đất liền',
        gian: 'Mới mấy tháng đầu vít đã ố vàng hết! Sao em bảo không bao giờ gỉ? 😠',
        cho: 'Dạ anh chờ em một chút để em kiểm tra chính xác cho anh nhé!',
        nv: 'Nhân viên Hoa · người thật',
        nvTraLoi: 'Dạ em xin lỗi anh ạ. Sát biển có hơi muối nên cần vít inox 316. Em đổi cho anh 2 túi inox 316 cùng cỡ, bên em chịu phí ship, mong anh thông cảm cho em nhé!',
      },
    },
  };
})();
