/* Nút "Tính năng" góc trên phải trang trình chiếu (phím G): mở popup các nút tính năng để người thuyết trình vào thẳng khi khách hỏi.
   Làm 02/12/2026 theo người dùng. Tắt popup (✕, Esc, bấm ra ngoài) là quay lại đúng slide đang trình chiếu.
   Thêm tính năng mới: thêm 1 mục vào TINH_NANG (id, ten, mo, icon, ve: hàm trả về HTML, gan: hàm gắn sự kiện sau khi vẽ).
   Bảng giá: lấy từ trang công khai preny.ai/bao-gia-dich-vu ngày 02/12/2026 (giá theo tháng khi mua gói 3, 6, 12 tháng). Giá đổi thì sửa GOI bên dưới. */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const vnd = n => n.toLocaleString('vi-VN').replace(/,/g, '.') + 'đ';
  const SVG = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
  const IC = {
    grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.8"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.8"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.8"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.8"/>',
    tag: '<path d="M3 12V4.5A1.5 1.5 0 0 1 4.5 3H12l9 9-9 9z"/><circle cx="7.5" cy="7.5" r="1.6"/>',
    users: '<circle cx="9" cy="8" r="3.6"/><path d="M2.5 20.5a6.5 6.5 0 0 1 13 0"/><path d="M16 4.6a3.6 3.6 0 0 1 0 6.8"/><path d="M18.5 14.5a6.5 6.5 0 0 1 3 6"/>',
    rocket: '<path d="M5 15c-1.5 1.3-2 5-2 5s3.7-.5 5-2"/><path d="M14.5 4.5C17 2 21 3 21 3s1 4-1.5 6.5L13 16l-5-5z"/><path d="M8 11l-3 .5L3 9.5l4-2.5h3.5"/><path d="M13 16l-.5 3 2 2 2.5-4v-3.5"/><circle cx="16" cy="8" r="1.4"/>',
    building: '<rect x="4" y="3" width="11" height="18" rx="1.5"/><path d="M15 9h4.5a1 1 0 0 1 1 1V21"/><path d="M8 7h3M8 11h3M8 15h3"/><path d="M3 21h18"/>',
    check: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16.2 9.5"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
  };

  /* ---------- Bảng giá ---------- */
  const THANG = [3, 6, 12];
  const GOI = [
    { ten: 'Sales Smart', cu: 'Cơ Bản', icon: 'users', goc: 1310000, gia: { 3: 1310000, 6: 1050000, 12: 785000 },
      ds: ['Model Bot: Smart', 'Tích hợp đa nền tảng', 'Chat đa kênh miễn phí', 'Khuyến mãi 7.000 tin nhắn AI/tháng', 'Tối đa 5 kênh tích hợp, 5 nhân viên',
           'AI bình luận, trả lời tin nhắn khách hàng từ comment', 'Training AI: Không giới hạn file', 'Training AI: Tải lên 200 ảnh/video'],
      crm: ['Mini CRM: 20.000 khách, 10GB', 'Gửi Email / Facebook Messenger Marketing / ZBS', 'Tạo đơn hàng từ hội thoại, kết nối đơn vị vận chuyển', 'Hỗ trợ qua Email'] },
    { ten: 'Sales Pro', cu: 'Nâng Cao', icon: 'rocket', goc: 1624000, gia: { 3: 1624000, 6: 1299000, 12: 974000 },
      ds: ['Model Bot: Pro, Pro special', 'Tất cả quyền lợi Sales Smart', 'Tối đa 20 kênh tích hợp, 15 nhân viên', 'Khuyến mãi 7.000 tin nhắn AI/tháng',
           'Training AI: Không giới hạn file', 'Training AI: Tải lên 200 ảnh/video'],
      crm: ['Mini CRM: 50.000 khách', 'Mini CRM: 30GB dung lượng lưu trữ', 'Hỗ trợ qua kênh chat'] },
    { ten: 'Sales Neo', cu: 'Doanh Nghiệp', icon: 'building', goc: 2499000, gia: { 3: 2499000, 6: 1999000, 12: 1624000 },
      ds: ['Model Bot: Neo, Neo special', 'Tất cả quyền lợi Sales Pro', 'Khuyến mãi 7.000 tin nhắn AI/tháng', 'Tối đa 100 kênh tích hợp, 30 nhân viên',
           'Training AI: Tải lên 600 ảnh/video', 'Training AI: Team kịch bản Preny hỗ trợ'],
      crm: ['Mini CRM: Không giới hạn số lượng khách hàng', 'Mini CRM: 100GB dung lượng lưu trữ', 'Hỗ trợ riêng 1-1 trong suốt quá trình sử dụng'] },
  ];
  let thang = 12;
  const pct = (g, m) => Math.round((1 - g.gia[m] / g.goc) * 100);
  const li = t => `<li><i>${SVG(IC.check)}</i><span>${t}</span></li>`;
  function veGia() {
    const tab = THANG.map(m => {
      const p = Math.max(...GOI.map(g => pct(g, m)));
      return `<button class="bg-t${m === thang ? ' on' : ''}" data-m="${m}">${m} tháng${p ? `<em>-${p}%</em>` : ''}</button>`;
    }).join('');
    const the = GOI.map((g, i) => `
      <div class="bg-c" data-i="${i}">
        <div class="bg-top"><span class="bg-ic">${SVG(IC[g.icon])}</span><div><b>${g.ten}</b><small>Tên cũ: <u>${g.cu}</u></small></div></div>
        <div class="bg-gia">
          <div class="bg-cu"><s></s><em></em></div>
          <div class="bg-moi"><b></b><span>/tháng</span></div>
          <div class="bg-tk"></div>
        </div>
        <div class="bg-ky"></div>
        <ul>${g.ds.map(li).join('')}</ul>
        <h4>Mini CRM</h4>
        <ul>${g.crm.map(li).join('')}</ul>
      </div>`).join('');
    return `<div class="bg-tabs">${tab}</div><div class="bg-grid">${the}</div>
      <p class="bg-note">Giá theo tháng khi mua gói 3, 6 hoặc 12 tháng · nguồn: preny.ai/bao-gia-dich-vu</p>`;
  }
  function doiGia(body, hieuUng) {
    body.querySelectorAll('.bg-t').forEach(b => b.classList.toggle('on', +b.dataset.m === thang));
    body.querySelectorAll('.bg-c').forEach(c => {
      const g = GOI[+c.dataset.i], gia = g.gia[thang], p = pct(g, thang), tk = (g.goc - gia) * thang;
      c.querySelector('.bg-cu').classList.toggle('an', !p);
      c.querySelector('.bg-cu s').textContent = vnd(g.goc);
      c.querySelector('.bg-cu em').textContent = `-${p}%`;
      c.querySelector('.bg-moi b').textContent = vnd(gia);
      c.querySelector('.bg-tk').innerHTML = p ? `${SVG(IC.tag)}Tiết kiệm ${vnd(tk)}` : 'Giá gốc, chưa giảm';
      c.querySelector('.bg-tk').classList.toggle('goc', !p);
      c.querySelector('.bg-ky').textContent = `Gói ${thang} tháng`;
      if (hieuUng) { const gb = c.querySelector('.bg-gia'); gb.classList.remove('bump'); void gb.offsetWidth; gb.classList.add('bump'); }
    });
  }
  function ganGia(body) {
    doiGia(body, false);
    body.addEventListener('click', e => { const t = e.target.closest('.bg-t'); if (t) { thang = +t.dataset.m; doiGia(body, true); } });
  }

  /* ---------- Danh sách tính năng ---------- */
  const TINH_NANG = [
    { id: 'bang-gia', ten: 'Bảng giá', mo: 'Giá 3 gói Sales Smart, Sales Pro, Sales Neo · bấm 3, 6, 12 tháng là đổi giá', icon: 'tag', ve: veGia, gan: ganGia, rong: true },
  ];

  /* ---------- Popup ---------- */
  const pop = $('#tnPop'), box = $('.tnp-box', pop), body = $('#tnBody'), title = $('#tnTitle'), back = $('.tnp-back', pop), btn = $('#btnTN');
  if (!pop || !btn) return;
  const isOpen = () => pop.classList.contains('on');
  function home() {
    title.textContent = 'Tính năng'; back.hidden = true; box.classList.remove('rong');
    body.innerHTML = `<p class="tnp-sub">Chọn tính năng để mở cho khách xem. Tắt popup là quay lại đúng slide đang trình chiếu.</p>
      <div class="tnp-grid">${TINH_NANG.map((f, i) => `<button class="tnp-o" data-i="${i}"><span class="tnp-oi">${SVG(IC[f.icon])}</span><b>${f.ten}</b><small>${f.mo}</small></button>`).join('')}</div>`;
  }
  function openF(i) {
    const f = TINH_NANG[i]; if (!f) return;
    title.textContent = f.ten; back.hidden = false; box.classList.toggle('rong', !!f.rong);
    body.innerHTML = f.ve(); body.scrollTop = 0; f.gan && f.gan(body);
  }
  function open() { home(); pop.classList.add('on'); }
  function close() { pop.classList.remove('on'); }
  btn.addEventListener('click', e => { e.stopPropagation(); isOpen() ? close() : open(); });
  pop.addEventListener('click', e => {
    e.stopPropagation();
    if (e.target === pop || e.target.closest('.tnp-x')) return close();
    if (e.target.closest('.tnp-back')) return home();
    const o = e.target.closest('.tnp-o'); if (o) openF(+o.dataset.i);
  });
  // Khi popup mở: chặn phím của trang trình chiếu (không lỡ tay chuyển slide). Esc tắt, ← → đổi 3 / 6 / 12 tháng ở bảng giá.
  addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key;
    if (!isOpen()) {
      const typing = /^(INPUT|TEXTAREA)$/.test((document.activeElement || {}).tagName || '');
      if ((k === 'g' || k === 'G') && !typing && !document.body.classList.contains('menu-on') && !document.body.classList.contains('demo-on')) { e.preventDefault(); e.stopImmediatePropagation(); open(); }
      return;
    }
    e.stopImmediatePropagation();
    if (k === 'Escape' || k === 'g' || k === 'G') { e.preventDefault(); close(); return; }
    if ((k === 'ArrowLeft' || k === 'ArrowRight') && body.querySelector('.bg-tabs')) {
      e.preventDefault();
      const j = Math.max(0, Math.min(THANG.length - 1, THANG.indexOf(thang) + (k === 'ArrowRight' ? 1 : -1)));
      if (THANG[j] !== thang) { thang = THANG[j]; doiGia(body, true); }
    }
  }, true);
  btn.innerHTML = SVG(IC.grid) + '<span>Tính năng</span>';
  back.innerHTML = SVG(IC.back) + 'Tính năng';
})();
