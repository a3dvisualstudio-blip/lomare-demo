/* =====================================================================
   LOMARÉ — Lógica de la landing (mapa interactivo + formulario → WhatsApp)
   El movimiento/lightbox/nav viven en ui.js. Aquí solo lo de la landing.
   ===================================================================== */
(function () {
  'use strict';

  const mapaBase  = document.getElementById('mapaBase');
  const mapaTop   = document.getElementById('mapaTop');
  const mapaCard  = document.getElementById('mapaCard');
  const mapaUnits = document.getElementById('mapaUnits');
  const formTipo  = document.getElementById('formTipo');
  let locked = null;

  const corteSrc = (c) => 'assets/img/cortes/' + c + '.jpg';

  function tarjeta(u) {
    const t = TIPOLOGIAS[u.tip];
    return (
      '<span class="badge"><i class="dot dot--' + DOT[u.estatus] + '"></i> ' + EST[u.estatus] + '</span>' +
      '<h3>' + u.n + '</h3>' +
      '<p class="mapa__meta">Tipología ' + u.tip + ' · ' + t.etiqueta + '</p>' +
      '<p class="mapa__meta">' + M2(u.m2) + ' · ' + t.recamaras + ' rec · ' + t.estac + ' estac.</p>' +
      '<p class="mapa__price">' + MXN0(u.precio) + '</p>' +
      '<div class="mapa__actions">' +
        '<a class="btn btn--accent btn--full" href="tipologia.html?t=' + u.tip + '">Ver tipología y cotizar</a>' +
        (u.estatus !== 'vendido'
          ? '<button class="btn btn--dark btn--full" data-solicitar="' + u.tip + '">Solicitar información</button>'
          : '<span class="btn btn--disabled btn--full">Residencia vendida</span>') +
      '</div>'
    );
  }

  function showUnit(u) {
    if (mapaTop) { mapaTop.src = corteSrc(u.corte); mapaTop.classList.add('show'); }
    if (mapaCard) mapaCard.innerHTML = tarjeta(u);
  }
  function resetMap() {
    if (locked || !mapaTop) return;
    mapaTop.classList.remove('show');
  }

  if (mapaUnits) {
    UNIDADES.forEach(function (u) {
      const chip = document.createElement('button');
      chip.className = 'unit' + (u.estatus === 'vendido' ? ' unit--sold' : '');
      chip.innerHTML =
        '<i class="dot dot--' + DOT[u.estatus] + '"></i>' + u.n +
        '<span class="unit__tip">Tip. ' + u.tip + '</span>';
      chip.addEventListener('mouseenter', function () { showUnit(u); });
      chip.addEventListener('mouseleave', resetMap);
      chip.addEventListener('click', function () {
        locked = u;
        showUnit(u);
        mapaUnits.querySelectorAll('.unit').forEach(function (c) { c.classList.remove('on'); });
        chip.classList.add('on');
      });
      mapaUnits.appendChild(chip);
    });

    // Auto-seleccionar la primera residencia disponible: el panel arranca con
    // contenido real (precio + CTA "Ver tipología y cotizar") en vez de un hint
    // vacío. Hace obvio desde el inicio cómo entrar a la subpágina de cada depto.
    var firstAvail = null;
    for (var fi = 0; fi < UNIDADES.length; fi++) {
      if (UNIDADES[fi].estatus !== 'vendido') { firstAvail = UNIDADES[fi]; break; }
    }
    if (firstAvail) {
      locked = firstAvail;
      showUnit(firstAvail);
      var allChips = mapaUnits.querySelectorAll('.unit');
      var ai = UNIDADES.indexOf(firstAvail);
      if (allChips[ai]) allChips[ai].classList.add('on');
    }
  }

  if (mapaCard) {
    mapaCard.addEventListener('click', function (e) {
      const b = e.target.closest('[data-solicitar]');
      if (!b) return;
      if (formTipo) formTipo.value = b.getAttribute('data-solicitar');
      const c = document.getElementById('contacto');
      if (c) c.scrollIntoView({ behavior: 'smooth' });
    });
  }

  /* ---------- TARJETAS DE TIPOLOGÍA (sección dedicada) ---------- */
  const tipoCards = document.getElementById('tipoCards');
  if (tipoCards) {
    tipoCards.innerHTML = Object.keys(TIPOLOGIAS).map(function (k) {
      const t = TIPOLOGIAS[k];
      const m2 = (t.m2Desde && t.m2Desde !== t.m2)
        ? (Math.round(t.m2Desde) + '–' + Math.round(t.m2) + ' m²')
        : (Math.round(t.m2) + ' m²');
      return '<a class="tipo-card" href="tipologia.html?t=' + k + '">' +
        '<div class="tipo-card__img"><img src="assets/img/' + t.hero + '" alt="' + t.nombre + '" loading="lazy"></div>' +
        '<div class="tipo-card__body">' +
          '<span class="tipo-card__tag">Tipología ' + k + '</span>' +
          '<span class="tipo-card__name">' + t.etiqueta + '</span>' +
          '<span class="tipo-card__specs">' + m2 + ' · ' + t.recamaras + ' rec · ' + t.banos + ' baños</span>' +
          '<span class="tipo-card__price">Desde <span>' + MXN0(t.precioDesde) + '</span></span>' +
          '<span class="tipo-card__cta">Ver tipología →</span>' +
        '</div></a>';
    }).join('');
  }

  /* ---------- SELECT del formulario: 5 tipologías ---------- */
  if (formTipo) {
    Object.keys(TIPOLOGIAS).forEach(function (k) {
      const t = TIPOLOGIAS[k];
      const opt = document.createElement('option');
      opt.value = k;
      opt.textContent = 'Tipología ' + k + ' — ' + t.etiqueta + ' (desde ' + MXN0(t.precioDesde) + ')';
      formTipo.appendChild(opt);
    });
  }

  /* ---------- ESQUEMA DE PAGO (texto en sección Inversión) ---------- */
  const phPago = document.querySelector('[data-fill="pago"]');
  if (phPago) {
    phPago.innerHTML =
      'Aparta con <strong>' + MXN0(PAGO.apartado) + '</strong>, paga el ' +
      Math.round(PAGO.engancheDefault * 100) + '% de enganche en ' + PAGO.mesesObra +
      ' mensualidades sin intereses durante la obra, y el resto contra entrega. ' +
      'Calcula tu plan en cada tipología.';
  }

  /* ---------- CONTACTO DIRECTO + WHATSAPP + ASESOR ---------- */
  const msgGeneral = 'Hola, vi la página de ' + DESARROLLO.nombre + ' y quiero más información.';
  const waFloat  = document.getElementById('waFloat');
  const waInline = document.getElementById('waInline');
  const waMobile = document.getElementById('waMobile');
  if (waFloat)  waFloat.href  = waLink(msgGeneral);
  if (waInline) waInline.href = waLink(msgGeneral);
  if (waMobile) waMobile.href = waLink(msgGeneral);

  // teléfono y correo directos (de la fuente única)
  const cTel  = document.getElementById('cTel'),  cTelTxt  = document.getElementById('cTelTxt');
  const cMail = document.getElementById('cMail'), cMailTxt = document.getElementById('cMailTxt');
  if (cTel)  { cTel.href  = 'tel:+' + DESARROLLO.tel.numero; if (cTelTxt)  cTelTxt.textContent  = DESARROLLO.tel.display; }
  if (cMail) { cMail.href = 'mailto:' + DESARROLLO.email;     if (cMailTxt) cMailTxt.textContent = DESARROLLO.email; }

  // asesor: foto real con fallback a monograma si no existe el archivo
  (function () {
    const a = DESARROLLO.asesor || {};
    const nm = document.getElementById('advisorName');   if (nm) nm.textContent = a.nombre || '';
    const rl = document.getElementById('advisorRole');   if (rl) rl.textContent = a.rol || '';
    const st = document.getElementById('advisorStatus'); if (st) st.textContent = a.estado || 'Disponible';
    const ph = document.getElementById('advisorPhoto');
    if (ph) {
      const ini = (a.nombre || 'L').split(' ').map(function (w) { return w[0]; }).slice(0, 2).join('').toUpperCase();
      const mono = function () {
        const d = document.createElement('div');
        d.className = 'advisor__mono'; d.textContent = ini; d.setAttribute('aria-label', a.nombre || '');
        ph.replaceWith(d);
      };
      if (!a.foto) { mono(); }
      else { ph.alt = a.nombre || ''; ph.onerror = mono; ph.src = a.foto; }
    }
  })();

  // escasez / disponibilidad REAL (cuenta de UNIDADES)
  const disp = unidadesDisponibles();
  document.querySelectorAll('[data-fill="dispo-hero"]').forEach(function (el) {
    el.textContent = 'Solo ' + disp + ' de ' + DESARROLLO.totalUnidades + ' disponibles';
  });
  document.querySelectorAll('[data-fill="dispo-contact"]').forEach(function (el) {
    el.textContent = 'Solo ' + disp + ' de ' + DESARROLLO.totalUnidades + ' residencias disponibles';
  });

  /* ---------- FORMULARIO DE CONTACTO → WHATSAPP ---------- */
  const leadForm = document.getElementById('leadForm');
  if (leadForm) {
    leadForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const f = e.target;
      const tk = f.tipologia ? f.tipologia.value : '';
      const tipoTxt = tk ? ('Tipología ' + tk + ' (' + TIPOLOGIAS[tk].etiqueta + ')') : 'Sin preferencia aún';
      const interes = f.interes ? f.interes.value : '';
      const canal   = f.canal ? (f.canal.value || '') : '';
      const coment  = f.comentarios ? (f.comentarios.value || '') : '';
      const msg =
        'Hola, me interesa ' + DESARROLLO.nombre + '.\n\n' +
        'Nombre: ' + f.nombre.value + '\n' +
        'Teléfono: ' + f.telefono.value + '\n' +
        'Email: ' + (f.email.value || '—') + '\n' +
        'Interés: ' + (interes || '—') + '\n' +
        'Tipología: ' + tipoTxt +
        (canal  ? ('\nCómo nos conoció: ' + canal) : '') +
        (coment ? ('\nComentarios: ' + coment) : '');
      window.open(waLink(msg), '_blank');
    });
  }

  /* ---------- COMPARADOR DE TIPOLOGÍAS ---------- */
  const compareTable = document.getElementById('compareTable');
  if (compareTable) {
    const ks = Object.keys(TIPOLOGIAS);
    const head = '<th aria-hidden="true"></th>' + ks.map(function (k) {
      const t = TIPOLOGIAS[k];
      return '<th><span class="compare__tip">Tip. ' + k + '</span>' +
        '<span class="compare__name">' + t.etiqueta + '</span>' +
        '<span class="compare__price">desde ' + MXN0(t.precioDesde) + '</span></th>';
    }).join('');
    const row = function (label, fn) {
      return '<tr><th scope="row">' + label + '</th>' +
        ks.map(function (k) { return '<td>' + fn(TIPOLOGIAS[k], k) + '</td>'; }).join('') + '</tr>';
    };
    const body =
      row('Superficie', function (t) {
        return (t.m2Desde && t.m2Desde !== t.m2) ? (Math.round(t.m2Desde) + '–' + Math.round(t.m2) + ' m²') : (Math.round(t.m2) + ' m²');
      }) +
      row('Recámaras', function (t) { return t.recamaras; }) +
      row('Baños', function (t) { return t.banos; }) +
      row('Estacionamiento', function (t) { return t.estac + ' autos'; }) +
      row('Terraza / jardín', function (t) { return t.terraza || '—'; }) +
      row('Niveles', function (t) { return t.nivelesNum || 2; }) +
      row('Disponibles', function (t, k) { const n = dispoPorTipo(k); return n > 0 ? ('<span class="compare__yes">' + n + ' de 2</span>') : 'Agotada'; }) +
      '<tr class="compare__row-cta"><th scope="row"></th>' + ks.map(function (k) {
        return '<td><a class="btn btn--dark btn--sm" href="tipologia.html?t=' + k + '">Ver</a></td>';
      }).join('') + '</tr>';
    compareTable.innerHTML = '<table><thead><tr>' + head + '</tr></thead><tbody>' + body + '</tbody></table>';
  }

  /* ---------- FAQ (acordeón) ---------- */
  const faqList = document.getElementById('faqList');
  if (faqList && typeof FAQ !== 'undefined') {
    faqList.innerHTML = FAQ.map(function (item) {
      return '<div class="faq__item">' +
        '<button class="faq__q" type="button" aria-expanded="false">' + item.q + '<span class="faq__ic" aria-hidden="true"></span></button>' +
        '<div class="faq__a"><div class="faq__a-inner">' + item.a + '</div></div>' +
      '</div>';
    }).join('');
    faqList.addEventListener('click', function (e) {
      const q = e.target.closest('.faq__q');
      if (!q) return;
      const it = q.parentElement;
      const ans = it.querySelector('.faq__a');
      const open = it.classList.toggle('open');
      q.setAttribute('aria-expanded', open ? 'true' : 'false');
      ans.style.maxHeight = open ? (ans.scrollHeight + 'px') : '';
    });
  }

  /* ---------- MODAL: DESCARGA DE BROCHURE ---------- */
  (function () {
    const modal = document.getElementById('brochureModal');
    if (!modal) return;
    const wrap  = document.getElementById('brochureFormWrap');
    const ok    = document.getElementById('brochureSuccess');
    const okMsg = document.getElementById('brochureSuccessMsg');
    const form  = document.getElementById('brochureForm');
    const abrir  = function () { modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; };
    const cerrar = function () { modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; };
    document.querySelectorAll('[data-brochure]').forEach(function (b) { b.addEventListener('click', abrir); });
    modal.addEventListener('click', function (e) { if (e.target === modal || e.target.closest('[data-modal-close]')) cerrar(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && modal.classList.contains('open')) cerrar(); });
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        const f = e.target;
        // 1) avisar al asesor por WhatsApp con los datos del lead
        const msg =
          'Hola, quiero el brochure de ' + DESARROLLO.nombre + '.\n\n' +
          'Nombre: ' + f.nombre.value + '\n' +
          'Teléfono: ' + f.telefono.value + '\n' +
          'Email: ' + f.email.value;
        window.open(waLink(msg), '_blank');
        // 2) intentar descargar el PDF (si ya está colocado en assets/material/)
        let descargo = false;
        if (DESARROLLO.brochure) {
          const a = document.createElement('a');
          a.href = DESARROLLO.brochure; a.download = ''; a.rel = 'noopener';
          document.body.appendChild(a); a.click(); a.remove();
          descargo = true;
        }
        // 3) pantalla de éxito
        if (wrap) wrap.hidden = true;
        if (ok) ok.hidden = false;
        if (okMsg) okMsg.textContent = descargo
          ? 'Tu descarga está comenzando. Si no inicia, te lo enviamos por WhatsApp.'
          : 'Te enviamos el brochure por WhatsApp en un momento.';
        f.reset();
      });
    }
  })();

  /* animar el contenido recién inyectado (chips del mapa, comparador, FAQ) */
  if (window.UI) window.UI.bind(document);
})();
