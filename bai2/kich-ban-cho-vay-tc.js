/* Kịch bản video demo NGANG 16:9: DỊCH VỤ TƯ VẤN VAY VỐN (nhóm cân nhắc nhiều), làm 07/12/2026 theo người dùng:
   "có nhu cầu vay → tư vấn các gói vay → hỏi anh chị vay ở đâu chưa → anh/chị làm nghề nghiệp gì
   → xin cccd công dân check nợ xấu → xin sđt → đủ thông tin báo về nhân viên" (trang tham khảo: văn phòng tài chính ở Hải Phòng).
   Mạch cnn: 1 cảnh, không có bình luận, khách nhắn trước. Chị Thu Hà bấm quảng cáo vay tín chấp theo lương, cần 80 triệu sửa nhà
   → AI tư vấn 3 gói vay + đúng ảnh quảng cáo → hỏi đã vay ở đâu chưa → đang trả góp app, từng trả chậm thẻ tín dụng
   → hỏi nghề nghiệp, lương → kế toán KCN, lương chuyển khoản; hỏi nợ xấu có vay được không → AI không hứa duyệt, xin số CCCD tra CIC
   → khách sợ lộ thông tin → AI nói rõ chỉ dùng tra CIC khi khách đồng ý, không thu phí trước → khách im → thẻ + bám đuổi 5 tin
   → khách gửi CCCD → AI xin SĐT → đủ thông tin: báo chuyên viên → Lead lên Facebook (không gửi CCCD, thu nhập)
   → ZBS 3 tin: lịch trả nợ sau giải ngân, nhắc kỳ thanh toán, giới thiệu người thân → tổng kết → logo.
   AI không hứa duyệt, không nói "nợ xấu vẫn vay được", không tự tính số tiền góp mỗi tháng; quyết định duyệt là của ngân hàng.
   Tên văn phòng, gói vay, lãi suất, khách, SĐT, CCCD là dữ liệu minh họa. Ảnh: Unsplash (ảnh thật, không logo). */
window.VN_KB = {
  ten: 'Tư vấn vay vốn video ngang',
  ketSub: 'Để AI tư vấn gói vay, xin đủ thông tin và chuyển khách cho chuyên viên',
  shop: { ten: 'Tài Chính Minh An', av: 'MA', mau: '#047857', sub: 'Thường trả lời ngay' },
  anh: {
    'quang-cao': '../assets/img/u/1686771416282-3888ddaf249b_800x800.jpg',  // bắt tay bên bàn có hồ sơ (ảnh quảng cáo)
    'tu-van-vien': '../assets/img/u/1758691737605-69a0e78bd193_800x800.jpg',// tư vấn viên nữ cười trong văn phòng
    'goi-dien': '../assets/img/u/1790597034817-4cc9d668ba40_800x800.jpg',   // tư vấn viên gọi điện tại bàn
    'ky-ho-so': '../assets/img/u/1562564055-71e051d33c19_800x800.jpg',      // khách ký hồ sơ bên tư vấn viên
    'xem-ho-so': '../assets/img/u/1785902082866-384f1df89285_800x800.jpg',  // chuyên viên xem hồ sơ cùng khách
    'van-phong': '../assets/img/u/1758691737083-0e7fdbde0f05_800x800.jpg',  // văn phòng làm việc
    'tinh-toan': '../assets/img/u/1709880945165-d2208c6ad2ec_800x800.jpg',  // máy tính bỏ túi trên giấy tờ
    'bang-so': '../assets/img/u/1713461983836-de0a45009424_800x800.jpg',    // chỉ vào máy tính, biểu đồ
    'sua-nha': '../assets/img/u/1618832515490-e181c4794a45_800x800.jpg',    // bếp đang sửa
    'sua-nha-2': '../assets/img/u/1674649207083-281c2517ab49_800x800.jpg',  // thợ sửa nhà
    'chia-khoa': '../assets/img/u/1742318592061-15c5f19e1e47_800x800.jpg',  // chìa khóa móc hình ngôi nhà
    'chia-khoa-vi': '../assets/img/u/1743487014165-c26c868b8186_800x800.jpg', // chìa khóa nhà và ví
    'nha-mo-hinh': '../assets/img/u/1724304406928-c43b01912fa1_800x800.jpg',// mô hình nhà, chìa khóa
    'ky-ten': '../assets/img/u/1763729805496-b5dbf7f00c79_800x800.jpg',     // ký tên trên giấy
    'bat-tay': '../assets/img/u/1681505531034-8d67054e07f6_800x800.jpg',    // bắt tay trên hồ sơ
    'ho-so-ban': '../assets/img/u/1762427907123-c7ab022a5de7_800x800.jpg',  // bàn giấy tờ, máy tính bỏ túi
    'ngoi-tu-van': '../assets/img/u/1714974528703-e5ad41abc259_800x800.jpg',// tư vấn bên laptop
    'laptop-so': '../assets/img/u/1664575602276-acd073f104c1_800x800.jpg',  // xem bảng số trên laptop
  },
  beats: [
    { k: 'intro', d: 4200 },

    /* ================= QUẢNG CÁO → MESSENGER (1 cảnh, không có bình luận) ================= */
    { k: 'canh', nhan: 'Khách từ quảng cáo → Messenger', gio: '20:05' },
    { k: 'ad', ad: {
        img: 'quang-cao', nhan: 'MESSENGER', tieuDe: 'Vay tín chấp theo lương · tư vấn miễn phí', nut: 'Gửi tin nhắn',
        text: 'CẦN VỐN SỬA NHÀ, KINH DOANH? 💼 Vay tín chấp theo lương 20–300 triệu, vay thế chấp sổ đỏ tới 70% giá trị tài sản. Lãi suất rõ ràng, giải ngân qua ngân hàng đối tác, KHÔNG thu phí trước khi giải ngân. #vaytinchap #vaytheoluong #taichinhhaiphong',
      }, d: 1500 },
    { k: 'cap', e: 'Quảng cáo Facebook', t: 'Khách bấm "Gửi tin nhắn" từ quảng cáo', s: 'Hỏi gì, AI trả lời ngay lập tức' },
    { k: 'tap', d: 1100 },
    { k: 'ms', ref: { loai: 'ad', img: 'quang-cao', dong1: 'Thu Hà đã trả lời một quảng cáo', dong2: 'Vay tín chấp theo lương · tư vấn miễn phí' }, gio: '20:06', d: 900 },
    { k: 'kh', text: 'mình cần vay 80tr sửa nhà, bên mình có gói nào ko' },
    { k: 'cap', e: 'Khách có nhu cầu vay', t: 'AI tư vấn các gói vay kèm đúng ảnh quảng cáo', s: 'Hạn mức, lãi suất, kỳ hạn rõ ràng' },
    { k: 'ai', text: 'Dạ chào chị Hà, bên em có 3 gói vay ạ:\n– **Tín chấp theo lương**: 20–300 triệu, lãi từ **1,2%/tháng**, 12–48 tháng\n– **Thế chấp sổ đỏ**: tới **70%** giá trị tài sản, lãi từ **0,7%/tháng**\n– **Hộ kinh doanh**: vay theo doanh thu, 50–500 triệu', d: 3000 },
    { k: 'ai', img: 'quang-cao' },
    { k: 'ai', text: 'Khoản **80 triệu sửa nhà** chị có thể vay **tín chấp theo lương**, không cần tài sản đảm bảo. Cho em hỏi trước đây chị **đã vay ở đâu chưa** ạ?' },
    { k: 'kh', text: 'đang trả góp 1 khoản 15tr trên app. 2 năm trước có 1 lần trả chậm thẻ tín dụng' },
    { k: 'cap', e: 'Hỏi lịch sử vay', t: 'Khách đang vay ở đâu, có từng trả chậm không', s: 'Để chuyên viên chọn ngân hàng hợp hồ sơ' },
    { k: 'ai', text: 'Dạ em ghi lại rồi ạ. Chị đang làm **nghề gì**, lương nhận **chuyển khoản hay tiền mặt** ạ?' },
    { k: 'kh', text: 'kế toán cty may ở KCN Đình Vũ, lương 12tr chuyển khoản. trả chậm vậy có bị nợ xấu ko, vẫn vay đc chứ e' },
    { k: 'cap', e: 'Không hứa duyệt', t: 'Chưa tra CIC thì không nói chắc được hay không', s: 'Xin số CCCD để kiểm tra nợ xấu' },
    { k: 'ai', text: 'Dạ em **không dám hứa duyệt** khi chưa tra cứu ạ. Trả chậm 2 năm trước, nếu đã trả đủ thì nhiều ngân hàng vẫn xét, nhưng phải **tra CIC** mới biết chị đang ở **nhóm nợ** nào.', d: 3000 },
    { k: 'ai', text: 'Chị gửi em **số CCCD** để chuyên viên **tra CIC miễn phí** cho chị nha, chỉ dùng để kiểm tra nợ xấu ạ.' },
    { k: 'kh', text: 'gửi CCCD qua tin nhắn có sao ko e, sợ bị lộ thông tin' },
    { k: 'cap', e: 'Nói rõ để khách yên tâm', t: 'CCCD chỉ dùng tra CIC khi khách đồng ý', s: 'Không thu phí gì trước khi giải ngân' },
    { k: 'ai', text: 'Dạ em hiểu ạ. Số CCCD chỉ dùng để **tra CIC khi chị đồng ý**, bên em **không thu phí** gì trước khi giải ngân. Chị muốn thì có thể **tự tra CIC** trên ứng dụng của CIC rồi gửi kết quả cho em cũng được ạ.', d: 3200 },

    // Khách im → màn hình phụ: gắn thẻ (hashtag quảng cáo + thẻ từ cuộc chat), bám đuổi 5 tin
    { k: 'seen', d: 1200 },
    { k: 'cap', e: 'Khách im', t: 'Chưa gửi CCCD: Preny tự gắn thẻ gói vay', s: 'Hashtag của bài quảng cáo thành thẻ của khách' },
    { k: 'panel', v: 'tag', d: 900 },
    { k: 'p', a: 'tag1', d: 450 }, { k: 'p', a: 'tag2', d: 450 }, { k: 'p', a: 'tag3', d: 750 }, { k: 'p', a: 'tag4', d: 650 }, { k: 'p', a: 'tag5', d: 900 },
    { k: 'p', a: 'im', d: 1300 },
    { k: 'p', a: 'rule', d: 2600 },
    { k: 'cap', e: 'Bám đuổi khách chưa gửi CCCD', t: '5 tin: 15 phút, rồi cách 1 ngày, 1 ngày, 1 ngày, 2 ngày', s: 'Hồ sơ, quy trình, khách kể, cam kết, mời tra CIC' },
    { k: 'time', nhan: '15 phút sau', gio: '20:27', ngay: 'T2 07/12/2026', d: 700 },
    { k: 'ai', text: 'Chị Hà ơi, hồ sơ vay **tín chấp theo lương** chỉ cần **CCCD + sao kê lương 3 tháng** thôi ạ, không cần sổ đỏ hay người bảo lãnh 📄' },
    { k: 'ai', img: 'ho-so-ban' },
    { k: 'p', a: 'r1', d: 800 },
    { k: 'time', nhan: '1 ngày sau', gio: '20:27', ngay: 'T3 08/12/2026', d: 700 },
    { k: 'ai', checks: { tieuDe: 'Quy trình vay bên em 4 bước ạ:', dong: [
        '**Tra CIC** miễn phí, báo chị kết quả', 'Chuyên viên **gọi tư vấn** ngân hàng hợp hồ sơ', 'Chị **nộp hồ sơ, ký hợp đồng** trực tiếp với ngân hàng', 'Ngân hàng **thẩm định và giải ngân** vào tài khoản chị'] } },
    { k: 'ai', img: 'xem-ho-so' },
    { k: 'p', a: 'r2', d: 800 },
    { k: 'time', nhan: '1 ngày sau', gio: '20:27', ngay: 'T4 09/12/2026', d: 700 },
    { k: 'ai', text: 'Đây là chia sẻ của một chị khách cũng làm công ty ở KCN như chị ạ 💬' },
    { k: 'ai', review: { av: 'LA', ten: 'Chị Lan Anh', sub: 'Khách vay tín chấp theo lương · Minh An', mau: '#F59E0B',
        text: 'Mình cũng lo nợ xấu vì từng trả chậm thẻ. Bên này tra CIC trước rồi nói thật hồ sơ của mình hợp ngân hàng nào, không hứa bừa. Lãi suất ghi rõ trong hợp đồng, không mất phí gì trước.',
        note: 'Kết quả duyệt tùy hồ sơ từng người' } },
    { k: 'p', a: 'r3', d: 800 },
    { k: 'time', nhan: '1 ngày sau', gio: '20:27', ngay: 'T5 10/12/2026', d: 700 },
    { k: 'ai', img: 'tu-van-vien' },
    { k: 'ai', checks: { tieuDe: 'Bên em cam kết với chị ạ:', dong: [
        '**Không thu phí** gì trước khi giải ngân', 'Lãi suất, phí **ghi rõ trong hợp đồng** ngân hàng', 'Số CCCD **chỉ dùng tra CIC**, không dùng việc khác'] } },
    { k: 'p', a: 'r4', d: 800 },
    { k: 'time', nhan: '2 ngày sau', gio: '09:15', ngay: 'T7 12/12/2026', d: 700 },
    { k: 'ai', text: 'Sáng nay chuyên viên bên em có lịch **tra CIC miễn phí**. Chị gửi số CCCD là trong ngày em báo chị kết quả và hướng vay phù hợp ạ.' },
    { k: 'p', a: 'r5', d: 1000 },
    { k: 'cap', e: 'Khách quay lại', t: 'Sau tin thứ 5, khách gửi số CCCD', s: 'AI xin SĐT ngay để chuyên viên gọi' },
    { k: 'kh', text: 'ok e, CCCD c đây 031188004215' },
    { k: 'p', a: 'reply', d: 1600 },
    { k: 'panel', v: null, d: 500 },
    { k: 'ai', text: 'Dạ em nhận rồi ạ. Chị cho em xin **họ tên và SĐT** để chuyên viên gọi báo **kết quả CIC** và tư vấn gói hợp nhất nha.' },
    { k: 'cap', e: 'Lấy SĐT', t: 'Khách để lại họ tên, SĐT', s: 'Đủ thông tin: AI chuyển khách cho người thật' },
    { k: 'kh', text: 'Nguyễn Thu Hà, 0936 285 417' },
    { k: 'ai', text: 'Dạ em đã chuyển hồ sơ cho chuyên viên **Minh Tuấn**, trong **hôm nay** anh ấy gọi chị ạ. Chị chuẩn bị giúp em **sao kê lương 3 tháng gần nhất** nha.', d: 2200 },

    // Đủ thông tin → màn hình phụ: báo chuyên viên → gửi Lead lên Facebook
    { k: 'cap', e: 'Đủ thông tin: báo nhân viên', t: 'Báo chuyên viên ngay: nhu cầu, nghề nghiệp, lịch sử vay', s: 'Chuyên viên tra CIC rồi gọi khách' },
    { k: 'panel', v: 'sale', d: 800 },
    { k: 'p', a: 's1', d: 700 }, { k: 'p', a: 's2', d: 500 }, { k: 'p', a: 's3', d: 500 }, { k: 'p', a: 's4', d: 600 },
    { k: 'p', a: 's5', d: 1600 }, { k: 'p', a: 's6', d: 2600 },
    { k: 'cap', e: 'Gửi Lead về Facebook', t: 'Khách để lại SĐT: gửi sự kiện Lead lên Facebook', s: 'Không gửi số CCCD, thu nhập' },
    { k: 'panel', v: 'capi', d: 900 },
    { k: 'p', a: 'flow', d: 1500 }, { k: 'p', a: 'event', d: 1300 }, { k: 'p', a: 'ok', d: 3200 },
    { k: 'panel', v: null, d: 600 },

    // Sau khi ngân hàng giải ngân → ZBS (Zalo) 3 tin: lịch trả nợ, nhắc kỳ thanh toán, giới thiệu người thân
    { k: 'cap', e: 'ZBS · Lịch trả nợ', t: 'Ngân hàng giải ngân: gửi khách thông tin khoản vay', s: 'Tin gửi qua Zalo OA của văn phòng' },
    { k: 'zalo', gio: '16:00', ngay: 'T5 17/12/2026', chip: 'Sau khi giải ngân', d: 1500 },
    { k: 'zns', zns: { img: 'chia-khoa', sao: false, tieuDe: 'Khoản vay của chị Hà đã được ngân hàng giải ngân',
        noiDung: 'Thông tin khoản vay tín chấp theo lương của chị:',
        dong: ['Số tiền **80.000.000đ**, kỳ hạn **36 tháng**', 'Trả hằng tháng vào **ngày 17**, kỳ đầu **17/01/2027**', 'Cần hỗ trợ, chị **nhắn em** hoặc gọi chuyên viên Minh Tuấn'],
        nut: 'Xem lịch trả nợ' }, d: 5000 },
    { k: 'cap', e: 'ZBS · Nhắc kỳ thanh toán', t: '3 ngày trước ngày trả nợ: nhắc khách', s: 'Không trả chậm, giữ lịch sử tín dụng tốt' },
    { k: 'zstamp', gio: '09:00', ngay: 'T5 14/01/2027', chip: '3 ngày trước kỳ trả nợ', d: 800 },
    { k: 'zns', zns: { img: 'tinh-toan', sao: false, tieuDe: 'Nhắc lịch thanh toán kỳ 1 của chị Hà',
        noiDung: 'Kỳ thanh toán đầu tiên của chị vào ngày **17/01/2027**. Chị chuẩn bị tài khoản trước hạn để **không bị trả chậm**, giữ **lịch sử tín dụng tốt** nha.',
        nut: 'Xem số tiền kỳ này' }, d: 4400 },
    { k: 'cap', e: 'Giới thiệu người thân', t: 'Mời khách giới thiệu người thân cần vay', s: 'Khách không cần trả lời' },
    { k: 'zstamp', gio: '09:00', ngay: 'T2 01/02/2027', chip: 'Ưu đãi giới thiệu', d: 800 },
    { k: 'zns', zns: { banner: ['tu-van-vien', 'sua-nha', 'chia-khoa-vi', 'xem-ho-so'], nhan: 'GIỚI THIỆU NGƯỜI THÂN', mau: '#047857',
        tieuDe: 'Giới thiệu người thân, nhận quà 300.000đ',
        noiDung: 'Người thân, bạn bè của chị cần vốn sửa nhà, kinh doanh: gửi Minh An **tư vấn miễn phí**. Hồ sơ giải ngân thành công, chị nhận **voucher 300.000đ**.',
        nut: 'Giới thiệu ngay' }, d: 4800 },

    { k: 'tongket', d: 8500 },
    { k: 'outro', d: 5200 },
  ],
  // Slide tổng kết cuối video: cột 3 "Bám đuổi" (5 tin trong 7 ngày), cột 4 chuyên viên, cột 5 đồng hành qua ZBS
  tongKet: { tieuDe: 'Quy trình Preny AI giúp', em: 'tăng số hồ sơ vay đủ thông tin', cot: [
    { ten: 'Khách hàng', icon: 'users', dong: ['Data thô', 'Sự kiện', 'Ads', 'Giới thiệu', 'Tự tìm đến'] },
    { ten: 'AI Chatbot', icon: 'bot', dong: ['Phản hồi nhanh tức thì', 'Tư vấn gói vay, lãi suất', 'Hỏi lịch sử vay, nghề nghiệp', 'Xin CCCD tra nợ xấu, xin SĐT'] },
    { ten: 'Bám đuổi', icon: 'heart', dong: ['Gửi 5 tin nhắn trong 7 ngày cho khách chưa gửi CCCD: hồ sơ, quy trình, khách kể, cam kết'] },
    { ten: 'Chuyên viên', icon: 'calendar', dong: ['Tra CIC, gọi tư vấn', 'Nộp hồ sơ ngân hàng'] },
    { ten: 'Đồng hành', icon: 'refresh', dong: ['Lịch trả nợ, nhắc kỳ thanh toán, giới thiệu người thân qua Zalo'] },
  ] },
  panels: {
    tag: { av: 'TH', ten: 'Nguyễn Thu Hà', sub: 'Messenger · từ quảng cáo Vay tín chấp theo lương',
      nhom: [['Thẻ từ hashtag bài quảng cáo', [['#vaytinchap', 'qt hot'], ['#vaytheoluong', 'qt hot'], ['#taichinhhaiphong', 'ng']]],
             ['Thẻ từ cuộc chat', [['#ChuaGuiCCCD', 'ht'], ['#SuaNha_80tr', 'qt']]]],
      im: 'Khách im từ 20:12, chưa gửi CCCD',
      rule: { lb: 'Bám đuổi theo thẻ #vaytheoluong', tieuDe: 'Bám đuổi bằng 5 tin ngắn',
              dong: [['15 phút', 'Hồ sơ chỉ cần CCCD + sao kê'], ['1 ngày', 'Quy trình vay 4 bước'], ['1 ngày', 'Khách làm KCN kể'],
                     ['1 ngày', 'Cam kết không thu phí trước'], ['2 ngày', 'Mời tra CIC miễn phí']] },
      reply: 'Khách gửi CCCD · dừng bám đuổi' },
    sale: { tieuDe: 'Báo khách mới cho Chuyên viên tư vấn', ntTieuDe: 'Khách mới đủ thông tin', khNhan: 'Khách · Số điện thoại', lichNhan: 'Hồ sơ',
      nguon: 'Quảng cáo Vay tín chấp theo lương → Messenger', ten: 'Nguyễn Thu Hà', sdt: '0936 285 417',
      nhuCau: 'Cần 80 triệu sửa nhà; kế toán công ty may KCN Đình Vũ, lương 12 triệu chuyển khoản; đang trả góp 15 triệu trên app; từng trả chậm thẻ tín dụng 2 năm trước', lich: 'Tín chấp theo lương · 80 triệu · đã có số CCCD, chờ tra CIC',
      the: [['#vaytheoluong', 'qt'], ['#SuaNha_80tr', 'qt'], ['Đủ CCCD + SĐT', 'ok']],
      sale: { av: 'MT', ten: 'Minh Tuấn · Chuyên viên tư vấn', sub: 'Đang trực · nhận khách tự động' }, ok: 'Minh Tuấn đã nhận, tra CIC rồi gọi khách' },
    capi: { tieuDe: 'Gửi khách tiềm năng cho Facebook', event: 'Lead', nhan: 'SỰ KIỆN KHÁCH TIỀM NĂNG', giaTri: 'Có SĐT', pk: 'Lead · khách đủ thông tin',
      dong: [['Khách', 'Nguyễn Thu Hà · đã để lại SĐT'], ['Nguồn', 'Quảng cáo Vay tín chấp theo lương → Messenger'], ['Nhu cầu', 'Vay tín chấp theo lương'], ['Event ID', 'MA1212-LEAD (chống trùng)']],
      ok: 'Facebook đã nhận sự kiện Lead', khong: 'Không gửi số CCCD, thu nhập hay lịch sử vay lên Facebook.' },
  },
};
