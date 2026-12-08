window.HODINY = {1: [[9.0, 12.0], [14.0, 17.0]], 2: [[9.0, 12.0], [14.0, 17.0]], 3: [[9.0, 12.0], [14.0, 17.0]], 4: [[9.0, 12.0], [14.0, 17.0]], 5: [[9.0, 12.0], [14.0, 17.0]], 6: [[9.0, 11.0]]};
var F = {"tel": "+420602758958", "mail": "radekpistacek@seznam.cz", "predmet": "Pneuservis", "uvod": "chtěl/a bych se objednat do pneuservisu: ", "prazdne": "Vyberte, co je potřeba"};
F.extra = function () { var n = document.getElementById("p-navrh"), r = [n && !n.hidden ? n.textContent + "." : ""];
  document.querySelectorAll(".o-x").forEach(function (i) { if (i.value.trim()) r.push(i.getAttribute("data-l") + ": " + i.value.trim() + "."); }); return r; };

/* a8: otevírací doba s pauzou a přes půlnoc (H[den] = [[od, do], …]) */
(function () { var W = window.W || {};
  W.stav = function (H, d) {
    d = d || new Date();
    var dny = ['v neděli', 'v pondělí', 'v úterý', 've středu', 've čtvrtek', 'v pátek', 'v sobotu'], den = d.getDay(), h = d.getHours() + d.getMinutes() / 60;
    function f(n) { if (n === 24) return '24:00'; n = n % 24; var m = Math.round((n % 1) * 60); return Math.floor(n) + ':' + (m < 10 ? '0' : '') + m; }
    function rs(x) { return !x ? [] : (typeof x[0] === 'number' ? [x] : x); }
    var v = rs(H[(den + 6) % 7]), i, r;
    for (i = 0; i < v.length; i++) if (v[i][1] > 24 && h < v[i][1] - 24) return { otevreno: true, text: 'Teď otevřeno, do ' + f(v[i][1]) };
    v = rs(H[den]);
    for (i = 0; i < v.length; i++) { r = v[i]; if (h >= r[0] && h < r[1]) return { otevreno: true, text: 'Teď otevřeno, do ' + f(r[1]) }; }
    for (i = 0; i < v.length; i++) if (h < v[i][0]) return { otevreno: false, text: 'Teď zavřeno, otevíráme dnes v ' + f(v[i][0]) };
    for (i = 1; i <= 7; i++) { var dd = (den + i) % 7, x = rs(H[dd]); if (x.length) return { otevreno: false, text: 'Teď zavřeno, otevíráme ' + (i === 1 ? 'zítra' : dny[dd]) + ' v ' + f(x[0][0]) }; }
    return { otevreno: false, text: 'Teď zavřeno' };
  };
})();

/* a8: konfigurátor – čipy, počty, posuvník → kresba, shrnutí a odkaz do formuláře */
(function () {
  var W = window.W || {};
  document.querySelectorAll('[data-kf]').forEach(function (box) {
    var cf = JSON.parse(box.getAttribute('data-kf')), st = { g: [], n: cf.r ? +cf.r.v : 0 }, poprve = true;
    cf.g.forEach(function (g, i) { st.g[i] = g.t === 'n' ? (g.d || g.o.map(function () { return 0; })).slice() : (g.d || []).slice(); });
    var vis = box.querySelector('.kf-vis'), ul = box.querySelector('.kf-t'), a = box.querySelector('.kf-btn'), kt = [].slice.call(vis.querySelectorAll('.kt')), bylo = -1;
    function vyb(i) { var g = cf.g[i]; return g.t === 'n' ? g.o.map(function (o, j) { return st.g[i][j] ? o[1] + ' ' + st.g[i][j] + '×' : ''; }).filter(Boolean) : st.g[i].map(function (j) { return g.o[j][1]; }); }
    function hodn(i) { var g = cf.g[i]; return g.t === 'n' ? g.o.filter(function (o, j) { return st.g[i][j]; }).map(function (o) { return o[0]; }) : st.g[i].map(function (j) { return g.o[j][0]; }); }
    function kresli() {
      var zg = cf.zg || 0, zv = hodn(zg);
      vis.querySelectorAll('[data-z]').forEach(function (e) { e.classList.toggle('on', zv.indexOf(e.getAttribute('data-z')) > -1); });
      vis.querySelectorAll('[data-sel]').forEach(function (e) { var p = e.getAttribute('data-sel').split('-'); e.classList.toggle('vid', st.g[+p[0]].indexOf(+p[1]) > -1); });
      if (cf.bg != null && cf.barvy) vis.style.setProperty('--kb', cf.barvy[st.g[cf.bg][0] || 0]);
      if (cf.mira) { var s = cf.mira[st.g[cf.mg || 0][0] || 0]; vis.querySelectorAll('[data-mira]').forEach(function (e) { if (W.hasG && !W.RM && !poprve) gsap.to(e, { scale: s, duration: .5, ease: 'back.out(1.6)', svgOrigin: e.getAttribute('data-mira') }); else e.setAttribute('transform', 'translate(' + e.getAttribute('data-mira').split(' ').map(function (v) { return v * (1 - s); }).join(' ') + ') scale(' + s + ')'); }); }
      if (kt.length) {
        var k = cf.r ? Math.round((st.n - (cf.r.min0 || 0)) / (cf.r.max - (cf.r.min0 || 0)) * kt.length) : (cf.mapa ? cf.mapa[st.g[cf.mg || 0][0] || 0] : (cf.kg != null ? st.g[cf.kg].reduce(function (x, y) { return x + y; }, 0) : kt.length));
        k = Math.max(0, Math.min(kt.length, k));
        kt.forEach(function (e, i) { e.classList.toggle('on', i < k); });
        if (W.hasG && !W.RM && !poprve && k > bylo && bylo > -1) gsap.fromTo(kt.slice(bylo, k), { opacity: 0, scale: .4, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: .35, stagger: .025, ease: 'back.out(2)', clearProps: 'opacity,transform' });
        bylo = k;
      }
    }
    function obnov() {
      var p = [];
      cf.g.forEach(function (g, i) { var v = vyb(i); if (v.length) p.push([g.l, v.join(', ')]); });
      if (cf.r) p.push([cf.r.l, st.n + ' ' + cf.r.u]);
      ul.innerHTML = p.map(function (x) { return '<li><span>' + x[0] + '</span><b>' + x[1] + '</b></li>'; }).join('');
      var co = hodn(0);
      a.href = cf.cil + '?co=' + encodeURIComponent(co.join(',')) + '&navrh=' + encodeURIComponent(p.map(function (x) { return x[0] + ': ' + x[1]; }).join('; '));
      a.classList.toggle('ne', !co.length);
      kresli(); poprve = false;
    }
    box.addEventListener('click', function (e) {
      var b = e.target.closest('.kf-c, .kf-p, .kf-m, [data-z]'); if (!b || !box.contains(b)) return;
      if (b.hasAttribute('data-z') && !b.classList.contains('kf-c')) {
        var zg = cf.zg || 0, j = -1; cf.g[zg].o.forEach(function (o, x) { if (o[0] === b.getAttribute('data-z')) j = x; });
        b = j > -1 ? box.querySelector('.kf-c[data-g="' + zg + '"][data-i="' + j + '"]') : null; if (!b) return;
      }
      var gi = +b.getAttribute('data-g'), i = +b.getAttribute('data-i'), g = cf.g[gi];
      if (b.classList.contains('kf-p') || b.classList.contains('kf-m')) {
        st.g[gi][i] = Math.max(0, Math.min(g.max || 20, st.g[gi][i] + (b.classList.contains('kf-p') ? 1 : -1)));
        box.querySelector('#' + box.closest('section').id + '-n' + gi + '-' + i).textContent = st.g[gi][i];
      } else {
        var x = st.g[gi].indexOf(i);
        if (g.m) { if (x > -1) st.g[gi].splice(x, 1); else st.g[gi].push(i); st.g[gi].sort(function (p, q) { return p - q; }); }
        else st.g[gi] = [i];
        box.querySelectorAll('.kf-c[data-g="' + gi + '"]').forEach(function (z) { z.setAttribute('aria-pressed', String(st.g[gi].indexOf(+z.getAttribute('data-i')) > -1)); });
      }
      obnov();
    });
    var rg = box.querySelector('input[type=range]');
    if (rg) rg.addEventListener('input', function () { st.n = +rg.value; document.getElementById(box.closest('section').id + '-r').textContent = st.n + ' ' + cf.r.u; obnov(); });
    a.addEventListener('click', function (e) { if (a.classList.contains('ne')) { e.preventDefault(); W.toast(cf.prazdne || 'Vyberte aspoň jednu možnost'); } });
    vis.querySelectorAll('[data-z]').forEach(function (z) { z.setAttribute('role', 'button'); z.setAttribute('tabindex', '-1'); });
    obnov();
  });
  /* návrh z konfigurátoru ve formuláři */
  var q = new URLSearchParams(location.search), pn = document.getElementById('p-navrh');
  if (pn && q.get('navrh')) { pn.textContent = 'Váš výběr: ' + q.get('navrh'); pn.hidden = false; }
})();

/* a8: účtenka objednávky se plní podle počtů */
(function () {
  document.querySelectorAll('.kf-box').forEach(function (box) {
    var u = box.querySelector('.uct-r'); if (!u) return; var ul = box.querySelector('.kf-t');
    var W = window.W || {};
    function prepis() {
      var b = box.querySelectorAll('.kf-n'), out = '';
      b.forEach(function (n) { var v = +n.querySelector('output').textContent; if (v) out += '<p><span>' + n.querySelector('span').textContent + '</span><b>' + v + '×</b></p>'; });
      u.innerHTML = out || '<p class="uct-prazdne">Zatím nic. Přidejte tlačítkem +</p>';
      if (W.hasG && !W.RM && u.lastElementChild) gsap.from(u.lastElementChild, { opacity: 0, x: -8, duration: .25 });
    }
    new MutationObserver(prepis).observe(ul, { childList: true }); prepis();
  });
})();

/* a8: dekodér rozměru pneu + sezóna */
(function () {
  var W = window.W || {}, inp = document.getElementById('pn-in'); if (!inp) return;
  var LI = {}, li0 = [335, 345, 355, 365, 375, 387, 400, 412, 425, 437, 450, 462, 475, 487, 500, 515, 530, 545, 560, 580, 600, 615, 630, 650, 670, 690, 710, 730, 750, 775, 800, 825, 850, 875, 900, 925, 950, 975, 1000, 1030, 1060];
  li0.forEach(function (v, i) { LI[70 + i] = v; });
  var SI = { L: 120, M: 130, N: 140, P: 150, Q: 160, R: 170, S: 180, T: 190, U: 200, H: 210, V: 240, W: 270, Y: 300 };
  var dl = document.getElementById('pn-dl'), btn = document.getElementById('pn-btn'), cil = btn.getAttribute('href');
  function kresli(s, p, r) {
    var d = r * 25.4, vys = s * p / 100, cel = d + 2 * vys, k = 140 / (cel / 2), rd = d / 2 * k;
    var di = document.getElementById('pn-di'), gu = document.getElementById('pn-gu');
    if (W.hasG && !W.RM) gsap.to(di, { attr: { r: rd }, duration: .5, ease: 'power3.out' }); else di.setAttribute('r', rd);
    var g = document.getElementById('pn-sr'), o = ''; for (var i = 0; i < 36; i++) { var a = i * Math.PI / 18; o += '<path d="M' + (160 + 128 * Math.cos(a)).toFixed(1) + ' ' + (160 + 128 * Math.sin(a)).toFixed(1) + 'L' + (160 + 140 * Math.cos(a)).toFixed(1) + ' ' + (160 + 140 * Math.sin(a)).toFixed(1) + '"/>'; } g.innerHTML = o;
  }
  function f(n) { return String(Math.round(n * 10) / 10).replace('.', ','); }
  function cti() {
    var m = inp.value.toUpperCase().replace(/\s+/g, ' ').match(/(\d{3})\s*\/\s*(\d{2})\s*Z?R\s*F?\s*(\d{2}(?:[.,]5)?)\s*(?:C\s*)?(\d{2,3})?\s*\/?\s*\d{0,3}\s*([A-Z])?/);
    if (!m) { dl.innerHTML = '<div><dt>Rozměr</dt><dd>Napište ho ve tvaru 205/55 R16</dd></div>'; btn.href = cil; return; }
    var s = +m[1], p = +m[2], r = parseFloat(m[3].replace(',', '.')), li = m[4] ? +m[4] : null, si = m[5] && SI[m[5]] ? m[5] : null;
    var rows = [['Šířka', s + ' mm'], ['Výška bočnice', p + ' % šířky, tedy ' + f(s * p / 100) + ' mm'], ['Průměr ráfku', r + ' palců (' + f(r * 2.54) + ' cm)'], ['Celkový průměr', 'asi ' + Math.round(r * 25.4 + 2 * s * p / 100) + ' mm']];
    if (li && LI[li]) rows.push(['Index nosnosti ' + li, 'až ' + LI[li] + ' kg na jedno kolo']);
    if (si) rows.push(['Index rychlosti ' + si, 'až ' + SI[si] + ' km/h']);
    dl.innerHTML = rows.map(function (x) { return '<div><dt>' + x[0] + '</dt><dd>' + x[1] + '</dd></div>'; }).join('');
    var roz = s + '/' + p + ' R' + m[3] + (li ? ' ' + li : '') + (si || '');
    btn.href = cil + '?co=prezuti&navrh=' + encodeURIComponent('Rozměr pneu: ' + roz);
    kresli(s, p, r);
  }
  inp.addEventListener('input', cti); cti();
  var d = new Date(), mo = d.getMonth() + 1, sez = document.getElementById('pn-sez');
  sez.textContent = (mo >= 11 || mo <= 3) ? 'Teď je zimní období: od 1. listopadu do 31. března musíte mít za zimních podmínek zimní pneumatiky.' :
    (mo === 10 ? 'Od 1. listopadu začíná zimní období. Na přezutí je dobré se objednat s předstihem.' : (mo === 4 ? 'Zimní období skončilo 31. března. Je čas přezout na letní.' : 'Zimní období platí od 1. listopadu do 31. března. Na podzimní přezutí se objednejte s předstihem.'));
})();

/* a7: mobilní lišta se ukáže po odjetí z úvodu; karty najíždějí ve vlně */
(function () {
  var W = window.W || {}, b = document.querySelector('.mbar');
  if (b) { var h = document.querySelector('.hero, .s-hero, .p-main'); var f = function () { b.classList.toggle('on', !h || h.getBoundingClientRect().bottom < 40); }; addEventListener('scroll', f, { passive: true }); f(); }
  if (!W.hasG || W.RM) return;
  gsap.utils.toArray('.sl-mriz, .sl-karty, .vlna').forEach(function (g) {
    var items = g.children; gsap.set(items, { opacity: 0, y: 16, scale: .96 });
    ScrollTrigger.create({ trigger: g, start: 'top 85%', once: true, onEnter: function () { gsap.to(items, { opacity: 1, y: 0, scale: 1, duration: .45, ease: 'back.out(1.4)', stagger: { each: .07, grid: 'auto' }, clearProps: 'transform,opacity' }); } });
  });
})();

(function () { var W = window.W || {}, H = window.HODINY; if (!H || !W.stav) return; var s = W.stav(H);
  document.querySelectorAll('.stav').forEach(function (el) { el.classList.toggle('otevreno', s.otevreno); el.querySelector('.stav-text').textContent = s.text; }); })();
/* společné animace: odkrytí fotky v úvodu, parallax, nadpisy po slovech, pás služeb, čísla, kreslení čar */
(function () {
  var W = window.W || {};
  if (!W.hasG || W.RM) return;
  afterIntro(function () {
    var h = document.querySelector('.hero-foto img');
    if (h) gsap.fromTo(h, { clipPath: 'inset(0 0 100% 0)', scale: 1.08 }, { clipPath: 'inset(0 0 0% 0)', scale: 1, duration: 1.3, ease: 'power3.inOut', delay: .05 });
  });
  var hf = document.querySelector('.v-banner .hero-foto img');
  if (hf) gsap.to(hf, { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '.v-banner .hero-foto', start: 'top top+=80', end: 'bottom top', scrub: true } });
  gsap.utils.toArray('[data-par] img').forEach(function (im) {
    gsap.fromTo(im, { yPercent: -6, scale: 1.12 }, { yPercent: 6, scale: 1.12, ease: 'none', scrollTrigger: { trigger: im.parentNode, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  gsap.utils.toArray('.sl-mriz img, .rada img').forEach(function (im) {
    gsap.fromTo(im, { scale: 1.14 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: im, start: 'top bottom', end: 'center center', scrub: true } });
  });
  /* nadpisy sekcí: slova vyjedou zespodu */
  gsap.utils.toArray('.sek-hlava h2, .sekce > h2').forEach(function (h) {
    if (h.dataset.sp) return; h.dataset.sp = 1;
    var parts = h.innerHTML.split(/(\s+|&nbsp;)/);
    h.innerHTML = parts.map(function (p) { return /^(\s+|&nbsp;)$/.test(p) || !p ? p : '<span class="slm"><span>' + p + '</span></span>'; }).join('');
    gsap.from(h.querySelectorAll('.slm>span'), { yPercent: 110, duration: .9, ease: 'expo.out', stagger: .05, scrollTrigger: { trigger: h, start: 'top 88%', once: true } });
  });
  /* vodorovný pás služeb: na širokém displeji se při scrollu posouvá do strany */
  var mm = gsap.matchMedia();
  mm.add('(min-width: 901px)', function () {
    var p = document.querySelector('.pas');
    if (!p) return;
    var d = function () { return Math.max(0, p.scrollWidth - innerWidth); };
    gsap.to(p, { x: function () { return -d(); }, ease: 'none', scrollTrigger: { trigger: '.pas-okno', start: 'center center', end: function () { return '+=' + d(); }, pin: '.sl-pas', scrub: .6, invalidateOnRefresh: true, anticipatePin: 1 } });
  });
  /* řada fotek jede proti scrollu */
  gsap.utils.toArray('.fp').forEach(function (fp) {
    gsap.fromTo(fp, { xPercent: 4 }, { xPercent: -14, ease: 'none', scrollTrigger: { trigger: fp, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  /* čísla napočítají */
  gsap.utils.toArray('[data-count]').forEach(function (el) {
    var cil = parseFloat(el.dataset.count), des = (el.dataset.count.split('.')[1] || '').length, o = { v: 0 };
    ScrollTrigger.create({ trigger: el, start: 'top 85%', once: true, onEnter: function () {
      gsap.to(o, { v: cil, duration: 1.4, ease: 'power2.out', onUpdate: function () { el.textContent = o.v.toFixed(des).replace('.', ','); } });
    } });
  });
  /* čáry v SVG se kreslí se scrollem: path[data-draw] s pathLength="1" */
  gsap.utils.toArray('[data-draw]').forEach(function (p) {
    gsap.fromTo(p, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: p.closest('svg'), start: 'top 85%', end: 'bottom 55%', scrub: true } });
  });
  gsap.utils.toArray('.sz li').forEach(function (li, i) {
    gsap.from(li, { x: -24, opacity: 0, duration: .6, ease: 'power3.out', scrollTrigger: { trigger: li, start: 'top 92%', once: true } });
  });
})();

/* formulář poptávky: čipy, kontrola telefonu, SMS / e-mail */
(function () {
  var W = window.W || {}, f = document.getElementById('pform'); if (!f) return;
  var co = document.getElementById('co'), multi = f.dataset.multi === '1', q = new URLSearchParams(location.search);
  co.addEventListener('click', function (e) { var b = e.target.closest('.cip'); if (!b) return; if (multi) b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true')); else co.querySelectorAll('.cip').forEach(function (z) { z.setAttribute('aria-pressed', String(z === b)); }); });
  (q.get('co') || '').split(',').forEach(function (v) { var b = v && co.querySelector('[data-v="' + v + '"]'); if (b) b.setAttribute('aria-pressed', 'true'); });
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var tel = document.getElementById('tel'), v = [].filter.call(co.querySelectorAll('.cip'), function (b) { return b.getAttribute('aria-pressed') === 'true'; }).map(function (b) { return b.textContent; });
    if (!v.length) { co.classList.remove('chyba'); void co.offsetWidth; co.classList.add('chyba'); W.toast(F.prazdne); return; }
    if (tel.value.replace(/\D/g, '').length < 9) { tel.classList.remove('chyba'); void tel.offsetWidth; tel.classList.add('chyba'); W.toast('Doplňte telefon, ať se Vám můžeme ozvat'); tel.focus(); return; }
    var r = ['Dobrý den,', F.uvod + v.join(', ') + '.'];
    if (F.extra) F.extra().forEach(function (x) { if (x) r.push(x); });
    var po = document.getElementById('popis').value.trim(); if (po) r.push('', po);
    r.push('', document.getElementById('jmeno').value.trim(), 'Tel.: ' + tel.value.trim());
    var t = r.join('\n'), k = (e.submitter && e.submitter.dataset.kanal) || 'sms';
    if (k === 'sms') { location.href = 'sms:' + F.tel + '?&body=' + encodeURIComponent(t); W.toast('Otevírám SMS'); }
    else { location.href = 'mailto:' + F.mail + '?subject=' + encodeURIComponent(F.predmet) + '&body=' + encodeURIComponent(t); W.toast('Otevírám e-mail'); }
  });
  if (W.hasG && !W.RM) afterIntro(function () { gsap.from('.p-form fieldset, .p-form .pole, .p-form .odeslat', { y: 16, opacity: 0, duration: .5, stagger: .05, ease: 'power2.out', delay: .3, clearProps: 'all' }); gsap.fromTo('.p-foto img', { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1.1, ease: 'power3.inOut', delay: .2 }); });
})();
