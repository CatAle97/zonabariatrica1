/* =========================================================
   AGENCIAS SHALOM EN EL CHECKOUT (01-12-2026)
   En provincia el cliente elige Provincia → Agencia de una lista,
   en vez de escribir la dirección de la agencia a mano.
   Al elegirla se llenan solos los campos de siempre (provincia,
   distrito y dirección), así el pedido llega al CRM igual que antes.
   Si su agencia no aparece, puede escribirla a mano.

   Lista: /shalom-agencias.json, bajada de shalom.com.pe/agencias.
   Se actualiza a mano cada 2-3 meses (no se consulta a Shalom
   en cada compra). Se carga solo cuando el cliente elige provincia.
   Lo usan index.html (tienda) y pedido.html (link de compra).
   ========================================================= */
(function () {
  var datos = null, cargando = null;

  function cargar() {
    if (datos) return Promise.resolve(datos);
    if (!cargando) {
      cargando = fetch('/shalom-agencias.json')
        .then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.json(); })
        .then(function (d) { datos = d.agencias; return datos; });
    }
    return cargando;
  }
  /* "Áncash" y "ANCASH" valen lo mismo; "Lima (provincias)" = Lima */
  function norm(s) {
    return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/\(provincias\)/i, '').trim().toUpperCase();
  }
  function esc(s) {
    return String(s || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  }
  function corto(t, n) { t = String(t || ''); return t.length > n ? t.slice(0, n - 1) + '…' : t; }

  if (!document.getElementById('zbAgEstilos')) {
    var st = document.createElement('style');
    st.id = 'zbAgEstilos';
    st.textContent =
      '.zb-ag-lista .zb-ag-manual{display:none!important}' +
      '.zb-ag-modo-manual .zb-ag-sel{display:none!important}' +
      '.zb-ag-ficha{margin-top:8px;padding:10px 12px;border-radius:10px;background:#F0F6FF;border:1px solid #CFE0FF;font-size:13px;line-height:1.45;color:#1f2937}' +
      '.zb-ag-ficha:empty{display:none}' +
      '.zb-ag-cambiar{background:none;border:none;padding:0;margin-top:8px;color:#0F52FF;font-size:13px;text-decoration:underline;cursor:pointer;font-family:inherit}';
    document.head.appendChild(st);
  }

  /* cfg: raiz (contenedor del formulario), zona (name de los radios),
     dep, prov, dist, dir (ids de los campos de siempre),
     manuales (elementos que se esconden mientras se usa la lista),
     claseLabel, claseInput. */
  function montar(cfg) {
    var $ = function (id) { return document.getElementById(id); };
    var raiz = cfg.raiz, dep = $(cfg.dep);
    if (!raiz || !dep) return;
    var modoLista = true;
    (cfg.manuales || []).forEach(function (el) { if (el) el.classList.add('zb-ag-manual'); });

    var caja = document.createElement('div');
    caja.className = 'zb-ag';
    caja.innerHTML =
      '<div class="zb-ag-sel">' +
        '<label for="zbAgProv" class="' + cfg.claseLabel + '" style="margin-top:10px">Provincia *</label>' +
        '<select id="zbAgProv" class="' + cfg.claseInput + '"><option value="">Primero elige tu departamento</option></select>' +
        '<label for="zbAgAgencia" class="' + cfg.claseLabel + '" style="margin-top:10px">Agencia Shalom donde recogerás *</label>' +
        '<select id="zbAgAgencia" class="' + cfg.claseInput + '"><option value="">Primero elige tu provincia</option></select>' +
        '<div class="zb-ag-ficha" id="zbAgFicha"></div>' +
      '</div>' +
      '<button type="button" class="zb-ag-cambiar" id="zbAgCambiar">¿No encuentras tu agencia? Escríbela a mano</button>';
    dep.insertAdjacentElement('afterend', caja);
    var selProv = $('zbAgProv'), selAg = $('zbAgAgencia'), ficha = $('zbAgFicha'), btn = $('zbAgCambiar');

    function esProvincia() {
      var r = document.querySelector('input[name="' + cfg.zona + '"]:checked');
      return !!r && r.value === 'provincia';
    }
    function sincronizar() {
      raiz.classList.toggle('zb-ag-lista', modoLista && esProvincia());
      raiz.classList.toggle('zb-ag-modo-manual', !modoLista);
      btn.textContent = modoLista ? '¿No encuentras tu agencia? Escríbela a mano' : '← Elegir mi agencia de la lista';
    }
    function avisar(el) { el.dispatchEvent(new Event('input', { bubbles: true })); }
    function poner(id, v) { var el = $(id); if (el) { el.value = v; avisar(el); } }
    function limpiarCampos() { poner(cfg.prov, ''); poner(cfg.dist, ''); poner(cfg.dir, ''); ficha.innerHTML = ''; }
    function delDep() {
      var d = norm(dep.value);
      return (datos || []).filter(function (a) {
        /* "Lima (provincias)": Lima ciudad va por delivery, no por Shalom */
        return norm(a[0]) === d && !(d === 'LIMA' && norm(a[1]) === 'LIMA');
      });
    }
    function llenarProvincias() {
      selAg.innerHTML = '<option value="">Primero elige tu provincia</option>';
      if (!dep.value) { selProv.innerHTML = '<option value="">Primero elige tu departamento</option>'; return; }
      var provs = [];
      delDep().forEach(function (a) { if (provs.indexOf(a[1]) < 0) provs.push(a[1]); });
      provs.sort(function (a, b) { return a.localeCompare(b, 'es'); });
      selProv.innerHTML = '<option value="">Elige tu provincia</option>' +
        provs.map(function (p) { return '<option value="' + esc(p) + '">' + esc(p) + '</option>'; }).join('');
      if (provs.length === 1) { selProv.value = provs[0]; llenarAgencias(); }
    }
    function llenarAgencias() {
      var lista = delDep().filter(function (a) { return a[1] === selProv.value; });
      if (!selProv.value) { selAg.innerHTML = '<option value="">Primero elige tu provincia</option>'; return; }
      /* Agrupadas por distrito para que sea fácil encontrar la suya */
      var grupos = {};
      lista.forEach(function (a) { (grupos[a[2]] = grupos[a[2]] || []).push(a); });
      selAg.innerHTML = '<option value="">Elige tu agencia (' + lista.length + ')</option>' +
        Object.keys(grupos).sort(function (a, b) { return a.localeCompare(b, 'es'); }).map(function (d) {
          return '<optgroup label="' + esc(d) + '">' + grupos[d].map(function (a) {
            return '<option value="' + datos.indexOf(a) + '">' + esc(a[3]) + ' — ' + esc(corto(a[4], 48)) + '</option>';
          }).join('') + '</optgroup>';
        }).join('');
    }
    function elegirAgencia() {
      var a = datos && datos[Number(selAg.value)];
      if (!selAg.value || !a) { limpiarCampos(); return; }
      poner(cfg.prov, a[1]);
      poner(cfg.dist, a[2]);
      /* Corta la referencia larga: el cobro guarda máx. 250 letras y al final va " · Ubicación: ..." que lee el CRM */
      poner(cfg.dir, 'Agencia Shalom ' + a[3] + ' — ' + corto(a[4], 130));
      ficha.innerHTML = '<strong>Shalom ' + esc(a[3]) + '</strong><br>' + esc(a[4]) +
        '<br><span style="color:#6b7280">' + esc(a[5]) + (a[6] ? ' · ' + esc(a[6]) : ' · Domingos cerrado') + '</span>';
    }
    function aManual(conError) {
      modoLista = false;
      sincronizar();
      if (conError) btn.style.display = 'none';
    }

    dep.addEventListener('change', function () {
      if (!modoLista) return;
      limpiarCampos();
      cargar().then(llenarProvincias).catch(function () { aManual(true); });
    });
    selProv.addEventListener('change', function () { limpiarCampos(); llenarAgencias(); });
    selAg.addEventListener('change', elegirAgencia);
    btn.addEventListener('click', function () {
      modoLista = !modoLista;
      limpiarCampos();
      selProv.value = ''; selAg.value = '';
      if (modoLista) cargar().then(llenarProvincias).catch(function () { aManual(true); });
      sincronizar();
    });
    document.addEventListener('change', function (e) {
      if (e.target && e.target.name === cfg.zona) {
        sincronizar();
        if (esProvincia() && modoLista) cargar().then(function () { if (dep.value && !selProv.value) llenarProvincias(); }).catch(function () { aManual(true); });
      }
    });
    sincronizar();

    /* Para la validación del formulario: qué falta elegir de la lista */
    api.falta = function () {
      if (!modoLista || !esProvincia() || !dep.value) return null;
      if (!selProv.value) return { id: 'zbAgProv', msg: 'Elige tu provincia.' };
      if (!selAg.value) return { id: 'zbAgAgencia', msg: 'Elige la agencia Shalom donde recogerás tu pedido.' };
      return null;
    };
  }

  var api = { montar: montar, falta: function () { return null; } };
  window.ZBAgencias = api;
})();
