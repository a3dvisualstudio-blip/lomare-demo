/* =====================================================================
   LOMARÉ — FUENTE ÚNICA DE DATOS
   Todo lo editable del sitio vive aquí. Cambias un dato aquí y cambia en
   la landing, el mapa interactivo y las 5 subpáginas de tipología.
   ---------------------------------------------------------------------
   ⚠️  REVISAR ANTES DE PUBLICAR (ver NOTAS-ANTES-DE-PUBLICAR.md):
     • DESARROLLO.wa.numero → hoy es el teléfono público de GardenOne
       (55 5083 9191). CONFIRMAR que ese número tiene WhatsApp de ventas;
       si es fijo, poner el celular real de ventas.
     • DESARROLLO.asesor → nombre/foto del asesor. Falta la FOTO real
       (hoy se muestra un monograma). Dejar la foto en assets/img/asesor.jpg.
     • DESARROLLO.brochure → falta el PDF. Colocarlo en
       assets/material/brochure-lomare.pdf y el botón lo descarga solo.
     • recamaras / banos → inferidos de renders. Validar contra la matriz
       del arquitecto (un portal externo lista nº distintos por prototipo).
     • UNIDADES[].estatus → valores de EJEMPLO (demo). Poner disponibilidad real.
     • PAGO / CREDITO → esquema y tasa de EJEMPLO realista. Ajustar a lo real.
   ---------------------------------------------------------------------
   FUENTE de m² y precios: matriz de unidades del proyecto (real).
   FUENTE de specs comunes (cisterna, bodega, cuarto de servicio, 2 cajones
   cubiertos, vestidor, ventanales): página del cliente gardenone.mx.
   ===================================================================== */

const DESARROLLO = {
  nombre: 'Lomaré',
  ubicacion: 'Lomas del Río, Naucalpan, Estado de México',
  entrega: '2027',
  totalUnidades: 10,
  totalTipologias: 5,
  precioDesdeMDP: '9',
  // Contacto real (público) del desarrollo — gardenone.mx
  wa:    { numero: '525550839191', display: '55 5083 9191' },
  tel:   { numero: '525550839191', display: '55 5083 9191' },
  email: 'hola@amircherit.com',
  // Coordenadas aprox. de Lomas del Río, Naucalpan (para el mapa embebido)
  mapaQuery: 'Lomas del Río, Naucalpan de Juárez, Estado de México',
  // Asesor de ventas que se muestra en la sección de contacto.
  // ⚠️ La FOTO falta: deja assets/img/asesor.jpg y se usa sola. Sin foto = monograma.
  asesor: {
    nombre: 'María González',
    rol: 'Asesora de ventas',
    estado: 'Disponible ahora',
    foto: 'assets/img/asesor.jpg',
  },
  // Brochure descargable (gateado por datos). ⚠️ Colocar el archivo aquí.
  brochure: 'assets/material/brochure-lomare.pdf',
};

/* Esquema de pago — EJEMPLO REALISTA de preventa en México (inventado).
   Ajustar a las condiciones reales que defina el desarrollo.
   Lógica: enganche dividido en 10% a la firma + el resto en mensualidades
   sin intereses durante la obra; el saldo se liquida contra entrega
   (crédito hipotecario o pago directo). */
const PAGO = {
  apartado: 100000,              // MXN al reservar (se descuenta del enganche)
  firmaPct: 0.10,                // 10% a la firma del contrato (incluye el apartado)
  engancheOpciones: [0.20, 0.30, 0.40],
  engancheDefault: 0.30,         // 30% de enganche total
  mesesObra: 18,                 // mensualidades sin intereses hasta la entrega
  // contra entrega (crédito o liquidación) = 100% − enganche
};

/* Crédito hipotecario — para la CALCULADORA (estima la mensualidad del saldo
   que se liquida contra entrega). Tasa de EJEMPLO; el comprador la ajusta.
   Es ilustrativo, no una oferta de crédito. */
const CREDITO = {
  tasaAnualDefault: 0.115,           // 11.5% anual (referencia 2026, editable)
  plazoOpciones: [10, 15, 20],       // años
  plazoDefault: 20,
};

/* Specs que comparten TODAS las unidades (fuente: gardenone.mx).
   Se muestran como "Cada residencia incluye" en la ficha técnica. */
const SPECS_COMUNES = [
  '2 cajones de estacionamiento cubiertos',
  'Cisterna individual',
  'Bodega privada',
  'Cuarto de servicio con baño',
  'Recámara principal con vestidor',
  'Ventanales de piso a techo con vista',
  'Cocina equipada de autor',
  'Espacios de doble altura',
];

/* Las 5 tipologías. Cada una existe en 2 unidades espejeadas (10 en total). */
const TIPOLOGIAS = {
  A: {
    id:'A', nombre:'Tipología A', etiqueta:'La residencia jardín',
    unidades:['Arce','Roble'],
    m2:313.70, m2Desde:300.90,
    recamaras:3, banos:3.5, estac:2,
    niveles:'Planta baja + planta alta + roof garden',
    nivelesNum:2,
    terraza:'Roof garden privado con vista',
    precioDesde:9651250,
    resumen:'La residencia más amplia de Lomaré. Jardín privado en planta baja, doble altura en sala-comedor y un roof garden propio con vista al cerro. Es vivir en casa, en formato de departamento.',
    destacados:[
      'Jardín privado en planta baja',
      'Roof garden exclusivo con vista',
      'Doble altura en sala y comedor',
      'Recámara principal con vestidor y baño completo',
    ],
    hero:'tipologias/a-sala.jpg',
    galeria:[
      {img:'tipologias/a-sala.jpg',     cap:'Sala a doble altura con chimenea lineal y muro de mármol'},
      {img:'tipologias/a-comedor.jpg',  cap:'Comedor a doble altura con mezzanine'},
      {img:'tipologias/a-cocina.jpg',   cap:'Cocina en nogal y mármol con vista al cerro'},
      {img:'tipologias/a-recamara.jpg', cap:'Recámara principal con ventanal'},
      {img:'tipologias/a-terraza.jpg',  cap:'Terraza-jardín con pérgola y sala exterior'},
    ],
    planos:[
      {img:'planos/a-pb.jpg',      cap:'Planta baja'},
      {img:'planos/a-pa.jpg',      cap:'Planta alta'},
      {img:'planos/a-terraza.jpg', cap:'Roof garden'},
    ],
    kuula:'7MFbC',
  },
  B: {
    id:'B', nombre:'Tipología B', etiqueta:'El dúplex con jardín',
    unidades:['Amate','Olivo'],
    m2:224.30, m2Desde:210.85,
    recamaras:2, banos:2.5, estac:2,
    niveles:'Planta baja + planta alta',
    nivelesNum:2,
    terraza:'Jardín privado en planta baja',
    precioDesde:9056800,
    resumen:'Dúplex de dos niveles unidos por una escalera flotante de nogal, con jardín en planta baja. Sala y comedor a doble altura, llenos de luz. La entrada perfecta a Lomaré.',
    destacados:[
      'Escalera flotante de nogal',
      'Jardín privado en planta baja',
      'Sala-comedor a doble altura',
      'Cocina integral en nogal y mármol',
    ],
    hero:'tipologias/b-sala.jpg',
    galeria:[
      {img:'tipologias/b-sala.jpg',      cap:'Sala-comedor a doble altura'},
      {img:'tipologias/b-cocina.jpg',    cap:'Cocina en nogal con mármol negro'},
      {img:'tipologias/b-recamara.jpg',  cap:'Recámara con muro de mármol'},
      {img:'tipologias/b-escaleras.jpg', cap:'Escalera flotante de nogal'},
    ],
    planos:[
      {img:'planos/b-pb.jpg', cap:'Planta baja'},
      {img:'planos/b-pa.jpg', cap:'Planta alta'},
    ],
    kuula:'7MFdS',
  },
  C: {
    id:'C', nombre:'Tipología C', etiqueta:'El dúplex con vista',
    unidades:['Fresno','Sauce'],
    m2:211.55, m2Desde:211.55,
    recamaras:3, banos:3.5, estac:2,
    niveles:'Planta baja + planta alta',
    nivelesNum:2,
    terraza:'Balcón + terraza con vista al cerro',
    precioDesde:9090225,
    resumen:'Dúplex de tres recámaras con balcón en planta baja y terraza arriba. Ventanales de piso a techo que enmarcan el cerro verde desde casi todos los espacios.',
    destacados:[
      'Tres recámaras en dos niveles',
      'Balcón y terraza con vista al cerro',
      'Ventanales de piso a techo',
      'Sala con techo de cornisa iluminada',
    ],
    hero:'tipologias/c-sala.jpg',
    galeria:[
      {img:'tipologias/c-sala.jpg',     cap:'Sala con seccional y ventanal a la vista'},
      {img:'tipologias/c-comedor.jpg',  cap:'Comedor a doble altura'},
      {img:'tipologias/c-cocina.jpg',   cap:'Cocina en nogal'},
      {img:'tipologias/c-recamara.jpg', cap:'Recámara con cabecera de mármol'},
    ],
    planos:[
      {img:'planos/c-pb.jpg', cap:'Planta baja'},
      {img:'planos/c-pa.jpg', cap:'Planta alta'},
    ],
    kuula:'7MF6H',
  },
  D: {
    id:'D', nombre:'Tipología D', etiqueta:'El penthouse de terraza',
    unidades:['Abeto','Cedro'],
    m2:277.30, m2Desde:277.30,
    recamaras:3, banos:3.5, estac:2,
    niveles:'Planta baja + planta alta',
    nivelesNum:2,
    terraza:'Terraza de ~97 m²',
    precioDesde:9286650,
    resumen:'Residencia de los niveles altos con una terraza de casi 100 m². Cocina de dos maderas, sala amplia y las mejores vistas del desarrollo. Para recibir y para contemplar.',
    destacados:[
      'Terraza de ~97 m²',
      'Cocina en dos tonos de madera y mármol',
      'Tres recámaras en dos niveles',
      'Vistas abiertas al cerro y la ciudad',
    ],
    hero:'tipologias/d-sala.jpg',
    galeria:[
      {img:'tipologias/d-sala.jpg',     cap:'Sala con comedor y ventanal al fondo'},
      {img:'tipologias/d-cocina.jpg',   cap:'Cocina en dos maderas con mármol y vista'},
      {img:'tipologias/d-salapa.jpg',   cap:'Lounge en planta alta al atardecer'},
      {img:'tipologias/d-recamara.jpg', cap:'Recámara con vista'},
    ],
    planos:[
      {img:'planos/d-pb.jpg', cap:'Planta baja'},
      {img:'planos/d-pa.jpg', cap:'Planta alta'},
    ],
    kuula:'7MJ77',
  },
  E: {
    id:'E', nombre:'Tipología E', etiqueta:'El penthouse de doble altura',
    unidades:['Ciprés','Ceiba'],
    m2:261.15, m2Desde:261.15,
    recamaras:2, banos:2.5, estac:2,
    niveles:'Planta baja + planta alta',
    nivelesNum:2,
    terraza:'Terraza de ~74 m²',
    precioDesde:9241050,
    resumen:'El espacio más espectacular de Lomaré: un comedor con muro de madera de altura completa y una sala con librero retroiluminado de piso a techo. Terraza con vista al verde.',
    destacados:[
      'Comedor de doble altura, el más dramático del desarrollo',
      'Librero retroiluminado de piso a techo',
      'Terraza de ~74 m² con vista',
      'Recámara principal con muro de mármol',
    ],
    hero:'tipologias/e-sala.jpg',
    galeria:[
      {img:'tipologias/e-comedor.jpg',   cap:'Comedor con muro de madera de altura completa'},
      {img:'tipologias/e-sala.jpg',      cap:'Sala con librero retroiluminado y mármol'},
      {img:'tipologias/e-recamara.jpg',  cap:'Recámara principal con vista al verde'},
      {img:'tipologias/e-recamara2.jpg', cap:'Segunda recámara con aro de luz'},
    ],
    planos:[
      {img:'planos/e-pb.jpg', cap:'Planta baja'},
      {img:'planos/e-pa.jpg', cap:'Planta alta'},
    ],
    kuula:'7MJNw',
  },
};

/* Las 10 residencias, en el orden del corte (de arriba hacia abajo del edificio).
   m² y precio son REALES (de la matriz). 'corte' = imagen del corte con la
   unidad resaltada. 'estatus' es de EJEMPLO para la demo (disponible|apartado|vendido). */
const UNIDADES = [
  { n:'Abeto',  tip:'D', m2:277.30, precio:9286650, corte:'abeto',  estatus:'disponible' },
  { n:'Ciprés', tip:'E', m2:261.15, precio:9241050, corte:'cipres', estatus:'disponible' },
  { n:'Ceiba',  tip:'E', m2:261.15, precio:9241050, corte:'ceiba',  estatus:'disponible' },
  { n:'Cedro',  tip:'D', m2:277.30, precio:9286650, corte:'cedro',  estatus:'apartado'   },
  { n:'Fresno', tip:'C', m2:211.55, precio:9090225, corte:'fresno', estatus:'disponible' },
  { n:'Sauce',  tip:'C', m2:211.55, precio:9090225, corte:'sauce',  estatus:'disponible' },
  { n:'Arce',   tip:'A', m2:313.70, precio:9811250, corte:'arce',   estatus:'disponible' },
  { n:'Amate',  tip:'B', m2:224.30, precio:9257550, corte:'amate',  estatus:'disponible' },
  { n:'Olivo',  tip:'B', m2:210.85, precio:9056800, corte:'olivo',  estatus:'vendido'    },
  { n:'Roble',  tip:'A', m2:300.90, precio:9651250, corte:'roble',  estatus:'apartado'   },
];

/* Preguntas frecuentes de preventa (acordeón en la landing). Respuestas
   alineadas al esquema de PAGO y a los datos reales del desarrollo. */
const FAQ = [
  {
    q:'¿Puedo comprar con crédito hipotecario?',
    a:'Sí. El saldo contra entrega (el 70% restante) puede liquidarse con crédito bancario o cofinanciado. La calculadora de cada tipología te estima la mensualidad. Te acompañamos con el banco de tu preferencia.',
  },
  {
    q:'¿Cómo aparto una residencia?',
    a:'Con $100,000 MXN apartas la unidad que elijas; ese monto se descuenta de tu enganche. Después firmas contrato y pagas el enganche en mensualidades sin intereses durante la obra.',
  },
  {
    q:'¿Qué incluye el precio?',
    a:'Cada residencia entrega con cocina equipada, 2 cajones de estacionamiento cubiertos, cisterna individual, bodega, cuarto de servicio y acabados de autor (nogal, mármol y travertino). Acceso a las amenidades del edificio y al club Lomas del Río.',
  },
  {
    q:'¿Cuándo se entrega?',
    a:'La entrega estimada es en 2027. Comprar hoy en preventa asegura el mejor precio del desarrollo y el esquema de pagos más cómodo durante la obra.',
  },
  {
    q:'¿Por qué conviene comprar en preventa?',
    a:'El precio de preventa es el más bajo que tendrá el desarrollo: conforme avanza la obra, avanza el valor. Además aseguras tu tipología favorita mientras hay disponibilidad — son solo 10 residencias.',
  },
  {
    q:'¿Es una zona segura?',
    a:'Sí. Acceso único controlado, seguridad 24/7 con 5 casetas de vigilancia, circuito cerrado y rondines internos. El club Lomas del Río suma seguridad privada en todo el entorno.',
  },
  {
    q:'¿Aceptan mascotas?',
    a:'Sí, el desarrollo es pet friendly. Además, el club Lomas del Río cuenta con parque para mascotas y amplias áreas verdes.',
  },
];

/* ---------- helpers de formato ---------- */
const MXN  = (n) => '$' + Math.round(n).toLocaleString('es-MX') + ' MXN';
const MXN0 = (n) => '$' + Math.round(n).toLocaleString('es-MX');
const M2   = (n) => Number(n).toLocaleString('es-MX', {minimumFractionDigits:0, maximumFractionDigits:2}) + ' m²';
const EST  = { disponible:'Disponible', apartado:'Apartado', vendido:'Vendido' };
const DOT  = { disponible:'ok', apartado:'hold', vendido:'sold' };

/* cuántas residencias quedan realmente disponibles (para escasez/urgencia) */
function unidadesDisponibles() {
  return UNIDADES.filter(function (u) { return u.estatus === 'disponible'; }).length;
}
/* cuántas unidades de una tipología siguen disponibles (de sus 2 espejeadas) */
function dispoPorTipo(tip) {
  return UNIDADES.filter(function (u) { return u.tip === tip && u.estatus === 'disponible'; }).length;
}

/* enlaces de WhatsApp con mensaje prellenado */
const waLink = (texto) => 'https://wa.me/' + DESARROLLO.wa.numero + '?text=' + encodeURIComponent(texto);

/* cálculo del plan de pagos para un precio y % de enganche dados */
function planDePagos(precio, enganchePct){
  const enganche      = precio * enganchePct;
  const firma         = precio * PAGO.firmaPct;          // 10%
  const aLaFirma      = Math.max(firma - PAGO.apartado, 0);
  const enMensuales   = enganche - firma;                // enganche por encima del 10%
  const mensualidad   = enMensuales / PAGO.mesesObra;
  const contraEntrega = precio - enganche;
  return {
    precio, enganchePct, enganche,
    apartado: PAGO.apartado, aLaFirma,
    enMensuales, mensualidad, meses: PAGO.mesesObra,
    contraEntrega, contraPct: 1 - enganchePct,
  };
}

/* mensualidad estimada de crédito hipotecario (amortización francesa) sobre
   el saldo contra entrega. tasaAnual en decimal (0.115), plazo en años. */
function creditoMensualidad(saldo, tasaAnual, plazoAnios){
  const r = tasaAnual / 12;
  const n = plazoAnios * 12;
  if (r <= 0) return saldo / n;
  return saldo * r / (1 - Math.pow(1 + r, -n));
}
