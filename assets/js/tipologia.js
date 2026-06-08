/* =====================================================================
   LOMARÉ — Render de la subpágina de tipología + cotizador
   URL: tipologia.html?t=A  (A, B, C, D o E). Lee de assets/js/data.js.
   El movimiento/lightbox viven en ui.js.
   ===================================================================== */
(function () {
  'use strict';

  const params = new URLSearchParams(window.location.search);
  let key = (params.get('t') || 'A').toUpperCase();
  if (!TIPOLOGIAS[key]) key = 'A';
  const t = TIPOLOGIAS[key];

  const set = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; };
  const setSrc = (id, src, alt) => { const el = document.getElementById(id); if (el) { el.src = src; if (alt != null) el.alt = alt; } };

  document.title = DESARROLLO.nombre + ' — Tipología ' + t.id + ' · ' + t.etiqueta;

  /* ---------- HERO ---------- */
  setSrc('tpHeroBg', 'assets/img/' + t.hero, t.nombre);
  set('tpCrumb', 'Tipología ' + t.id);
  set('tpEyebrow', 'Tipología ' + t.id);
  set('tpTitle', t.etiqueta);
  set('tpTag', t.unidades.join(' y ') + ' · ' + t.niveles);

  /* ---------- SPECS ---------- */
  const m2txt = (t.m2Desde && t.m2Desde !== t.m2)
    ? (Math.round(t.m2Desde) + '–' + Math.round(t.m2))
    : Math.round(t.m2);
  set('tpSpecbar',
    spec(m2txt, 'm² construidos') +
    spec(t.recamaras, 'Recámaras') +
    spec(t.banos, 'Baños') +
    spec(t.estac, 'Estacionamientos') +
    '<div class="spec spec--price"><span class="spec__num">' + MXN0(t.precioDesde) + '</span><span class="spec__label">Precio desde</span></div>'
  );
  function spec(num, label) {
    return '<div class="spec"><span class="spec__num">' + num + '</span><span class="spec__label">' + label + '</span></div>';
  }

  /* ---------- RESUMEN + DESTACADOS ---------- */
  set('tpResumen',
    '<p class="kicker">La residencia</p>' +
    '<h2 class="display">' + t.nombre + '</h2>' +
    '<p class="lead">' + t.resumen + '</p>'
  );
  set('tpDestacados',
    '<h3>Lo que la define</h3><ul>' +
    t.destacados.map(function (d) { return '<li>' + d + '</li>'; }).join('') +
    '</ul>'
  );

  /* ---------- FICHA TÉCNICA ---------- */
  (function () {
    const el = document.getElementById('tpFicha');
    if (!el) return;
    const m2full = (t.m2Desde && t.m2Desde !== t.m2) ? (Math.round(t.m2Desde) + '–' + Math.round(t.m2)) : Math.round(t.m2);
    const specs = [
      [m2full + ' m²', 'Superficie construida'],
      [t.recamaras, 'Recámaras'],
      [t.banos, 'Baños'],
      [t.estac, 'Estacionamientos'],
      [t.nivelesNum || 2, 'Niveles'],
    ];
    const check = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12l4 4 10-10"/></svg>';
    const incluye = (t.terraza ? [t.terraza] : []).concat(SPECS_COMUNES);
    el.innerHTML =
      '<div class="ficha__col">' +
        '<h3>Dimensiones y distribución</h3>' +
        '<div class="ficha__specs">' +
          specs.map(function (s) { return '<div class="ficha__spec"><b>' + s[0] + '</b><span>' + s[1] + '</span></div>'; }).join('') +
        '</div>' +
      '</div>' +
      '<div class="ficha__col"><div class="ficha__incl">' +
        '<h3>Cada residencia incluye</h3>' +
        '<ul>' + incluye.map(function (s) { return '<li>' + check + '<span>' + s + '</span></li>'; }).join('') + '</ul>' +
      '</div></div>';
  })();

  /* ---------- GALERÍA (sin descripciones) ---------- */
  set('tpGallery',
    t.galeria.map(function (g, i) {
      return '<div class="tp-shot zoom' + (i === 0 ? ' tp-shot--wide' : '') + '">' +
        '<img src="assets/img/' + g.img + '" alt="" loading="lazy"></div>';
    }).join('')
  );

  /* ---------- RECORRIDO 360 ---------- */
  setSrc('tpTour', 'https://kuula.co/share/collection/' + t.kuula + '?logo=0&info=0&fs=1&vr=1&sd=1&thumbs=1');

  /* ---------- PLANOS (grandes, con tabs) ---------- */
  const srcs = t.planos.map(function (p) { return 'assets/img/' + p.img; });
  let pIdx = 0;
  function renderPlanos() {
    const tabs = t.planos.map(function (p, i) {
      return '<button class="planos__tab' + (i === pIdx ? ' on' : '') + '" data-i="' + i + '">' + p.cap + '</button>';
    }).join('');
    const stage =
      '<div class="planos__stage" data-planos="' + srcs.join('|') + '" data-idx="' + pIdx + '">' +
        '<img src="' + srcs[pIdx] + '" alt="Plano ' + t.planos[pIdx].cap + ' — Tipología ' + t.id + '">' +
        '<p class="planos__hint">Clic para ampliar</p>' +
      '</div>';
    set('tpPlanos', '<div class="planos__tabs">' + tabs + '</div>' + stage);
    document.querySelectorAll('#tpPlanos .planos__tab').forEach(function (b) {
      b.addEventListener('click', function () { pIdx = parseInt(b.getAttribute('data-i'), 10); renderPlanos(); });
    });
  }
  renderPlanos();

  /* ---------- OTRAS TIPOLOGÍAS (cards con imagen) ---------- */
  set('tpOtras',
    Object.keys(TIPOLOGIAS).filter(function (k) { return k !== t.id; }).map(function (k) {
      const o = TIPOLOGIAS[k];
      return '<a class="tp-otra" href="tipologia.html?t=' + k + '">' +
        '<img src="assets/img/' + o.hero + '" alt="' + o.nombre + '">' +
        '<div class="tp-otra__body"><strong>' + o.etiqueta + '</strong>' +
        '<span>Tipología ' + k + ' · desde ' + MXN0(o.precioDesde) + '</span></div></a>';
    }).join('')
  );

  /* =====================================================================
     COTIZADOR
     ===================================================================== */
  let pct = PAGO.engancheDefault;
  let plazoCred = CREDITO.plazoDefault;
  function renderCotizador() {
    const p = planDePagos(t.precioDesde, pct);
    const segs = PAGO.engancheOpciones.map(function (op) {
      return '<button data-pct="' + op + '"' + (op === pct ? ' class="on"' : '') + '>' + Math.round(op * 100) + '%</button>';
    }).join('');
    // crédito hipotecario estimado sobre el saldo contra entrega
    const mens = creditoMensualidad(p.contraEntrega, CREDITO.tasaAnualDefault, plazoCred);
    const plazoSegs = CREDITO.plazoOpciones.map(function (op) {
      return '<button data-plazo="' + op + '"' + (op === plazoCred ? ' class="on"' : '') + '>' + op + ' años</button>';
    }).join('');
    const html =
      '<div class="cotizador__head">' +
        '<p class="kicker">Plan de pagos</p>' +
        '<h3>Calcula tu inversión</h3>' +
        '<p class="cotizador__price">' + MXN0(t.precioDesde) + '<small>Precio de preventa · Tipología ' + t.id + '</small></p>' +
        '<div class="cotizador__control"><span>Enganche</span>' +
          '<div class="seg" id="segEnganche">' + segs + '</div>' +
        '</div>' +
      '</div>' +
      '<div class="cotizador__body">' +
        '<div class="cotizador__plan">' +
          prow('Apartado', 'Al reservar tu residencia', MXN0(p.apartado)) +
          prow('A la firma del contrato', '10% del valor, menos el apartado', MXN0(p.aLaFirma)) +
          prow(p.meses + ' mensualidades sin intereses', 'Durante la obra · suman ' + MXN0(p.enMensuales), MXN0(p.mensualidad)) +
          prowTotal('Enganche total (' + Math.round(p.enganchePct * 100) + '%)', MXN0(p.enganche)) +
          prow('Contra entrega (' + Math.round(p.contraPct * 100) + '%)', 'Crédito hipotecario o liquidación', MXN0(p.contraEntrega)) +
        '</div>' +
        '<a class="btn btn--accent btn--full cotizador__cta" target="_blank" rel="noopener" id="cotizaWa">Quiero apartar esta residencia</a>' +
        '<p class="cotizador__note">Esquema de pago ilustrativo en preventa. Montos calculados sobre el precio desde de la tipología; sujetos a condiciones del desarrollo y a la unidad seleccionada.</p>' +
        '<div class="credito">' +
          '<div class="credito__head"><h4>Estima tu crédito hipotecario</h4><span>Sobre el saldo contra entrega · ' + MXN0(p.contraEntrega) + '</span></div>' +
          '<div class="credito__control"><span>Plazo</span><div class="seg" id="segPlazo">' + plazoSegs + '</div></div>' +
          '<div class="credito__result">' +
            '<div><span class="credito__num">' + MXN0(mens) + '</span><small>Mensualidad estimada · tasa ' + (CREDITO.tasaAnualDefault * 100).toFixed(1) + '% anual fija</small></div>' +
            '<a class="btn btn--dark btn--sm" target="_blank" rel="noopener" id="creditoWa">Quiero asesoría de crédito</a>' +
          '</div>' +
          '<p class="credito__note">Cálculo ilustrativo (amortización a tasa fija). No es una oferta de crédito; tasa y plazo finales dependen de tu banco.</p>' +
        '</div>' +
      '</div>';
    set('tpCotizador', html);

    const wa = document.getElementById('cotizaWa');
    if (wa) {
      wa.href = waLink(
        'Hola, me interesa la Tipología ' + t.id + ' (' + t.etiqueta + ') de ' + DESARROLLO.nombre + '.\n' +
        'Precio desde ' + MXN0(t.precioDesde) + ' con ' + Math.round(pct * 100) + '% de enganche.\n' +
        '¿Me dan más información y disponibilidad?'
      );
    }
    const seg = document.getElementById('segEnganche');
    if (seg) seg.querySelectorAll('button').forEach(function (b) {
      b.addEventListener('click', function () { pct = parseFloat(b.getAttribute('data-pct')); renderCotizador(); });
    });
    const segP = document.getElementById('segPlazo');
    if (segP) segP.querySelectorAll('button').forEach(function (b) {
      b.addEventListener('click', function () { plazoCred = parseInt(b.getAttribute('data-plazo'), 10); renderCotizador(); });
    });
    const cwa = document.getElementById('creditoWa');
    if (cwa) cwa.href = waLink(
      'Hola, me interesa la Tipología ' + t.id + ' (' + t.etiqueta + ') de ' + DESARROLLO.nombre + '.\n' +
      'Quiero asesoría de crédito hipotecario (mensualidad estimada ' + MXN0(mens) + ' a ' + plazoCred + ' años).'
    );
  }
  function prow(label, sub, val) {
    return '<div class="prow"><div class="prow__label">' + label + (sub ? '<small>' + sub + '</small>' : '') + '</div><div class="prow__val">' + val + '</div></div>';
  }
  function prowTotal(label, val) {
    return '<div class="prow prow--total"><div class="prow__label">' + label + '</div><div class="prow__val">' + val + '</div></div>';
  }
  renderCotizador();

  /* ---------- CTA contacto + WhatsApp flotante ---------- */
  const msg = 'Hola, me interesa la Tipología ' + t.id + ' (' + t.etiqueta + ') de ' + DESARROLLO.nombre + '. Quiero más información.';
  const waFloat = document.getElementById('waFloat');
  const waCta   = document.getElementById('tpWaCta');
  if (waFloat) waFloat.href = waLink(msg);
  if (waCta)   waCta.href   = waLink(msg);

  /* animar el contenido recién inyectado */
  if (window.UI) window.UI.bind(document);
})();
