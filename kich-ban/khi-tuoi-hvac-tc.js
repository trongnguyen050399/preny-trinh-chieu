// HVAC · Tình huống, tên, giá và số liệu minh họa. Ảnh Unsplash dùng chung trong dự án.
window.KICH_BAN = {
  logo: 'https://preny.ai/images/logo.svg',
  shop: { name: 'Lam Phong Khí Tươi', initials: 'LP' },
  headline: { pre: 'Preny AI cho dịch vụ HVAC', em: 'Từ inbox đến lịch khảo sát' },
  sub: 'Cấp khí tươi và lọc khí cho căn hộ',
  cta: 'Dùng thử miễn phí tại **preny.ai**',
  images: {
    tran: 'assets/img/u/1737012197886-7d5a52ded45b_800x800.jpg',
    nha: 'assets/img/u/1716846135834-ae0490d08c83_800x800.jpg',
    ngu: 'assets/img/u/1776348065117-02285a905b0b_800x800.jpg',
    tho: 'assets/img/u/1788855745756-94fce2addc69_800x800.jpg',
    loc: 'assets/img/u/1709745634912-2a79b938f3c2_800x800.jpg',
    ve: 'assets/img/u/1603901622056-0a5bee231395_800x800.jpg'
  },
  deck: {
    dashboard: [
      { ten: 'Cấp khí tươi · Minh họa', den: '14/12/2026', khach: 26, tyLe: 0.48 },
      { ten: 'Lọc không khí · Minh họa', den: '14/12/2026', khach: 31, tyLe: 0.53 },
      { ten: 'Phụ kiện HVAC · Minh họa', den: '14/12/2026', khach: 16, tyLe: 0.42 }
    ],
    chatbot: {
      y: [
        [ 'Trả lời khách từ quảng cáo', 'Gửi ảnh và mức giá tham khảo' ],
        [ 'Hiểu nhu cầu công trình', 'Hỏi loại nhà và hiện trạng trần' ],
        [ 'Hẹn khảo sát', 'Lấy SĐT, khu vực và giờ thuận tiện' ],
        [ 'Tiếp nhận ảnh hiện trạng', 'Chuyển ảnh để kỹ thuật kiểm tra' ]
      ],
      chat: [
        {
          ref: {
            img: 'assets/img/u/1737012197886-7d5a52ded45b_800x800.jpg',
            ten: 'Cấp khí tươi và lọc khí cho căn hộ'
          }
        },
        { kh: 'Nhà chị 80m² hai phòng ngủ, lắp khí tươi hết bao nhiêu?' },
        {
          ai: 'Dạ gói căn hộ bên em **từ 18 triệu đồng**. Giá trọn gói còn tùy đường ống và vị trí lắp ạ. Nhà mình đã đóng trần chưa chị?'
        },
        { kh: 'Đóng rồi em, chị ở Hà Đông. Có phải dỡ hết không?' },
        {
          ai: 'Kỹ thuật cần xem đường ống trước khi kết luận ạ. Chị cho em xin tên và SĐT để kỹ thuật gọi xác nhận lịch khảo sát nhé.'
        },
        { kh: 'Thảo 09xx xxx 716, sáng thứ Hai 9h nhé.' },
        { ai: 'Dạ em chuyển kỹ thuật kiểm tra lịch **9h thứ Hai 21/12** rồi gọi lại chị ạ.' },
        { don: true },
        { ok: true }
      ],
      lead: {
        ten: 'Chị Thảo',
        sdt: '09xx xxx 716',
        nhuCau: 'Căn hộ 80 m² tại Hà Đông, 2 phòng ngủ, đã đóng trần. Muốn hạn chế tháo trần.',
        the: [ [ '#KhiTuoi', 'qt' ], [ '#DaDongTran', 'qt' ], [ 'Đã cho SĐT', 'ht' ] ],
        lichNhan: 'Giờ khách đề nghị',
        lich: [ 'Khảo sát · Hà Đông', '09:00 · Thứ Hai 21/12' ],
        sale: 'Anh Minh · Kỹ thuật',
        nut: 'Giao kỹ thuật',
        xong: 'Đã chuyển anh Minh',
        okTieuDe: 'Đã gửi yêu cầu khảo sát'
      },
      anh: {
        img: 'assets/img/u/1716846135834-ae0490d08c83_800x800.jpg',
        nhan: 'Khách gửi ảnh phòng khách',
        kh: 'Chỗ này có điều hòa rồi, đi thêm ống được không?',
        ai: 'Em nhận được ảnh phòng khách rồi ạ. Ảnh này chưa thấy khoảng trống trên trần. Chị có **bản vẽ trần** để kỹ thuật xem thêm không ạ?',
        pill: 'Chuyển ảnh hiện trạng cho kỹ thuật'
      }
    },
    afterSale: {
      y1: 'Gửi danh mục dịch vụ sau bàn giao',
      y2: 'Tiếp nhận yêu cầu bảo trì và thay lõi lọc',
      gio: 'Sau khi khách nghiệm thu tại nhà',
      don: {
        ma: '#LP2412',
        phi: 'đã gồm công lắp',
        sp: [ { ten: 'Hệ thống khí tươi theo khảo sát', sl: 1, dv: 'bộ', gia: 22500000 } ]
      },
      loi: 'Chị Thảo ơi, hệ thống chạy buổi tối có êm không ạ? Em gửi thêm bảng phí dịch vụ tham khảo để chị lưu nhé.',
      sp: [
        { img: 'assets/img/u/1737012197886-7d5a52ded45b_800x800.jpg', ten: 'Vệ sinh cửa gió', gia: 150000 },
        { img: 'assets/img/u/1788855745756-94fce2addc69_800x800.jpg', ten: 'Kiểm tra hệ thống', gia: 300000 },
        { img: 'assets/img/u/1776348065117-02285a905b0b_800x800.jpg', ten: 'Đo ồn phòng ngủ', gia: 250000 },
        { img: 'assets/img/u/1716846135834-ae0490d08c83_800x800.jpg', ten: 'Đo lưu lượng gió', gia: 350000 },
        { img: 'assets/img/u/1603901622056-0a5bee231395_800x800.jpg', ten: 'Khảo sát mở rộng', gia: 200000 }
      ],
      khach: 'Chị muốn kiểm tra lưu lượng ở hai phòng ngủ.',
      pill: 'Chuyển kỹ thuật tiếp nhận yêu cầu sau lắp',
      fmm: {
        chao: 'Chị Thảo cần kiểm tra cửa gió nào ạ? Chị gửi ảnh để bên em chuyển đúng kỹ thuật phụ trách nhé.',
        img: 'assets/img/u/1737012197886-7d5a52ded45b_800x800.jpg',
        nhan: 'HỖ TRỢ SAU LẮP',
        ten: 'Kiểm tra cửa gió',
        mo: 'Tiếp nhận thông tin từ từng phòng.',
        nut: 'Gửi ảnh'
      },
      zbs: {
        ten: 'Yêu cầu kiểm tra của chị Thảo',
        mo: 'Kỹ thuật sẽ liên hệ để thống nhất thời gian ghé nhà.',
        dong: [ [ 'Mã hồ sơ', 'LP2412' ], [ 'Khu vực', 'Hà Đông' ], [ 'Nhu cầu', 'Kiểm tra hai phòng ngủ' ] ],
        nut: 'Bổ sung thông tin'
      }
    },
    tieuDe6: 'Từ tin nhắn hỏi giá đến<br><span class="grad">lịch khảo sát tại nhà</span>',
    tinhNang: [
      [ 'AI tiếp nhận yêu cầu từ quảng cáo', 'Phân biệt khách lắp hệ thống và hỏi vật tư' ],
      [ 'Bám đuổi theo nhu cầu', 'Đã đóng trần, lo chi phí phát sinh' ],
      [ 'Chăm sóc sau thi công', 'Hỏi trải nghiệm, tiếp nhận phản hồi' ],
      [ 'Remarketing qua FMM và ZBS', 'Gửi thông tin bảo trì và vật tư' ],
      [ 'Gửi sự kiện Lead qua Meta CAPI', 'Ghi nhận khách đã để lại SĐT' ]
    ],
    chotDon: {
      nganh: 'dịch vụ HVAC',
      nguoi: 'Kỹ thuật và Sale',
      chotLa: 'AI lấy SĐT và giờ khảo sát mong muốn',
      buoc: [
        {
          t: 'Quảng cáo Facebook',
          d: 'Khách tìm giải pháp cho căn hộ',
          icon: 'megaphone',
          own: 'Doanh nghiệp chạy Ads',
          mock: 'ad',
          img: 'assets/img/u/1737012197886-7d5a52ded45b_800x800.jpg',
          text: 'Cấp khí tươi và lọc khí cho căn hộ',
          btn: 'Gửi tin nhắn'
        },
        {
          t: 'Khách hỏi giá',
          d: 'Làm rõ hiện trạng trần',
          icon: 'chat',
          ai: true,
          mock: 'chat',
          msgs: [ [ 'kh', 'Căn 80m² giá sao em?' ], [ 'ai', 'Dạ từ 18 triệu ạ. Nhà chị đã đóng trần chưa?' ] ]
        },
        {
          t: 'Mời khảo sát',
          d: 'Xin SĐT, khu vực và giờ hẹn',
          icon: 'phone',
          ai: true,
          chot: true,
          mock: 'form',
          fields: [ 'Thảo · Hà Đông · 9h ngày 21/12', '09xx xxx 716' ],
          ok: 'Chờ kỹ thuật xác nhận'
        },
        {
          t: 'Gọi xác nhận',
          d: 'Chốt thời gian, địa chỉ',
          icon: 'call',
          mock: 'lich',
          ten: 'Anh Minh · Kỹ thuật',
          gio: '09:00 · Thứ Hai 21/12',
          ok: 'Đã hẹn khảo sát'
        },
        {
          t: 'Khảo sát tại nhà',
          d: 'Kiểm tra trần và tuyến ống',
          icon: 'users',
          mock: 'img',
          img: 'assets/img/u/1788855745756-94fce2addc69_800x800.jpg',
          cap: 'Kỹ thuật khảo sát hiện trạng'
        },
        {
          t: 'Gửi báo giá',
          d: 'Khách duyệt phương án thi công',
          icon: 'check',
          mock: 'img',
          img: 'assets/img/u/1603901622056-0a5bee231395_800x800.jpg',
          cap: 'Thiết bị, phụ kiện và công lắp'
        }
      ],
      vong: { t: 'Chăm sóc sau lắp đặt', d: 'Hỏi tình hình sử dụng, tiếp nhận yêu cầu bảo trì và thay lõi lọc' }
    },
    bamDuoi: {
      nhan: 'Vì sao bám đuổi của Preny đặc biệt',
      shopB: 'Đơn vị B',
      cmpSai: [ 'Khách im → hỏi “Chị lắp chưa ạ?”', 'Chưa giải đáp nỗi lo phải tháo trần', 'Khách bỏ qua tin nhắn' ],
      cmpDung: [
        'Thẻ <b>#DaDongTran</b> → xin ảnh cửa thăm trần hoặc bản vẽ',
        'Thẻ <b>#BaoGia</b> → tách phần thiết bị, ống gió và công lắp',
        'Mời khảo sát để có báo giá theo hiện trạng'
      ],
      hoi: 'Lắp cho hai phòng ngủ giá bao nhiêu?',
      traLoiThuong: 'Dạ từ 18 triệu ạ.',
      nhacChung: 'Chị còn định lắp không ạ?',
      refImg: 'assets/img/u/1737012197886-7d5a52ded45b_800x800.jpg',
      refTen: 'Cấp khí tươi và lọc khí cho căn hộ',
      vd1: {
        ten: 'Khách sợ phải tháo trần',
        kh: 'Chị mới làm xong nội thất, có phải dỡ hết không?',
        ai: 'Dạ cần xem hiện trạng trần mới biết được ạ.',
        tag: '🏷 #DaDongTran',
        tagNote: 'khách đang ở căn hộ hoàn thiện',
        nhac: 'Chị có <b>bản vẽ trần</b> không ạ? Nếu không còn bản vẽ, bên em có thể tới xem trực tiếp để tìm đường đi ống phù hợp.',
        dung: 'Giúp khách biết cần chuẩn bị gì',
        khach: 'Chị không có bản vẽ, qua xem giúp chị nhé.'
      },
      vd2: {
        ten: 'Khách im sau báo giá',
        kh: '18 triệu là xong hết chưa em?',
        ai: 'Dạ đó là mức tham khảo ban đầu ạ.',
        tag: '🏷 #BaoGia',
        tagNote: 'lo chi phí phát sinh',
        nhac: 'Báo giá sau khảo sát sẽ tách <b>máy, phụ kiện, đường ống và công lắp</b>. Chị xem từng phần rồi mới quyết định ạ.',
        dung: 'Làm rõ phạm vi báo giá',
        khach: 'Sáng thứ Hai qua khảo sát được không?'
      }
    },
    binhLuan: {
      post: '<b>Phụ kiện HVAC cho nhà thầu</b> · Gửi bản vẽ để nhận báo giá cửa gió và phụ kiện đồng bộ.',
      img: 'assets/img/u/1737012197886-7d5a52ded45b_800x800.jpg',
      kav: 'MT',
      kten: 'Minh Tuấn',
      hoi: 'Có cửa gió theo bản vẽ không bên mình?',
      traLoi: 'Mình check ib shop nha',
      act2: 'Xin quy cách và số lượng qua inbox',
      nhan: 'Dạ anh gửi em <b>bản vẽ hoặc bảng vật tư</b> có kích thước và số lượng từng mã nhé. Em chuyển bộ phận dự án kiểm tra và báo giá ạ.',
      sp: {
        ten: 'Cửa gió theo quy cách',
        gia: 'Theo bản vẽ',
        img: 'assets/img/u/1737012197886-7d5a52ded45b_800x800.jpg'
      },
      khach: 'Anh có bảng vật tư, gửi ở đây nhé.'
    },
    duLieu: {
      shopA: 'Đơn vị A',
      sai: [ 'Chỉ dựa vào diện tích căn hộ', 'Hứa không cần mở trần', 'Chốt giá khi chưa biết tuyến ống' ],
      dung: [ 'Báo mức giá tham khảo', 'Hỏi trần đã hoàn thiện chưa', 'Chuyển kỹ thuật kiểm tra rồi báo giá' ],
      hoi: 'Nhà 80m² đã đóng trần, 18 triệu đủ hết chứ em?',
      aiSai: 'Dạ <b>đúng 18 triệu trọn gói</b>, không phải mở trần đâu chị!',
      thucTe: '⚠ Chưa có bản vẽ, chưa kiểm tra tuyến ống.',
      gian: 'Sao đến nhà lại báo phải mở trần và tính thêm tiền?',
      cho: 'Em xin ảnh hiện trạng để kỹ thuật xem trước cho chị nhé.',
      nv: 'Minh · Kỹ thuật',
      nvTraLoi: 'Em cần kiểm tra khoảng trống trên trần và vị trí lấy gió. Khảo sát xong em gửi chị phương án kèm chi phí từng phần ạ.'
    },
    tags: {
      rows: [
        {
          ten: 'Nguyễn Phương Thảo',
          av: 'PT',
          kenh: 'fb',
          msg: 'Nhà đóng trần lắp được không?',
          gio: '14:47',
          tags: [
            [ 'FB Ads · Khí tươi', 'ng' ],
            [ '#KhiTuoi', 'qt' ],
            [ '#DaDongTran', 'qt' ],
            [ 'Đã cho SĐT', 'ht' ]
          ]
        },
        {
          ten: 'Trần Mai',
          av: 'TM',
          kenh: 'fb',
          msg: 'Báo giá cửa gió theo bản vẽ nhé',
          gio: '10:12',
          tags: [ [ '#NhaThau', 'qt' ], [ 'Chờ bản vẽ', 'sa' ] ]
        },
        {
          ten: 'Lê Khánh Linh',
          av: 'KL',
          kenh: 'tiktok',
          msg: 'Văn phòng bí khi đóng cửa',
          gio: '16:30',
          tags: [ [ '#VanPhong', 'qt' ], [ 'Đã cho SĐT', 'ht' ] ]
        },
        {
          ten: 'Phạm Thu Hà',
          av: 'TH',
          kenh: 'zalo',
          msg: 'Có phụ kiện nối ống không?',
          gio: '09:05',
          tags: [ [ '#PhuKien', 'qt' ], [ 'Đang bám đuổi', 'ht' ] ]
        },
        {
          ten: 'Võ Ngọc Hân',
          av: 'NH',
          kenh: 'zalo',
          msg: 'Cần kiểm tra lọc khí',
          gio: 'Hôm qua',
          tags: [ [ '#BaoTri', 'qt' ], [ 'Đã liên hệ', 'ht' ] ]
        }
      ],
      chanDung: {
        ten: 'Nguyễn Phương Thảo',
        av: 'PT',
        kenh: 'fb',
        sub: 'Messenger · 09xx xxx 716',
        nhom: [
          [ 'Nguồn', [ [ 'Ads · Khí tươi căn hộ', 'ng' ] ] ],
          [ 'Quan tâm', [ [ '#KhiTuoi', 'qt' ], [ '#DaDongTran', 'qt' ] ] ],
          [ 'Hành trình', [ [ 'Nhắn 15/12', 'ht' ], [ 'Cho SĐT 20/12', 'ht' ] ] ],
          [ 'Kỹ thuật', [ [ 'Minh đã xác nhận', 'sa' ] ] ],
          [ 'Khảo sát', [ [ '09h ngày 21/12', 'ht' ] ] ]
        ],
        ghiChu: 'Căn hộ 80 m² tại Hà Đông, 2 phòng ngủ, đã đóng trần. Muốn hạn chế tháo trần. Anh Minh xác nhận 9h thứ Hai 21/12.'
      }
    },
    chotLai: [
      [ 'KHÁCH HÀNG', [ 'Ads căn hộ', 'Nhà thầu', 'Khách gửi bản vẽ' ] ],
      [ 'AI CHATBOT', [ 'Báo giá tham khảo', 'Hỏi hiện trạng trần', 'Xin khu vực và SĐT' ] ],
      [ 'BÁM ĐUỔI', [ '5 tin về trần, tuyến ống, chi phí và lịch khảo sát' ] ],
      [ 'KHẢO SÁT', [ 'Kỹ thuật xác nhận giờ', 'Khảo sát, báo giá', 'Khách duyệt thi công' ] ],
      [ 'SAU LẮP', [ 'Hỏi trải nghiệm', 'Chuyển yêu cầu bảo trì qua Facebook và Zalo' ] ]
    ]
  }
};
