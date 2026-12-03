/* Kịch bản: THỰC PHẨM BÁN LẺ (nước tương, tương ớt, bán combo) — BẢN TRÌNH CHIẾU, nhóm THƯƠNG MẠI ĐIỆN TỬ.
   Làm 03/12/2026 theo yêu cầu "TMDT thực phẩm bán lẻ (nước tương, tương ớt, bán combo...)".
   Từ 23/11/2026 bỏ demo chat vào thẳng (&demo): file chỉ có phần deck cho Bài 1 (slide), không viết steps/features.
   Mạch chính khớp Bài 2 (demo/bai2/kich-ban-thuc-pham-ban-le-tc.js): chị Hân hỏi giá combo → AI báo giá combo Bếp Nhà, hỏi cay vừa / cay nồng
   → khách chọn combo Gia Đình cay vừa → AI hỏi mấy combo → xin SĐT + địa chỉ → lên đơn.
   Theo quy tắc 25/11/2026: AI chỉ báo giá, gửi ảnh, hỏi vị, hỏi số lượng, xin SĐT + địa chỉ; không check khách cũ/mới, không tự tính số chai cho khách.
   Slide "AI không trả lời bừa": AI sai hứa "không có chất bảo quản, mở nắp để ngoài cả năm không hư".
   Tên shop (Gia Vị Bếp Quê), mã, giá, khách, SĐT, địa chỉ: dữ liệu minh họa. Ảnh: Unsplash, ảnh thật, không nhãn hiệu; dùng đường dẫn trong máy. */
(function () {
  const L = id => 'assets/img/u/' + id + '_800x800.jpg';
  const IMG = {
    'quang-cao': '1692302756206-3dd7506cb8f0',     // hũ tương ớt cạnh chén ớt tươi (ảnh quảng cáo)
    'nuoc-tuong': '1499126167718-c87f5c1387e8',    // rót nước tương vào đĩa
    'cham': '1711915528610-8699564923e8',          // chén nước tương, đũa
    'binh-tuong': '1766752632455-8465aab4f4be',    // bình gốm + chai nước tương
    'tuong-ot-thia': '1764312194474-5996b4c1a4ff', // muỗng gỗ múc tương ớt
    'tuong-ot-bat': '1764312899300-e680811f58fb',  // tương ớt trong chén trắng
    'sa-te': '1791321829876-d4c0bcb4391f',         // sa tế ớt
    'ot-tuoi': '1757577244288-5ef1ec654d6c',       // ớt đỏ tươi
    'cham-chua-ngot': '1615810227931-4d9f62fd02aa',// chén nước chấm đỏ
    'cac-loai-sot': '1563599175592-c58dc214deff',  // 10 chén gia vị trên khay gỗ
    'dau-ot': '1791409700336-6ca5d8ffd5cb',        // dầu ớt giòn
    'cha-gio': '1515022376298-7333f33e704b',       // chả giò chiên
    'tuong-ot-toi': '1612192666439-e94eaf8083bd',  // chén tương ớt tỏi
    'goi-cuon': '1761315413785-0bf98364ceab',      // gỏi cuốn với nước chấm
  };

  window.KICH_BAN = {
    logo: 'https://preny.ai/images/logo.svg',
    shop: { name: 'Gia Vị Bếp Quê', initials: 'BQ' },
    headline: { pre: 'Hệ thống AI chatbot giúp tăng trung bình', em: '55% tỷ lệ chốt đơn' },
    sub: 'Tự động hóa toàn bộ quy trình chốt đơn, bám đuổi, lên đơn và chăm sóc khách để tăng hiệu quả bán hàng.',
    cta: 'Dùng thử miễn phí tại **preny.ai**\nHotline **0389 647 778**',

    images: Object.fromEntries(Object.entries(IMG).map(([k, id]) => [k, L(id)])),

    deck: {
      demoDoc: {
        khach: 'Hân',
        sanPham: 'Combo nước tương + tương ớt',
        binhLuan: 'Combo này giá sao shop?',
        post: {
          tieuDe: 'COMBO NƯỚC TƯƠNG + TƯƠNG ỚT NHÀ LÀM 🌶️',
          dong: ['Nước tương lên men tự nhiên', 'Tương ớt xay từ ớt tươi, cay vừa / cay nồng', 'Combo Bếp Nhà 2 + 2 chỉ 129K', 'Giao nhanh toàn quốc'],
          anh: ['quang-cao', 'nuoc-tuong', 'tuong-ot-bat', 'cac-loai-sot'],
        },
      },
      dashboard: [
        { ten: 'Combo <span class="grad">Bếp Nhà</span>', den: '15/06/2026', khach: 52, tyLe: 0.57 },
        { ten: 'Tương ớt <span class="grad">cay nồng</span>', den: '20/07/2026', khach: 38, tyLe: 0.54 },
        { ten: 'Hộp quà <span class="grad">gia vị</span>', den: '25/08/2026', khach: 29, tyLe: 0.59 },
      ],
      chatbot: {
        chat: [
          { ref: { img: L(IMG['quang-cao']), ten: 'Combo nước tương + tương ớt' } },
          { kh: 'Combo này giá sao shop?' },
          { ai: 'Dạ **combo Bếp Nhà** gồm 2 chai nước tương 500ml + 2 chai tương ớt 250g, giá **129.000đ** ạ. Nhà mình ăn **cay vừa hay cay nồng** ạ?', meta: '⚡ Preny AI trả lời sau 2 giây' },
          { kh: 'cay vừa, có combo nào nhiều hơn ko e' },
          { ai: 'Dạ có **combo Gia Đình** 4 nước tương + 4 tương ớt, giá **249.000đ**, **miễn ship** ạ. Chị lấy **mấy combo** ạ?' },
          { kh: '1 combo thôi e' },
          { ai: 'Dạ 1 combo Gia Đình, tương ớt cay vừa ạ. Chị gửi em **SĐT và địa chỉ** để em lên đơn nha.' },
          { kh: 'Hân, 0907 182 456, 52 Lê Văn Sỹ P.11 Phú Nhuận' },
          { don: true },
          { ok: true },
        ],
        don: {
          ten: 'Hân', sdt: '0907 182 456', diaChi: '52 Lê Văn Sỹ, P.11, Q. Phú Nhuận', ma: '#BQ26124', phi: 'Miễn phí',
          sp: [
            { img: L(IMG['cac-loai-sot']), ten: 'Combo Gia Đình · 4 nước tương + 4 tương ớt cay vừa', sl: 1, dv: 'combo', gia: 249000 },
          ],
        },
        anh: {
          img: L(IMG['sa-te']),
          kh: 'Shop có bán sa tế như vầy ko e?',
          ai: 'Dạ có ạ, đây là **sa tế tôm** bên em, hũ **200g giá 40.000đ**, cay thơm, xào hay chấm đều được ạ. Chị lấy **mấy hũ** để em thêm vào đơn nha?',
        },
      },
      afterSale: {
        loi: 'Cảm ơn chị Hân đã đặt hàng ở Gia Vị Bếp Quê 💛 Khách mua combo bên em hay lấy thêm mấy món này ạ:',
        sp: [
          { img: L(IMG['sa-te']), ten: 'Sa tế tôm hũ 200g', gia: 40000 },
          { img: L(IMG['dau-ot']), ten: 'Dầu ớt giòn hũ 250g', gia: 50000 },
          { img: L(IMG['cham-chua-ngot']), ten: 'Nước chấm chua ngọt 500ml', gia: 30000 },
          { img: L(IMG['tuong-ot-toi']), ten: 'Tương ớt tỏi hũ 500g', gia: 60000 },
          { img: L(IMG['cac-loai-sot']), ten: 'Hộp quà 6 lọ gia vị', gia: 162000, cu: 180000 },
        ],
        khach: 'Lấy thêm c 1 hũ sa tế nhé',
        pill: '🛍 Khách lấy thêm ngay: đơn tăng từ 249.000đ lên 289.000đ',
        fmm: {
          chao: 'Chào chị Hân 👋 Sắp Tết rồi, Gia Vị Bếp Quê có hộp quà gia vị để biếu, em gửi chị xem nha!',
          img: L(IMG['cac-loai-sot']), nhan: 'HỘP QUÀ GIA VỊ TẾT',
          ten: 'Hộp quà 6 lọ gia vị', mo: 'Giảm 15% cho khách đã mua.', nut: 'Đặt hộp quà',
        },
        zbs: {
          ten: 'Tặng chị Hân voucher 20.000đ',
          mo: 'Cảm ơn chị đã mua hàng tại Gia Vị Bếp Quê. Gửi chị ưu đãi cho lần mua tiếp theo:',
          dong: [['Mã voucher', '**BEPQUE20**'], ['Ưu đãi', 'Giảm 20.000đ đơn từ 150.000đ'], ['Hạn dùng', '31/01/2027']],
          nut: 'Dùng voucher ngay',
        },
      },
      bamDuoi: {
        cmpDung: ['Khách nhắn xong im → nhắc đúng combo khách đã hỏi (thẻ <b>#combogiavi</b> từ quảng cáo)',
                  'Báo giá xong im → bám đuổi theo giá: quà tặng, miễn ship (thẻ <b>#HoiGia</b>)',
                  'Đúng nhu cầu, đúng lý do im → khách quay lại chốt đơn'],
        hoi: 'Combo này giá sao shop?',
        traLoiThuong: 'Dạ 129K ạ.',
        refImg: L(IMG['quang-cao']), refTen: 'Combo nước tương + tương ớt',
        vd1: {
          kh: 'Tương ớt có loại ít cay cho con nít ko shop?',
          ai: 'Dạ tương ớt **cay vừa** bên em dịu hơn cay nồng, chai 250g **32.000đ** ạ. Bé nhỏ thì chị cho ăn ít thôi nha.',
          tag: '🏷 #tuongot', tagNote: 'thẻ từ quảng cáo · khách im 1 ngày',
          nhac: 'Chị ơi, em gửi chị <b>ảnh tương ớt cay vừa</b> chấm chả giò, màu đỏ tươi, vị dịu, nhà có người không ăn cay nhiều vẫn hợp ạ 🌶️',
          dung: '🎯 Theo thẻ #tuongot: nhắc đúng loại khách hỏi',
          khach: 'Ok, lấy c 2 chai cay vừa nha',
        },
        vd2: {
          kh: 'Combo Gia Đình bao nhiêu shop?',
          ai: 'Dạ combo Gia Đình 4 nước tương + 4 tương ớt giá <b>249.000đ</b> ạ.',
          tag: '🏷 #HoiGia', tagNote: 'báo giá xong khách im 1 ngày',
          nhac: 'Anh ơi, combo Gia Đình anh hỏi hôm qua, đặt trong hôm nay bên em <b>miễn ship và tặng 1 hũ sa tế mini</b> ạ. Em lên đơn cho anh nha?',
          dung: '🎯 Theo thẻ #HoiGia: bám đuổi theo giá, đúng lý do khách im',
          khach: 'Ok lên a 1 combo, cay nồng nha',
        },
      },
      binhLuan: {
        post: '<b>Combo nước tương + tương ớt</b> · lên men tự nhiên, ớt tươi xay 🌶️ Combo 2 + 2 chỉ 129K, giao toàn quốc',
        img: L(IMG['quang-cao']),
        kav: 'MK', kten: 'Anh Khôi', hoi: 'Tương ớt cay nhiều không, ship Cần Thơ được không shop?',
        traLoi: 'Dạ chào anh Khôi! Shop vừa nhắn tin tư vấn chi tiết cho anh, anh xem tin nhắn nhé 💬',
        act2: 'Nhắn tin riêng tư vấn độ cay, phí ship',
        nhan: 'Chào anh Khôi! Tương ớt bên em có <b>cay vừa</b> và <b>cay nồng</b>, combo 2 + 2 giá <b>129.000đ</b>, ship Cần Thơ <b>30.000đ</b>, 2–3 ngày tới ạ. Anh ăn <b>cay cỡ nào</b> ạ?',
        sp: { ten: 'Combo nước tương + tương ớt', gia: '129.000đ', img: L(IMG['quang-cao']) },
        khach: 'Cay nồng, lấy a 2 combo',
      },
      duLieu: {
        sai: ['Không có dữ liệu thì tự suy đoán', 'Hứa sai: không chất bảo quản, mở nắp để ngoài cả năm không hư', 'Tương ớt bị mốc, khách bức xúc, shop mất uy tín'],
        hoi: 'Tương ớt mở nắp rồi để ngoài được bao lâu e?',
        aiSai: 'Dạ để ngoài <b>cả năm không hư</b> chị, không cần cất tủ lạnh đâu ạ 🥰',
        thucTe: '⚠ Thực tế: hạn dùng in trên nhãn tính khi chưa mở; tương ớt đã mở nắp nên đậy kín, cất ngăn mát và dùng sớm',
        gian: 'Chai tương ớt để ngoài 2 tháng bị mốc rồi! Sao nói để cả năm không hư? 😠',
        cho: 'Dạ chị chờ em một chút để em kiểm tra chính xác cho chị nhé!',
        nv: 'Quản lý shop Thư · người thật',
        nvTraLoi: 'Dạ em xin lỗi chị ạ. Tương ớt đã mở nắp cần cất ngăn mát và dùng sớm. Chị đừng dùng chai đó nữa, em gửi chị chai mới miễn phí kèm đơn sau nhé!',
      },
    },
  };
})();
