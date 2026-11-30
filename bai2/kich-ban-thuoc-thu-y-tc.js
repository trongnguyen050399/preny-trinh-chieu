/* Kịch bản video demo NGANG 16:9: THUỐC THÚ Y GIA CẦM (nhóm thương mại điện tử), làm 30/11/2026 theo đồng nghiệp:
   "Kinh doanh thuốc cho thú y, có chạy QC (bán lẻ, xin sđt và chốt đơn)". Trang mẫu đồng nghiệp gửi là shop thú y gà vịt ở Hà Nội.
   Mạch tmdt (mẫu nệm / trầm hương): 1 cảnh. Quảng cáo điện giải + men tiêu hóa pha nước uống cho gà vịt → 2 bình luận (chú Hải hỏi giá,
   chị Hằng hỏi vịt con dùng được không) → trả lời "Mình check ib shop nha" → AI nhắn trước: giá + đúng ảnh quảng cáo + hỏi nuôi gà hay vịt, mấy tuần tuổi
   → chú Hải nuôi gà ri 6 tuần, trời nóng gà uống ít, vài con ủ rũ → AI KHÔNG tự kê thuốc: báo bác sĩ thú y sẽ gọi tư vấn, hỏi lấy mấy gói
   → khách tự nói 3 gói điện giải + 2 gói men → AI tóm giá, xin SĐT + địa chỉ → im → gắn thẻ + bám đuổi 3 tin
   → khách gửi địa chỉ nhưng quên SĐT → AI hỏi lại → tóm tắt đơn → Purchase → đơn tự động → nhân viên xác nhận
   → 5 sản phẩm giảm giá → Zalo 3 tin → tổng kết → logo.
   AI chỉ báo giá, gửi ảnh, hỏi số lượng, xin SĐT + địa chỉ; liều pha theo bao bì; không chẩn đoán bệnh, không hứa khỏi bệnh.
   Không có tin báo giao hàng. Tên shop, giá, khách, SĐT, địa chỉ là dữ liệu minh họa. Ảnh: Unsplash (ảnh thật, không có nhãn hiệu). */
window.VN_KB = {
  ten: 'Thuốc thú y gia cầm video ngang',
  ketSub: 'Để AI tư vấn thuốc thú y và chốt đơn cho bạn',
  shop: { ten: 'Thú Y Phúc An', av: 'PA', mau: '#B45309', sub: 'Thường trả lời ngay' },
  anh: {
    'ga-dan': '../assets/img/u/1441122456239-401e92b73c65_800x800.jpg',     // đàn gà bên tường chuồng (ảnh quảng cáo)
    'ga-ri': '../assets/img/u/1553531009-c4605f302b47_800x800.jpg',         // gà mái nâu bên chuồng gỗ
    'ga-uong': '../assets/img/u/1606419800080-093077fb7ddc_800x800.jpg',    // gà uống nước ở chậu
    'ga-con-uong': '../assets/img/u/1770407780417-ec8d2cf180f2_800x800.jpg', // gà con quanh máng uống xanh
    'mang-an': '../assets/img/u/1569466593977-94ee7ed02ec9_800x800.jpg',    // máng ăn treo giữa đàn gà
    'mang-uong': '../assets/img/u/1778715684164-53d224e872b5_800x800.jpg',  // gà ăn uống ở máng tròn
    'muong-pha': '../assets/img/u/1593095948071-474c5cc2989d_800x800.jpg',  // muỗng đong bột trắng
    'goi-bot': '../assets/img/u/1586490952404-489db6b45f9e_800x800.jpg',    // gói bột trắng không nhãn
    'men-bot': '../assets/img/u/1693996046506-b6571eaa8259_800x800.jpg',    // bột men và muỗng
    'den-um': '../assets/img/u/1749852090392-c4bf8ae15d92_800x800.jpg',     // gà con dưới bóng đèn úm
    'trai-ga-con': '../assets/img/u/1694854038360-56b29a16fb0c_800x800.jpg', // trại gà con có đèn và máng
    'vit-con': '../assets/img/u/1707658295769-b6f4f38f5b64_800x800.jpg',    // vịt con trong lồng có đèn
    'chan-vit': '../assets/img/u/1776572212829-d62603ee16ef_800x800.jpg',   // người đội nón chăn đàn vịt con
    'vit-trang': '../assets/img/u/1663834780891-4cda88ea2794_800x800.jpg',  // đàn vịt trắng
    'binh-xit': '../assets/img/u/1628177142898-93e36e4e3a50_800x800.jpg',   // tay đeo găng cầm bình xịt
    'bac-si': '../assets/img/u/1648141499388-34177db06fba_800x800.jpg',     // bác sĩ thú y đeo khẩu trang khám gà
    'vuon-ga': '../assets/img/u/1618346146499-5a503b5e4893_800x800.jpg',    // gà thả vườn trước chuồng gỗ
    'ga-con-an': '../assets/img/u/1788350168791-5a8aaff32093_800x800.jpg',  // gà con ăn ở khay đỏ
    'chuong': '../assets/img/u/1776506233843-6e522244f309_800x800.jpg',     // gà trong chuồng gỗ
    'giao-hang': '../assets/img/u/1566576721346-d4a3b4eaeb55_800x800.jpg',  // trao hộp hàng
  },
  beats: [
    { k: 'intro', d: 4200 },

    /* ================= BÌNH LUẬN QUẢNG CÁO → INBOX (cảnh duy nhất) ================= */
    { k: 'canh', nhan: 'Bình luận quảng cáo → Inbox', gio: '14:46' },
    { k: 'ad', ad: {
        img: 'ga-dan', nhan: 'MESSENGER', tieuDe: 'Điện giải, men tiêu hóa cho gà vịt · bác sĩ tư vấn', nut: 'Gửi tin nhắn',
        text: 'TRỜI NÓNG, GÀ VỊT LƯỜI UỐNG NƯỚC? 🐔 Điện giải + Vitamin C và men tiêu hóa pha nước uống, dùng khi nắng nóng, chuyển chuồng, sau tiêm phòng. Gói 1kg chỉ từ 85K. Bác sĩ thú y tư vấn miễn phí cho bà con. #thuocthuy #nuoiga #giacam',
      }, d: 1500 },
    { k: 'cap', e: 'Bình luận hỏi giá', t: 'Khách hỏi giá điện giải dưới quảng cáo', s: 'Một khách khác hỏi vịt con dùng được không' },
    { k: 'cmt', i: 0, ten: 'Hải Trần', av: 'HT', text: 'Điện giải giá sao shop?' },
    { k: 'cmt', i: 1, ten: 'Hằng Nguyễn', av: 'HN', text: 'Vịt con dùng đc ko shop?' },
    { k: 'cap', e: 'Trả lời cả 2 bình luận', t: 'Trả lời ngắn gọn, mời khách vào inbox', s: 'Báo giá chi tiết trong tin nhắn riêng' },
    { k: 'rep', i: 0, text: 'Mình check ib shop nha 💬' },
    { k: 'rep', i: 1, text: 'Mình check ib shop nha 💬' },
    { k: 'ms', ref: { loai: 'cmt', img: 'ga-dan', dong1: 'Bạn đã bình luận về quảng cáo của Thú Y Phúc An', dong2: '"Điện giải giá sao shop?"' }, gio: '14:47' },
    { k: 'cap', e: 'AI nhắn trước', t: 'Inbox trước: báo giá, gửi đúng ảnh quảng cáo', s: 'Rồi hỏi nuôi gà hay vịt, mấy tuần tuổi' },
    { k: 'ai', text: 'Dạ chào chú Hải, **điện giải + Vitamin C** gói 1kg bên em giá **85.000đ**, **men tiêu hóa** gói 1kg giá **95.000đ** ạ.' },
    { k: 'ai', img: 'ga-dan' },
    { k: 'ai', text: 'Chú đang nuôi **gà hay vịt**, đàn mình khoảng **mấy tuần tuổi** ạ?' },
    { k: 'cap', e: 'Khách kể đàn gà', t: 'Gà ri 6 tuần, trời nóng uống ít, vài con ủ rũ', s: 'AI không tự kê thuốc: chuyển bác sĩ thú y gọi' },
    { k: 'kh', text: 'gà ri 6 tuần. mấy hôm nóng gà uống nước ít, có vài con hơi ủ rũ' },
    { k: 'ai', text: 'Dạ trời nóng bà con hay pha **điện giải và men** cho gà uống, liều pha in sẵn trên bao bì ạ. Riêng mấy con ủ rũ, em báo **bác sĩ thú y** bên em gọi hỏi kỹ cho chú, em không tự kê thuốc ạ. Chú lấy **mấy gói điện giải, mấy gói men** ạ?' },
    { k: 'cap', e: 'Khách chọn số lượng', t: 'Khách tự nói lấy mấy gói', s: 'AI ghi đúng đơn, xin SĐT, địa chỉ' },
    { k: 'kh', text: 'lấy 3 gói điện giải, 2 gói men' },
    { k: 'ai', text: 'Dạ em ghi cho chú:\n– 3 gói điện giải + Vitamin C 1kg: 255.000đ\n– 2 gói men tiêu hóa 1kg: 190.000đ\nTổng **445.000đ**, miễn phí giao đơn từ 300K. Chú gửi em **SĐT và địa chỉ** để em lên đơn, bác sĩ gọi chú luôn nha.', d: 3200 },

    // Khách im sau khi được xin SĐT, địa chỉ → màn hình phụ: gắn thẻ (3 hashtag quảng cáo + thẻ từ cuộc chat), bám đuổi 3 tin
    { k: 'seen', d: 1200 },
    { k: 'cap', e: 'Khách im', t: 'Chưa gửi SĐT: Preny tự gắn thẻ khách', s: 'Hashtag của bài quảng cáo thành thẻ của khách' },
    { k: 'panel', v: 'tag', d: 900 },
    { k: 'p', a: 'tag1', d: 450 }, { k: 'p', a: 'tag2', d: 450 }, { k: 'p', a: 'tag3', d: 750 }, { k: 'p', a: 'tag4', d: 650 }, { k: 'p', a: 'tag5', d: 900 },
    { k: 'p', a: 'im', d: 1300 },
    { k: 'p', a: 'rule', d: 2600 },
    { k: 'cap', e: 'Bám đuổi theo thẻ', t: '3 tin ngắn: 15 phút, 3 tiếng, 20 tiếng', s: 'Chỉ nói về đúng đơn điện giải, men khách đã chọn' },
    { k: 'time', nhan: '15 phút sau', gio: '15:04', ngay: 'T2 30/11/2026', d: 700 },
    { k: 'ai', text: 'Chú Hải ơi, em giữ cho chú **3 gói điện giải và 2 gói men** rồi ạ. Chú gửi em SĐT, địa chỉ để em giao, bác sĩ gọi chú hỏi về mấy con ủ rũ nha 😊' },
    { k: 'p', a: 'r1', d: 900 },
    { k: 'time', nhan: '3 tiếng sau', gio: '17:49', ngay: 'T2 30/11/2026', d: 700 },
    { k: 'ai', text: 'Em gửi chú ảnh hàng và máng uống khách bên em đang dùng nha 🐔 Pha đúng liều in trên bao, **dùng hết trong ngày**, rửa máng trước khi pha mẻ mới ạ.' },
    { k: 'ai', imgs: ['goi-bot', 'muong-pha', 'ga-con-uong'] },
    { k: 'p', a: 'r2', d: 900 },
    { k: 'time', nhan: '20 tiếng sau', gio: '10:49', ngay: 'T3 01/12/2026', d: 700 },
    { k: 'ai', text: 'Chú gửi **SĐT và địa chỉ** trước 12h là em giao ngày mai, **tặng chú thêm 1 gói men tiêu hóa 200g** ạ 🎁' },
    { k: 'p', a: 'r3', d: 1000 },
    { k: 'cap', e: 'Khách quay lại', t: 'Sau tin thứ 3, khách gửi địa chỉ', s: 'AI kiểm tra thông tin trước khi lên đơn' },
    { k: 'kh', text: 'Xóm 3 thôn Đông, xã Cự Khê, Thanh Oai, HN. giao chiều nhé' },
    { k: 'p', a: 'reply', d: 1600 },
    { k: 'panel', v: null, d: 500 },
    { k: 'cap', e: 'Kiểm tra dữ liệu', t: 'Thiếu SĐT: AI hỏi lại trước khi lên đơn' },
    { k: 'ai', text: 'Dạ chú cho em xin **SĐT người nhận** để bên giao hàng gọi trước khi tới, bác sĩ cũng gọi số này cho chú nha 😊' },
    { k: 'kh', text: '0983415276, Trần Văn Hải' },
    { k: 'cap', e: 'Chốt đơn', t: 'Tự tổng hợp đơn: điện giải, men, quà tặng, SĐT, địa chỉ' },
    { k: 'ai', text: 'Dạ chú kiểm tra lại đơn giúp em nha:\n– 3 gói điện giải + Vitamin C 1kg\n– 2 gói men tiêu hóa 1kg\n– Tặng 1 gói men tiêu hóa 200g\n– Tổng: **445.000đ** (miễn phí giao)\n– Người nhận: Trần Văn Hải · 0983415276\n– Xóm 3 thôn Đông, xã Cự Khê, Thanh Oai, Hà Nội\nChú xác nhận giúp em đơn này nha.', nut: 'Quản lý đơn hàng', d: 3400 },
    { k: 'cap', e: 'Xong', t: 'Khách chỉ cần nói "Ok"' },
    { k: 'kh', text: 'Ok' },
    { k: 'ai', text: 'Dạ em lên đơn, giao chiều mai cho chú. Bác sĩ thú y sẽ gọi chú trong hôm nay ạ 🐔', d: 1300 },

    // Chốt đơn → màn hình phụ: gửi đơn hàng cho Facebook → đơn tự động → nhân viên xác nhận
    { k: 'cap', e: 'Gửi đơn về Facebook', t: 'Sự kiện mua hàng gửi ngay lên Facebook', s: 'Quảng cáo tối ưu theo đơn thật' },
    { k: 'panel', v: 'capi', d: 900 },
    { k: 'p', a: 'flow', d: 1500 }, { k: 'p', a: 'event', d: 1300 }, { k: 'p', a: 'ok', d: 2200 },
    { k: 'cap', e: 'Đơn hàng tự động', t: 'Đơn tự lên trên Preny. Shop chỉ việc giao.' },
    { k: 'panel', v: 'don', d: 900 },
    { k: 'p', a: 'f1', d: 550 }, { k: 'p', a: 'f2', d: 550 }, { k: 'p', a: 'f3', d: 550 }, { k: 'p', a: 'f4', d: 550 },
    { k: 'p', a: 'cho', d: 900 },
    { k: 'cap', e: 'Nhân viên xác nhận', t: 'Báo nhân viên: bấm 1 lần là đơn lên', s: 'Người thật kiểm tra lại trước khi giao' },
    { k: 'p', a: 'nv', d: 1700 }, { k: 'p', a: 'bam', d: 1100 },
    { k: 'p', a: 'xn', d: 3000 },
    { k: 'panel', v: null, d: 500 },

    // Mua xong: tin cảm ơn kèm 5 sản phẩm đang giảm giá
    { k: 'cap', e: 'Bán thêm sau mua', t: 'Cảm ơn khách, gửi kèm 5 sản phẩm đang giảm giá', s: 'Khách bấm "Mua ngay" ngay trong Messenger' },
    { k: 'ai', text: 'Dạ cảm ơn chú Hải nha 💛 Đơn đã được xác nhận, bên em giao chiều mai. Shop đang giảm giá mấy món bà con nuôi gà hay lấy thêm, chú xem thử nha:' },
    { k: 'car', sp: [
        { img: 'mang-uong', ten: 'Máng uống tự động 4 lít', gia: '45.000đ', cu: '50.000đ', giam: '-10%' },
        { img: 'mang-an', ten: 'Máng ăn treo 5kg', gia: '63.000đ', cu: '70.000đ', giam: '-10%' },
        { img: 'den-um', ten: 'Bóng đèn úm gà con 100W', gia: '27.000đ', cu: '30.000đ', giam: '-10%' },
        { img: 'binh-xit', ten: 'Bình xịt vệ sinh chuồng 2 lít', gia: '81.000đ', cu: '90.000đ', giam: '-10%' },
        { img: 'men-bot', ten: 'Men vi sinh ủ đệm lót chuồng 1kg', gia: '108.000đ', cu: '120.000đ', giam: '-10%' },
      ], d: 5200 },

    // Chăm sóc sau bán qua Zalo
    { k: 'zalo', gio: '19:30', ngay: 'T7 05/12/2026', chip: '3 ngày sau khi nhận · đàn gà đã uống', d: 1500 },
    { k: 'cap', e: 'Chăm sóc sau bán qua Zalo', t: 'Khách đã pha cho gà: AI hỏi đàn gà uống nước lại chưa', s: 'Dặn cách dùng, mời nhắn bác sĩ trong tin Zalo OA' },
    { k: 'zns', zns: {
        img: 'ga-uong', tieuDe: 'Chú Hải ơi, đàn gà uống nước đều chưa ạ?',
        noiDung: 'Thú Y Phúc An cảm ơn chú đã nhận đơn **#PA26127**. Chú lưu ý giúp em khi pha cho gà nha:',
        dong: ['Pha **đúng liều in trên bao**, dùng hết trong ngày', 'Rửa sạch máng trước mỗi mẻ pha mới', 'Gà ủ rũ, bỏ ăn thì **nhắn bác sĩ** để được khám'],
        nut: 'Nhắn bác sĩ thú y',
      }, d: 5000 },
    { k: 'cap', e: 'ZBS · Sản phẩm bán chạy', t: '1 tuần sau: gửi sản phẩm bán chạy qua Zalo', s: 'Khách không cần trả lời' },
    { k: 'zstamp', gio: '19:30', ngay: 'T7 12/12/2026', chip: '1 tuần sau', d: 800 },
    { k: 'zns', zns: {
        banner: ['ga-con-uong', 'mang-an', 'ga-con-an', 'men-bot'], nhan: 'TOP BÁN CHẠY TUẦN NÀY', mau: '#F97316',
        tieuDe: '🔥 Top bán chạy tuần này tại Thú Y Phúc An',
        noiDung: '**Máng uống tự động**, **máng ăn treo** và **men vi sinh ủ đệm lót** đang được bà con nuôi gà chọn nhiều nhất tuần qua.',
        nut: 'Xem ngay',
      }, d: 4600 },
    { k: 'cap', e: 'ZBS · Đồ úm mùa lạnh', t: '1 tuần sau nữa: ưu đãi đồ úm gà con mùa lạnh', s: 'Kéo khách quay lại mua tiếp, không cần khách nhắn' },
    { k: 'zstamp', gio: '19:30', ngay: 'T7 19/12/2026', chip: '1 tuần sau', d: 800 },
    { k: 'zns', zns: {
        banner: ['den-um', 'trai-ga-con', 'vit-con', 'chuong'], nhan: 'ĐỒ ÚM MÙA LẠNH',
        tieuDe: 'Đồ úm gà vịt con giảm 15%',
        noiDung: '**Bóng đèn úm, máng uống, rèm che chuồng** chuẩn bị cho lứa gà vịt nuôi Tết. Giảm **15%** cho khách đã mua, giao miễn phí đơn từ 300K. Áp dụng đến hết 31/12/2026.',
        nut: 'Xem ưu đãi',
      }, d: 4800 },

    { k: 'tongket', d: 8500 },
    { k: 'outro', d: 5200 },
  ],
  // Slide tổng kết cuối video (theo slide "Chốt lại 5 ô" nhóm thương mại điện tử; bám đuổi = 5 tin trong 7 ngày)
  tongKet: { tieuDe: 'Quy trình Preny AI giúp', em: 'tăng tỷ lệ chốt đơn', cot: [
    { ten: 'Khách hàng', icon: 'users', dong: ['Data thô', 'Sự kiện', 'Ads', 'Giới thiệu', 'Tự tìm đến'] },
    { ten: 'AI Chatbot', icon: 'bot', dong: ['Phản hồi nhanh tức thì', 'Hỏi đàn nuôi, báo giá, chuyển bác sĩ khi cần', 'Lấy thông tin và chốt đơn'] },
    { ten: 'Bám đuổi', icon: 'bell', dong: ['Gửi 5 tin nhắn trong 7 ngày để bám đuổi khách hàng'] },
    { ten: 'Chốt đơn', icon: 'check', dong: ['Lên đơn', 'Gửi sự kiện mua hàng lên Facebook'] },
    { ten: 'Mua lại', icon: 'refresh', dong: ['Tự động gửi 1 tin nhắn mỗi tuần qua FB và Zalo', 'Sản phẩm bán chạy, giảm giá, sản phẩm mới'] },
  ] },
  panels: {
    tag: { av: 'HT', ten: 'Trần Văn Hải', sub: 'Messenger · bình luận quảng cáo Điện giải, men tiêu hóa cho gà vịt',
      nhom: [['Thẻ từ hashtag bài quảng cáo', [['#thuocthuy', 'qt hot'], ['#nuoiga', 'qt hot'], ['#giacam', 'ng']]],
             ['Thẻ từ cuộc chat', [['#baogia', 'ht'], ['#DienGiai_MenTieuHoa', 'qt']]]],
      im: 'Khách im từ 14:51, sau khi được xin SĐT, địa chỉ',
      rule: { lb: 'Bám đuổi theo thẻ #nuoiga', tieuDe: '3 tin ngắn về đúng đơn điện giải, men khách đã chọn',
              dong: [['15 phút', 'Đã giữ 3 gói điện giải, 2 gói men'], ['3 tiếng', 'Gửi ảnh hàng, cách pha, máng uống'], ['20 tiếng', 'Gửi SĐT trước 12h, tặng gói men']] },
      reply: 'Khách gửi địa chỉ · dừng bám đuổi' },
    capi: { tieuDe: 'Gửi đơn hàng cho Facebook', event: 'Purchase', nhan: 'SỰ KIỆN MUA HÀNG', giaTri: '445.000đ', pk: 'Purchase · 445.000đ',
      dong: [['Đơn hàng', '#PA26127 · điện giải + men tiêu hóa'], ['Nguồn khách', 'Bình luận quảng cáo Điện giải cho gà vịt → Messenger'], ['Giá trị', '445.000 VND'], ['Event ID', 'PA26127-PURCHASE (chống trùng)']],
      ok: 'Facebook đã nhận sự kiện mua hàng' },
  },
  donHang: {
    ma: '#PA26127', sp: 'Điện giải + Vitamin C, men tiêu hóa', bien: '3 gói điện giải 1kg · 2 gói men 1kg · tặng men 200g', img: 'ga-dan', gia: '445.000đ',
    nv: { ten: 'Nhân viên Hà', av: 'NH' },
    ten: 'Trần Văn Hải', sdt: '0983415276', dc: 'Xóm 3 thôn Đông, xã Cự Khê, Thanh Oai, Hà Nội', gio: '11:04 · 01/12/2026',
  },
};
