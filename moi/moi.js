/* Mẫu thuyết trình mới (thử nghiệm 08/12/2026). Nội dung từng ngành: moi/nganh/<kb>.js đặt window.BAI = { ten, slides: [...] }.
   Mỗi slide có "loai": bia · quyTrinh · chat · luoi · bamDuoi · yDinh · haiCot · video · lienKet · khachHang · giaiThuong · ket.
   Phần tử có data-s="n" hiện ở lần bấm thứ n; không có data-s thì hiện ngay khi vào slide.
   Phím: → / Space / bấm chuột = tiếp · ← lùi · F toàn màn hình · M / Esc về menu ngành. */
(function () {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const BAI = window.BAI || { ten: '', slides: [] };

  const ICON = {
    msg: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.9A8 8 0 1 1 21 12z"/>',
    box: '<path d="M3.5 7.5L12 3l8.5 4.5v9L12 21l-8.5-4.5z"/><path d="M3.5 7.5L12 12l8.5-4.5M12 12v9"/>',
    bot: '<rect x="4" y="8" width="16" height="11" rx="3"/><path d="M12 4v4M9 13h.01M15 13h.01M9 16.5h6"/>',
    cart: '<circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2.5 3.5h3l2.4 11.5h11l2-8H6.6"/>',
    truck: '<path d="M2.5 6h11v10h-11zM13.5 9.5h4.5l3.5 3.5V16h-8"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
    fb: '<path d="M14 21v-7.5h2.6l.4-3H14V8.7c0-.9.3-1.5 1.6-1.5H17V4.5a20 20 0 0 0-2.3-.1c-2.3 0-3.8 1.4-3.8 3.9v2.2H8.3v3H11V21"/>',
    phone: '<path d="M6.6 3.5h2.6l1.6 4.4-2.1 1.4a11.5 11.5 0 0 0 5.9 5.9l1.4-2.1 4.4 1.6v2.6a2 2 0 0 1-2.1 2A16.5 16.5 0 0 1 4.6 5.6a2 2 0 0 1 2-2.1z"/>',
    tag: '<path d="M3 12V4h8l9.5 9.5-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.5 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
    bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
    cal: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    refresh: '<path d="M20 12a8 8 0 0 1-14.5 4.6M4 12A8 8 0 0 1 18.5 7.4"/><path d="M19 3v4.5h-4.5M5 21v-4.5h4.5"/>',
    doc: '<path d="M6 3h8.5L19 7.5V21H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5"/><path d="M16 4.8a3.5 3.5 0 0 1 0 6.4M18 14.8c2 .7 3.2 2.4 3.5 5.2"/>',
    spark: '<path d="M12 2.5l2.2 7.3 7.3 2.2-7.3 2.2L12 21.5l-2.2-7.3L2.5 12l7.3-2.2z"/>',
    bolt: '<path d="M13 2.5L4.5 13.5H12L11 21.5l8.5-11H12z"/>',
    card: '<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19M6.5 15h4"/>',
    gift: '<rect x="3.5" y="8" width="17" height="5" rx="1"/><path d="M5 13v7.5h14V13M12 8v12.5M12 8C10 4 6.5 4.5 7.5 7S12 8 12 8zM12 8c2-4 5.5-3.5 4.5-1S12 8 12 8z"/>',
    percent: '<path d="M19 5L5 19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>',
    layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
    check: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>',
    trophy: '<path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H3.5v1.5A3.5 3.5 0 0 0 7 11M17 6h3.5v1.5A3.5 3.5 0 0 1 17 11M12 14v4M8 21h8M9.5 18h5"/>',
    heart: '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.3 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20.5 20.5l-4.6-4.6"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>',
  };
  const ic = n => `<svg class="i" viewBox="0 0 24 24">${ICON[n] || ICON.spark}</svg>`;
  const md = s => String(s == null ? '' : s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');
  const eb = d => `<div class="eb">${ic(d.ebIcon || 'spark')}${d.eyebrow || ''}</div>`;
  const hd = (d, c) => `<div class="hd${c ? ' c' : ''}">${eb(d)}<h2>${d.title || ''}</h2>${d.sub ? `<p class="sub">${md(d.sub)}</p>` : ''}</div>`;

  /* Phần dùng chung cho mọi ngành: số liệu, logo khách hàng, giải thưởng (lấy từ preny.ai, 08/12/2026) */
  const LOGOS = ['dien_linh', 'toshiko', 'aeg_auto', 'benh_vien_gia_dinh', 'nakawa', 'tan_dai_duong_education', 'winpi_baby', 'benh_vien_hung_viet', 'tavigo',
    'balava', 'nguoi_giu_rung', 'sr_school', 'king_wrap', 'colum_asia', 'envy_group', 'lufaco_international_trading', 'white_palace'];
  const GIAI = [
    { nam: '2026', ten: 'Thương hiệu xuất sắc châu Á – Thái Bình Dương', mo: 'Hạng mục: Giải pháp ứng dụng AI bán hàng hiệu quả cho doanh nghiệp' },
    { nam: '2025', ten: 'Top 10 Thương hiệu hàng đầu Việt Nam', mo: 'Do Tạp chí Sở hữu trí tuệ và Sáng tạo cùng Liên hiệp Khoa học và Doanh nhân Việt Nam công bố' },
  ];
  const BAO = ['VnExpress', 'Thanh Niên', 'CafeF', '24h', 'Soha'];

  /* ---------- Vẽ từng loại slide. s() = số bước bấm kế tiếp của slide đang vẽ ---------- */
  let step = 0; const s = () => ++step;
  const R = {
    bia(d) {
      const im = d.anh || [];
      return `<div class="cv-l">${eb(d)}<h1>${d.title}</h1><p class="lead">${md(d.sub)}</p>
        <div class="cv-chips">${(d.chips || []).map((c, i) => `<span class="rv" style="--i:${i + 3}">${ic(c.i)}${c.t}</span>`).join('')}</div></div>
        <div class="cv-r">${im.map((a, i) => `<div class="ph p${i} rv" style="--i:${i + 1}"><img src="${a}" alt=""></div>`).join('')}
        ${d.badge ? `<div class="badge rv" style="--i:5"><i>${ic(d.badge.i)}</i><div>${d.badge.t}<small>${d.badge.d}</small></div></div>` : ''}</div>`;
    },
    quyTrinh(d) {
      const n = d.nodes.length;
      const nodes = d.nodes.map((x, i) => {
        const k = d.hienHet ? null : s();
        const at = k ? ` data-s="${k}"` : ` style="--i:${i + 2}"`;
        return (i ? `<span class="fa rv"${at}>›</span>` : '')
          + `<div class="fn cardx rv${x.hl ? ' hl' : ''}"${at}><div class="fn-top"><span class="fn-i">${ic(x.i)}</span><span class="fn-n">${String(i + 1).padStart(2, '0')}</span></div>
            <b>${x.t}</b>${x.d ? `<small>${md(x.d)}</small>` : ''}${x.ex ? `<div class="fn-ex">${md(x.ex)}</div>` : ''}</div>`;
      }).join('');
      return hd(d) + `<div class="flow n${n}">${nodes}</div>` + (d.note ? `<div class="note rv" data-s="${s()}">${ic('check')}<span>${md(d.note)}</span></div>` : '');
    },
    chat(d) {
      let msgs = '', side = '';
      d.buoc.forEach((b, bi) => {
        const k = s();
        side += `<div class="si cardx" data-k="${k}"><span class="si-i">${ic(b.i)}</span><div><b>${b.t}</b>${b.d ? `<small>${md(b.d)}</small>` : ''}</div></div>`;
        b.tin.forEach(m => {
          if (m.kh) msgs += `<div class="cm kh" data-s="${k}">${md(m.kh)}</div>`;
          else if (m.ai) msgs += `<div class="cm ai" data-s="${k}">${md(m.ai)}${m.meta ? `<span class="meta">${m.meta}</span>` : ''}</div>`;
          else if (m.anh) msgs += `<div class="cm img" data-s="${k}"><img src="${m.anh}" alt="">${m.cap ? `<span>${m.cap}</span>` : ''}</div>`;
          else if (m.sep) msgs += `<div class="cm sep" data-s="${k}">${m.sep}</div>`;
          else if (m.the) msgs += `<div class="cm card" data-s="${k}"><span class="tg">${m.the.tag}</span>${m.the.dong.map(x => `<div>${md(x)}</div>`).join('')}</div>`;
        });
      });
      return hd(d) + `<div class="chatw cardx rv"><div class="ch-h"><span class="ch-av">${d.shop.vt}</span><div><b>${d.shop.ten}</b><small>● Preny AI đang trực 24/7</small></div></div>
        <div class="ch-b">${msgs}</div></div><div class="side">${side}</div>`;
    },
    luoi(d) {
      return hd(d) + `<div class="grid">${d.items.map((x, i) => `<div class="gi cardx rv${x.big ? ' big' : ''}" style="--i:${i + 2}"><span class="g-i">${ic(x.i)}</span><b>${x.t}</b><small>${md(x.d)}</small></div>`).join('')}</div>`;
    },
    bamDuoi(d) {
      const pts = d.y.map((x, i) => `<div class="pt cardx rv${x.hl ? ' hl' : ''}" style="--i:${i + 2}"><span class="p-i">${ic(x.i)}</span><div><b>${x.t}</b><small>${md(x.d)}</small>${x.free ? `<span class="free">${x.free}</span>` : ''}</div></div>`).join('');
      const tl = d.tin.map(x => `<div class="tm rv${x.win ? ' win' : ''}" data-s="${s()}"><span class="when">${x.luc}</span><div class="msg cardx">${x.nhan ? `<small>${x.nhan}</small>` : ''}${md(x.m)}</div></div>`).join('');
      return hd(d) + `<div class="pts">${pts}</div><div class="tl">${tl}</div>`;
    },
    yDinh(d) {
      const top = `<div class="in-top rv" style="--i:2"><span class="bub">${md(d.khach)}</span><span class="arr">→</span><span class="tag">AI gắn thẻ ${d.the}</span>
        ${d.khac ? `<span class="oth">Ý định khác: ${d.khac.map(x => `<span>${x}</span>`).join('')}</span>` : ''}</div>`;
      const days = d.ngay.map(x => `<div class="day cardx rv" data-s="${s()}"><div class="d-h"><span class="d-n">${x.n}</span><span class="d-i">${ic(x.i)}</span></div><b>${x.t}</b><div class="d-m">${md(x.m)}</div></div>`).join('');
      return hd(d) + `<div class="intent">${top}<div class="days">${days}</div></div>` + (d.note ? `<div class="note rv" data-s="${s()}">${ic('check')}<span>${md(d.note)}</span></div>` : '');
    },
    haiCot(d) {
      const col = x => {
        let body = '';
        (x.tin || []).forEach(t => { body += `<div class="bb">${t.luc ? `<span class="when">${t.luc}</span>` : ''}<div class="m">${md(t.m)}</div></div>`; });
        if (x.tep) body += `<div class="doc"><i>PDF</i>${x.tep}</div>`;
        if (x.sao) body += `<div class="stars">★★★★★</div>`;
        return `<div class="dc cardx rv" data-s="${s()}"><div class="dc-h"><span class="dc-i">${ic(x.i)}</span><b class="t">${x.t}</b></div><small>${md(x.d)}</small>${body}</div>`;
      };
      return hd(d) + `<div class="duo">${d.cot.map(col).join('')}</div>` + (d.note ? `<div class="note rv" data-s="${s()}">${ic('check')}<span>${md(d.note)}</span></div>` : '');
    },
    video(d) {
      const st = d.batDau || 0;
      return hd(d, true) + `<div class="vid rv" data-yt="${d.yt}" data-start="${st}"><img src="https://img.youtube.com/vi/${d.yt}/maxresdefault.jpg" alt=""><span class="play"></span></div>
        <a class="vlink" href="https://www.youtube.com/watch?v=${d.yt}${st ? '&t=' + st + 's' : ''}" target="_blank" rel="noopener">Mở trên YouTube ↗</a>`;
    },
    lienKet(d) {
      return hd(d, true) + `<div class="lk">${d.the.map((x, i) => `<a class="lc cardx rv" style="--i:${i + 2}" href="${x.link}" target="_blank" rel="noopener">
        <div class="lc-img">${x.anh ? `<img src="${x.anh}" alt="">` : ''}${x.video ? '<span class="play"></span>' : ''}<span class="kind">${x.loai}</span></div>
        <div class="lc-t"><b>${x.t}</b><small>${md(x.d)}</small><span>${x.nut || 'Mở'} ↗</span></div></a>`).join('')}</div>`;
    },
    khachHang(d) {
      d = Object.assign({ eyebrow: 'Khách hàng tiêu biểu', ebIcon: 'users', title: 'Doanh nghiệp lớn đang dùng <em>Preny AI</em>' }, d);
      const nums = [['30.000+', 'khách hàng tin tưởng sử dụng Preny', 'users'], ['Đến 50%', 'tăng hiệu quả chốt đơn với AI bán hàng', 'chart'], ['24/7', 'AI trực tin nhắn, phản hồi trong vài giây', 'bolt']];
      return hd(d) + `<div class="kh-num">${nums.map((n, i) => `<div class="kn cardx rv" style="--i:${i + 2}"><div><b><em>${n[0]}</em></b><small>${n[1]}</small></div></div>`).join('')}</div>
        <div class="logos">${LOGOS.map((n, i) => `<div class="lt cardx rv" style="--i:${i + 5}"><img src="../assets/logos/${n}.webp" alt=""></div>`).join('')}
        <div class="lt cardx more rv" style="--i:${LOGOS.length + 5}"><div><b><em>+</em></b>và nhiều doanh nghiệp khác</div></div></div>`;
    },
    giaiThuong(d) {
      d = Object.assign({ eyebrow: 'Giải thưởng & báo chí', ebIcon: 'trophy', title: 'Preny được <em>ghi nhận</em>' }, d);
      return hd(d) + `<div class="aw">${GIAI.map((g, i) => `<div class="awc cardx rv" style="--i:${i + 2}"><span class="medal">${ic('trophy')}</span><div><span class="yr">GIẢI THƯỞNG ${g.nam}</span><b>${g.ten}</b><small>${g.mo}</small></div></div>`).join('')}</div>
        <div class="press rv" style="--i:5"><small>Báo chí nói về Preny</small><div class="pr">${BAO.map(b => `<span>${b}</span>`).join('')}</div></div>`;
    },
    ket(d) {
      return `<div class="box">${eb(Object.assign({ eyebrow: 'Bắt đầu ngay', ebIcon: 'spark' }, d))}<h2>${d.title || 'Để <em>Preny AI</em> bán hàng cùng anh chị'}</h2>
        <p>${md(d.sub || 'Dùng thử miễn phí, đội ngũ Preny cài đặt kịch bản theo đúng ngành của anh chị.')}</p>
        <div class="row"><div class="cardx rv" style="--i:2"><small>Dùng thử miễn phí</small><b><em>preny.ai</em></b></div><div class="cardx rv" style="--i:3"><small>Hotline</small><b><em>0389 647 778</em></b></div></div></div>`;
    },
  };

  /* ---------- Dựng slide ---------- */
  const deck = $('#deck');
  const SL = BAI.slides.map((d, i) => {
    step = 0;
    const el = document.createElement('div');
    el.className = 'slide ' + (d.loai === 'bia' ? 'cover' : d.loai === 'ket' ? 'cta' : d.loai) + (d.sub ? '' : ' nosub');
    el.innerHTML = (R[d.loai] || (() => ''))(d);
    if (BAI.hienHet) { // vào slide là hiện hết: bỏ bước bấm, giữ thứ tự hiện so le
      $$('[data-s]', el).forEach(x => { x.style.setProperty('--i', +x.dataset.s + 1); x.removeAttribute('data-s'); });
      step = 0;
    }
    el.dataset.steps = step;
    el.dataset.tip = d.tip || d.eyebrow || '';
    deck.appendChild(el);
    return el;
  });
  $('#kbName').textContent = BAI.ten ? BAI.ten + ' · Mẫu thử nghiệm' : '';
  document.title = 'Preny AI · ' + (BAI.ten || 'Bài thuyết trình mới');

  const prog = $('#prog');
  prog.innerHTML = SL.map((el, i) => `<span data-i="${i}" title="${el.dataset.tip}"></span>`).join('');
  prog.addEventListener('click', e => { const sp = e.target.closest('span'); if (sp) { e.stopPropagation(); go(+sp.dataset.i, 0); } });

  let si = 0, fi = 0;
  function paint() {
    SL.forEach((el, i) => el.classList.toggle('on', i === si));
    const el = SL[si];
    $$('[data-s]', el).forEach(x => x.classList.toggle('show', +x.dataset.s <= fi));
    $$('.si', el).forEach(x => { const k = +x.dataset.k; x.classList.toggle('cur', k === fi); x.classList.toggle('done', k < fi); });
    $$('span', prog).forEach((x, i) => { x.classList.toggle('on', i === si); x.classList.toggle('done', i < si); });
    $('#cnt').textContent = `${si + 1} / ${SL.length}`;
    if (location.hash.indexOf('s=') < 0 || +new URLSearchParams(location.hash.slice(1)).get('s') !== si + 1) {
      const h = new URLSearchParams(location.hash.slice(1)); h.set('s', si + 1); history.replaceState(null, '', '#' + h.toString());
    }
  }
  function stopVideo(el) { $$('.vid', el).forEach(v => { if (v.querySelector('iframe')) v.innerHTML = `<img src="https://img.youtube.com/vi/${v.dataset.yt}/maxresdefault.jpg" alt=""><span class="play"></span>`; }); }
  function go(i, f) {
    i = Math.max(0, Math.min(SL.length - 1, i));
    if (i !== si) stopVideo(SL[si]);
    si = i; fi = f === 'end' ? +SL[i].dataset.steps : f; paint();
  }
  const next = () => { if (fi < +SL[si].dataset.steps) { fi++; paint(); } else if (si < SL.length - 1) go(si + 1, 0); };
  const prev = () => { if (fi > 0) { fi--; paint(); } else if (si > 0) go(si - 1, 'end'); };
  const menu = () => { location.href = '../trinh-chieu.html'; };
  const full = () => { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => {}); };

  addEventListener('keydown', e => {
    const k = e.key;
    if (k === 'ArrowRight' || k === ' ' || k === 'PageDown' || k === 'Enter') { e.preventDefault(); next(); }
    else if (k === 'ArrowLeft' || k === 'PageUp') { e.preventDefault(); prev(); }
    else if (k === 'Home') go(0, 0);
    else if (k === 'End') go(SL.length - 1, 'end');
    else if (k === 'f' || k === 'F') full();
    else if (k === 'm' || k === 'M' || (k === 'Escape' && !document.fullscreenElement)) menu();
  });
  $('#stage').addEventListener('click', e => {
    const v = e.target.closest('.vid');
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

  const s0 = +new URLSearchParams(location.hash.slice(1)).get('s') || 1;
  go(s0 - 1, 0); paint();
})();
