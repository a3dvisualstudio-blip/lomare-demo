/* =====================================================================
   LOMARÉ — Motor de UI compartido (landing + tipología)
   Animaciones de scroll, parallax, contadores, lightbox, video, marquee,
   barra de progreso y nav. Vanilla, sin librerías (funciona en file://).
   Expone window.UI.bind(root) para re-escanear contenido inyectado por JS.
   ===================================================================== */
(function () {
  'use strict';
  const D = document;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- barra de progreso ---------- */
  const bar = D.createElement('div');
  bar.className = 'progress';
  D.body.appendChild(bar);

  /* ---------- nav sólido + progreso + parallax (en un solo scroll) ---------- */
  const nav = D.getElementById('nav');
  let pxItems = [];
  function refreshPxItems() { pxItems = Array.prototype.slice.call(D.querySelectorAll('.par, [data-parallax]')); }
  refreshPxItems();

  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      const y = window.scrollY || window.pageYOffset;
      const h = D.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
      if (nav) nav.classList.toggle('nav--solid', y > 40);
      if (!reduce) {
        const vh = window.innerHeight;
        for (let i = 0; i < pxItems.length; i++) {
          const el = pxItems[i];
          const r = el.getBoundingClientRect();
          if (r.bottom < -200 || r.top > vh + 200) continue;
          const center = r.top + r.height / 2;
          const p = (center - vh / 2) / (vh / 2 + r.height / 2); // -1..1
          if (el.classList.contains('par')) {
            el.style.transform = 'translate3d(0,' + (p * -7) + '%,0)';
          } else {
            const sp = parseFloat(el.getAttribute('data-parallax')) || 0.12;
            el.style.transform = 'translate3d(0,' + (p * sp * -100) + 'px,0)';
          }
        }
      }
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', function () { refreshPxItems(); onScroll(); }, { passive: true });

  /* ---------- reveal + contadores (IntersectionObserver) ---------- */
  const io = new IntersectionObserver(function (entries) {
    entries.forEach(function (x) {
      if (!x.isIntersecting) return;
      x.target.classList.add('in');
      if (x.target.hasAttribute('data-count')) countUp(x.target);
      io.unobserve(x.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

  function countUp(el) {
    if (reduce) { el.textContent = el.getAttribute('data-suffix-only') ? el.textContent : finalText(el); return; }
    const target = parseFloat(el.getAttribute('data-count'));
    const pre = el.getAttribute('data-prefix') || '';
    const suf = el.getAttribute('data-suffix') || '';
    const dur = 1500; let t0 = null;
    function frame(t) {
      if (!t0) t0 = t;
      const p = Math.min((t - t0) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = Math.round(target * eased);
      el.textContent = pre + val.toLocaleString('es-MX') + suf;
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  function finalText(el) {
    const pre = el.getAttribute('data-prefix') || '';
    const suf = el.getAttribute('data-suffix') || '';
    return pre + parseFloat(el.getAttribute('data-count')).toLocaleString('es-MX') + suf;
  }

  function bind(root) {
    root = root || D;
    root.querySelectorAll('.r, [data-stagger], [data-count]').forEach(function (el) {
      if (!el.classList.contains('in')) io.observe(el);
    });
    refreshPxItems();
  }

  /* ---------- video del hero: fade-in al poder reproducir ---------- */
  D.querySelectorAll('video.hero__bg').forEach(function (v) {
    const show = function () { v.classList.add('ready'); };
    if (v.readyState >= 3) show();
    v.addEventListener('canplay', show, { once: true });
    v.addEventListener('loadeddata', show, { once: true });

    // LOOP a prueba de balas. Algunos navegadores no respetan 'loop' con archivos
    // grandes, así que además vigilamos el tiempo y reiniciamos ANTES del final
    // (nunca llega al frame negro). Triple respaldo: loop + timeupdate + ended.
    v.loop = true;
    var looping = false;
    var restart = function () {
      if (looping) return;
      looping = true;
      try { v.currentTime = 0; } catch (e) {}
      var p = v.play();
      if (p && p.then) p.then(function () { looping = false; }).catch(function () { looping = false; });
      else looping = false;
    };
    v.addEventListener('timeupdate', function () {
      if (v.duration && isFinite(v.duration) && v.currentTime >= v.duration - 0.3) restart();
    });
    v.addEventListener('ended', restart);

    // autoplay: intentar reproducir; si el navegador lo bloquea, al primer toque
    var tryPlay = function () { v.play().catch(function () {}); };
    tryPlay();
    D.addEventListener('click', tryPlay, { once: true });
  });

  /* ---------- marquee: duplicar contenido para loop continuo ---------- */
  D.querySelectorAll('.marquee__track').forEach(function (tr) {
    tr.innerHTML = tr.innerHTML + tr.innerHTML;
  });

  /* ---------- submenú de "Residencias" (tipologías) — sale de la fuente única ---------- */
  var navSubmenu = D.getElementById('navSubmenu');
  if (navSubmenu && typeof TIPOLOGIAS !== 'undefined') {
    navSubmenu.innerHTML = Object.keys(TIPOLOGIAS).map(function (k) {
      var t = TIPOLOGIAS[k];
      return '<a class="nav__sublink" href="tipologia.html?t=' + k + '" role="menuitem">' +
        '<span class="nav__sublink-name">' + t.etiqueta + '</span>' +
        '<span class="nav__sublink-meta">Tipología ' + k + ' · desde ' + MXN0(t.precioDesde) + '</span>' +
      '</a>';
    }).join('');
  }

  /* ---------- LIGHTBOX (delegación, sirve para contenido dinámico) ---------- */
  let lb, lbImg, lbCount, lbList = [], lbIdx = 0;
  function buildLB() {
    lb = D.createElement('div');
    lb.className = 'lb';
    lb.innerHTML =
      '<img class="lb__img" alt="">' +
      '<button class="lb__btn lb__close" aria-label="Cerrar">✕</button>' +
      '<button class="lb__btn lb__prev" aria-label="Anterior">‹</button>' +
      '<button class="lb__btn lb__next" aria-label="Siguiente">›</button>' +
      '<div class="lb__count"></div>';
    D.body.appendChild(lb);
    lbImg = lb.querySelector('.lb__img');
    lbCount = lb.querySelector('.lb__count');
    lb.querySelector('.lb__close').addEventListener('click', closeLB);
    lb.querySelector('.lb__prev').addEventListener('click', function (e) { e.stopPropagation(); step(-1); });
    lb.querySelector('.lb__next').addEventListener('click', function (e) { e.stopPropagation(); step(1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) closeLB(); });
    D.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') closeLB();
      else if (e.key === 'ArrowLeft') step(-1);
      else if (e.key === 'ArrowRight') step(1);
    });
  }
  function render() {
    lbImg.src = lbList[lbIdx];
    const multi = lbList.length > 1;
    lb.querySelector('.lb__prev').style.display = multi ? '' : 'none';
    lb.querySelector('.lb__next').style.display = multi ? '' : 'none';
    lbCount.textContent = multi ? (lbIdx + 1) + ' / ' + lbList.length : '';
  }
  function step(d) { lbIdx = (lbIdx + d + lbList.length) % lbList.length; render(); }
  function openLB(list, idx) {
    if (!lb) buildLB();
    lbList = list; lbIdx = idx; render();
    lb.classList.add('open');
    D.body.style.overflow = 'hidden';
  }
  function closeLB() { lb.classList.remove('open'); D.body.style.overflow = ''; }

  D.addEventListener('click', function (e) {
    // plano grande (stage con lista en data-planos)
    const stage = e.target.closest('.planos__stage');
    if (stage && stage.getAttribute('data-planos')) {
      const list = stage.getAttribute('data-planos').split('|');
      const idx = parseInt(stage.getAttribute('data-idx') || '0', 10);
      openLB(list, idx);
      return;
    }
    // imágenes dentro de .zoom
    const z = e.target.closest('.zoom');
    if (z) {
      const img = z.querySelector('img');
      if (!img) return;
      const scope = z.closest('[data-gallery]') || z.parentElement;
      const imgs = Array.prototype.slice.call(scope.querySelectorAll('.zoom img'));
      const list = imgs.map(function (i) { return i.getAttribute('data-full') || i.src; });
      openLB(list, Math.max(0, imgs.indexOf(img)));
    }
  });

  /* ---------- MENÚ HAMBURGUESA (móvil) ---------- */
  var navToggle = D.getElementById('navToggle');
  if (nav && navToggle) {
    navToggle.addEventListener('click', function () {
      var open = nav.classList.toggle('nav--open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.querySelectorAll('.nav__links a').forEach(function (a) {
      a.addEventListener('click', function () {
        nav.classList.remove('nav--open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* exponer ---------- */
  window.UI = { bind: bind, lightbox: openLB };

  /* primera pasada */
  bind(D);
  onScroll();
})();
