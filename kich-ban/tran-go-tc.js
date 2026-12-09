/* Kịch bản: TRẦN GỖ (dịch vụ thi công trần gỗ, 1 mã gỗ duy nhất: gỗ xoan) — BẢN TRÌNH CHIẾU, nhóm CÂN NHẮC NHIỀU.
   Làm 09/12/2026 theo đồng nghiệp: "Lĩnh vực: dịch vụ thi công trần nhà gỗ · Sp: 1 mã gỗ duy nhất · Đang chạy QC", kèm trang
   Facebook một xưởng làm trần gỗ ở Hà Tĩnh (trần xoan, nan trần, thi công trọn gói).
   AI chốt = lấy đủ thông tin (phòng nào, diện tích gần đúng, kiểu trần, thời gian muốn xong) + tên + SĐT + hẹn khảo sát đo tận nhà
   miễn phí (mang mẫu gỗ xoan tới). Gửi sự kiện Lead (không gửi Purchase khi chưa ký hợp đồng).
   Từ 23/11/2026 bỏ demo chat vào thẳng (&demo): file này chỉ có phần deck cho Bài 1.
   Khớp Bài 2 (demo/bai2/kich-ban-tran-go-tc.js): anh Quang nhà 2 tầng ở Hà Tĩnh, phòng khách ~40m² + phòng thờ ~18m²,
   muốn xong trước Tết, sợ gỗ cong vênh, mối mọt → AI báo giá tham khảo theo m², hỏi lần lượt, KHÔNG chốt giá cuối trong chat
   → bám đuổi 5 tin → hẹn khảo sát 8h T4 16/12 → chuyển anh Lâm · Kỹ thuật khảo sát.
   Không có tin nhắc trước giờ khảo sát, không có tin vận chuyển.
   Tên xưởng (Trần Gỗ Mộc Lam), giá, khách, SĐT, địa chỉ, nhân viên: dữ liệu minh họa, không dùng tên thật của khách.
   Ảnh: Unsplash (ảnh thật, không phải công trình của khách). */
(function () {
  const L = id => 'assets/img/u/' + id + '_800x800.jpg';
  const IMG = {
    'tran-nan': '1796152478796-ff72abe3b0e1',     // trần nan gỗ phòng khách hiện đại (ảnh quảng cáo)
    'tran-den': '1793477220684-ac443b04700a',     // trần gỗ bóng, đèn âm trần
    'phong-khach': '1768578927442-24a68408c0c7',  // phòng khách ốp gỗ, sofa trắng
    'tran-mai': '1786462543680-38fa07943fab',     // phòng khách trần gỗ mái dốc
    'tran-hoa-van': '1771700497137-4b46dc982416', // trần gỗ hoa văn hình sao
    'tran-bat-giac': '1482455480256-f49706deb391',// trần gỗ bát giác
    'tran-nan-2': '1551770873-897f127385d5',      // trần nan gỗ thanh mảnh
    'tran-keo': '1728025801541-20b44f6ed5f3',     // trần gỗ có kèo
    'nha-go': '1773660111368-1f87eb7cd483',       // nhà gỗ truyền thống
    'go-xe': '1422246654994-34520d5a0340',        // kho gỗ xẻ thanh
    'go-tron': '1617615181070-ab4788da6d03',      // gỗ tròn xếp chồng
    'tho-moc': '1769353086138-19ee65291a04',      // thợ mộc làm gỗ trong xưởng
    'tho-moc-2': '1779031242515-205111711b23',    // thợ đo, bào thanh gỗ
    'lap-dat': '1773430273016-630960da6aa7',      // thợ bắn đinh lắp ván gỗ
    'danh-dau': '1638718260002-18bdc8082608',     // thợ kẻ dấu trên gỗ
    'van-go': '1585082928729-2cf5033f3b60',       // vân gỗ cận cảnh
    'do-dac': '1716698288217-2a2b6c042a2c',       // thước đo
    'ban-ve': '1603901622056-0a5bee231395',       // bản vẽ
  };

  window.KICH_BAN = {
    logo: 'https://preny.ai/images/logo.svg',
    badge: 'AI CHATBOT · THI CÔNG TRẦN GỖ',
    shop: { name: 'Trần Gỗ Mộc Lam', initials: 'ML' },
    headline: { pre: 'AI chatbot tư vấn trần gỗ và', em: 'hẹn khảo sát tận nhà' },
    sub: 'Hỏi lần lượt phòng nào, diện tích, kiểu trần, khi nào cần xong; không chốt giá cuối trong chat; xin SĐT, giữ lịch khảo sát rồi chuyển ngay cho kỹ thuật.',
    images: Object.fromEntries(Object.entries(IMG).map(([k, id]) => [k, L(id)])),

    deck: {
      demoDoc: {
        khach: 'Anh Quang',
        sanPham: 'Trần gỗ xoan · thi công trọn gói',
        ngay: '09/12/2026',
        gio: '20:05',
        binhLuan: [
          { ten: 'Trần Thị Hà', noiDung: 'Trần phòng thờ 15m2 làm hết bao nhiêu shop?', traLoi: 'Dạ bên em vừa nhắn tin tư vấn chi tiết cho chị, chị xem inbox nha!' },
        ],
        post: {
          tieuDe: 'TRẦN GỖ XOAN · KHẢO SÁT TẬN NHÀ MIỄN PHÍ 🪵',
          dong: ['Thi công trọn gói từ 550.000đ/m²', 'Gỗ xoan sấy, tẩm chống mối mọt', 'Mang mẫu gỗ tới tận nhà', 'Bản vẽ 3D trước khi thi công'],
          anh: ['tran-nan', 'tran-den', 'tho-moc', 'van-go'],
        },
        quangCao: {
          tieuDe: 'TRẦN GỖ XOAN · KHẢO SÁT TẬN NHÀ MIỄN PHÍ',
          mo: 'Thi công trần gỗ xoan trọn gói từ 550.000đ/m², gỗ sấy, tẩm chống mối mọt, mang mẫu gỗ tới nhà, gửi bản vẽ 3D trước khi làm.',
          anh: 'tran-nan', nhan: 'MESSENGER', dong: 'Tư vấn 24/7 · Giữ lịch khảo sát', nut: 'Gửi tin nhắn',
        },
        ket: {
          tieuDe: 'PRENY AI – TƯ VẤN TRẦN GỖ, HẸN KHẢO SÁT TẬN NHÀ',
          y: ['Trả lời ngay 24/7', 'Hỏi lần lượt từng thông tin', 'Không chốt giá cuối trong chat', 'Lấy SĐT, giữ lịch khảo sát',
              'Bám đuổi 5 tin trong 7 ngày', 'Báo ngay kỹ thuật khảo sát', 'Chăm sóc sau khảo sát qua Zalo', 'Meta CAPI Lead'],
        },
      },
      dashboard: [
        { ten: 'Trần gỗ <span class="grad">phòng khách</span>', den: '21/07/2026', khach: 22, tyLe: 0.55 },
        { ten: 'Trần gỗ <span class="grad">phòng thờ</span>', den: '25/08/2026', khach: 15, tyLe: 0.53 },
        { ten: 'Trần nan <span class="grad">giật cấp</span>', den: '29/09/2026', khach: 9, tyLe: 0.56 },
      ],
      chatbot: {
        y: [
          ['Trả lời ngay tức thì, 24/7', 'Khách nhắn lúc nào, AI trả lời sau 2 giây'],
          ['Hỏi lần lượt từng thông tin', 'Phòng nào, diện tích, kiểu trần, khi nào xong'],
          ['Chốt đơn = lấy SĐT + hẹn khảo sát', 'Giữ lịch đo tận nhà, chuyển kỹ thuật'],
          ['Hiểu hình ảnh khách gửi', 'Khách gửi ảnh mẫu trần, AI nhận ra kiểu trần'],
        ],
        chat: [
          { ref: { img: L(IMG['tran-nan']), ten: 'Trần gỗ xoan · khảo sát tận nhà' } },
          { kh: 'làm trần gỗ phòng khách 40m2 với phòng thờ giá sao e?' },
          {
            ai: 'Dạ trần gỗ xoan bên em thi công trọn gói **từ 550.000đ/m²** ạ. Giá chính xác sau khi **đo thực tế**, vì còn tùy kiểu trần. Anh muốn làm **trần phẳng** hay **giật cấp**, cần xong trước Tết không ạ? 🪵',
            meta: '⚡ Preny AI trả lời sau 2 giây',
          },
          { kh: 'phòng khách giật cấp, xong trước tết. sợ gỗ cong vênh, mối mọt' },
          {
            ai: 'Dạ gỗ xoan bên em **sấy khô**, **tẩm chống mối mọt**, phủ sơn PU, **bảo hành 3 năm** ạ. Kỹ thuật mang **mẫu gỗ** tới đo, gửi **bản vẽ 3D** trước khi làm. Anh cho em xin **tên, SĐT** để giữ lịch khảo sát nha.',
          },
          { kh: 'Quang - 0915 382 640. sáng T4 16/12 qua đc ko e?' },
          { ai: 'Dạ được ạ! Em giữ lịch khảo sát **8h sáng T4 16/12** cho anh, anh Lâm bên kỹ thuật gọi xác nhận liền nha ⚡' },
          { don: true },
          { ok: true },
        ],
        lead: {
          ten: 'Anh Quang',
          sdt: '0915 382 640',
          nhuCau: 'Nhà 2 tầng ở Hà Tĩnh · **phòng khách ~40m²** giật cấp + **phòng thờ ~18m²** · muốn **xong trước Tết** · sợ cong vênh, mối mọt',
          the: [['FB Ads · Trần gỗ xoan', 'ng'], ['#trangoxoan', 'qt'], ['#GiatCap', 'qt'], ['Đã cho SĐT', 'ht']],
          lichNhan: 'Lịch khảo sát',
          lich: ['Tại nhà khách, Hà Tĩnh', '08:00 · Thứ Tư 16/12'],
          sale: 'Anh Lâm · Kỹ thuật khảo sát',
          nut: 'Chuyển cho kỹ thuật',
          xong: 'Đã chuyển cho anh Lâm',
          okTieuDe: 'Đã giữ lịch khảo sát 16/12',
        },
        anh: {
          img: L(IMG['tran-hoa-van']),
          nhan: 'Khách gửi ảnh mẫu trần trên mạng',
          kh: 'Phòng thờ làm được kiểu trần như hình này ko e?',
          ai: 'Ảnh anh gửi là **trần gỗ hoa văn tỏa tròn**, các thanh gỗ chụm về tâm ạ. Bên em làm được bằng gỗ xoan; phòng thờ ~18m² thì em gợi ý làm **ô giữa hoa văn**, xung quanh trần phẳng cho cân. Khi khảo sát kỹ thuật vẽ 3D để anh duyệt nha.',
          pill: '🔍 AI nhìn ảnh, nhận ra kiểu trần và gợi ý hợp phòng khách',
        },
      },
      afterSale: {
        y1: 'AI gửi tiếp 5 hạng mục cho khách vừa ký hợp đồng',
        y2: 'Mẫu ốp mới, ưu đãi khách giới thiệu',
        gio: 'Kỹ thuật vừa chốt hợp đồng trần gỗ cho anh Quang',
        don: { ma: '#ML1612', phi: 'đã gồm công lắp đặt', sp: [{ ten: 'Trần gỗ xoan phòng khách giật cấp + phòng thờ', sl: 58, dv: 'm²', gia: 610000 }] },
        loi: 'Cảm ơn anh Quang đã chọn Mộc Lam 🪵 Chủ nhà bên em hay làm thêm mấy hạng mục này cho đồng bộ ạ:',
        sp: [
          { img: L(IMG['phong-khach']), ten: 'Ốp tường gỗ xoan sau sofa', gia: 8500000, nut: 'Thêm vào' },
          { img: L(IMG['tran-den']), ten: 'Bộ đèn âm trần + hắt khe', gia: 3200000, nut: 'Thêm vào' },
          { img: L(IMG['tran-bat-giac']), ten: 'Ô hoa văn trung tâm phòng thờ', gia: 4800000, nut: 'Xem thêm' },
          { img: L(IMG['tran-nan-2']), ten: 'Trần nan gỗ hành lang tầng 2', gia: 6200000, nut: 'Xem thêm' },
          { img: L(IMG['van-go']), ten: 'Phủ lại sơn PU sau 2 năm', gia: 1500000, nut: 'Đăng ký' },
        ],
        khach: 'Làm thêm a bộ đèn âm trần nha e',
        pill: '🛍 Khách thêm ngay: hợp đồng tăng từ 35.380.000đ lên 38.580.000đ',
        fmm: {
          sep: '1 tháng sau · tin Facebook FMM',
          chao: 'Chào anh Quang 👋 Mộc Lam vừa hoàn thiện mẫu ốp tường gỗ xoan mới, gửi anh xem trước để giới thiệu người quen nha!',
          img: L(IMG['phong-khach']),
          nhan: 'MẪU MỚI',
          ten: 'Ốp tường gỗ xoan phòng khách',
          mo: 'Khách cũ giới thiệu được tặng gói phủ lại sơn PU.',
          nut: 'Xem mẫu',
        },
        zbs: {
          ten: 'Ưu đãi giới thiệu cho anh Quang',
          mo: 'Cảm ơn anh đã tin chọn Mộc Lam. Anh giới thiệu người quen làm trần gỗ sẽ nhận:',
          dong: [
            ['Mã giới thiệu', '**MOCLAM2027**'],
            ['Ưu đãi', 'Người quen giảm 5%, anh nhận gói phủ lại sơn PU'],
            ['Hạn dùng', '31/03/2027'],
          ],
          nut: 'Gửi cho người quen',
        },
      },
      tieuDe6: 'Hệ thống AI chatbot giúp tăng<br><span class="grad">tỷ lệ hẹn khảo sát</span>',
      tinhNang: [
        ['AI tư vấn, chủ động mời khảo sát', 'Lấy đủ thông tin, SĐT, giữ lịch đo tận nhà'],
        ['Bám đuổi khách cân nhắc lâu', 'Gửi ảnh công trình thật, chủ nhà đã làm'],
        ['AI chăm sóc sau khảo sát', 'Gửi bản vẽ 3D, báo giá, mẫu ốp mới'],
        ['Bộ công cụ Remarketing FMM và ZBS', 'Khai thác lại dữ liệu khách cũ'],
        ['Gửi sự kiện Lead qua Meta CAPI', 'Hỗ trợ tối ưu quảng cáo Facebook'],
      ],

      chotDon: {
        nganh: 'thi công trần gỗ',
        nguoi: 'Kỹ thuật khảo sát',
        chotLa: 'AI chốt đơn = lấy SĐT + hẹn khảo sát',
        buoc: [
          { t: 'Chạy quảng cáo', d: 'Thu hút người đang làm nhà', icon: 'megaphone', own: 'Xưởng chạy quảng cáo', mock: 'ad', img: L(IMG['tran-nan']), text: 'Trần gỗ xoan, khảo sát miễn phí 🪵', btn: 'Gửi tin nhắn' },
          { t: 'Bắt đầu chat', d: 'Hỏi phòng nào, diện tích, kiểu trần', icon: 'chat', ai: true, mock: 'chat',
            msgs: [['kh', 'Trần gỗ phòng khách giá sao em?'], ['ai', 'Dạ từ 550.000đ/m² ạ. Phòng mình khoảng bao nhiêu m² ạ? 🪵']] },
          { t: 'Mời khảo sát', d: 'Lấy SĐT, giữ lịch đo tận nhà', icon: 'phone', ai: true, chot: true, mock: 'form', fields: ['Anh Quang · ~58m², giật cấp', '0915 382 640'], ok: 'Đã giữ lịch 16/12' },
          { t: 'Kỹ thuật gọi', d: 'Xác nhận giờ, địa chỉ', icon: 'call', mock: 'lich', ten: 'Khảo sát trần gỗ nhà 2 tầng', gio: '08:00 · Thứ Tư 16/12', ok: 'Đã xác nhận lịch' },
          { t: 'Khảo sát tận nhà', d: 'Đo trần, xem mẫu gỗ', icon: 'users', mock: 'img', img: L(IMG['do-dac']), cap: 'Kỹ thuật đo trần tại nhà' },
          { t: 'Chốt hợp đồng', d: 'Bản vẽ 3D, báo giá, ký', icon: 'check', mock: 'img', img: L(IMG['ban-ve']), cap: '✓ Khách ký hợp đồng trần gỗ' },
        ],
        vong: { t: 'Chăm sóc sau khảo sát & Remarketing', d: 'Gửi bản vẽ 3D, báo giá, mẫu ốp mới, ưu đãi khách giới thiệu' },
      },

      bamDuoi: {
        nhan: 'Vì sao bám đuổi của Preny đặc biệt', shopB: 'Xưởng B',
        cmpSai: ['Khách im → gửi “Anh còn quan tâm trần gỗ không ạ?”', 'Không biết khách làm phòng nào, bao nhiêu m²', 'Khách thấy phiền, bỏ qua tin nhắn'],
        cmpDung: ['Khách nhắn xong im → nhắc đúng nỗi lo của khách (thẻ <b>#trangoxoan</b> từ quảng cáo)',
                  'Báo giá xong im → bám đuổi theo giá: khảo sát miễn phí, bản vẽ 3D trước khi làm (thẻ <b>#baogia</b>)',
                  'Đúng nhu cầu, đúng lý do im → khách quay lại giữ lịch khảo sát'],
        hoi: 'Làm trần gỗ phòng khách giá sao em?',
        traLoiThuong: 'Dạ từ 550.000đ/m² ạ.',
        nhacChung: 'Anh còn quan tâm trần gỗ không ạ? 😊',
        refImg: L(IMG['tran-nan']), refTen: 'Trần gỗ xoan · khảo sát tận nhà',
        vd1: {
          ten: 'Khách nhắn xong im',
          kh: 'Sợ gỗ cong vênh với mối mọt lắm em',
          ai: 'Dạ gỗ xoan bên em sấy khô, tẩm chống mối, bảo hành 3 năm ạ. Phòng mình khoảng bao nhiêu m² ạ?',
          tag: '🏷 #trangoxoan', tagNote: 'thẻ từ quảng cáo · khách im 1 ngày',
          nhac: 'Anh Quang ơi, em gửi anh <b>ảnh trần một nhà làm từ 2023</b>, qua 3 mùa nồm vẫn phẳng, không mối 🪵 Tuần này bên em <b>khảo sát miễn phí</b> khu Hà Tĩnh ạ.',
          dung: '🎯 Theo thẻ #trangoxoan: nhắc đúng nỗi lo cong vênh, mối mọt',
          khach: 'T4 này qua đo được ko e?',
        },
        vd2: {
          ten: 'Báo giá xong im',
          kh: 'Trần gỗ xoan bao nhiêu 1 mét em?',
          ai: 'Dạ thi công trọn gói <b>từ 550.000đ/m²</b> ạ.',
          tag: '🏷 #baogia', tagNote: 'báo giá xong khách im 2 ngày',
          nhac: 'Anh ơi, bên em <b>khảo sát, đo miễn phí</b>, gửi <b>bản vẽ 3D</b> để anh duyệt rồi mới làm ạ. Lịch trước Tết đang kín dần, em giữ lịch cho anh nha?',
          dung: '🎯 Theo thẻ #baogia: bám đuổi theo giá, đúng lý do khách im',
          khach: 'Ok giữ giúp a sáng T4',
        },
      },

      binhLuan: {
        post: '<b>Trần gỗ xoan</b> thi công trọn gói từ 550.000đ/m² · gỗ sấy, tẩm chống mối, khảo sát tận nhà miễn phí 🪵',
        img: L(IMG['tran-bat-giac']),
        kav: 'TH', kten: 'Trần Thị Hà', hoi: 'Trần phòng thờ 15m2 làm hết bao nhiêu shop?',
        traLoi: 'Dạ chào chị Hà! Bên em vừa nhắn tin tư vấn chi tiết cho chị, chị xem tin nhắn nhé 💬',
        act2: 'Nhắn riêng, gửi mẫu trần phòng thờ',
        nhan: 'Chào chị Hà! Trần phòng thờ bên em hay làm <b>trần phẳng có ô hoa văn giữa</b>, gỗ xoan tham khảo <b>từ 550.000đ/m²</b> ạ. Em gửi chị ảnh công trình phòng thờ. Chị cho em xin SĐT để giữ lịch khảo sát nha!',
        sp: { ten: 'Trần gỗ phòng thờ', gia: 'từ 550.000đ/m²', img: L(IMG['tran-bat-giac']) },
        khach: 'Số mình 0983 427 615 nhé',
      },

      duLieu: {
        shopA: 'Xưởng A',
        sai: ['Không có dữ liệu thì tự suy đoán', 'Hứa sai: bảo hành 10 năm, trọn gói 20 triệu', 'Khách khiếu nại, xưởng mất uy tín'],
        dung: ['Chỉ trả lời theo dữ liệu xưởng cung cấp', 'Không chắc chắn → xin khách chờ, AI tạm dừng', 'Báo ngay kỹ thuật vào trả lời'],
        hoi: 'Trần này bảo hành mấy năm em? Phòng khách với phòng thờ trọn gói bao nhiêu?',
        aiSai: 'Dạ <b>bảo hành 10 năm</b> ạ, 2 phòng <b>trọn gói 20 triệu</b> luôn anh 🥰',
        thucTe: '⚠ Thực tế: bảo hành 3 năm; giá theo diện tích đo thực tế và kiểu trần',
        gian: 'Báo giá thực tế 35 triệu! Sao hôm trước nói trọn gói 20 triệu? 😠',
        cho: 'Dạ anh chờ em một chút để em kiểm tra chính xác thông tin cho mình nhé!',
        nv: 'Anh Lâm · Kỹ thuật khảo sát · người thật',
        nvTraLoi: 'Dạ em xin lỗi anh ạ. Giá trần tính theo m² đo thực tế, phòng khách giật cấp nên cao hơn trần phẳng, bảo hành 3 năm. Em gửi anh 2 phương án: giật cấp 1 lớp và trần phẳng có hắt khe để anh chọn nhé!',
      },

      tags: {
        rows: [
          { ten: 'Nguyễn Văn Quang', av: 'VQ', kenh: 'fb', msg: 'Làm trần gỗ phòng khách giá sao em?', gio: '20:06',
            tags: [['FB Ads · Trần gỗ xoan', 'ng'], ['#trangoxoan', 'qt'], ['#GiatCap', 'qt'], ['Hẹn khảo sát 16/12', 'ht']] },
          { ten: 'Trần Thị Hà', av: 'TH', kenh: 'fb', msg: 'Trần phòng thờ 15m2 bao nhiêu?', gio: '10:12',
            tags: [['Bình luận bài viết', 'ng'], ['#phongtho', 'qt'], ['Đã cho SĐT', 'ht'], ['Gọi lần 1 ✓', 'sa']] },
          { ten: 'Lê Minh Đức', av: 'MĐ', kenh: 'tiktok', msg: 'Trần nan gỗ quán cà phê làm được ko?', gio: '16:30',
            tags: [['TikTok · Video trần nan', 'ng'], ['#trannan', 'qt'], ['Đã cho SĐT', 'ht'], ['Gọi lần 2 · không bắt máy', 'sa']] },
          { ten: 'Phạm Thu Hằng', av: 'TH', kenh: 'zalo', msg: 'Nhà cấp 4 mái thái làm trần gỗ được không?', gio: '09:05',
            tags: [['Zalo OA', 'ng'], ['#nhacap4', 'qt'], ['Đang bám đuổi', 'ht']] },
          { ten: 'Hồ Văn Tình', av: 'VT', kenh: 'zalo', msg: 'Giới thiệu em trai làm trần nhà mới', gio: 'Hôm qua',
            tags: [['Zalo · Khách cũ', 'ng'], ['#gioithieu', 'qt'], ['Đã ký', 'ht'], ['Đã kết nối Zalo', 'za']] },
        ],
        chanDung: {
          ten: 'Nguyễn Văn Quang', av: 'VQ', kenh: 'fb', sub: 'Facebook Messenger · 0915 382 640',
          nhom: [
            ['Nguồn khách', [['Facebook Ads', 'ng'], ['Bài: Trần gỗ xoan', 'ng']]],
            ['Quan tâm', [['#trangoxoan', 'qt'], ['#GiatCap', 'qt']]],
            ['Hành trình', [['Nhắn tin 09/12', 'ht'], ['Cho SĐT 14/12', 'ht'], ['Hẹn khảo sát 16/12', 'ht']]],
            ['Kỹ thuật gọi', [['Anh Lâm · lần 1 ✓', 'sa']]],
            ['Kết nối', [['Đã kết nối Zalo', 'za'], ['Khách mới · L1', 'lv']]],
          ],
          ghiChu: 'Nhà 2 tầng ở Hà Tĩnh. Phòng khách khoảng 40m² muốn giật cấp, phòng thờ tầng 2 khoảng 18m². Muốn xong trước Tết. Sợ gỗ cong vênh, mối mọt. Hẹn khảo sát 8h T4 16/12.',
        },
      },

      chotLai: [
        ['KHÁCH HÀNG', ['Data thô', 'Sự kiện', 'Ads', 'Giới thiệu', 'Tự tìm đến']],
        ['AI CHATBOT', ['Phản hồi nhanh tức thì', 'Hỏi lần lượt từng thông tin', 'Không chốt giá cuối trong chat', 'Lấy SĐT, hẹn khảo sát']],
        ['BÁM ĐUỔI', ['Gửi 5 tin nhắn trong 7 ngày: công trình thật, chủ nhà đã làm, quy trình, mẫu trần']],
        ['KHẢO SÁT', ['Kỹ thuật đo trần tận nhà, mang mẫu gỗ', 'Bản vẽ 3D, báo giá, ký hợp đồng']],
        ['GIỚI THIỆU', ['Gửi mẫu ốp mới, ưu đãi khách giới thiệu người quen qua FB và Zalo']],
      ],
    },
  };
})();
