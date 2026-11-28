window.HODINY = {0: [9, 18], 1: [9, 18], 2: [9, 18], 3: [9, 18], 4: [9, 18], 5: [9, 18], 6: [9, 18]};
/* Kulík: kolo měsíců -> co je v sezóně (výchozí = aktuální měsíc) */
var F = { tel: '+420608712530', mail: 'zc.komarov@seznam.cz', predmet: 'Dotaz', uvod: 'chci se zeptat na: ', prazdne: 'Vyberte, na co se ptáte' };
(function () {
  var W = window.W || {}, S = [[1, "leden", "Zima", "Klid v zahradě. Plánujete jarní výsadbu? Poradíme, co a kdy.", "zima"], [2, "únor", "Zima", "Řez ovocných stromů. Přijďte se poradit.", "zima"], [3, "březen", "Jaro", "Ovocné a okrasné stromy a keře, potřeby na jarní práce.", "stromy"], [4, "duben", "Jaro", "Sázení stromů a keřů, osivo a potřeby pro zahradu.", "stromy"], [5, "květen", "Jahody", "Začínají naše jahody. Sledujte Facebook, kdy jsou první.", "jahody"], [6, "červen", "Jahody a levandule", "Jahody z vlastního pěstování a samosběr levandule.", "jahody"], [7, "červenec", "Levandule", "Samosběr levandule a potřeby pro zahradu.", "levandule"], [8, "srpen", "Léto", "Ovocné a okrasné keře, péče o zahradu v létě.", "stromy"], [9, "září", "Dýně", "Dýně z vlastního pole, podzimní výsadba stromů.", "dyne"], [10, "říjen", "Dýně", "Dýně na vaření i na dlabání.", "dyne"], [11, "listopad", "Stromky", "Brzy začíná prodej vánočních stromků.", "stromky"], [12, "prosinec", "Vánoční stromky", "Vánoční stromky z vlastního pěstování.", "stromky"]];
  var kolo = document.querySelector('.kolo'); if (!kolo) return;
  var FOTO = { zima: 'zima', stromy: 'stromy', jahody: 'jahody', levandule: 'levandule', dyne: 'dyne', stromky: 'stromky' };
  var b = kolo.querySelectorAll('.mes'); b.forEach(function (el, i) { var a = (i / 12) * 2 * Math.PI - Math.PI / 2; el.style.left = (50 + 42 * Math.cos(a)) + '%'; el.style.top = (50 + 42 * Math.sin(a)) + '%'; });
  var img = document.querySelector('.sez-foto img'), src = document.querySelector('.sez-foto source');
  function vyber(m, anim) {
    var s = S[m - 1]; b.forEach(function (el) { el.setAttribute('aria-pressed', String(+el.dataset.m === m)); });
    document.getElementById('s-mes').textContent = s[1]; document.getElementById('s-tit').textContent = s[2]; document.getElementById('s-h').textContent = s[2]; document.getElementById('s-t').textContent = s[3];
    var f = FOTO[s[4]]; img.src = 'img/' + f + '-800.jpg'; img.srcset = 'img/' + f + '-800.jpg 800w, img/' + f + '-1600.jpg 1600w'; if (src) src.srcset = 'img/' + f + '-800.webp 800w, img/' + f + '-1600.webp 1600w';
    document.getElementById('s-obj').href = 'dotaz/?co=' + (['jahody', 'stromky', 'dyne', 'levandule'].indexOf(s[4]) > -1 ? s[4] : 'stromy');
    if (anim && W.hasG && !W.RM) { gsap.fromTo('.sez-foto img', { opacity: 0, scale: 1.06 }, { opacity: 1, scale: 1, duration: .5 }); gsap.fromTo('.kolo-stred', { rotate: -8 }, { rotate: 0, duration: .5, ease: 'back.out(2)' }); }
  }
  kolo.addEventListener('click', function (e) { var x = e.target.closest('.mes'); if (x) vyber(+x.dataset.m, true); });
  vyber(new Date().getMonth() + 1, false);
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
