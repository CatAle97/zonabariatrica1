/* =========================================================
   MEJORAS UX — Zona Bariátrica
   Autocontenido: crea sus propios estilos.
   Se activa con una sola línea antes de </body>:
       <script src="mejoras-ux.js"></script>

   Qué hace:
     · Motor de microanimaciones de entrada reutilizable
       (window.ZBUX.animar), usado por las secciones nuevas
       de la home y por las páginas de herramientas.

   NOTA: aquí vivía el botón flotante verde "Habla con Zoe".
   Se retiró: el contacto queda en el asistente (abajo a la
   izquierda, con la cara de Zoe), en el botón del header y
   en los CTA de cada sección. Tres botones flotantes a la vez
   tapaban demasiado contenido en móvil.

   NO toca el carrito, el checkout, el login ni el catálogo.
   Respeta "prefers-reduced-motion".
   ========================================================= */
(function () {
  'use strict';

  /* Si el usuario pidió menos movimiento, apagamos animaciones. */
  var SIN_MOVIMIENTO = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------
     1. ESTILOS
     Se inyectan una sola vez. Usan las variables del design
     system cuando existen, con respaldo fijo por si el script
     corre en una página que no las define.
     --------------------------------------------------------- */
  var CSS = [
    /* --- Motor de microanimaciones de entrada --- */
    '.zb-rev{opacity:0;transform:translateY(18px);',
    '  transition:opacity .5s cubic-bezier(.16,1,.3,1),transform .5s cubic-bezier(.16,1,.3,1)}',
    '.zb-rev.zb-rev-in{opacity:1;transform:none}',
    '@media (prefers-reduced-motion:reduce){',
    '  .zb-rev,.zb-rev.zb-rev-in{opacity:1!important;transform:none!important;transition:none!important}',
    '}'
  ].join('\n');

  function inyectarEstilos() {
    if (document.getElementById('zb-ux-css')) return;
    var s = document.createElement('style');
    s.id = 'zb-ux-css';
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  /* ---------------------------------------------------------
     2. MOTOR DE MICROANIMACIONES  →  window.ZBUX.animar(sel)
     Da entrada suave a cualquier elemento cuando entra en
     pantalla. Escalonado por grupo, tope de 8 para que la
     última tarjeta no tarde demasiado.
     --------------------------------------------------------- */
  var observador = null;

  function obtenerObservador() {
    if (observador) return observador;
    if (!('IntersectionObserver' in window)) return null;
    observador = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('zb-rev-in');
        observador.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -40px 0px', threshold: 0.05 });
    return observador;
  }

  function animar(selector, pasoMs) {
    var nodos = document.querySelectorAll(selector);
    if (!nodos.length) return;
    var obs = obtenerObservador();
    var paso = typeof pasoMs === 'number' ? pasoMs : 60;

    Array.prototype.forEach.call(nodos, function (el, i) {
      if (el.classList.contains('zb-rev')) return;   // ya enganchado
      el.classList.add('zb-rev');
      el.style.transitionDelay = Math.min(i, 8) * paso + 'ms';
      /* Sin soporte o sin movimiento: se muestra de una vez. */
      if (!obs || SIN_MOVIMIENTO) { el.classList.add('zb-rev-in'); return; }
      obs.observe(el);
    });
  }

  /* ---------------------------------------------------------
     3. EL ASISTENTE NO DEBE TAPAR LOS PANELES
     El botón de Zoe (asistente.js) flota en la esquina con un
     z-index alto, así que se quedaba encima del carrito, de la
     ficha de producto y del selector de sabor, tapando texto.
     Aquí se esconde mientras alguno esté abierto, sin tocar
     asistente.js ni las funciones del carrito.
     --------------------------------------------------------- */
  function ocultarAsistenteConPaneles(intento) {
    var fab = document.getElementById('zb-fab');

    /* asistente.js crea su botón por su cuenta y puede tardar
       un momento. Se reintenta un par de segundos y se abandona
       en silencio si esa página no lleva asistente. */
    if (!fab) {
      intento = (intento || 0) + 1;
      if (intento > 20) return;
      return setTimeout(function () { ocultarAsistenteConPaneles(intento); }, 100);
    }

    var overlays = ['modalOverlay', 'spOverlay', 'cartOverlay']
      .map(function (id) { return document.getElementById(id); })
      .filter(Boolean);
    if (!overlays.length) return;

    var sincronizar = function () {
      var abierto = overlays.some(function (o) { return o.classList.contains('open'); });
      fab.classList.toggle('oculto', abierto);
    };

    sincronizar();
    overlays.forEach(function (o) {
      new MutationObserver(sincronizar)
        .observe(o, { attributes: true, attributeFilter: ['class'] });
    });
  }

  /* ---------------------------------------------------------
     4. BARRA DE COMPRA FIJA EN LAS FICHAS /producto/...
     En celular y tablet (≤900px), cuando el botón "Agregar al
     carrito" sale de la pantalla, aparece abajo una barra con el
     precio y el mismo botón (mismo enlace). Solo se activa si la
     página tiene precio (.pr-precio-hoy) y botón principal
     (.pr-acciones .btn-zb-primario); en el resto no hace nada.
     Mientras se ve, el botón de Zoe sube para no quedar tapado.
     --------------------------------------------------------- */
  var CSS_BARRA = [
    '.zb-barra-compra{display:none}',
    '@media (max-width:900px){',
    '  .zb-barra-compra{display:flex;position:fixed;left:0;right:0;bottom:0;z-index:996;',
    '    align-items:center;gap:12px;background:rgba(255,255,255,.97);border-top:1px solid #E5E7EB;',
    '    padding:10px 16px calc(10px + env(safe-area-inset-bottom,0px));',
    '    transform:translateY(110%);transition:transform .25s ease}',
    '  .zb-barra-compra.visible{transform:none}',
    '  .zb-barra-precio{flex:none;font:700 19px/1.1 var(--font,system-ui,sans-serif);color:#111827}',
    '  .zb-barra-precio small{display:block;font-size:10px;font-weight:500;color:#6B7280;',
    '    text-transform:uppercase;letter-spacing:.06em}',
    '  .zb-barra-compra .btn-zb{flex:1;justify-content:center;min-height:48px;margin:0}',
    '  body.zb-barra-on #zb-fab{bottom:88px!important}',
    '  body.zb-barra-on #zb-saludo,body.zb-barra-on .zb-fab-tip{display:none!important}',
    '  body.zb-barra-on{padding-bottom:76px}',
    '}',
    '@media (prefers-reduced-motion:reduce){.zb-barra-compra{transition:none}}'
  ].join('\n');

  function barraCompraFicha() {
    /* .gp-precio = ficha hecha a mano de Geno ("S/ 180 <small>…</small>") */
    var precio = document.querySelector('.pr-precio-hoy, .gp-precio');
    var boton = document.querySelector('.pr-acciones .btn-zb-primario');
    if (!precio || !boton) return;

    var s = document.createElement('style');
    s.textContent = CSS_BARRA;
    document.head.appendChild(s);

    var barra = document.createElement('div');
    barra.className = 'zb-barra-compra';
    barra.setAttribute('aria-hidden', 'true');
    var p = document.createElement('div');
    p.className = 'zb-barra-precio';
    p.innerHTML = '<small>Precio</small>';
    /* Solo el monto: el primer texto, sin el <small> de la presentación. */
    p.appendChild(document.createTextNode(
      (precio.firstChild && precio.firstChild.nodeType === 3 ? precio.firstChild.textContent : precio.textContent).trim()));
    var copia = boton.cloneNode(true);
    copia.removeAttribute('id');
    copia.setAttribute('tabindex', '-1');
    barra.appendChild(p);
    barra.appendChild(copia);
    document.body.appendChild(barra);

    /* Visible solo cuando el botón original ya quedó ARRIBA
       (el cliente bajó a leer), no antes de llegar a él. */
    var pendiente = false;
    function revisar() {
      pendiente = false;
      var mostrar = boton.getBoundingClientRect().bottom < 0;
      barra.classList.toggle('visible', mostrar);
      document.body.classList.toggle('zb-barra-on', mostrar);
    }
    function alMover() {
      if (pendiente) return;
      pendiente = true;
      requestAnimationFrame(revisar);
    }
    window.addEventListener('scroll', alMover, { passive: true });
    window.addEventListener('resize', alMover, { passive: true });
    revisar();
  }

  /* ---------------------------------------------------------
     4B. GORRO NAVIDEÑO sobre la Z del logo (12-12-2026)
     Solo en el logo del header. Se apaga solo después del
     31-12-2026. Para otro año: cambiar GORRO_HASTA.
     Medidas en proporción al ancho del logo:
       x, y = esquina del gorro · w = ancho del gorro
     --------------------------------------------------------- */
  var GORRO_HASTA = new Date(2027, 0, 1);

  function gorroNavidad() {
    if (new Date() >= GORRO_HASTA) return;
    var logo = document.querySelector('header .logo');
    if (!logo) return;
    var imgs = [].slice.call(logo.querySelectorAll('img'));
    if (!imgs.length) return;

    var gorro = document.createElement('img');
    gorro.src = '/img/gorro-navidad.png';
    gorro.alt = '';
    gorro.setAttribute('aria-hidden', 'true');
    gorro.style.cssText = 'position:absolute;height:auto;max-width:none;margin:0;' +
      'pointer-events:none;transform:rotate(10deg);display:none';
    if (getComputedStyle(logo).position === 'static') logo.style.position = 'relative';
    logo.appendChild(gorro);

    function ubicar() {
      /* El logo cambia según la pantalla: se usa el que esté visible. */
      var base = imgs.filter(function (i) { return i.offsetWidth > 0; })[0];
      if (!base) { gorro.style.display = 'none'; return; }
      var horizontal = /logo-zb-h/.test(base.src);
      var m = horizontal ? { x: -0.045, y: -0.105, w: 0.25 }
                         : { x: 0.10, y: -0.02, w: 0.48 };
      var an = base.offsetWidth;
      gorro.style.width = (an * m.w) + 'px';
      gorro.style.left = (base.offsetLeft + an * m.x) + 'px';
      gorro.style.top = (base.offsetTop + an * m.y) + 'px';
      gorro.style.display = 'block';
    }
    ubicar();
    window.addEventListener('resize', ubicar, { passive: true });
    window.addEventListener('load', ubicar);
    if (window.ResizeObserver) {
      var ro = new ResizeObserver(ubicar);
      imgs.forEach(function (i) { ro.observe(i); });
    }
  }

  /* ---------------------------------------------------------
     4C. GUIRNALDA NAVIDEÑA arriba del todo (17-12-2026)
     Solo en la página principal (la que tiene .zb-inicio).
     Ocupa el lugar de la franja azul oscura (.topbar), que se
     oculta mientras dure la guirnalda, de lado a lado. Al
     bajar se desvanece y se va con la página; vuelve al subir
     hasta arriba.
     Se arma con 2 piezas: el centro (con el moño) y un tramo
     de ramas que se repite hacia los lados según el ancho de
     la pantalla. Las luces parpadean suave encima.
     Se apaga sola después del 31-12-2026: cambiar GUIRNALDA_HASTA.
     --------------------------------------------------------- */
  var GUIRNALDA_HASTA = new Date(2027, 0, 1);
  /* Proporciones de las piezas (ancho / alto) y del borde
     difuminado con que se superponen. */
  var G_CENTRO = 1038 / 192, G_TRAMO = 797 / 192, G_SOLAPE = 40 / 192;
  /* Luces: [x %, y %] dentro de cada pieza. */
  var LUCES_CENTRO = [[160,78],[161,218],[372,180],[496,126],[503,262],[684,170],
    [803,134],[797,263],[1201,132],[1299,182],[1511,127],[1542,267],[1636,186],
    [1890,227],[1898,87]].map(function (p) { return [p[0] / 20, p[1] / 3.7]; });
  var LUCES_TRAMO = [[104,182],[316,127],[347,267],[441,186],[695,227],[703,87],
    [865,78],[866,218],[1077,180],[1201,126],[1208,262],[1389,170]]
    .map(function (p) { return [p[0] / 15.35, p[1] / 3.7]; });

  var CSS_GUIRNALDA = [
    ':root{--zbg-h:92px}',
    '@media (max-width:1024px){:root{--zbg-h:72px}}',
    '@media (max-width:640px){:root{--zbg-h:50px}}',
    '.zbg{position:relative;height:var(--zbg-h);overflow:hidden;pointer-events:none}',
    '.topbar{display:none!important}',
    '.zbg-fila{position:absolute;top:0;left:50%;transform:translateX(-50%);',
    '  display:flex;height:100%}',
    '.zbg-pieza{position:relative;flex:none;height:100%;',
    '  background:no-repeat 0 0/100% 100%}',
    '.zbg-pieza+.zbg-pieza{margin-left:calc(var(--zbg-h) * -' + G_SOLAPE.toFixed(4) + ')}',
    '.zbg-centro{width:calc(var(--zbg-h) * ' + G_CENTRO.toFixed(4) + ');',
    '  background-image:url(/img/guirnalda-centro.webp)}',
    '.zbg-tramo{width:calc(var(--zbg-h) * ' + G_TRAMO.toFixed(4) + ');',
    '  background-image:url(/img/guirnalda-tramo.webp)}',
    '.zbg-luz{position:absolute;width:calc(var(--zbg-h) * .32);aspect-ratio:1;',
    '  transform:translate(-50%,-50%);border-radius:50%;mix-blend-mode:screen;',
    '  background:radial-gradient(circle,rgba(255,244,190,.95) 0,rgba(255,206,90,.55) 32%,rgba(255,190,60,0) 70%);',
    '  opacity:.3;animation:zbgBrillo 2.8s ease-in-out infinite alternate}',
    '.zbg-luz:nth-child(2n){animation-delay:-1.4s}',
    '.zbg-luz:nth-child(3n){animation-duration:3.4s}',
    '@keyframes zbgBrillo{from{opacity:.2}to{opacity:.95}}',
    '@media (prefers-reduced-motion:reduce){.zbg-luz{animation:none;opacity:.6}}'
  ].join('\n');

  function guirnaldaNavidad() {
    if (new Date() >= GUIRNALDA_HASTA) return;
    if (!document.querySelector('.zb-inicio')) return;
    /* Hay otro <header> antes (el del checkout): se usa el que
       tiene .header-inner. */
    var interior = document.querySelector('header > .header-inner');
    var header = interior && interior.parentElement;
    if (!header || document.querySelector('.zbg')) return;
    var antes = document.querySelector('.topbar') || header;

    var st = document.createElement('style');
    st.id = 'zb-guirnalda-css';
    st.textContent = CSS_GUIRNALDA;
    document.head.appendChild(st);

    function pieza(clase, luces) {
      var p = document.createElement('span');
      p.className = 'zbg-pieza ' + clase;
      luces.forEach(function (l) {
        var luz = document.createElement('span');
        luz.className = 'zbg-luz';
        luz.style.left = l[0] + '%';
        luz.style.top = l[1] + '%';
        p.appendChild(luz);
      });
      return p;
    }

    var caja = document.createElement('div');
    caja.className = 'zbg';
    caja.setAttribute('aria-hidden', 'true');
    var fila = document.createElement('div');
    fila.className = 'zbg-fila';
    caja.appendChild(fila);
    antes.parentNode.insertBefore(caja, antes);

    /* Cuántos tramos hacen falta a cada lado del moño para
       cubrir la pantalla. Solo se rehace si cambia el número. */
    var tramosActuales = -1;
    function armar() {
      var h = caja.offsetHeight || 92;
      var paso = h * (G_TRAMO - G_SOLAPE);
      var lado = (window.innerWidth - h * G_CENTRO) / 2;
      var n = Math.max(1, Math.ceil(lado / paso) + 1);
      if (n === tramosActuales) return;
      tramosActuales = n;
      fila.innerHTML = '';
      for (var i = 0; i < n; i++) fila.appendChild(pieza('zbg-tramo', LUCES_TRAMO));
      fila.appendChild(pieza('zbg-centro', LUCES_CENTRO));
      for (var j = 0; j < n; j++) fila.appendChild(pieza('zbg-tramo', LUCES_TRAMO));
    }
    armar();
    window.addEventListener('resize', armar, { passive: true });

    /* Se desvanece mientras se baja: a la altura de la propia
       guirnalda ya es invisible. */
    var pendiente = false;
    function desvanecer() {
      pendiente = false;
      var h = caja.offsetHeight || 1;
      var o = Math.max(0, Math.min(1, 1 - window.scrollY / h));
      caja.style.opacity = o.toFixed(2);
    }
    window.addEventListener('scroll', function () {
      if (!pendiente) { pendiente = true; requestAnimationFrame(desvanecer); }
    }, { passive: true });
    desvanecer();
  }

  /* ---------------------------------------------------------
     4D. MENÚ QUE SE ESCONDE AL BAJAR (17-12-2026)
     Solo en la página principal. Al bajar, el header se sube
     y deja toda la pantalla a los productos; apenas el cliente
     sube un poco, vuelve (con el carrito y el buscador).
     No se esconde si: está arriba del todo, el cliente está
     escribiendo en el buscador, tiene el mouse encima o hay un
     menú/panel abierto.
     --------------------------------------------------------- */
  function menuSeEsconde() {
    if (!document.querySelector('.zb-inicio')) return;
    var interior = document.querySelector('header > .header-inner');
    var header = interior && interior.parentElement;
    if (!header) return;

    var st = document.createElement('style');
    st.id = 'zb-menu-esconde-css';
    st.textContent =
      'header.zbmenu{transition:transform .35s cubic-bezier(.4,0,.2,1),' +
      'box-shadow var(--t-slow,.3s),background var(--t-slow,.3s),border-color var(--t-slow,.3s)}' +
      'header.zbmenu.zbmenu-oculto{transform:translateY(-100%);box-shadow:none}' +
      '@media (prefers-reduced-motion:reduce){header.zbmenu{transition:none}}';
    document.head.appendChild(st);
    header.classList.add('zbmenu');

    var ultimoY = window.scrollY, pendiente = false;
    function puedeEsconderse() {
      return !header.matches(':focus-within') &&
        !header.matches(':hover') &&
        !header.classList.contains('buscando') &&
        !document.querySelector('.overlay.open');
    }
    function revisar() {
      pendiente = false;
      var y = window.scrollY, d = y - ultimoY;
      var arriba = header.offsetHeight + 120;
      if (y < arriba) header.classList.remove('zbmenu-oculto');
      else if (d > 6 && puedeEsconderse()) header.classList.add('zbmenu-oculto');
      else if (d < -6) header.classList.remove('zbmenu-oculto');
      if (Math.abs(d) > 6 || y < arriba) ultimoY = y;
    }
    window.addEventListener('scroll', function () {
      if (!pendiente) { pendiente = true; requestAnimationFrame(revisar); }
    }, { passive: true });
    /* Si el cliente toca el buscador o el menú, el header vuelve. */
    header.addEventListener('focusin', function () {
      header.classList.remove('zbmenu-oculto');
    });
  }

  /* ---------------------------------------------------------
     5. ARRANQUE
     --------------------------------------------------------- */
  function iniciar() {
    inyectarEstilos();
    barraCompraFicha();
    gorroNavidad();
    guirnaldaNavidad();
    menuSeEsconde();
    /* asistente.js crea su botón al cargar; se espera un tic
       para que exista antes de engancharlo. */
    setTimeout(ocultarAsistenteConPaneles, 0);

    /* Secciones nuevas de esta fase. Si no existen en la página,
       animar() simplemente no hace nada. */
    animar('.hero-intro-inner > *', 70);   // eyebrow, título, texto, CTAs
    animar('.testi-header', 0);            // título de sección
    animar('.testi-card', 60);
    animar('.faq-header', 0);              // título de sección
    animar('.faq-item', 45);
    /* Comodín: cualquier bloque futuro al que se le ponga esta clase
       entra animado sin tocar código. */
    animar('.zb-anim-sec', 0);
  }

  /* window.ZBUX: por si más adelante se quiere animar algo nuevo
     sin volver a escribir un IntersectionObserver. */
  window.ZBUX = { animar: animar };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciar);
  } else {
    iniciar();
  }
})();
