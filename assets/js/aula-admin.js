/* AEDIF · Aula — panel de administración */
(function () {
  'use strict';
  var raiz = document.getElementById('panel');
  if (!raiz) return;
  var D = null;              // datos del panel
  var pestana = 'solicitudes';
  var cursoSel = null;       // id del curso abierto en el editor
  var leccionEdit = null;    // lección en edición
  var leccionBorrador = null; // lo escrito en el formulario de lección (sobrevive a los repintados)
  var aporteEdit = null;     // aporte en edición
  var subidas = [];          // videos subiéndose a R2
  var filtros = { sol: 'pendiente', solTxt: '', accCurso: '', accEstado: 'activo', accTxt: '' };

  function h(tag, attrs) {
    var el = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      var v = attrs[k];
      if (v == null || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k === 'text') el.textContent = v;
      else if (k.slice(0, 2) === 'on') el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? '' : v);
    }
    for (var i = 2; i < arguments.length; i++) add(el, arguments[i]);
    return el;
  }
  function add(el, c) {
    if (c == null || c === false) return;
    if (Array.isArray(c)) { c.forEach(function (x) { add(el, x); }); return; }
    el.appendChild(typeof c === 'string' || typeof c === 'number' ? document.createTextNode(String(c)) : c);
  }
  function api(ruta, datos) {
    var op = { credentials: 'same-origin', headers: { Accept: 'application/json' } };
    if (datos !== undefined) { op.method = 'POST'; op.headers['Content-Type'] = 'application/json'; op.body = JSON.stringify(datos); }
    return fetch('/api/' + ruta, op).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (!r.ok) { var e = new Error(j.error || 'No se pudo completar la acción.'); e.status = r.status; throw e; }
        return j;
      });
    }, function () { throw new Error('Sin conexión con el aula.'); });
  }
  function fecha(s) {
    if (!s) return '—';
    try { return new Date(s).toLocaleString('es-PE', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }); } catch (e) { return s; }
  }
  function dinero(p, m) {
    p = Number(p) || 0;
    if (!p) return 'Gratis';
    try { return new Intl.NumberFormat('es-PE', { style: 'currency', currency: m || 'PEN' }).format(p); } catch (e) { return String(p); }
  }
  var toastT = null;
  function toast(txt, error) {
    var t = document.getElementById('panel-toast');
    if (!t) { t = h('div', { id: 'panel-toast', class: 'panel-toast', role: 'status', 'aria-live': 'polite' }); document.body.appendChild(t); }
    t.textContent = txt; t.className = 'panel-toast on' + (error ? ' error' : '');
    clearTimeout(toastT); toastT = setTimeout(function () { t.className = 'panel-toast'; }, 3800);
  }
  // Botón de dos pasos para acciones destructivas (sin ventanas emergentes del navegador)
  function botonConfirmar(txt, txtConf, accion, cls) {
    var b = h('button', { type: 'button', class: 'btn btn-sec panel-mini ' + (cls || '') }, txt);
    var armado = false, t = null;
    b.addEventListener('click', function () {
      if (!armado) { armado = true; b.textContent = txtConf; b.classList.add('peligro'); t = setTimeout(function () { armado = false; b.textContent = txt; b.classList.remove('peligro'); }, 4000); return; }
      clearTimeout(t); b.disabled = true; accion(b);
    });
    return b;
  }
  function ejecutar(ruta, datos, ok) {
    return api(ruta, datos).then(function (r) { return cargar().then(function () { if (ok) toast(ok); return r; }); }, function (e) { toast(e.message, true); throw e; });
  }
  function nombreCurso(id) { var c = (D.cursos || []).find(function (x) { return x.id === id; }); return c ? c.titulo : id; }
  function idYoutube(v) {
    v = String(v || '').trim();
    if (/^[A-Za-z0-9_-]{11}$/.test(v)) return v;
    var m = v.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/|v\/))([A-Za-z0-9_-]{11})/);
    return m ? m[1] : null;
  }
  function peso(n) {
    n = Number(n) || 0;
    return n >= 1e9 ? (n / 1e9).toFixed(2).replace('.', ',') + ' GB' : Math.max(n > 0 ? 1 : 0, Math.round(n / 1e6)) + ' MB';
  }
  function durTxt(seg) {
    seg = Math.round(seg || 0);
    if (!seg) return '';
    var hh = Math.floor(seg / 3600), mm = Math.floor(seg % 3600 / 60), ss = seg % 60;
    return (hh ? hh + ':' + String(mm).padStart(2, '0') : mm) + ':' + String(ss).padStart(2, '0');
  }
  function espera(ms) { return new Promise(function (ok) { setTimeout(ok, ms); }); }
  function copiar(txt) {
    var listo = function () { toast('Enlace copiado: ' + txt); };
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(txt).then(listo, function () { copiarViejo(txt); listo(); });
    copiarViejo(txt); listo();
  }
  function copiarViejo(txt) {
    var t = h('textarea', { style: 'position:fixed;left:-9999px', 'aria-hidden': 'true' }); t.value = txt; document.body.appendChild(t); t.select();
    try { document.execCommand('copy'); } catch (e) { /* sin portapapeles */ }
    t.remove();
  }
  function svgIco(path) {
    var x = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    x.setAttribute('viewBox', '0 0 24 24'); x.setAttribute('aria-hidden', 'true'); x.innerHTML = path; return x;
  }

  // ---------- subida de videos a R2 (por partes, con avance y reintentos) ----------
  function duracionDe(file) {
    return new Promise(function (ok) {
      var url, t;
      try {
        url = URL.createObjectURL(file);
        var v = document.createElement('video');
        var fin = function (d) { clearTimeout(t); try { URL.revokeObjectURL(url); } catch (e) { /* nada */ } ok(durTxt(d)); };
        t = setTimeout(function () { fin(0); }, 8000);
        v.preload = 'metadata'; v.muted = true;
        v.onloadedmetadata = function () { fin(isFinite(v.duration) ? v.duration : 0); };
        v.onerror = function () { fin(0); };
        v.src = url;
      } catch (e) { ok(''); }
    });
  }
  function activas() { return subidas.filter(function (s) { return s.estado !== 'listo' && s.estado !== 'error'; }); }
  function actualizar(s) {
    if (!s.ui) return;
    var hecho = Math.min(s.bytes, s.cargado + (s.parcial || 0));
    var pct = s.bytes ? hecho / s.bytes * 100 : 0;
    s.ui.barra.style.width = pct.toFixed(1) + '%';
    s.ui.barra.parentNode.setAttribute('aria-valuenow', String(Math.floor(pct)));
    s.ui.txt.textContent = s.estado === 'iniciando' ? 'Preparando…' : s.estado === 'cerrando' ? 'Terminando…' : Math.floor(pct) + ' % · ' + peso(hecho) + ' de ' + peso(s.bytes);
  }
  function filaSubida(s) {
    var barra = h('span');
    var txt = h('small', { class: 'mono' });
    s.ui = { barra: barra, txt: txt };
    var fila = h('div', { class: 'panel-subida' },
      h('div', { class: 'panel-subida-t' }, h('b', null, s.nombre), txt),
      h('div', { class: 'panel-uso panel-uso-s', role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-valuenow': '0', 'aria-label': 'Avance de ' + s.nombre }, barra),
      h('button', { type: 'button', class: 'btn btn-sec panel-mini', onclick: function () { s.abortado = true; if (s.xhr) s.xhr.abort(); } }, 'Cancelar'));
    actualizar(s);
    return fila;
  }
  function enviarParte(s, clave, n, blob) {
    return new Promise(function (ok, mal) {
      var x = new XMLHttpRequest(); s.xhr = x;
      x.open('PUT', '/api/admin/video/parte?clave=' + encodeURIComponent(clave) + '&n=' + n);
      x.setRequestHeader('Content-Type', 'application/octet-stream');
      x.upload.onprogress = function (e) { s.parcial = e.loaded; actualizar(s); };
      x.onload = function () {
        var j = {}; try { j = JSON.parse(x.responseText); } catch (e) { /* sin cuerpo */ }
        if (x.status >= 200 && x.status < 300 && j.parte) { s.parcial = 0; ok(j.parte); }
        else { var er = new Error(j.error || 'Falló la subida de una parte del video.'); er.status = x.status; mal(er); }
      };
      x.onerror = function () { mal(new Error('Se cortó la conexión durante la subida.')); };
      x.onabort = function () { mal(new Error('cancelado')); };
      x.send(blob);
    });
  }
  function subirVideo(file, alTerminar) {
    if (!file) return;
    if (!/\.(mp4|m4v|webm)$/i.test(file.name) && !/^video\/(mp4|webm)$/.test(file.type)) { toast('Sube el video en MP4 (el formato que deja el compresor).', true); return; }
    var s = { nombre: file.name, bytes: file.size, cargado: 0, parcial: 0, estado: 'iniciando' };
    subidas.push(s); pintar();
    duracionDe(file).then(function (dur) {
      s.duracion = dur;
      return api('admin/video/iniciar', { nombre: file.name, bytes: file.size, tipo: file.type, duracion: dur });
    }).then(function (r) {
      s.clave = r.clave; s.estado = 'subiendo'; actualizar(s);
      var tam = r.parte, total = Math.max(1, Math.ceil(file.size / tam)), partes = [];
      function parte(n, intento) {
        if (s.abortado) return Promise.reject(new Error('cancelado'));
        var blob = file.slice((n - 1) * tam, Math.min(n * tam, file.size));
        return enviarParte(s, r.clave, n, blob).then(function (pp) {
          partes.push(pp); s.cargado = Math.min(file.size, n * tam); actualizar(s);
          if (n < total) return parte(n + 1, 0);
        }, function (e) {
          if (s.abortado || (e.status && e.status < 500 && e.status !== 429) || intento >= 3) throw e;
          s.parcial = 0; actualizar(s);
          return espera(1500 * (intento + 1)).then(function () { return parte(n, intento + 1); });
        });
      }
      return parte(1, 0).then(function () { s.estado = 'cerrando'; actualizar(s); return api('admin/video/completar', { clave: r.clave, partes: partes }); });
    }).then(function (r) {
      s.estado = 'listo';
      subidas = subidas.filter(function (x) { return x !== s; });
      return cargar().then(function () { toast('Video listo: ' + s.nombre + ' (' + peso(r.bytes) + ')'); if (alTerminar) alTerminar(r.clave, s.duracion); });
    }, function (e) {
      s.estado = 'error';
      subidas = subidas.filter(function (x) { return x !== s; });
      if (s.clave) api('admin/video/cancelar', { clave: s.clave }).catch(function () { /* se borra sola a los 7 días */ });
      toast(s.abortado ? 'Subida cancelada: ' + s.nombre : (e.message || 'No se pudo subir el video.'), !s.abortado);
      cargar().catch(function () { pintar(); });
    });
  }
  window.addEventListener('beforeunload', function (e) { if (activas().length) { e.preventDefault(); e.returnValue = ''; } });

  function chips(opciones, actual, alElegir, etiqueta) {
    return h('div', { class: 'panel-chips', role: 'group', 'aria-label': etiqueta }, opciones.map(function (o) {
      return h('button', { type: 'button', class: 'panel-chip', 'aria-pressed': o[0] === actual ? 'true' : 'false', onclick: function () { alElegir(o[0]); } }, o[1], o[2] != null ? h('em', null, String(o[2])) : null);
    }));
  }

  // ---------- acceso ----------
  function sinPermiso(yo, config) {
    var r = encodeURIComponent('');
    var btns = [];
    if (config.google) btns.push(h('a', { class: 'aula-proveedor', href: '/api/auth/google?r=' + r }, 'Continuar con Google'));
    if (config.microsoft) btns.push(h('a', { class: 'aula-proveedor', href: '/api/auth/microsoft?r=' + r }, 'Continuar con Microsoft'));
    var msj = yo && yo.usuario ? 'La cuenta ' + yo.usuario.email + ' no figura como administradora. Agrega ese correo en la variable ADMIN_EMAILS de Cloudflare.' : 'Entra con la cuenta que registraste como administradora.';
    raiz.textContent = '';
    add(raiz, h('div', { class: 'card aula-acceso panel-login' }, h('p', { class: 'kicker' }, 'Panel del aula'), h('h1', { class: 'aula-h1' }, 'Administración'), h('p', { class: 'lead' }, msj),
      config.listo === false ? h('p', { class: 'aula-aviso error' }, 'Faltan datos de configuración en Cloudflare: la base de datos D1 (enlazada como DB) o SESSION_SECRET.') : null,
      yo && yo.usuario ? h('a', { class: 'btn btn-sec', href: '../' }, 'Ir al aula') : h('div', { class: 'aula-proveedores' }, btns.length ? btns : h('p', null, 'Aún no hay métodos de acceso configurados.'))));
  }

  // ---------- secciones ----------
  function vistaSolicitudes() {
    var lista = D.solicitudes || [];
    var cuenta = { pendiente: 0, aprobada: 0, rechazada: 0 };
    lista.forEach(function (s) { cuenta[s.estado] = (cuenta[s.estado] || 0) + 1; });
    var txt = filtros.solTxt.toLowerCase();
    var vis = lista.filter(function (s) {
      return (filtros.sol === 'todas' || s.estado === filtros.sol) &&
        (!txt || [s.email, s.nombre, s.operacion, nombreCurso(s.curso_id)].join(' ').toLowerCase().indexOf(txt) >= 0);
    });
    var buscar = h('input', { type: 'search', class: 'panel-buscar', placeholder: 'Buscar por alumno, curso u operación', value: filtros.solTxt, 'aria-label': 'Buscar solicitudes' });
    buscar.addEventListener('input', function () { filtros.solTxt = buscar.value; var p = buscar.selectionStart; pintar(); var b = raiz.querySelector('.panel-buscar'); if (b) { b.focus(); b.setSelectionRange(p, p); } });
    return h('section', { class: 'panel-sec' },
      h('div', { class: 'panel-cab' }, h('div', null, h('h2', null, 'Pagos por revisar'), h('p', null, 'Compara el número de operación con tu Yape, Plin o banco. Al aprobar, el curso se abre de inmediato para el alumno.')),
        buscar),
      chips([['pendiente', 'Pendientes', cuenta.pendiente], ['aprobada', 'Aprobadas', cuenta.aprobada], ['rechazada', 'Rechazadas', cuenta.rechazada], ['todas', 'Todas', lista.length]], filtros.sol, function (v) { filtros.sol = v; pintar(); }, 'Filtrar por estado'),
      vis.length ? h('div', { class: 'panel-sols' }, vis.map(filaSolicitud)) : h('p', { class: 'panel-vacio' }, filtros.sol === 'pendiente' ? 'No hay pagos pendientes.' : 'No hay solicitudes con ese filtro.'));
  }
  function filaSolicitud(s) {
    var nota = h('input', { type: 'text', class: 'panel-nota', maxlength: '300', placeholder: 'Nota para el alumno (opcional)', 'aria-label': 'Nota para el alumno' });
    var acciones = s.estado === 'pendiente' ? h('div', { class: 'panel-sol-acc' }, nota,
      h('button', { type: 'button', class: 'btn btn-pri panel-mini', onclick: function (e) { e.currentTarget.disabled = true; ejecutar('admin/solicitud', { id: s.id, accion: 'aprobar', nota: nota.value }, 'Acceso aprobado para ' + s.email).catch(function () {}); } }, 'Aprobar'),
      botonConfirmar('Rechazar', '¿Rechazar?', function () { ejecutar('admin/solicitud', { id: s.id, accion: 'rechazar', nota: nota.value }, 'Solicitud rechazada').catch(function () {}); }))
      : h('p', { class: 'panel-sol-res' }, (s.estado === 'aprobada' ? 'Aprobada ' : 'Rechazada ') + fecha(s.resuelto) + (s.nota_admin ? ' · ' + s.nota_admin : ''));
    return h('article', { class: 'card panel-sol est-' + s.estado },
      h('div', { class: 'panel-sol-cab' }, h('span', { class: 'chip est' }, s.estado), h('small', null, fecha(s.creado))),
      h('h3', null, s.nombre || s.email), h('p', { class: 'panel-correo' }, s.email),
      h('dl', { class: 'panel-dl' },
        h('div', null, h('dt', null, 'Curso'), h('dd', null, nombreCurso(s.curso_id))),
        h('div', null, h('dt', null, 'Medio'), h('dd', null, s.medio || '—')),
        h('div', null, h('dt', null, 'Operación'), h('dd', { class: 'mono' }, s.operacion || '—')),
        h('div', null, h('dt', null, 'Monto'), h('dd', null, s.monto || '—')),
        s.comentario ? h('div', { class: 'ancho' }, h('dt', null, 'Comentario'), h('dd', null, s.comentario)) : null),
      acciones);
  }

  function vistaCursos() {
    var cursos = D.cursos || [];
    if (cursoSel && cursoSel !== 'nuevo' && !cursos.some(function (c) { return c.id === cursoSel; })) cursoSel = null;
    var lista = h('div', { class: 'panel-cursos' },
      h('button', { type: 'button', class: 'btn btn-pri panel-nuevo', onclick: function () { cursoSel = 'nuevo'; leccionEdit = null; leccionBorrador = null; pintar(); } }, '+ Nuevo curso'),
      cursos.map(function (c) {
        return h('button', { type: 'button', class: 'panel-curso' + (cursoSel === c.id ? ' activo' : ''), 'aria-pressed': cursoSel === c.id ? 'true' : 'false', onclick: function () { cursoSel = c.id; leccionEdit = null; leccionBorrador = null; pintar(); } },
          h('b', null, c.titulo), h('span', null, h('span', { class: 'chip ' + (c.publicado ? 'chip-ok' : 'chip-bor') }, c.publicado ? 'Publicado' : 'Borrador'), ' ', c.lecciones.length + ' lecciones · ' + dinero(c.precio, c.moneda)));
      }));
    var editor = cursoSel ? editorCurso(cursoSel === 'nuevo' ? null : cursos.find(function (c) { return c.id === cursoSel; })) :
      h('div', { class: 'card panel-vacio-ed' }, h('p', null, cursos.length ? 'Elige un curso para editarlo o agregar sus lecciones.' : 'Crea tu primer curso: título, resumen y precio. Luego le agregas las lecciones con sus videos.'));
    return h('section', { class: 'panel-sec' },
      h('div', { class: 'panel-cab' }, h('div', null, h('h2', null, 'Cursos y lecciones'), h('p', null, 'En los cursos pagados usa «Video del aula»: el alumno lo ve sin enlace para compartir y con su correo encima. YouTube queda para cursos gratuitos. Un curso con precio 0 queda libre para cualquier alumno que inicie sesión.'))),
      h('div', { class: 'panel-cursos-grid' }, lista, editor));
  }
  function campo(id, etq, control, ayuda) {
    return h('div', { class: 'campo' }, h('label', { for: id }, etq), control, ayuda ? h('small', null, ayuda) : null);
  }
  function editorCurso(c) {
    var titulo = h('input', { id: 'c-titulo', type: 'text', maxlength: '120', value: c ? c.titulo : '' });
    var resumen = h('textarea', { id: 'c-resumen', rows: '4', maxlength: '1200' }); resumen.value = c ? (c.resumen || '') : '';
    var precio = h('input', { id: 'c-precio', type: 'number', min: '0', step: '0.01', value: c ? String(c.precio || 0) : '0' });
    var moneda = h('select', { id: 'c-moneda' }, [['PEN', 'Soles (S/)'], ['USD', 'Dólares (US$)']].map(function (o) { return h('option', { value: o[0], selected: c && c.moneda === o[0] ? true : null }, o[1]); }));
    var orden = h('input', { id: 'c-orden', type: 'number', step: '1', value: c ? String(c.orden || 0) : '0' });
    var pub = h('input', { id: 'c-pub', type: 'checkbox', checked: c && c.publicado ? true : null });
    var err = h('p', { class: 'err-resumen', role: 'alert' });
    var guardar = h('button', { type: 'submit', class: 'btn btn-pri' }, c ? 'Guardar cambios' : 'Crear curso');
    var form = h('form', { class: 'card panel-form', novalidate: true },
      h('p', { class: 'kicker' }, c ? 'Editar curso' : 'Nuevo curso'),
      campo('c-titulo', 'Título', titulo),
      campo('c-resumen', 'Resumen', resumen, 'Lo que aprenderá el alumno, en 2 o 3 líneas.'),
      h('div', { class: 'panel-fila' }, campo('c-precio', 'Precio', precio), campo('c-moneda', 'Moneda', moneda), campo('c-orden', 'Orden en el catálogo', orden)),
      h('label', { class: 'check panel-check' }, pub, h('span', { class: 'caja', 'aria-hidden': 'true' }), h('span', null, 'Publicado (visible en el catálogo)')),
      err,
      h('div', { class: 'panel-acc' }, guardar,
        c ? h('a', { class: 'btn btn-sec', href: '../#/curso/' + encodeURIComponent(c.id), target: '_blank', rel: 'noopener' }, 'Ver en el aula') : null,
        c ? botonConfirmar('Borrar curso', '¿Borrar definitivamente?', function () { ejecutar('admin/curso/borrar', { id: c.id }, 'Curso borrado').then(function () { cursoSel = null; pintar(); }, function () { pintar(); }); }) : null));
    [titulo, resumen, precio].forEach(function (x) { x.addEventListener('input', function () { err.textContent = ''; }); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (titulo.value.trim().length < 3) { err.textContent = 'Escribe el título del curso.'; titulo.focus(); return; }
      guardar.disabled = true;
      ejecutar('admin/curso', { id: c ? c.id : '', titulo: titulo.value, resumen: resumen.value, precio: precio.value, moneda: moneda.value, orden: orden.value, publicado: pub.checked }, c ? 'Curso guardado' : 'Curso creado')
        .then(function (r) { cursoSel = r.id; pintar(); }, function (e2) { err.textContent = e2.message; guardar.disabled = false; });
    });
    return h('div', { class: 'panel-editor' }, form, c ? editorLecciones(c) : null);
  }
  function videoDe(clave) { return (D.videos || []).find(function (v) { return v.clave === clave; }); }
  function editorLecciones(c) {
    var L = c.lecciones;
    var modulos = Array.from(new Set(L.map(function (l) { return l.modulo; }).filter(Boolean)));
    function celdaVideo(l) {
      if (l.fuente === 'aula') {
        var v = videoDe(l.video);
        return h('span', { class: 'panel-vid' }, h('span', { class: 'chip chip-ok' }, 'Aula'), h('span', null, v ? v.nombre : 'Video borrado'), v ? h('small', null, peso(v.bytes)) : null);
      }
      return h('a', { href: 'https://youtu.be/' + l.youtube, target: '_blank', rel: 'noopener', class: 'panel-yt' }, h('img', { src: 'https://i.ytimg.com/vi/' + l.youtube + '/mqdefault.jpg', alt: '', width: '96', height: '54', loading: 'lazy' }), h('span', { class: 'mono' }, l.youtube));
    }
    var tabla = L.length ? h('div', { class: 'panel-tabla-env' }, h('table', { class: 'panel-tabla' },
      h('thead', null, h('tr', null, ['#', 'Módulo', 'Lección', 'Video', 'Duración', ''].map(function (t) { return h('th', { scope: 'col' }, t); }))),
      h('tbody', null, L.map(function (l, i) {
        return h('tr', { class: leccionEdit && leccionEdit.id === l.id ? 'editando' : null },
          h('td', { class: 'mono' }, String(i + 1)),
          h('td', null, l.modulo || '—'),
          h('td', null, l.titulo),
          h('td', null, celdaVideo(l)),
          h('td', null, l.duracion || '—'),
          h('td', { class: 'panel-acc-fila' },
            h('button', { type: 'button', class: 'btn btn-sec panel-mini', 'aria-label': 'Subir', title: 'Subir', disabled: i === 0 ? true : null, onclick: function () { ejecutar('admin/leccion/mover', { id: l.id, dir: -1 }).then(pintar, function () {}); } }, '↑'),
            h('button', { type: 'button', class: 'btn btn-sec panel-mini', 'aria-label': 'Bajar', title: 'Bajar', disabled: i === L.length - 1 ? true : null, onclick: function () { ejecutar('admin/leccion/mover', { id: l.id, dir: 1 }).then(pintar, function () {}); } }, '↓'),
            h('button', { type: 'button', class: 'btn btn-sec panel-mini', onclick: function () { leccionEdit = l; leccionBorrador = null; pintar(); var f = document.getElementById('l-titulo'); if (f) f.focus(); } }, 'Editar'),
            botonConfirmar('Borrar', '¿Borrar?', function () { ejecutar('admin/leccion/borrar', { id: l.id }, 'Lección borrada').then(function () { if (leccionEdit && leccionEdit.id === l.id) { leccionEdit = null; leccionBorrador = null; } pintar(); }, function () { pintar(); }); })));
      })))) : h('p', { class: 'panel-vacio' }, 'Este curso aún no tiene lecciones.');

    var e = leccionEdit && leccionEdit.curso_id === c.id ? leccionEdit : null;
    var b = leccionBorrador;
    if (!b || b.curso !== c.id || b.id !== (e ? e.id : null)) {
      b = leccionBorrador = {
        curso: c.id, id: e ? e.id : null,
        modulo: e ? (e.modulo || '') : (modulos[modulos.length - 1] || ''),
        titulo: e ? e.titulo : '',
        fuente: e ? (e.fuente === 'aula' ? 'aula' : 'youtube') : (D.config.r2 ? 'aula' : 'youtube'),
        video: e && e.fuente !== 'aula' && e.youtube ? 'https://youtu.be/' + e.youtube : '',
        archivo: e && e.fuente === 'aula' ? (e.video || '') : '',
        duracion: e ? (e.duracion || '') : ''
      };
    }
    var modulo = h('input', { id: 'l-modulo', type: 'text', maxlength: '120', list: 'l-modulos', value: b.modulo });
    var dl = h('datalist', { id: 'l-modulos' }, modulos.map(function (m) { return h('option', { value: m }); }));
    var titulo = h('input', { id: 'l-titulo', type: 'text', maxlength: '160', value: b.titulo });
    var duracion = h('input', { id: 'l-dur', type: 'text', maxlength: '20', placeholder: '12:30', value: b.duracion });
    var err = h('p', { class: 'err-resumen', role: 'alert' });
    modulo.addEventListener('input', function () { b.modulo = modulo.value; });
    titulo.addEventListener('input', function () { b.titulo = titulo.value; err.textContent = ''; });
    duracion.addEventListener('input', function () { b.duracion = duracion.value; });
    var origen = chips([['aula', 'Video del aula', null], ['youtube', 'YouTube', null]], b.fuente, function (v) { b.fuente = v; pintar(); }, 'Origen del video');

    var bloqueVideo;
    if (b.fuente === 'aula') {
      var listos = (D.videos || []).filter(function (v) { return v.estado === 'listo' && !v.falta; });
      var sel = h('select', { id: 'l-archivo', disabled: D.config.r2 ? null : true },
        [h('option', { value: '' }, listos.length ? 'Elige un video…' : 'Aún no hay videos en el aula')].concat(listos.map(function (v) {
          return h('option', { value: v.clave, selected: v.clave === b.archivo ? true : null }, v.nombre + ' · ' + peso(v.bytes) + (v.duracion ? ' · ' + v.duracion : ''));
        })));
      sel.addEventListener('change', function () {
        b.archivo = sel.value; err.textContent = '';
        var v = videoDe(sel.value);
        if (v && v.duracion && !duracion.value.trim()) { duracion.value = v.duracion; b.duracion = v.duracion; }
      });
      var archivo = h('input', { id: 'l-subir', type: 'file', class: 'panel-file', accept: 'video/mp4,video/webm,.mp4,.m4v,.webm' });
      archivo.addEventListener('change', function () {
        var f = archivo.files && archivo.files[0]; archivo.value = '';
        subirVideo(f, function (clave, dur) {
          if (leccionBorrador === b) { b.archivo = clave; if (!b.duracion && dur) b.duracion = dur; }
          pintar();
        });
      });
      var enCurso = activas();
      bloqueVideo = D.config.r2 ? h('div', { class: 'panel-bloque-v' },
        h('div', { class: 'panel-fila' }, campo('l-archivo', 'Video del aula', sel, 'Lo ven solo tus alumnos, sin enlace para compartir y con su correo encima.'), campo('l-dur', 'Duración', duracion)),
        h('div', { class: 'panel-subir-l' }, archivo, h('label', { for: 'l-subir', class: 'btn btn-sec panel-mini' }, '+ Subir un video nuevo'), h('small', null, 'Queda en tu biblioteca y se elige aquí al terminar.')),
        enCurso.length ? h('div', { class: 'panel-subidas' }, enCurso.map(filaSubida)) : null)
        : h('div', { class: 'panel-bloque-v' }, h('p', { class: 'aula-aviso error' }, 'El almacenamiento de videos aún no está activo: enlaza R2 como VIDEOS en Cloudflare. Mientras tanto puedes usar YouTube.'));
    } else {
      var video = h('input', { id: 'l-video', type: 'text', maxlength: '300', inputmode: 'url', placeholder: 'https://youtu.be/…', value: b.video });
      var vista = h('div', { class: 'panel-yt-vista' });
      var previa = function () {
        var id = idYoutube(video.value);
        vista.textContent = '';
        if (id) add(vista, [h('img', { src: 'https://i.ytimg.com/vi/' + id + '/mqdefault.jpg', alt: 'Miniatura del video', width: '160', height: '90' }), h('small', null, 'Código detectado: ', h('b', { class: 'mono' }, id))]);
        else if (video.value.trim()) add(vista, h('small', { class: 'err' }, 'No reconozco ese enlace de YouTube.'));
      };
      video.addEventListener('input', function () { b.video = video.value; err.textContent = ''; previa(); }); previa();
      bloqueVideo = h('div', { class: 'panel-bloque-v' },
        h('div', { class: 'panel-fila' }, campo('l-video', 'Enlace de YouTube', video, 'Para cursos gratuitos. YouTube muestra su propio enlace en el reproductor.'), campo('l-dur', 'Duración', duracion)), vista);
    }

    var guardar = h('button', { type: 'submit', class: 'btn btn-pri' }, e ? 'Guardar lección' : 'Agregar lección');
    var form = h('form', { class: 'panel-form-l', novalidate: true },
      h('p', { class: 'kicker' }, e ? 'Editar lección' : 'Nueva lección'),
      h('div', { class: 'panel-fila' }, campo('l-modulo', 'Módulo', modulo, 'Opcional. Agrupa las lecciones.'), campo('l-titulo', 'Título de la lección', titulo)),
      dl,
      h('div', { class: 'campo' }, h('span', { class: 'aula-etq' }, 'Origen del video'), origen),
      bloqueVideo, err,
      h('div', { class: 'panel-acc' }, guardar, e ? h('button', { type: 'button', class: 'btn btn-sec', onclick: function () { leccionEdit = null; leccionBorrador = null; pintar(); } }, 'Cancelar') : null));
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (titulo.value.trim().length < 2) { err.textContent = 'Escribe el título de la lección.'; titulo.focus(); return; }
      if (b.fuente === 'aula' && !b.archivo) { err.textContent = activas().length ? 'Espera a que termine de subir el video y elígelo.' : 'Elige un video del aula o sube uno nuevo.'; return; }
      if (b.fuente === 'youtube' && !idYoutube(b.video)) { err.textContent = 'Pega el enlace del video de YouTube.'; var f = document.getElementById('l-video'); if (f) f.focus(); return; }
      guardar.disabled = true;
      ejecutar('admin/leccion', { id: e ? e.id : '', curso: c.id, modulo: modulo.value, titulo: titulo.value, fuente: b.fuente, video: b.video, archivo: b.archivo, duracion: duracion.value }, e ? 'Lección guardada' : 'Lección agregada')
        .then(function () { leccionEdit = null; leccionBorrador = null; pintar(); var f = document.getElementById('l-titulo'); if (f) f.focus(); }, function (e2) { err.textContent = e2.message; guardar.disabled = false; });
    });
    return h('div', { class: 'card panel-lecciones' }, h('p', { class: 'kicker' }, 'Lecciones · ' + L.length), tabla, form);
  }

  // ---------- videos del aula (R2) ----------
  function vistaVideos() {
    var a = D.almacen || { r2: false, usados: 0, reservados: 0, tope: 9.5e9 };
    var cab = h('div', { class: 'panel-cab' }, h('div', null, h('h2', null, 'Videos del aula'),
      h('p', null, 'Tus clases pagadas, guardadas en tu Cloudflare (R2). El aula no deja pasar del tope gratuito, así que no hay cobros.')));
    if (!D.config.r2) {
      return h('section', { class: 'panel-sec' }, cab, h('div', { class: 'card panel-form' }, h('p', { class: 'kicker' }, 'Falta un paso'),
        h('p', null, 'El almacenamiento de videos aún no está conectado. En Cloudflare: activa R2, crea el bucket «aedif-videos» y enlázalo a tu proyecto con el nombre VIDEOS (Configuración → Enlaces). Luego vuelve a desplegar.')));
    }
    var usado = a.usados + a.reservados, pct = Math.min(100, a.tope ? usado / a.tope * 100 : 0);
    var uso = h('div', { class: 'card panel-form panel-uso-card' }, h('p', { class: 'kicker' }, 'Espacio gratuito'),
      h('p', { class: 'panel-uso-txt' }, h('b', null, peso(usado)), ' usados de ', h('b', null, peso(a.tope)), ' · quedan ', h('b', null, peso(Math.max(0, a.tope - usado)))),
      h('div', { class: 'panel-uso' + (pct > 85 ? ' alto' : ''), role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-valuenow': String(Math.round(pct)), 'aria-label': 'Espacio usado' }, h('span', { style: 'width:' + pct.toFixed(1) + '%' })),
      h('small', null, 'Cloudflare regala 10 GB al mes; el tope de ' + peso(a.tope) + ' deja margen para no salir nunca de esa franja.'));
    var archivo = h('input', { id: 'v-subir', type: 'file', class: 'panel-file', accept: 'video/mp4,video/webm,.mp4,.m4v,.webm', multiple: true });
    archivo.addEventListener('change', function () { var fs = Array.prototype.slice.call(archivo.files || []); archivo.value = ''; fs.forEach(function (f) { subirVideo(f); }); });
    var zona = h('label', { class: 'panel-zona', for: 'v-subir' },
      svgIco('<path d="M12 16V4M7 9l5-5 5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'),
      h('b', null, 'Arrastra aquí tus clases o haz clic para elegirlas'),
      h('small', null, 'MP4 comprimido con el compresor del aula. Se sube por partes: no cierres esta pestaña hasta que termine.'));
    zona.addEventListener('dragover', function (e) { e.preventDefault(); zona.classList.add('encima'); });
    zona.addEventListener('dragleave', function () { zona.classList.remove('encima'); });
    zona.addEventListener('drop', function (e) { e.preventDefault(); zona.classList.remove('encima'); Array.prototype.slice.call((e.dataTransfer && e.dataTransfer.files) || []).forEach(function (f) { subirVideo(f); }); });
    var enCurso = activas();
    var usos = {};
    (D.cursos || []).forEach(function (c) { c.lecciones.forEach(function (l) { if (l.fuente === 'aula' && l.video) (usos[l.video] = usos[l.video] || []).push(c.titulo + ' · ' + l.titulo); }); });
    var vids = (D.videos || []).filter(function (v) { return v.estado === 'listo'; });
    var tabla = vids.length ? h('div', { class: 'panel-tabla-env' }, h('table', { class: 'panel-tabla' },
      h('thead', null, h('tr', null, ['Video', 'Peso', 'Duración', 'Subido', 'Se usa en', ''].map(function (t) { return h('th', { scope: 'col' }, t); }))),
      h('tbody', null, vids.map(function (v) {
        var u = usos[v.clave] || [];
        return h('tr', null,
          h('td', null, h('b', null, v.nombre), v.falta ? h('small', { class: 'panel-sub err' }, 'No está en R2: vuelve a subirlo') : null),
          h('td', { class: 'mono' }, peso(v.bytes)),
          h('td', { class: 'mono' }, v.duracion || '—'),
          h('td', null, fecha(v.creado)),
          h('td', null, u.length ? u.map(function (x) { return h('small', { class: 'panel-sub' }, x); }) : h('small', { class: 'panel-sub' }, 'Sin usar')),
          h('td', { class: 'panel-acc-fila' }, u.length ? h('button', { type: 'button', class: 'btn btn-sec panel-mini', disabled: true, title: 'Primero cámbiale el video a sus lecciones' }, 'En uso')
            : botonConfirmar('Borrar', '¿Borrar video?', function () { ejecutar('admin/video/borrar', { clave: v.clave }, 'Video borrado: ' + v.nombre).then(pintar, pintar); })));
      })))) : h('p', { class: 'panel-vacio' }, 'Aún no has subido videos.');
    return h('section', { class: 'panel-sec' }, cab,
      h('div', { class: 'panel-videos-cab' }, uso, h('div', { class: 'card panel-form' }, h('p', { class: 'kicker' }, 'Subir clases'), archivo, zona,
        enCurso.length ? h('div', { class: 'panel-subidas' }, enCurso.map(filaSubida)) : null)),
      h('div', { class: 'card panel-form' }, h('p', { class: 'kicker' }, 'Biblioteca · ' + vids.length), tabla));
  }

  // ---------- aportes a la comunidad (YouTube público) ----------
  function vistaAportes() {
    var lista = D.aportes || [];
    var e = aporteEdit && lista.some(function (x) { return x.id === aporteEdit.id; }) ? aporteEdit : null;
    var temas = Array.from(new Set(lista.map(function (a) { return a.tema; }).filter(Boolean)));
    var hoy = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    var video = h('input', { id: 'ap-video', type: 'text', maxlength: '300', inputmode: 'url', placeholder: 'https://youtu.be/…', value: e ? 'https://youtu.be/' + e.youtube : '' });
    var titulo = h('input', { id: 'ap-titulo', type: 'text', maxlength: '160', value: e ? e.titulo : '' });
    var desc = h('textarea', { id: 'ap-desc', rows: '3', maxlength: '600', placeholder: 'De qué trata y qué se lleva quien lo vea, en 1 o 2 líneas.' }); desc.value = e ? (e.descripcion || '') : '';
    var tema = h('input', { id: 'ap-tema', type: 'text', maxlength: '40', list: 'ap-temas', placeholder: 'Ej.: Gestión BIM', value: e ? (e.tema || '') : '' });
    var dlt = h('datalist', { id: 'ap-temas' }, temas.map(function (t) { return h('option', { value: t }); }));
    var fechaI = h('input', { id: 'ap-fecha', type: 'date', value: e ? (e.fecha || hoy) : hoy });
    var li = h('input', { id: 'ap-li', type: 'url', maxlength: '500', placeholder: 'https://www.linkedin.com/posts/…', value: e ? (e.linkedin || '') : '' });
    var pub = h('input', { id: 'ap-pub', type: 'checkbox', checked: !e || e.publicado ? true : null });
    var vista = h('div', { class: 'panel-yt-vista' });
    var traer = h('button', { type: 'button', class: 'btn btn-sec panel-mini', hidden: true }, 'Traer título de YouTube');
    var ultimo = '';
    function previa(auto) {
      var id = idYoutube(video.value);
      vista.textContent = '';
      traer.hidden = !id;
      if (id) add(vista, [h('img', { src: 'https://i.ytimg.com/vi/' + id + '/mqdefault.jpg', alt: 'Miniatura del video', width: '160', height: '90' }), h('small', null, 'Código detectado: ', h('b', { class: 'mono' }, id)), traer]);
      else if (video.value.trim()) add(vista, h('small', { class: 'err' }, 'No reconozco ese enlace de YouTube.'));
      if (auto && id && id !== ultimo && !titulo.value.trim()) { ultimo = id; traerTitulo(id, true); }
    }
    function traerTitulo(id, silencioso) {
      traer.disabled = true;
      api('admin/oembed?v=' + encodeURIComponent(id)).then(function (r) {
        traer.disabled = false;
        if (r.titulo) { titulo.value = r.titulo; err.textContent = ''; }
        else if (!silencioso) toast('YouTube no devolvió el título (¿video privado?). Escríbelo a mano.', true);
      }, function (e2) { traer.disabled = false; if (!silencioso) toast(e2.message, true); });
    }
    traer.addEventListener('click', function () { var id = idYoutube(video.value); if (id) traerTitulo(id, false); });
    video.addEventListener('input', function () { err.textContent = ''; previa(true); });
    var err = h('p', { class: 'err-resumen', role: 'alert' });
    previa(false);
    var guardar = h('button', { type: 'submit', class: 'btn btn-pri' }, e ? 'Guardar aporte' : 'Publicar aporte');
    var form = h('form', { class: 'card panel-form', novalidate: true }, h('p', { class: 'kicker' }, e ? 'Editar aporte' : 'Nuevo aporte'),
      h('div', { class: 'panel-fila' }, campo('ap-video', 'Enlace del video en YouTube (público)', video), campo('ap-fecha', 'Fecha', fechaI)),
      vista,
      campo('ap-titulo', 'Título', titulo),
      campo('ap-desc', 'Descripción', desc),
      h('div', { class: 'panel-fila' }, campo('ap-tema', 'Tema', tema, 'Sirve para filtrar en la web.'), campo('ap-li', 'Publicación en LinkedIn', li, 'Opcional: el post donde lo compartiste, para que comenten ahí.')),
      dlt,
      h('label', { class: 'check panel-check' }, pub, h('span', { class: 'caja', 'aria-hidden': 'true' }), h('span', null, 'Visible en la web')),
      err,
      h('div', { class: 'panel-acc' }, guardar, e ? h('button', { type: 'button', class: 'btn btn-sec', onclick: function () { aporteEdit = null; pintar(); } }, 'Cancelar') : null));
    [titulo, li].forEach(function (x) { x.addEventListener('input', function () { err.textContent = ''; }); });
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (!idYoutube(video.value)) { err.textContent = 'Pega el enlace del video de YouTube.'; video.focus(); return; }
      if (titulo.value.trim().length < 3) { err.textContent = 'Escribe el título del aporte.'; titulo.focus(); return; }
      if (li.value.trim() && !/^https:\/\/([a-z0-9-]+\.)*linkedin\.com\//i.test(li.value.trim())) { err.textContent = 'El enlace de LinkedIn debe empezar con https://www.linkedin.com/'; li.focus(); return; }
      guardar.disabled = true;
      ejecutar('admin/aporte', { id: e ? e.id : '', video: video.value, titulo: titulo.value, descripcion: desc.value, tema: tema.value, linkedin: li.value.trim(), fecha: fechaI.value, publicado: pub.checked }, e ? 'Aporte guardado' : 'Aporte publicado en la web')
        .then(function () { aporteEdit = null; pintar(); }, function (e2) { err.textContent = e2.message; guardar.disabled = false; });
    });
    var tarjetas = lista.length ? h('div', { class: 'panel-aportes' }, lista.map(function (a) {
      var enlace = location.origin + '/aportes/' + a.id;
      return h('article', { class: 'card panel-aporte' + (a.publicado ? '' : ' oculto') },
        h('img', { src: 'https://i.ytimg.com/vi/' + a.youtube + '/mqdefault.jpg', alt: '', width: '320', height: '180', loading: 'lazy' }),
        h('div', { class: 'panel-aporte-t' },
          h('div', { class: 'panel-sol-cab' }, h('span', { class: 'chip ' + (a.publicado ? 'chip-ok' : 'chip-bor') }, a.publicado ? 'Visible' : 'Oculto'), a.tema ? h('span', { class: 'chip' }, a.tema) : null, h('small', null, a.fecha || '')),
          h('h3', null, a.titulo),
          a.descripcion ? h('p', null, a.descripcion) : null,
          h('div', { class: 'panel-acc-fila' },
            h('button', { type: 'button', class: 'btn btn-sec panel-mini', onclick: function () { aporteEdit = a; pintar(); var f = document.getElementById('ap-titulo'); if (f) { f.focus(); f.scrollIntoView({ block: 'center' }); } } }, 'Editar'),
            a.publicado ? h('button', { type: 'button', class: 'btn btn-sec panel-mini', title: enlace, onclick: function () { copiar(enlace); } }, 'Copiar enlace para LinkedIn') : null,
            a.publicado ? h('a', { class: 'btn btn-sec panel-mini', href: '/?aporte=' + a.id + '#aportes', target: '_blank', rel: 'noopener' }, 'Ver en la web') : null,
            botonConfirmar('Borrar', '¿Borrar aporte?', function () { ejecutar('admin/aporte/borrar', { id: a.id }, 'Aporte borrado').then(function () { if (aporteEdit && aporteEdit.id === a.id) aporteEdit = null; pintar(); }, pintar); }))));
    })) : h('p', { class: 'panel-vacio' }, 'Aún no hay aportes. El primero que publiques aparece destacado en la web.');
    return h('section', { class: 'panel-sec' },
      h('div', { class: 'panel-cab' }, h('div', null, h('h2', null, 'Aportes a la comunidad'),
        h('p', null, 'Videos públicos de YouTube que se muestran en la pestaña «Aportes a la comunidad» de tu web, el más reciente primero. Para LinkedIn usa «Copiar enlace»: muestra la miniatura del video y lleva a tu web.'))),
      h('div', { class: 'panel-aportes-grid' }, form, h('div', null, tarjetas)));
  }

  function vistaAccesos() {
    var cursos = D.cursos || [];
    var acc = D.accesos || [];
    var txt = filtros.accTxt.toLowerCase();
    var vis = acc.filter(function (a) {
      return (!filtros.accCurso || a.curso_id === filtros.accCurso) && (!filtros.accEstado || a.estado === filtros.accEstado) &&
        (!txt || [a.email, a.nombre, a.nota].join(' ').toLowerCase().indexOf(txt) >= 0);
    });
    var email = h('input', { id: 'a-email', type: 'email', maxlength: '254', placeholder: 'alumno@gmail.com', autocomplete: 'off' });
    var curso = h('select', { id: 'a-curso' }, cursos.map(function (c) { return h('option', { value: c.id }, c.titulo); }));
    var nota = h('input', { id: 'a-nota', type: 'text', maxlength: '200', placeholder: 'Beca, cortesía, pago en efectivo…' });
    var err = h('p', { class: 'err-resumen', role: 'alert' });
    var dar = h('button', { type: 'submit', class: 'btn btn-pri' }, 'Dar acceso');
    var form = h('form', { class: 'card panel-form', novalidate: true }, h('p', { class: 'kicker' }, 'Dar acceso a mano'),
      h('div', { class: 'panel-fila' }, campo('a-email', 'Correo del alumno', email, 'El mismo con el que entra (Gmail, Outlook o Hotmail).'), campo('a-curso', 'Curso', curso), campo('a-nota', 'Motivo', nota)),
      err, h('div', { class: 'panel-acc' }, dar));
    email.addEventListener('input', function () { err.textContent = ''; });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!cursos.length) { err.textContent = 'Primero crea un curso.'; return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) { err.textContent = 'Escribe un correo válido.'; email.focus(); return; }
      dar.disabled = true;
      ejecutar('admin/acceso', { email: email.value, curso: curso.value, nota: nota.value, accion: 'dar' }, 'Acceso dado a ' + email.value.trim().toLowerCase()).then(function () { pintar(); }, function (e2) { err.textContent = e2.message; dar.disabled = false; });
    });
    var porCurso = {};
    acc.forEach(function (a) { if (a.estado === 'activo') porCurso[a.curso_id] = (porCurso[a.curso_id] || 0) + 1; });
    var buscar = h('input', { type: 'search', class: 'panel-buscar', placeholder: 'Buscar alumno', value: filtros.accTxt, 'aria-label': 'Buscar alumno' });
    buscar.addEventListener('input', function () { filtros.accTxt = buscar.value; var p = buscar.selectionStart; pintar(); var b = raiz.querySelectorAll('.panel-buscar'); b = b[b.length - 1]; if (b) { b.focus(); b.setSelectionRange(p, p); } });
    var tabla = vis.length ? h('div', { class: 'panel-tabla-env' }, h('table', { class: 'panel-tabla' },
      h('thead', null, h('tr', null, ['Alumno', 'Curso', 'Origen', 'Estado', 'Actualizado', ''].map(function (t) { return h('th', { scope: 'col' }, t); }))),
      h('tbody', null, vis.map(function (a) {
        return h('tr', null,
          h('td', null, h('b', null, a.nombre || '—'), h('br'), h('small', null, a.email)),
          h('td', null, h('button', { type: 'button', class: 'panel-link', title: 'Filtrar por este curso', onclick: function () { filtros.accCurso = a.curso_id; pintar(); } }, nombreCurso(a.curso_id))),
          h('td', null, { pago: 'Pago', panel: 'Panel' }[a.origen] || a.origen || '—', a.nota ? h('small', { class: 'panel-sub' }, a.nota) : null),
          h('td', null, h('span', { class: 'chip ' + (a.estado === 'activo' ? 'chip-ok' : 'chip-bor') }, a.estado)),
          h('td', null, fecha(a.actualizado)),
          h('td', { class: 'panel-acc-fila' }, a.estado === 'activo'
            ? botonConfirmar('Quitar', '¿Quitar acceso?', function () { ejecutar('admin/acceso', { email: a.email, curso: a.curso_id, accion: 'quitar' }, 'Acceso retirado').then(pintar, pintar); })
            : h('button', { type: 'button', class: 'btn btn-sec panel-mini', onclick: function () { ejecutar('admin/acceso', { email: a.email, curso: a.curso_id, accion: 'dar', nota: 'Reactivado desde el panel' }, 'Acceso reactivado').then(pintar, function () {}); } }, 'Reactivar')));
      })))) : h('p', { class: 'panel-vacio' }, 'No hay accesos con ese filtro.');
    return h('section', { class: 'panel-sec' },
      h('div', { class: 'panel-cab' }, h('div', null, h('h2', null, 'Alumnos y accesos'), h('p', null, D.totalUsuarios + ' cuentas han entrado al aula.')), buscar),
      form,
      h('div', { class: 'panel-filtros' },
        chips([['', 'Todos los cursos', null]].concat(cursos.map(function (c) { return [c.id, c.titulo, porCurso[c.id] || 0]; })), filtros.accCurso, function (v) { filtros.accCurso = v; pintar(); }, 'Filtrar por curso'),
        chips([['activo', 'Activos', null], ['retirado', 'Retirados', null], ['', 'Todos', null]], filtros.accEstado, function (v) { filtros.accEstado = v; pintar(); }, 'Filtrar por estado')),
      tabla);
  }

  function vistaAjustes() {
    var pago = h('textarea', { id: 'aj-pago', rows: '7', maxlength: '2000', placeholder: 'Yape o Plin: 9XX XXX XXX (Nombre Apellido)\nBCP Soles: XXX-XXXXXXXX-X-XX\nCCI: XXXXXXXXXXXXXXXXXXXX\nEnvía la constancia desde el aula con tu número de operación.' });
    pago.value = D.ajustes.pago || '';
    var vista = h('div', { class: 'aula-instr panel-previa' });
    function previa() { vista.textContent = ''; pago.value.split(/\n/).forEach(function (l) { add(vista, h('p', null, l)); }); }
    pago.addEventListener('input', previa); previa();
    var guardar = h('button', { type: 'submit', class: 'btn btn-pri' }, 'Guardar datos de pago');
    var form = h('form', { class: 'card panel-form', novalidate: true }, h('p', { class: 'kicker' }, 'Datos de pago'),
      campo('aj-pago', 'Lo que verá el alumno al inscribirse', pago, 'Se guarda en tu base de datos, no en el código de la web.'),
      h('p', { class: 'panel-sub' }, 'Vista previa'), vista,
      h('div', { class: 'panel-acc' }, guardar));
    form.addEventListener('submit', function (e) {
      e.preventDefault(); guardar.disabled = true;
      ejecutar('admin/ajustes', { pago: pago.value }, 'Datos de pago guardados').then(pintar, function () { guardar.disabled = false; });
    });
    var cfg = D.config;
    function fila(ok, txt, ayuda) { return h('li', { class: ok ? 'ok' : 'falta' }, h('b', null, ok ? '✓ ' : '• '), txt, ayuda ? h('small', null, ayuda) : null); }
    var estadoCfg = h('div', { class: 'card panel-form' }, h('p', { class: 'kicker' }, 'Estado de la configuración'),
      h('ul', { class: 'panel-cfg' },
        fila(true, 'Base de datos y sesiones activas'),
        fila(cfg.google, 'Acceso con Google', cfg.google ? null : 'Faltan GOOGLE_CLIENT_ID y GOOGLE_CLIENT_SECRET en Cloudflare.'),
        fila(cfg.microsoft, 'Acceso con Microsoft', cfg.microsoft ? null : 'Opcional: faltan MS_CLIENT_ID y MS_CLIENT_SECRET.'),
        fila(cfg.r2, 'Videos del aula (R2)', cfg.r2 ? null : 'Falta enlazar el bucket de R2 con el nombre VIDEOS.'),
        fila(cfg.admins > 0, cfg.admins + ' correo(s) de administración')));
    return h('section', { class: 'panel-sec' }, h('div', { class: 'panel-cab' }, h('div', null, h('h2', null, 'Ajustes'))), h('div', { class: 'panel-ajustes' }, form, estadoCfg));
  }

  function pintar() {
    var pend = (D.solicitudes || []).filter(function (s) { return s.estado === 'pendiente'; }).length;
    var tabs = [['solicitudes', 'Pagos', pend || null], ['cursos', 'Cursos', (D.cursos || []).length], ['videos', 'Videos', (D.videos || []).filter(function (v) { return v.estado === 'listo'; }).length], ['aportes', 'Aportes', (D.aportes || []).length], ['accesos', 'Alumnos', (D.accesos || []).filter(function (a) { return a.estado === 'activo'; }).length], ['ajustes', 'Ajustes', null]];
    var nav = h('div', { class: 'panel-tabs', role: 'tablist', 'aria-label': 'Secciones del panel' }, tabs.map(function (t) {
      return h('button', { type: 'button', role: 'tab', class: 'panel-tab', 'aria-selected': pestana === t[0] ? 'true' : 'false', onclick: function () { pestana = t[0]; history.replaceState(null, '', '#' + t[0]); pintar(); } },
        t[1], t[2] != null ? h('em', { class: t[0] === 'solicitudes' && pend ? 'alerta' : null }, String(t[2])) : null);
    }));
    var cont = { solicitudes: vistaSolicitudes, cursos: vistaCursos, videos: vistaVideos, aportes: vistaAportes, accesos: vistaAccesos, ajustes: vistaAjustes }[pestana]();
    raiz.textContent = '';
    add(raiz, [
      h('div', { class: 'panel-top' }, h('div', null, h('p', { class: 'kicker' }, 'Aula AEDIF'), h('h1', { class: 'aula-h1' }, 'Panel de administración')),
        h('div', { class: 'panel-top-acc' }, h('a', { class: 'btn btn-sec panel-mini', href: '../' }, 'Ver el aula'), h('button', { type: 'button', class: 'btn btn-sec panel-mini', onclick: function () { cargar().then(function () { toast('Datos actualizados'); }); } }, 'Actualizar'))),
      nav, h('div', { role: 'tabpanel' }, cont)]);
  }
  function cargar() {
    return api('admin/estado').then(function (d) { D = d; pintar(); });
  }
  var h0 = (location.hash || '').slice(1);
  var TABS = ['solicitudes', 'cursos', 'videos', 'aportes', 'accesos', 'ajustes'];
  if (TABS.indexOf(h0) >= 0) pestana = h0;
  window.addEventListener('hashchange', function () {
    var x = (location.hash || '').slice(1);
    if (D && TABS.indexOf(x) >= 0 && x !== pestana) { pestana = x; pintar(); }
  });
  Promise.all([api('config').catch(function () { return { listo: false }; }), api('yo').catch(function () { return null; })]).then(function (r) {
    var config = r[0], yo = r[1];
    if (!yo || !yo.admin) { sinPermiso(yo, config); return; }
    cargar().catch(function (e) { raiz.textContent = ''; add(raiz, h('p', { class: 'aula-aviso error' }, e.message)); });
  });
})();
