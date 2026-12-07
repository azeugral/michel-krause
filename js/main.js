(function () {
  var d = document, WA = '5551998837711';
  var reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- hero Michel Krause: a agulha que restaura ----------
     Canvas: a peça entra desgastada e a agulha pontilha o preto e cinza de volta em vaivém,
     de cima para baixo, em ~1,5 s. Troca a cada 5 s, só depois do decode(). */
  var hero = d.getElementById('inicio'), tela = d.getElementById('hrTela'), ctx = tela.getContext('2d'), ag = d.getElementById('hrAgulha');
  var na = d.getElementById('hrNa'), nCat = na.querySelector('.hr-cat'), nT = na.querySelector('.hr-t');
  var P = [{"n": "braco", "cat": "Fechamento de antebraço", "t": "Tigre, guerreira e lobo", "alt": "Tigre, guerreira e lobo em realismo no antebraço"}, {"n": "relogio", "cat": "Cobertura", "t": "Relógio e rosa sobre uma tattoo antiga", "alt": "Relógio e rosa em preto e cinza cobrindo uma tatuagem antiga"}, {"n": "cocar", "cat": "Costas", "t": "Índia de cocar", "alt": "Índia de cocar em realismo nas costas"}, {"n": "expo", "cat": "Expo Tattoo Floripa 2023", "t": "Índia e caveiras no quadril", "alt": "Índia e caveiras no quadril, trabalho da Expo Tattoo Floripa"}, {"n": "tigre", "cat": "Duas sessões", "t": "Tigre e guerreira no braço", "alt": "Tigre e guerreira em realismo preto e cinza no braço"}, {"n": "avo", "cat": "Retrato", "t": "O rosto da avó, com a assinatura dela", "alt": "Retrato realista de uma senhora de óculos no braço, com a assinatura dela"}, {"n": "felino", "cat": "Fechamento de perna", "t": "Felino e caveira", "alt": "Felino e caveira em realismo na coxa"}, {"n": "costas", "cat": "Costas em duas sessões", "t": "Leão de Judá, Jesus e anjos", "alt": "Leão de Judá, Jesus e asas de anjo nas costas"}], CICLO = 5000, DUR = 1500;
  var pre = matchMedia('(max-width:700px)').matches ? 'img/hr/m/' : 'img/hr/';
  var vis = true, at = 0, W = 0, H = 0, R = 1, sx, sy, sw, sh, ox, oy, ow, oh, cur = null, roda = 0;
  new IntersectionObserver(function (e) { vis = e[0].isIntersecting; }).observe(hero);
  function carrega(o) {
    var a = new Image(), b = new Image(); a.src = pre + o.n + '-d.webp'; b.src = pre + o.n + '.webp';
    var dec = function (i) { return i.decode ? i.decode().catch(function () {}) : Promise.resolve(); };
    return Promise.all([dec(a), dec(b)]).then(function () { return { o: o, d: a, n: b }; });
  }
  function medir() {
    var r = tela.getBoundingClientRect(); R = Math.min(devicePixelRatio || 1, 1.6);
    W = Math.round(r.width * R); H = Math.round(r.height * R); tela.width = W; tela.height = H;
  }
  function cobre(im) {  // object-fit: cover, com o foco um pouco acima do centro
    var iw = im.naturalWidth, ih = im.naturalHeight, k = Math.max(W / iw, H / ih);
    sw = W / k; sh = H / k; sx = (iw - sw) / 2; sy = (ih - sh) * .42;
  }
  function pinta(im, a) { ctx.globalAlpha = a == null ? 1 : a; ctx.drawImage(im, sx, sy, sw, sh, 0, 0, W, H); ctx.globalAlpha = 1; }
  function restaura(p) {
    var id = ++roda, t0 = performance.now(), feitos = 0, rr = Math.max(W, H) / 30;
    // trajeto da agulha: faixas de cima para baixo, vaivém com tremor, como sombreamento de máquina
    var faixas = Math.ceil(H / (rr * 1.25)), pts = [];
    for (var f = 0; f <= faixas; f++) {
      var y = f * rr * 1.25, ida = f % 2 === 0, passos = Math.ceil(W / (rr * .55));
      for (var s = 0; s <= passos; s++) {
        var x = (ida ? s : passos - s) / passos * W;
        pts.push([x + (Math.random() - .5) * rr * .9, y + Math.sin(s * .9 + f) * rr * .45 + (Math.random() - .5) * rr * .5, rr * (.75 + Math.random() * .6)]);
      }
    }
    ag.style.opacity = 1;
    (function passo(t) {
      if (id !== roda) return;
      var k = Math.min(1, (t - t0) / DUR), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2, ate = Math.floor(e * pts.length);
      if (ate > feitos) {
        ctx.save(); ctx.beginPath();
        for (var i = feitos; i < ate; i++) { var q = pts[i]; ctx.moveTo(q[0] + q[2], q[1]); ctx.arc(q[0], q[1], q[2], 0, 6.2832); }
        ctx.clip(); pinta(p.n); ctx.restore();
        var u = pts[ate - 1]; ag.style.transform = 'translate(' + (u[0] / R) + 'px,' + (u[1] / R) + 'px)';
        feitos = ate;
      }
      if (k < 1) requestAnimationFrame(passo);
      else { pinta(p.n); ag.style.opacity = 0; }
    })(t0);
  }
  function mostra(p, primeiro) {
    cur = p; cobre(p.n); tela.setAttribute('aria-label', p.o.alt);
    if (primeiro) { pinta(p.d); restaura(p); return; }
    var t0 = performance.now(), fundo = d.createElement('canvas'); fundo.width = W; fundo.height = H; fundo.getContext('2d').drawImage(tela, 0, 0);
    na.classList.add('troca');
    (function f(t) {
      var k = Math.min(1, (t - t0) / 380);
      ctx.drawImage(fundo, 0, 0); pinta(p.d, k);
      if (k < 1) requestAnimationFrame(f);
      else { nCat.textContent = p.o.cat; nT.textContent = p.o.t; na.classList.remove('troca'); restaura(p); }
    })(t0);
  }
  function proxima() {
    if (!vis || d.hidden) return;
    at = (at + 1) % P.length; carrega(P[at]).then(function (p) { mostra(p, false); });
  }
  medir();
  addEventListener('resize', function () { var w = W; medir(); if (cur && W !== w) { roda++; cobre(cur.n); pinta(cur.n); ag.style.opacity = 0; } });
  carrega(P[0]).then(function (p) {
    if (reduz) { cur = p; cobre(p.n); pinta(p.n); return; }
    mostra(p, true); setInterval(proxima, CICLO);
  });
  P.forEach(function (o, i) { if (i) setTimeout(function () { carrega(o); }, 1800 + i * 150); });
  requestAnimationFrame(function () { setTimeout(function () { hero.classList.add('pronto'); }, 30); });

  /* ---------- antes e depois ---------- */
  var PARES = [["r006a", "Olho na pirâmide", "Restauração: a tatuagem de outro artista estava desgastada e desbotada. Traço, sombra e preto refeitos."], ["437a", "Pai e filha", "Cobertura com o mesmo tema: o desenho antigo virou uma cena em preto e cinza, com o nome e a data."], ["185a", "A fada", "Ela não queria cobrir, queria restaurar. A fada ficou, com outro traço e outra sombra."], ["415a", "Cicatriz", "Cobertura de cicatriz com queloide. Nas palavras dela, uma transformação na autoestima."]], adA = d.getElementById('adA'), adD = d.getElementById('adD'), adTxt = d.getElementById('adTxt');
  [].forEach.call(d.querySelectorAll('.ad-abas button'), function (b, i) {
    b.addEventListener('click', function () {
      [].forEach.call(d.querySelectorAll('.ad-abas button'), function (o) { o.setAttribute('aria-selected', o === b); });
      var p = PARES[i], a = new Image(), z = new Image(); a.src = 'img/ad/' + p[0] + '-a.webp'; z.src = 'img/ad/' + p[0] + '-d.webp';
      adA.classList.add('troca'); adD.classList.add('troca'); adTxt.style.opacity = 0;
      Promise.all([a.decode().catch(function () {}), z.decode().catch(function () {})]).then(function () {
        setTimeout(function () {
          adA.src = a.src; adA.alt = 'Antes: ' + p[1]; adD.src = z.src; adD.alt = 'Depois: ' + p[1]; adTxt.textContent = p[2];
          adA.classList.remove('troca'); adD.classList.remove('troca'); adTxt.style.opacity = 1;
        }, 200);
      });
    });
  });

  /* ---------- topo e gaveta ---------- */
  var topo = d.getElementById('topo'), gav = d.getElementById('gaveta'), burger = d.getElementById('burger');
  function rolar() { topo.classList.toggle('solido', scrollY > 30); }
  addEventListener('scroll', rolar, { passive: true }); rolar();
  function gaveta(a) { gav.hidden = !a; burger.setAttribute('aria-expanded', a); burger.setAttribute('aria-label', a ? 'Fechar menu' : 'Abrir menu'); d.body.style.overflow = a ? 'hidden' : ''; }
  burger.addEventListener('click', function () { gaveta(gav.hidden); });
  gav.addEventListener('click', function (e) { if (e.target.closest('a')) gaveta(false); });

  /* ---------- entrada ao rolar ---------- */
  var io = new IntersectionObserver(function (es) {
    var meio = innerWidth / 2; es.forEach(function (e) { if (!e.isIntersecting) return; var r = e.boundingClientRect, dist = Math.abs(r.left + r.width / 2 - meio) / meio; e.target.style.transitionDelay = Math.round(Math.min(1, dist) * 240) + 'ms'; e.target.classList.add('vis'); io.unobserve(e.target); });
  }, { rootMargin: '0px 0px -6% 0px' });
  function observar() { d.querySelectorAll('.rev:not(.vis),.item:not(.vis)').forEach(function (el) { io.observe(el); }); }

  /* ---------- portfólio ---------- */
  var grade = d.getElementById('grade'), mais = d.getElementById('mais'), filtro = 'todos';
  var passoN = matchMedia('(max-width:640px)').matches ? 12 : 24, limite = passoN;
  OBRAS.forEach(function (p, i) {
    var f = d.createElement('figure'); f.className = 'item'; f.tabIndex = 0; f.dataset.i = i;
    f.setAttribute('role', 'button'); f.setAttribute('aria-label', 'Ampliar: ' + p.t);
    f.innerHTML = '<div class="fr"><img src="img/p/' + p.c + '.webp" alt="' + p.t + ', tatuagem de Michel Krause" width="720" height="900"></div>';
    grade.appendChild(f);
  });
  var itens = [].slice.call(grade.children);
  function visiveis() { return itens.filter(function (el) { return filtro === 'todos' || OBRAS[el.dataset.i].f === filtro; }); }
  function aplicar() {
    var v = visiveis();
    itens.forEach(function (el) { el.classList.add('sai'); });
    v.forEach(function (el, k) { if (k < limite) el.classList.remove('sai'); });
    mais.hidden = v.length <= limite;
    observar();
  }
  aplicar(); observar();
  mais.addEventListener('click', function () { limite += passoN; aplicar(); });

  /* lightbox */
  var lb = d.getElementById('lb'), lbImg = d.getElementById('lbImg'), lbCap = d.getElementById('lbCap'), at = 0, lista = [];
  function abrirLb(i) { lista = visiveis().map(function (el) { return +el.dataset.i; }); at = Math.max(0, lista.indexOf(i)); mostrar(); lb.hidden = false; d.body.style.overflow = 'hidden'; }
  function mostrar() { var p = OBRAS[lista[at]]; lbImg.src = 'img/g/' + p.c + '.webp'; lbImg.alt = p.t + ', tatuagem de Michel Krause'; lbCap.textContent = p.t; }
  function passo(n) { at = (at + n + lista.length) % lista.length; mostrar(); }
  function fechar() { lb.hidden = true; d.body.style.overflow = ''; }
  grade.addEventListener('click', function (e) { var f = e.target.closest('.item'); if (f) abrirLb(+f.dataset.i); });
  grade.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { var f = e.target.closest('.item'); if (f) { e.preventDefault(); abrirLb(+f.dataset.i); } } });
  d.getElementById('lbX').onclick = fechar;
  d.getElementById('lbP').onclick = function () { passo(-1); };
  d.getElementById('lbS').onclick = function () { passo(1); };
  lb.addEventListener('click', function (e) { if (e.target === lb) fechar(); });
  addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') fechar(); if (e.key === 'ArrowLeft') passo(-1); if (e.key === 'ArrowRight') passo(1);
  });
  var tx = null;
  lb.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) { if (tx === null) return; var dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 45) passo(dx < 0 ? 1 : -1); tx = null; });

  /* "Quero uma assim": preenche a ideia e leva ao formulário */
  var form = d.getElementById('form'), erro = d.getElementById('erro'), ideia = d.getElementById('ideia');
  d.getElementById('lbQuero').addEventListener('click', function () {
    var p = OBRAS[lista[at]];
    ideia.value = 'Quero uma tatuagem parecida com "' + p.t + '", que vi no seu portfólio. ';
    var mapa = {"fech": "Projeto de grande escala", "real": "Realismo preto e cinza", "ret": "Retrato ou homenagem", "cob": "Cobertura ou restauração"};
    var r = form.querySelector('input[name=estilo][value="' + mapa[p.f] + '"]'); if (r) r.checked = true;
    fechar();
    form.scrollIntoView({ behavior: reduz ? 'auto' : 'smooth', block: 'start' });
    setTimeout(function () { form.nome.focus({ preventScroll: true }); }, 700);
  });

  d.querySelectorAll('[data-quero]').forEach(function (b) {
    b.addEventListener('click', function () {
      ideia.value = b.getAttribute('data-quero') + ' ';
      var v = b.getAttribute('data-estilo'); if (v) { var r = form.querySelector('input[name=estilo][value="' + v + '"]'); if (r) r.checked = true; }
      form.scrollIntoView({ behavior: reduz ? 'auto' : 'smooth', block: 'start' });
      setTimeout(function () { form.nome.focus({ preventScroll: true }); }, 700);
    });
  });

  /* ---------- pedido pelo WhatsApp ---------- */
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = new FormData(form), nome = (f.get('nome') || '').trim();
    if (!nome) { erro.hidden = false; form.nome.focus(); return; }
    erro.hidden = true;
    var l = ['Olá, Michel! Sou *' + nome + '* e quero um orçamento.', '',
      '*Tipo de projeto:* ' + f.get('estilo'),
      '*Local:* ' + ((f.get('local') || '').trim() || 'a definir'),
      '*Tamanho:* ' + f.get('tamanho'),
      '*Disponibilidade:* ' + f.get('quando')];
    var txt = (f.get('ideia') || '').trim();
    if (txt) l.push('', '*Ideia:* ' + txt);
    l.push('', '(pedido enviado pelo site)');
    window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(l.join('\n')), '_blank', 'noopener');
  });
})();
