/* AEDIF · Aula — panel de administración */
(function () {
  'use strict';
  var raiz = document.getElementById('panel');
  if (!raiz) return;
  var D = null;              // datos del panel
  var pestana = 'solicitudes';
  var cursoSel = null;       // id del curso abierto en el editor
  var leccionEdit = null;    // lección en edición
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
      h('button', { type: 'button', class: 'btn btn-pri panel-nuevo', onclick: function () { cursoSel = 'nuevo'; leccionEdit = null; pintar(); } }, '+ Nuevo curso'),
      cursos.map(function (c) {
        return h('button', { type: 'button', class: 'panel-curso' + (cursoSel === c.id ? ' activo' : ''), 'aria-pressed': cursoSel === c.id ? 'true' : 'false', onclick: function () { cursoSel = c.id; leccionEdit = null; pintar(); } },
          h('b', null, c.titulo), h('span', null, h('span', { class: 'chip ' + (c.publicado ? 'chip-ok' : 'chip-bor') }, c.publicado ? 'Publicado' : 'Borrador'), ' ', c.lecciones.length + ' lecciones · ' + dinero(c.precio, c.moneda)));
      }));
    var editor = cursoSel ? editorCurso(cursoSel === 'nuevo' ? null : cursos.find(function (c) { return c.id === cursoSel; })) :
      h('div', { class: 'card panel-vacio-ed' }, h('p', null, cursos.length ? 'Elige un curso para editarlo o agregar sus lecciones.' : 'Crea tu primer curso: título, resumen y precio. Luego le agregas las lecciones con los enlaces de YouTube.'));
    return h('section', { class: 'panel-sec' },
      h('div', { class: 'panel-cab' }, h('div', null, h('h2', null, 'Cursos y lecciones'), h('p', null, 'Sube cada clase a YouTube como «No listado» y pega aquí su enlace. Un curso con precio 0 queda libre para cualquier alumno que inicie sesión.'))),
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
  function editorLecciones(c) {
    var L = c.lecciones;
    var modulos = Array.from(new Set(L.map(function (l) { return l.modulo; }).filter(Boolean)));
    var tabla = L.length ? h('div', { class: 'panel-tabla-env' }, h('table', { class: 'panel-tabla' },
      h('thead', null, h('tr', null, ['#', 'Módulo', 'Lección', 'Video', 'Duración', ''].map(function (t) { return h('th', { scope: 'col' }, t); }))),
      h('tbody', null, L.map(function (l, i) {
        return h('tr', { class: leccionEdit && leccionEdit.id === l.id ? 'editando' : null },
          h('td', { class: 'mono' }, String(i + 1)),
          h('td', null, l.modulo || '—'),
          h('td', null, l.titulo),
          h('td', null, h('a', { href: 'https://youtu.be/' + l.youtube, target: '_blank', rel: 'noopener', class: 'panel-yt' }, h('img', { src: 'https://i.ytimg.com/vi/' + l.youtube + '/mqdefault.jpg', alt: '', width: '96', height: '54', loading: 'lazy' }), h('span', { class: 'mono' }, l.youtube))),
          h('td', null, l.duracion || '—'),
          h('td', { class: 'panel-acc-fila' },
            h('button', { type: 'button', class: 'btn btn-sec panel-mini', 'aria-label': 'Subir', title: 'Subir', disabled: i === 0 ? true : null, onclick: function () { ejecutar('admin/leccion/mover', { id: l.id, dir: -1 }).then(pintar, function () {}); } }, '↑'),
            h('button', { type: 'button', class: 'btn btn-sec panel-mini', 'aria-label': 'Bajar', title: 'Bajar', disabled: i === L.length - 1 ? true : null, onclick: function () { ejecutar('admin/leccion/mover', { id: l.id, dir: 1 }).then(pintar, function () {}); } }, '↓'),
            h('button', { type: 'button', class: 'btn btn-sec panel-mini', onclick: function () { leccionEdit = l; pintar(); var f = document.getElementById('l-titulo'); if (f) f.focus(); } }, 'Editar'),
            botonConfirmar('Borrar', '¿Borrar?', function () { ejecutar('admin/leccion/borrar', { id: l.id }, 'Lección borrada').then(function () { if (leccionEdit && leccionEdit.id === l.id) leccionEdit = null; pintar(); }, function () { pintar(); }); })));
      })))) : h('p', { class: 'panel-vacio' }, 'Este curso aún no tiene lecciones.');

    var e = leccionEdit && leccionEdit.curso_id === c.id ? leccionEdit : null;
    var modulo = h('input', { id: 'l-modulo', type: 'text', maxlength: '120', list: 'l-modulos', value: e ? (e.modulo || '') : (modulos[modulos.length - 1] || '') });
    var dl = h('datalist', { id: 'l-modulos' }, modulos.map(function (m) { return h('option', { value: m }); }));
    var titulo = h('input', { id: 'l-titulo', type: 'text', maxlength: '160', value: e ? e.titulo : '' });
    var video = h('input', { id: 'l-video', type: 'text', maxlength: '300', inputmode: 'url', placeholder: 'https://youtu.be/…', value: e ? 'https://youtu.be/' + e.youtube : '' });
    var duracion = h('input', { id: 'l-dur', type: 'text', maxlength: '20', placeholder: '12:30', value: e ? (e.duracion || '') : '' });
    var vista = h('div', { class: 'panel-yt-vista' });
    function previa() {
      var id = idYoutube(video.value);
      vista.textContent = '';
      if (id) add(vista, [h('img', { src: 'https://i.ytimg.com/vi/' + id + '/mqdefault.jpg', alt: 'Miniatura del video', width: '160', height: '90' }), h('small', null, 'Código detectado: ', h('b', { class: 'mono' }, id))]);
      else if (video.value.trim()) add(vista, h('small', { class: 'err' }, 'No reconozco ese enlace de YouTube.'));
    }
    video.addEventListener('input', previa); previa();
    var err = h('p', { class: 'err-resumen', role: 'alert' });
    var guardar = h('button', { type: 'submit', class: 'btn btn-pri' }, e ? 'Guardar lección' : 'Agregar lección');
    var form = h('form', { class: 'panel-form-l', novalidate: true },
      h('p', { class: 'kicker' }, e ? 'Editar lección' : 'Nueva lección'),
      h('div', { class: 'panel-fila' }, campo('l-modulo', 'Módulo', modulo, 'Opcional. Agrupa las lecciones.'), campo('l-titulo', 'Título de la lección', titulo)),
      dl,
      h('div', { class: 'panel-fila' }, campo('l-video', 'Enlace de YouTube (no listado)', video), campo('l-dur', 'Duración', duracion)),
      vista, err,
      h('div', { class: 'panel-acc' }, guardar, e ? h('button', { type: 'button', class: 'btn btn-sec', onclick: function () { leccionEdit = null; pintar(); } }, 'Cancelar') : null));
    [titulo, video].forEach(function (x) { x.addEventListener('input', function () { err.textContent = ''; }); });
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (titulo.value.trim().length < 2) { err.textContent = 'Escribe el título de la lección.'; titulo.focus(); return; }
      if (!idYoutube(video.value)) { err.textContent = 'Pega el enlace del video de YouTube.'; video.focus(); return; }
      guardar.disabled = true;
      ejecutar('admin/leccion', { id: e ? e.id : '', curso: c.id, modulo: modulo.value, titulo: titulo.value, video: video.value, duracion: duracion.value }, e ? 'Lección guardada' : 'Lección agregada')
        .then(function () { leccionEdit = null; pintar(); var f = document.getElementById('l-titulo'); if (f) f.focus(); }, function (e2) { err.textContent = e2.message; guardar.disabled = false; });
    });
    return h('div', { class: 'card panel-lecciones' }, h('p', { class: 'kicker' }, 'Lecciones · ' + L.length), tabla, form);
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
        fila(cfg.admins > 0, cfg.admins + ' correo(s) de administración')));
    return h('section', { class: 'panel-sec' }, h('div', { class: 'panel-cab' }, h('div', null, h('h2', null, 'Ajustes'))), h('div', { class: 'panel-ajustes' }, form, estadoCfg));
  }

  function pintar() {
    var pend = (D.solicitudes || []).filter(function (s) { return s.estado === 'pendiente'; }).length;
    var tabs = [['solicitudes', 'Pagos', pend || null], ['cursos', 'Cursos', (D.cursos || []).length], ['accesos', 'Alumnos', (D.accesos || []).filter(function (a) { return a.estado === 'activo'; }).length], ['ajustes', 'Ajustes', null]];
    var nav = h('div', { class: 'panel-tabs', role: 'tablist', 'aria-label': 'Secciones del panel' }, tabs.map(function (t) {
      return h('button', { type: 'button', role: 'tab', class: 'panel-tab', 'aria-selected': pestana === t[0] ? 'true' : 'false', onclick: function () { pestana = t[0]; history.replaceState(null, '', '#' + t[0]); pintar(); } },
        t[1], t[2] != null ? h('em', { class: t[0] === 'solicitudes' && pend ? 'alerta' : null }, String(t[2])) : null);
    }));
    var cont = { solicitudes: vistaSolicitudes, cursos: vistaCursos, accesos: vistaAccesos, ajustes: vistaAjustes }[pestana]();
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
  if (['solicitudes', 'cursos', 'accesos', 'ajustes'].indexOf(h0) >= 0) pestana = h0;
  Promise.all([api('config').catch(function () { return { listo: false }; }), api('yo').catch(function () { return null; })]).then(function (r) {
    var config = r[0], yo = r[1];
    if (!yo || !yo.admin) { sinPermiso(yo, config); return; }
    cargar().catch(function (e) { raiz.textContent = ''; add(raiz, h('p', { class: 'aula-aviso error' }, e.message)); });
  });
})();
