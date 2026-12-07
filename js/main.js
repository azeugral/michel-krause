(function () {
  var d = document, WA = '5551998837711';
  var reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- hero: galeria de quadros (molde Veríssimo) ----------
     Os quadros pousam e, em onda, a tinta cobre a peça e revela a seguinte.
     No centro, as coberturas reais: antes → depois. */
  var hero = d.getElementById('inicio');
  var SEQ = [["ad/r006a-a", "ad/r006a-d", "ad/437a-a", "ad/437a-d", "ad/185a-a", "ad/185a-d", "ad/415a-a", "ad/415a-d"], ["p/r012", "p/467", "p/585", "p/400", "p/193", "p/r010", "p/r004"], ["p/344", "p/211", "p/059", "p/r002", "p/365", "p/067"], ["p/295", "p/213", "p/238", "p/027", "p/186", "p/565"], ["p/642", "p/229", "p/291", "p/423", "p/389", "p/282"], ["p/r011", "p/068", "p/217", "p/377", "p/353", "p/579"], ["p/225", "p/259", "p/445", "p/r008", "p/547", "p/535"]], PAR = ["Olho na pirâmide", "Pai e filha", "A fada", "Cicatriz"], et = d.getElementById('qEt');
  var src = function (f) { return 'img/' + (matchMedia('(max-width:980px)').matches && f.indexOf('p/') === 0 ? 'p4/' + f.slice(2) : f) + '.webp'; };
  var qs = [].slice.call(hero.querySelectorAll('.q')).map(function (q, i) {
    var ob = q.querySelector('.q-ob'), im = new Image(); im.src = src(SEQ[i][0]); im.alt = ''; ob.appendChild(im); return { ob: ob, k: 0 };
  });
  ['c', 'k', 'aro', 'brilho'].forEach(function (n) { var i = new Image(); i.src = 'img/tinta-' + n + '.png'; });
  setTimeout(function () { if (matchMedia('(max-width:980px),(hover:none) and (pointer:coarse)').matches) { qs.forEach(function (q, i) { if (q.ob.offsetParent) { var n = new Image(); n.src = src(SEQ[i][1 % SEQ[i].length]); } }); return; } SEQ.forEach(function (l) { l.forEach(function (f) { var i = new Image(); i.src = src(f); }); }); }, 1200);
  function rotulo(k) {
    var p = PAR[Math.floor(k / 2)], fase = k % 2 ? 'Depois' : 'Antes';
    et.classList.add('troca');
    setTimeout(function () { et.innerHTML = '<b>' + fase + '</b><span>' + p + '</span>'; et.classList.remove('troca'); }, 300);
  }
  // celular: só os quadros visíveis trocam; laterais em fade, centro com uma camada de tinta; sem pré-carga em massa
  var leve = matchMedia('(max-width:980px),(hover:none) and (pointer:coarse)').matches;
  function proxSrc(i) { return src(SEQ[i][(qs[i].k + 1) % SEQ[i].length]); }
  function troca(i) {
    var q = qs[i]; if (leve && !q.ob.offsetParent) return;
    q.k = (q.k + 1) % SEQ[i].length; var f = src(SEQ[i][q.k]);
    var mx = (30 + Math.random() * 40) + '%', my = (30 + Math.random() * 35) + '%';
    var pre = new Image(); pre.src = f;
    (pre.decode ? pre.decode().catch(function () {}) : Promise.resolve()).then(function () {
      var mk = function (tag, cls) { var e = d.createElement(tag); e.className = cls; if (tag === 'img') { e.src = f; e.alt = ''; e.decoding = 'async'; } e.style.setProperty('--mx', mx); e.style.setProperty('--my', my); q.ob.appendChild(e); return e; };
      if (i === 0) rotulo(q.k);
      var fim = function (novo) { [].slice.call(q.ob.children).forEach(function (x) { if (x !== novo) x.remove(); }); novo.className = ''; novo.removeAttribute('style'); };
      if (leve && i !== 0) {
        var cf = mk('img', 'cf');
        cf.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 650, easing: 'cubic-bezier(.3,0,.25,1)', fill: 'forwards' }).onfinish = function () { fim(cf); };
      } else {
        if (!leve) { mk('img', 'cv cz'); mk('i', 'aro'); mk('i', 'bri'); }
        var kr = mk('img', 'cv kr' + (leve ? ' so' : ''));
        kr.addEventListener('animationend', function () { fim(kr); }, { once: true });
      }
      if (leve) { var n = new Image(); n.src = proxSrc(i); }
    });
  }
  var t = null, vis = true;
  var onda = function () { if (!vis || d.hidden) return; [0, 1, 2, 3, 4, 5, 6].forEach(function (i, n) { setTimeout(function () { troca(i); }, n * (leve ? 180 : 260)); }); };
  if (!reduz) { setTimeout(function () { onda(); t = setInterval(onda, 5600); }, 2000); }
  new IntersectionObserver(function (e) { vis = e[0].isIntersecting; }).observe(hero);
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


  /* ---------- mapa só quando chega perto ---------- */
  [].forEach.call(d.querySelectorAll('iframe[data-src]'), function (f) {
    new IntersectionObserver(function (e, o) { if (e[0].isIntersecting) { f.src = f.dataset.src; o.disconnect(); } }, { rootMargin: '600px 0px' }).observe(f);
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
    f.innerHTML = '<div class="fr"><img src="img/p/' + p.c + '.webp" srcset="img/p4/' + p.c + '.webp 400w, img/p/' + p.c + '.webp 720w" sizes="(max-width:640px) 50vw, (max-width:1100px) 33vw, 25vw" decoding="async" alt="' + p.t + ', tatuagem de Michel Krause" width="720" height="900"></div>';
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
