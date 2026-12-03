/* Kịch bản: TẤM CHỐNG CHÁY · CHỐT ĐƠN LUÔN — BẢN TRÌNH CHIẾU, nhóm THƯƠNG MẠI ĐIỆN TỬ.
   Làm 03/12/2026 theo yêu cầu "tấm chống cháy, 2 cái video, 1 cái là SĐT và chốt đơn luôn,
   1 cái nếu lấy số lượng lớn thì xin SĐT về cho sale". File này là bản khách lẻ chốt đơn luôn; bản số lượng lớn: kich-ban/tam-chong-chay-si-tc.js.
   Shop bán tấm tiêu âm nan gỗ chống cháy V0, tấm tiêu âm 3D, bông khoáng cách âm; giao toàn quốc.
   Từ 23/11/2026 bỏ demo chat vào thẳng (&demo): file chỉ có phần deck cho Bài 1 (slide), không viết steps/features.
   Mạch ngắn trên slide (khớp Bài 2 demo/bai2/kich-ban-tam-chong-chay-tc.js): anh Hoàng hỏi làm phòng karaoke ở nhà
     → AI báo 415.000đ/m², hỏi dán tường hay trần, bao nhiêu m² → khách tự đo 24m², chọn màu óc chó → hỏi chống cháy thật không
     → AI: chuẩn V0 theo phiếu kiểm định, khó bắt lửa, tự tắt khi bỏ lửa, không phải không cháy tuyệt đối, gửi kèm giấy chứng nhận
     → xin SĐT + địa chỉ → lên đơn → chăm sóc sau bán: bông khoáng, tấm caro 3D, lục giác, trần tròn, mút gai.
   Theo quy tắc 25/11/2026: AI chỉ báo giá, gửi ảnh, hỏi số lượng (m² do khách tự đo), xin SĐT + địa chỉ; không tự tính số tấm, không check khách cũ/mới.
   Slide "AI không trả lời bừa" lấy đúng ca AI sai hứa "không cháy tuyệt đối, dán sát đèn nóng cũng được".
   Tên shop (Vật liệu chống cháy An Phát), mã, giá, khách, SĐT, địa chỉ: dữ liệu minh họa. Ảnh: Unsplash, ảnh thật, không nhãn hiệu; dùng đường dẫn trong máy. */
(function () {
  const L = id => 'assets/img/u/' + id + '_800x800.jpg';
  const IMG = {
    'quang-cao': '1701422052205-f75bbc1be612',   // phòng khách vách nan gỗ tiêu âm (ảnh quảng cáo)
    'slat-go': '1675528030748-d463ab87e8d5',     // TA01 nan gỗ vân sồi
    'slat-oc': '1675528030415-dc82908eeb73',     // TA02 nan gỗ óc chó
    'slat-be': '1701421048959-1e8108509834',     // TA03 nan gỗ be sáng
    'slat-tv': '1633604712918-6ab1173d0ecd',     // vách nan gỗ sau TV
    'slat-phong': '1701422052139-e72ee5e67249',  // phòng khách vách nan tối màu
    'song-3d': '1679996644490-14c2e6726d0f',     // TA04 tấm sóng 3D
    'mut-xop': '1680657438647-0ea9d2c9a825',     // mút tiêu âm gai
    'ca-ro': '1589097486539-3093d77c5657',       // tấm tiêu âm caro 3D
    'tran-tron': '1736519081062-1a34a5d76cf8',   // tấm trần tiêu âm tròn
    'luc-giac': '1657705887489-ea6199cdefa1',    // tấm lục giác bọc nỉ trên tường
    'phong-thu': '1760780567530-389d8a3fba75',   // phòng thu dán tấm tiêu âm
    'karaoke': '1679205700241-bd122d6beaa3',     // phòng hát đèn tím
    'hat-nha': '1758526213831-8f55f4e475f3',     // hai người hát karaoke ở nhà
    'bong-khoang': '1597042966400-6a94fc3621d2', // bông khoáng cách âm
    'vach': '1768321917437-1f1f6ae2ad28',        // vách có lớp bông cách âm
    'lam-viec': '1762983870490-63e5ba07105b',    // phòng làm việc tại nhà
    'phong-nhac': '1511379938547-c1f69419868d',  // phòng nhạc có đàn guitar
  };

  window.KICH_BAN = {
    logo: 'https://preny.ai/images/logo.svg',
    shop: { name: 'Vật liệu chống cháy An Phát', initials: 'AP' },
    headline: { pre: 'Hệ thống AI chatbot giúp tăng trung bình', em: '55% tỷ lệ chốt đơn' },
    sub: 'Tự động hóa toàn bộ quy trình chốt đơn, bám đuổi, lên đơn và chăm sóc khách để tăng hiệu quả bán hàng.',
    cta: 'Dùng thử miễn phí tại **preny.ai**\nHotline **0389 647 778**',

    images: Object.fromEntries(Object.entries(IMG).map(([k, id]) => [k, L(id)])),

    deck: {
      demoDoc: {
        khach: 'Hoàng',
        sanPham: 'Tấm tiêu âm chống cháy',
        binhLuan: 'Làm phòng karaoke ở nhà dán tấm này đc ko shop, giá sao?',
        post: {
          tieuDe: 'TẤM TIÊU ÂM NAN GỖ CHỐNG CHÁY V0 🔥',
          dong: ['Hút âm, giảm vang cho phòng hát, phòng thu', '4 màu vân gỗ, khổ 0,6 x 2,4m', 'Chỉ 415K/m² (giá gốc 500K)', 'Giao toàn quốc'],
          anh: ['quang-cao', 'slat-oc', 'song-3d', 'phong-thu'],
        },
      },
      dashboard: [
        { ten: 'Tấm tiêu âm <span class="grad">nan gỗ</span>', den: '15/06/2026', khach: 42, tyLe: 0.55 },
        { ten: 'Tấm tiêu âm <span class="grad">sóng 3D</span>', den: '20/07/2026', khach: 27, tyLe: 0.52 },
        { ten: 'Bông khoáng <span class="grad">cách âm</span>', den: '25/08/2026', khach: 31, tyLe: 0.57 },
      ],
      chatbot: {
        chat: [
          { ref: { img: L(IMG['quang-cao']), ten: 'Tấm tiêu âm chống cháy V0' } },
          { kh: 'Làm phòng karaoke ở nhà dán tấm này đc ko shop, giá sao?' },
          { ai: 'Dạ tấm tiêu âm nan gỗ chống cháy bên em giá **415.000đ/m²** ạ. Anh dán **tường hay trần**, đo giúp em **khoảng bao nhiêu m²** nha?', meta: '⚡ Preny AI trả lời sau 2 giây' },
          { kh: 'tường, a đo 24m2. lấy màu óc chó' },
          { ai: 'Dạ mẫu **TA02 óc chó**, chuẩn chống cháy **V0** (khó bắt lửa, tự tắt khi bỏ lửa), em gửi kèm giấy chứng nhận ạ. Anh lấy **24m²** đúng không ạ?' },
          { kh: 'ừ 24m2 nhé' },
          { ai: 'Dạ 24m² TA02 + phí giao nội thành, tổng **10.040.000đ**. Anh gửi em **SĐT và địa chỉ** để em lên đơn nha.' },
          { kh: 'Hoàng, 0903 472 851, 112/5 Bùi Đình Túy, Bình Thạnh' },
          { don: true },
          { ok: true },
        ],
        don: {
          ten: 'Hoàng', sdt: '0903 472 851', diaChi: '112/5 Bùi Đình Túy, P. Bình Thạnh, TP.HCM', ma: '#AP26123', phi: '80.000đ',
          sp: [
            { img: L(IMG['slat-oc']), ten: 'Tấm tiêu âm nan gỗ TA02 óc chó, chống cháy V0', sl: 24, dv: 'm²', gia: 415000 },
          ],
          ship: 80000,
        },
        anh: {
          img: L(IMG['luc-giac']),
          kh: 'Có loại như vầy ko e?',
          ai: 'Dạ ảnh anh gửi là **tấm tiêu âm lục giác bọc nỉ**, bên em có mẫu **TL06** giá **390.000đ/m²**, ghép được nhiều màu ạ. Anh định dán khoảng **bao nhiêu m²** ạ?',
        },
      },
      afterSale: {
        loi: 'Cảm ơn anh Hoàng đã chọn Vật liệu chống cháy An Phát 💛 Khách làm phòng hát hay lấy thêm mấy món này ạ:',
        sp: [
          { img: L(IMG['bong-khoang']), ten: 'Bông khoáng cách âm chống cháy', gia: 325000 },
          { img: L(IMG['ca-ro']), ten: 'Tấm tiêu âm caro 3D (m²)', gia: 380000 },
          { img: L(IMG['luc-giac']), ten: 'Tấm lục giác bọc nỉ (m²)', gia: 390000 },
          { img: L(IMG['tran-tron']), ten: 'Tấm trần tiêu âm tròn', gia: 450000 },
          { img: L(IMG['mut-xop']), ten: 'Mút tiêu âm gai (m²)', gia: 135000, cu: 150000 },
        ],
        khach: 'Lấy thêm a 2m2 mút gai dán cửa nhé',
        pill: '🛍 Khách lấy thêm ngay: đơn tăng từ 10.040.000đ lên 10.310.000đ',
        fmm: {
          chao: 'Chào anh Hoàng 👋 Phòng hát muốn ít lọt tiếng ra ngoài thì lót thêm bông khoáng trong vách, An Phát đang có ưu đãi, em gửi anh xem nha!',
          img: L(IMG['vach']), nhan: 'CÁCH ÂM PHÒNG HÁT',
          ten: 'Bông khoáng cách âm chống cháy', mo: 'Giảm 15% cho khách đã mua.', nut: 'Xem ưu đãi',
        },
        zbs: {
          ten: 'Tặng anh Hoàng voucher 200.000đ',
          mo: 'Cảm ơn anh đã mua hàng tại Vật liệu chống cháy An Phát. Gửi anh ưu đãi cho lần mua tiếp theo:',
          dong: [['Mã voucher', '**ANPHAT200**'], ['Ưu đãi', 'Giảm 200.000đ đơn từ 3.000.000đ'], ['Hạn dùng', '31/01/2027']],
          nut: 'Dùng voucher ngay',
        },
      },
      bamDuoi: {
        cmpDung: ['Khách nhắn xong im → nhắc đúng mẫu tấm khách đã hỏi (thẻ <b>#tamtieuam</b> từ quảng cáo)',
                  'Báo giá xong im → bám đuổi theo giá: miễn phí giao, quà tặng (thẻ <b>#HoiGia</b>)',
                  'Đúng nhu cầu, đúng lý do im → khách quay lại đặt hàng'],
        hoi: 'Làm phòng karaoke ở nhà dán tấm này đc ko shop, giá sao?',
        traLoiThuong: 'Dạ được ạ.',
        refImg: L(IMG['quang-cao']), refTen: 'Tấm tiêu âm chống cháy V0',
        vd1: {
          kh: 'Phòng ngủ sát đường ồn quá, dán tấm này có đỡ ko shop?',
          ai: 'Dạ tấm tiêu âm giúp **giảm vang trong phòng**; muốn bớt tiếng ồn từ ngoài vào thì nên lót thêm **bông khoáng trong vách** ạ. Phòng nhà mình khoảng bao nhiêu m² tường ạ?',
          tag: '🏷 #tamtieuam', tagNote: 'thẻ từ quảng cáo · khách im 1 ngày',
          nhac: 'Chị ơi, em gửi chị <b>ảnh vách bông khoáng + tấm nan gỗ</b> bên em vừa giao cho phòng ngủ sát đường, chị xem cách làm nha 🌙',
          dung: '🎯 Theo thẻ #tamtieuam: nhắc đúng nhu cầu khách hỏi',
          khach: 'Ok, tường c 16m2, lấy cả bông khoáng nha',
        },
        vd2: {
          kh: 'Tấm sóng 3D bao nhiêu 1m2 vậy shop?',
          ai: 'Dạ tấm sóng 3D TA04 giá <b>520.000đ/m²</b> ạ.',
          tag: '🏷 #HoiGia', tagNote: 'báo giá xong khách im 1 ngày',
          nhac: 'Anh ơi, tấm sóng 3D anh hỏi hôm qua, đặt trong tuần này bên em <b>miễn phí giao, tặng kèm keo dán chuyên dụng</b> ạ. Em lên đơn cho anh nha?',
          dung: '🎯 Theo thẻ #HoiGia: bám đuổi theo giá, đúng lý do khách im',
          khach: 'Ok lấy a 10m2 nha e',
        },
      },
      binhLuan: {
        post: '<b>Tấm tiêu âm nan gỗ chống cháy V0</b> · vân sồi, óc chó, be sáng 🔥 Chỉ 415K/m², giao toàn quốc',
        img: L(IMG['slat-tv']),
        kav: 'KN', kten: 'Chị Ngân', hoi: 'Có chống cháy thật không shop? Làm vách quán cà phê được không?',
        traLoi: 'Dạ chào chị Ngân! Shop vừa nhắn tin tư vấn chi tiết cho chị, chị xem tin nhắn nhé 💬',
        act2: 'Nhắn tin riêng tư vấn chống cháy, gửi giấy chứng nhận',
        nhan: 'Chào chị Ngân! Tấm nan gỗ bên em <b>415.000đ/m²</b>, chuẩn chống cháy <b>V0</b> theo phiếu kiểm định: khó bắt lửa, tự tắt khi bỏ lửa, em gửi kèm giấy chứng nhận ạ. Vách quán mình khoảng <b>bao nhiêu m²</b> ạ?',
        sp: { ten: 'Tấm tiêu âm nan gỗ TA01 vân sồi', gia: '415.000đ/m²', img: L(IMG['slat-go']) },
        khach: 'Vách 15m2, lấy màu vân sồi nha',
      },
      duLieu: {
        sai: ['Không có dữ liệu thì tự suy đoán', 'Hứa sai: không cháy tuyệt đối, dán sát đèn nóng cũng được', 'Tấm xém đen, khách mất tiền, shop mất uy tín'],
        hoi: 'Tấm này dán sát đèn rọi halogen được ko e?',
        aiSai: 'Dạ được anh, tấm chống cháy nên <b>không bao giờ cháy</b>, dán sát đèn nóng cũng không sao đâu ạ 🥰',
        thucTe: '⚠ Thực tế: chuẩn V0 là khó bắt lửa, tự tắt khi bỏ nguồn lửa, không phải không cháy tuyệt đối; không dán sát đèn nóng, máy sưởi',
        gian: 'Dán sát đèn được 1 tuần, mặt tấm xém đen một mảng! Sao nói không bao giờ cháy? 😠',
        cho: 'Dạ anh chờ em một chút để em kiểm tra chính xác cho anh nhé!',
        nv: 'Kỹ thuật Phúc · người thật',
        nvTraLoi: 'Dạ em xin lỗi anh ạ. Tấm chống cháy V0 là khó bắt lửa, không phải không cháy tuyệt đối, không nên dán sát đèn nóng. Anh tắt đèn giúp em, mai em qua thay tấm mới miễn phí và dời đèn ra xa cho anh nhé!',
      },
    },
  };
})();
