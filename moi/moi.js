/* Mẫu thuyết trình mới. Bản 09/12/2026: dựng theo 2 file PDF người dùng gửi (Drive "Bài thuyết trình 1 - TMĐT",
   "Bài thuyết trình 2 - AI Agent giúp tăng tỉ lệ chốt đơn và doanh số"), tông tím Preny.
   Nội dung từng ngành: moi/nganh/<kb>.js đặt window.BAI = { ten, slides: [...] }.
   Mỗi slide có "loai": bia · khachHang · haiLuong · video · phieu · vongLap · giaiPhap · tinNhan · demo.
   Vào slide là hiện hết, bấm 1 lần sang slide kế.
   Phím: → / Space / bấm chuột = tiếp · ← lùi · F toàn màn hình · M / Esc về menu ngành. */
(function () {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const BAI = window.BAI || { ten: '', slides: [] };
  const IMG = '../assets/img/moi/';

  /* Biểu tượng nét mảnh (viewBox 24) */
  const ICON = {
    msg: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.9A8 8 0 1 1 21 12z"/>',
    boxSearch: '<path d="M20.5 10V7.5L12 3 3.5 7.5v9L12 21l2-1"/><path d="M3.5 7.5L12 12l8.5-4.5M12 12v9"/><circle cx="18" cy="17" r="2.6"/><path d="M20 19l1.8 1.8"/>',
    bot: '<rect x="4" y="8" width="16" height="11" rx="3"/><path d="M12 4v4M9 13h.01M15 13h.01M9 16.5h6M2 12.5v3M22 12.5v3"/>',
    badge: '<path d="M12 2.8l2.4 1.7 2.9-.1.9 2.8 2.3 1.8-.9 2.8.9 2.8-2.3 1.8-.9 2.8-2.9-.1L12 21.2l-2.4-1.7-2.9.1-.9-2.8-2.3-1.8.9-2.8-.9-2.8 2.3-1.8.9-2.8 2.9.1z"/><path d="M8.5 12.2l2.4 2.4 4.6-4.8"/>',
    truck: '<path d="M2.5 6h11v10h-11zM13.5 9.5h4.5l3.5 3.5V16h-8"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
    fb: '<path d="M14 21v-7.5h2.6l.4-3H14V8.7c0-.9.3-1.5 1.6-1.5H17V4.5a20 20 0 0 0-2.3-.1c-2.3 0-3.8 1.4-3.8 3.9v2.2H8.3v3H11V21"/>',
    phone: '<path d="M6.6 3.5h2.6l1.6 4.4-2.1 1.4a11.5 11.5 0 0 0 5.9 5.9l1.4-2.1 4.4 1.6v2.6a2 2 0 0 1-2.1 2A16.5 16.5 0 0 1 4.6 5.6a2 2 0 0 1 2-2.1z"/><path d="M14.5 3.5a6 6 0 0 1 6 6M14.5 7a2.5 2.5 0 0 1 2.5 2.5"/>',
    tag: '<path d="M3 12V4h8l9.5 9.5-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/>',
    clip: '<rect x="5" y="4.5" width="14" height="17" rx="2"/><path d="M9 4.5V3h6v1.5M9 13l2.2 2.2L15.5 11"/>',
    cart: '<circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2.5 3.5h3l2.4 11.5h11l2-8H6.6"/>',
    chats: '<path d="M14 9.5V5a1.5 1.5 0 0 0-1.5-1.5h-9A1.5 1.5 0 0 0 2 5v9l3-3h1.5"/><path d="M8.5 11.5A1.5 1.5 0 0 1 10 10h10a1.5 1.5 0 0 1 1.5 1.5V21l-3-3H10a1.5 1.5 0 0 1-1.5-1.5z"/>',
    mega: '<path d="M3 10v4h3l7 4.5v-13L6 10z"/><path d="M16.5 9a4 4 0 0 1 0 6M6 14l1.5 5h2.5l-1-4.5"/>',
    heartHand: '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.3 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/><path d="M8.5 11.5l2.2 2.2 4.8-4.4"/>',
    hands: '<path d="M2.5 11l4-4 3 1.5L12 7l2.5 1.5L17.5 7l4 4-5.5 6-2-1.5-2 1.5-2-1.5-2 1.5z"/><path d="M9.5 8.5L7 11.5M14.5 8.5L12 12l3 3"/>',
    refresh: '<path d="M20 12a8 8 0 0 1-14.5 4.6M4 12A8 8 0 0 1 18.5 7.4"/><path d="M19 3v4.5h-4.5M5 21v-4.5h4.5"/>',
    meta: '<path d="M2.5 14.5c0-4 2-8 4.8-8 2.3 0 3.6 2.4 4.7 4.4 1.3 2.4 2.6 5.6 4.9 5.6 1.6 0 2.6-1.3 2.6-3.5 0-3.6-1.8-6.5-4.3-6.5-1.6 0-2.8 1.3-3.8 3"/><path d="M12 10.9c-1.3 2.3-2.6 5.6-4.9 5.6-2.4 0-4.6-1.2-4.6-2"/>',
    send: '<path d="M21 3L10.5 13.5M21 3l-6.5 18-4-7.5L3 9.5z"/>',
    target: '<circle cx="12" cy="12" r="8.5"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
    listCheck: '<path d="M4 7l1.5 1.5L8.5 5.5M4 14l1.5 1.5 3-3M11.5 7.5h8.5M11.5 14h8.5M11.5 19.5h8.5"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5"/><path d="M16 4.8a3.5 3.5 0 0 1 0 6.4M18 14.8c2 .7 3.2 2.4 3.5 5.2"/>',
    cal: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4M9 15l2 2 4-4"/>',
    arrowR: '<path d="M4 12h16M14 6l6 6-6 6"/>',
    gift: '<rect x="3.5" y="8" width="17" height="4" rx="1"/><path d="M5 12v8.5h14V12M12 8v12.5M12 8C10.5 4.5 7 4 7 6.2 7 8 12 8 12 8zM12 8c1.5-3.5 5-4 5-1.8C17 8 12 8 12 8z"/>',
  };
  const ic = n => `<svg class="i${n === 'fb' ? ' solid' : ''}" viewBox="0 0 24 24">${ICON[n] || ICON.bot}</svg>`;
  const md = s => String(s == null ? '' : s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');
  const hd = d => `<div class="hd"><h2>${d.title || ''}</h2>${d.sub ? `<p class="sub">${md(d.sub)}</p>` : ''}</div>`;
  const ext = (href, html, cls) => `<a class="${cls || ''}" href="${href}" target="_blank" rel="noopener">${html}</a>`;

  /* Phần dùng chung: logo khách hàng (thứ tự như PDF), giải thưởng kèm bài báo (link lấy từ PDF) */
  const LOGOS = ['nakawa', 'aeg_auto', 'benh_vien_gia_dinh', 'colum_asia', 'balava', 'tan_dai_duong_education',
    'lufaco_international_trading', 'king_wrap', 'white_palace', 'sr_school', 'nguoi_giu_rung', 'toshiko',
    'dien_linh', 'envy_group', 'benh_vien_hung_viet', 'winpi_baby', 'tavigo'];
  const GIAI = [
    { anh: IMG + 'giai-apac.webp', t: 'Thương hiệu xuất sắc châu Á – Thái Bình Dương 2026', nut: 'Đọc bài VnExpress',
      link: 'https://vnexpress.net/giai-phap-ban-hang-tich-hop-ai-agent-cua-preny-duoc-vinh-danh-5143919.html' },
    { anh: IMG + 'giai-top10.webp', t: 'Top 10 Thương hiệu hàng đầu Việt Nam 2025', nut: 'Đọc bài báo',
      link: 'https://thuonghieutindung.vn/preny-giai-phap-ai-chatbot-hang-dau-cho-doanh-nghiep-vinh-danh-top-10-thuong-hieu-hang-dau-viet-nam' },
  ];

  const R = {
    /* Bìa nền tím đậm: robot bên phải, 2 thẻ giải thưởng có link bài báo, (tuỳ chọn) ô lĩnh vực */
    bia(d) {
      const chips = (d.chips || []).map((c, i) => (i && d.muiTen ? `<span class="ar">${ic('arrowR')}</span>` : '') + `<span class="chip">${c}</span>`).join('');
      const giai = GIAI.map(g => `<div class="aw">${ext(g.link, `<img src="${g.anh}" alt="">`, 'aw-img')}<div><b>${g.t}</b>${ext(g.link, g.nut + ' ↗', 'aw-a')}</div></div>`).join('');
      const nganh = d.linhVuc ? `<div class="lv"><b>${d.linhVuc.t}</b><div>${d.linhVuc.ds.map(x => `<span>${x}</span>`).join('')}</div></div>` : '';
      return `<img class="dk-logo" src="${IMG}logo-trang.webp" alt="Preny">
        <div class="cv">${d.eyebrow ? `<div class="eb">${d.eyebrow}</div>` : ''}<h1>${d.title}</h1><div class="chips">${chips}</div><div class="aws">${giai}</div></div>
        <div class="robo${nganh ? ' sm' : ''}"><img src="${IMG}robot.webp" alt=""></div>${nganh}`;
    },
    khachHang(d) {
      d = Object.assign({ title: '<em>Hơn 30.000</em> khách hàng tin dùng Preny', sub: 'Khách hàng tiêu biểu đang sử dụng Preny AI' }, d);
      return hd(d) + `<div class="logos">${LOGOS.map(n => `<div class="lt"><img src="../assets/logos/${n}.webp" alt=""></div>`).join('')}</div>`;
    },
    /* Hai dải quy trình (bán hàng + CSKH), mỗi bước là vòng tròn có mũi tên nối */
    haiLuong(d) {
      const row = (r, k) => `<div class="lane l${k}"><div class="ln-h">${ic(r.i)}<b>${r.t}</b></div>
        <div class="ln-f">${r.buoc.map((b, i) => (i ? '<span class="ln-a"></span>' : '') + `<div class="st"><span class="dot">${ic(b.i)}</span><b>${b.t}</b></div>`).join('')}</div></div>`;
      return hd(d) + `<div class="lanes">${d.luong.map(row).join('')}</div>`;
    },
    /* Video: ảnh bìa như PDF, bấm vào thì phát YouTube ngay trong slide.
       Có d.file (mp4 trong assets/video) thì phát file đó, ảnh bìa d.poster (assets/img/moi), không cần mạng ngoài. */
    video(d) {
      if (d.file) return hd(d) + `<div class="vid f" data-file="../assets/video/${d.file}" data-poster="${IMG}${d.poster}"><img src="${IMG}${d.poster}" alt=""></div>`;
      const st = d.batDau || 0, url = `https://www.youtube.com/watch?v=${d.yt}${st ? '&t=' + st + 's' : ''}`;
      return hd(d) + `<div class="vid" data-yt="${d.yt}" data-start="${st}"><img src="${IMG}video-poster.webp" alt=""></div>
        <div class="vlink">${ext(url, '▶ Xem video trên YouTube', 'u')}<span>·</span><span>youtube.com/watch?v=${d.yt}</span></div>`;
    },
    /* 4 giai đoạn phễu */
    phieu(d) {
      const n = d.giaiDoan.length;
      const cards = d.giaiDoan.map((g, i) => `<div class="ph${i === n - 1 ? ' last' : ''}">${i ? `<span class="ph-a">${ic('arrowR')}</span>` : ''}
        <div class="ph-top"><span class="dot">${ic(g.i)}</span><span class="ph-n">${String(i + 1).padStart(2, '0')}</span></div>
        <h3>${g.t}</h3><i>${g.en}</i><span class="pill">${g.muc}</span>
        <ul>${g.y.map(x => `<li>${md(x)}</li>`).join('')}</ul><small>${g.chan}</small></div>`).join('');
      return hd(d) + `<div class="phs">${cards}</div>${d.thanh ? `<div class="bar">${ic('fb')}<b>${d.thanh}</b></div>` : ''}`;
    },
    /* Vòng lặp gửi sự kiện mua hàng lên Facebook */
    vongLap(d) {
      const pos = ['c1', 'c2', 'c3', 'c4']; // trái trên, phải trên, phải dưới, trái dưới
      const cards = d.buoc.map((b, i) => `<div class="vl-c ${pos[i]}"><span class="dot">${ic(b.i)}</span><span class="vl-n">${i + 1}</span><b>${b.t}</b></div>`).join('');
      return hd(d) + `<div class="vl-l"><span class="vl-ic">${ic('meta')}</span><h3>${d.trai.t}</h3><p>${d.trai.d}</p><span class="pill">${d.trai.pill}</span></div>
        <div class="vl">${cards}<span class="va a1"></span><span class="va a2"></span><span class="va a3"></span><span class="va a4"></span><i>${d.giua || ''}</i></div>`;
    },
    /* Lưới 3×3 giải pháp */
    giaiPhap(d) {
      return hd(d) + `<div class="gp">${d.items.map((x, i) => `<div class="gc"><span class="gn">${i + 1}</span><span class="dot">${ic(x.i)}</span><div><b>${x.t}</b><small>${md(x.d)}</small></div></div>`).join('')}</div>`;
    },
    /* Tin nhắn bám đuổi: 2 cột mốc thời gian 2 bên, giữa là 2 điện thoại chat (thêm 09/12/2026 theo slide đồng nghiệp gửi).
       Tin trong máy: { t: 'giờ' } dòng giờ · { u: 'khách' } bong bóng xanh · { a: 'AI' } bong bóng xám có avatar */
    tinNhan(d) {
      const cot = (c, k) => `<div class="tn-c ${k}"><span class="dot">${ic(c.i)}</span><h3>${c.t}</h3><p>${c.sub}</p>
        <ol>${c.tin.map((x, i) => `<li><b>Tin ${i + 1}</b><span>${x}</span></li>`).join('')}</ol></div>`;
      const may = ds => `<div class="tn-ph"><div class="tn-tb"><b>9:29</b><i></i></div>
        <div class="tn-hd"><span class="tn-bk">‹</span><span class="av">P</span><div><b>Preny AI</b><small>Business chat</small></div>${ic('phone')}</div>
        <div class="tn-b">${ds.map(m => m.t ? `<div class="tn-t">${m.t}</div>` : m.u ? `<div class="tn-u">${md(m.u)}</div>`
          : `<div class="tn-a"><span class="av">P</span><div>${md(m.a)}</div></div>`).join('')}</div></div>`;
      return hd(d) + cot(d.trai, 'l') + `<div class="tn-m">${may(d.may[0])}${may(d.may[1])}</div>` + cot(d.phai, 'r');
    },
    /* Kết: bước tiếp theo, 3 bước + nút mũi tên mở trang demo */
    demo(d) {
      return `<div class="robo l"><img src="${IMG}robot.webp" alt=""></div>
        <div class="dm"><div class="eb">${d.eyebrow || 'BƯỚC TIẾP THEO'}</div><h1>${d.title}</h1><p>${md(d.sub)}</p>
        <div class="dm-s">${d.buoc.map((b, i) => `<div><span>${i + 1}</span><b>${b}</b></div>`).join('')}</div></div>
        ${ext(d.link, `<span>${d.nut || 'Vào demo thực tế'}</span>`, 'go')}`;
    },
  };

  /* ---------- Dựng slide ---------- */
  const deck = $('#deck');
  const DARK = { bia: 1, demo: 1 };
  const SL = BAI.slides.map((d, i) => {
    const el = document.createElement('div');
    el.className = 'slide s-' + d.loai + (DARK[d.loai] ? ' dark' : '');
    el.innerHTML = (R[d.loai] || (() => ''))(d) + (DARK[d.loai] ? '' : `<img class="lg-c" src="../assets/img/logo-preny.svg" alt="Preny"><span class="pg">${i + 1}</span>`);
    el.dataset.tip = d.tip || '';
    deck.appendChild(el);
    return el;
  });
  $('#kbName').textContent = BAI.ten ? BAI.ten + ' · Mẫu thử nghiệm' : '';
  document.title = 'Preny AI · ' + (BAI.ten || 'Bài thuyết trình mới');

  const prog = $('#prog');
  prog.innerHTML = SL.map((el, i) => `<span data-i="${i}" title="${el.dataset.tip}"></span>`).join('');
  prog.addEventListener('click', e => { const sp = e.target.closest('span'); if (sp) { e.stopPropagation(); go(+sp.dataset.i); } });

  let si = -1;
  function stopVideo(el) { $$('.vid', el).forEach(v => { if (v.querySelector('iframe, video')) v.innerHTML = `<img src="${v.dataset.poster || IMG + 'video-poster.webp'}" alt="">`; }); }
  function go(i) {
    i = Math.max(0, Math.min(SL.length - 1, i));
    if (si >= 0 && i !== si) stopVideo(SL[si]);
    si = i;
    SL.forEach((el, k) => el.classList.toggle('on', k === si));
    $('#stage').classList.toggle('on-dark', SL[si].classList.contains('dark'));
    $$('span', prog).forEach((x, k) => { x.classList.toggle('on', k === si); x.classList.toggle('done', k < si); });
    const h = new URLSearchParams(location.hash.slice(1)); h.set('s', si + 1); history.replaceState(null, '', '#' + h.toString());
  }
  const next = () => go(si + 1), prev = () => go(si - 1);
  const menu = () => { location.href = '../trinh-chieu.html'; };
  const full = () => { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => {}); };

  addEventListener('keydown', e => {
    const k = e.key;
    if (k === 'ArrowRight' || k === ' ' || k === 'PageDown' || k === 'Enter') { e.preventDefault(); next(); }
    else if (k === 'ArrowLeft' || k === 'PageUp') { e.preventDefault(); prev(); }
    else if (k === 'Home') go(0);
    else if (k === 'End') go(SL.length - 1);
    else if (k === 'f' || k === 'F') full();
    else if (k === 'm' || k === 'M' || (k === 'Escape' && !document.fullscreenElement)) menu();
  });
  $('#stage').addEventListener('click', e => {
    const v = e.target.closest('.vid');
    if (v && v.dataset.file) {
      if (!v.querySelector('video')) { v.innerHTML = `<video src="${v.dataset.file}" poster="${v.dataset.poster}" controls autoplay playsinline></video>`; v.firstChild.addEventListener('focus', e => e.target.blur()); }
      return;
    }
    if (v) { if (!v.querySelector('iframe')) v.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${v.dataset.yt}?autoplay=1&rel=0&start=${v.dataset.start}" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>`; return; }
    if (e.target.closest('a, button, .tr, .prog')) return;
    next();
  });
  $('#btnMenu').addEventListener('click', menu);
  $('#btnFull').addEventListener('click', e => { e.currentTarget.blur(); full(); });

  /* Khung 1920×1080 co theo cửa sổ */
  const stage = $('#stage');
  function fit() { const k = Math.min(innerWidth / 1920, innerHeight / 1080); stage.style.transform = `translate(-50%, -50%) scale(${k})`; }
  addEventListener('resize', fit); fit();

  go((+new URLSearchParams(location.hash.slice(1)).get('s') || 1) - 1);
})();
