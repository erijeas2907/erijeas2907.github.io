/* AEDIF · Aula — interfaz del alumno */
(function () {
  'use strict';
  var raiz = document.getElementById('aula');
  if (!raiz) return;
  var FORM_AVISO = raiz.getAttribute('data-aviso') || '';
  var estado = { config: null, yo: null, catalogo: null };

  // ---------- utilidades ----------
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
    for (var i = 2; i < arguments.length; i++) agregar(el, arguments[i]);
    return el;
  }
  function agregar(el, c) {
    if (c == null || c === false) return;
    if (Array.isArray(c)) { c.forEach(function (x) { agregar(el, x); }); return; }
    el.appendChild(typeof c === 'string' || typeof c === 'number' ? document.createTextNode(String(c)) : c);
  }
  function svg(path, cls) {
    var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); s.setAttribute('focusable', 'false');
    if (cls) s.setAttribute('class', cls);
    s.innerHTML = path;
    return s;
  }
  var ICO = {
    play: '<path d="M8 5.5v13l11-6.5z" fill="currentColor"/>',
    check: '<path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" fill="none" stroke="currentColor" stroke-width="1.7"/>',
    full: '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
    prev: '<path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
    next: '<path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
    reloj: '<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M12 7.5V12l3 2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
    google: '<path fill="#4285F4" d="M21.6 12.23c0-.68-.06-1.36-.18-2.02H12v3.83h5.4a4.62 4.62 0 0 1-2 3.03v2.5h3.24c1.9-1.75 2.96-4.33 2.96-7.34Z"/><path fill="#34A853" d="M12 22c2.7 0 4.98-.9 6.64-2.43l-3.24-2.5c-.9.6-2.05.95-3.4.95-2.6 0-4.81-1.76-5.6-4.12H3.07v2.58A10 10 0 0 0 12 22Z"/><path fill="#FBBC05" d="M6.4 13.9a6 6 0 0 1 0-3.8V7.52H3.07a10 10 0 0 0 0 8.96L6.4 13.9Z"/><path fill="#EA4335" d="M12 5.98c1.47 0 2.79.5 3.83 1.5l2.87-2.87A9.6 9.6 0 0 0 12 2a10 10 0 0 0-8.93 5.52L6.4 10.1C7.19 7.74 9.4 5.98 12 5.98Z"/>',
    ms: '<path fill="#F25022" d="M3 3h8.6v8.6H3z"/><path fill="#7FBA00" d="M12.4 3H21v8.6h-8.6z"/><path fill="#00A4EF" d="M3 12.4h8.6V21H3z"/><path fill="#FFB900" d="M12.4 12.4H21V21h-8.6z"/>'
  };
  function api(ruta, datos) {
    var op = { credentials: 'same-origin', headers: { Accept: 'application/json' } };
    if (datos !== undefined) { op.method = 'POST'; op.headers['Content-Type'] = 'application/json'; op.body = JSON.stringify(datos); }
    return fetch('/api/' + ruta, op).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (!r.ok) { var e = new Error(j.error || 'No pudimos conectar con el aula. Revisa tu conexión e inténtalo de nuevo.'); e.status = r.status; throw e; }
        return j;
      });
    }, function () { throw new Error('No pudimos conectar con el aula. Revisa tu conexión e inténtalo de nuevo.'); });
  }
  function dinero(p, m) {
    p = Number(p) || 0;
    if (p === 0) return 'Gratis';
    try { return new Intl.NumberFormat('es-PE', { style: 'currency', currency: m || 'PEN' }).format(p); } catch (e) { return (m === 'USD' ? 'US$ ' : 'S/ ') + p.toFixed(2); }
  }
  function lecc(n) { return n + (n === 1 ? ' lección' : ' lecciones'); }
  function ruta() {
    var p = (location.hash || '').replace(/^#\/?/, '').split('/').filter(Boolean);
    return { vista: p[0] || 'inicio', id: p[1] ? decodeURIComponent(p[1]) : '', sub: p[2] ? decodeURIComponent(p[2]) : '' };
  }
  function ir(hash) { if (location.hash === hash) render(); else location.hash = hash; }
  function pintar() { raiz.textContent = ''; for (var i = 0; i < arguments.length; i++) agregar(raiz, arguments[i]); raiz.removeAttribute('aria-busy'); }
  function cargando() { raiz.setAttribute('aria-busy', 'true'); pintar(h('div', { class: 'aula-carga', role: 'status' }, h('span', { class: 'aula-spin', 'aria-hidden': 'true' }), 'Cargando…')); raiz.setAttribute('aria-busy', 'true'); }
  function aviso(txt, tipo) { return h('p', { class: 'aula-aviso' + (tipo ? ' ' + tipo : ''), role: tipo === 'error' ? 'alert' : 'status' }, txt); }
  function arriba() { try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) { window.scrollTo(0, 0); } }

  var ERRORES = {
    cancelado: 'Cancelaste el inicio de sesión. Cuando quieras, vuelve a intentarlo.',
    proveedor: 'Ese método de acceso aún no está disponible. Usa la otra opción o inténtalo más tarde.',
    sesion: 'El intento de acceso venció. Vuelve a elegir tu cuenta.',
    proveedor_respuesta: 'No pudimos confirmar tu cuenta con el proveedor. Inténtalo de nuevo.',
    correo: 'Tu cuenta no tiene un correo verificado. Prueba con otra cuenta.'
  };

  function metodos() {
    var c = estado.config || {};
    if (c.google && c.microsoft) return 'Google o Microsoft';
    if (c.microsoft) return 'Microsoft';
    return 'Google';
  }

  var CODIGOS = {
    invalid_client: 'El proveedor no aceptó la clave secreta del cliente: revisa GOOGLE_CLIENT_SECRET en Cloudflare.',
    unauthorized_client: 'El cliente no está autorizado para este tipo de acceso: revisa que sea de tipo «Aplicación web».',
    redirect_uri_mismatch: 'La dirección de retorno no coincide con la registrada en el cliente.',
    invalid_grant: 'El permiso venció antes de usarse. Vuelve a intentarlo.',
    aud: 'El ID de cliente no coincide: revisa GOOGLE_CLIENT_ID en Cloudflare.'
  };

  // ---------- piezas ----------
  function botonesAcceso(volver) {
    var c = estado.config || {};
    var r = encodeURIComponent(volver || location.hash || '');
    var btns = [];
    if (c.google) btns.push(h('a', { class: 'aula-proveedor', href: '/api/auth/google?r=' + r }, svg(ICO.google), h('span', null, 'Continuar con Google')));
    if (c.microsoft) btns.push(h('a', { class: 'aula-proveedor', href: '/api/auth/microsoft?r=' + r }, svg(ICO.ms), h('span', null, 'Continuar con Microsoft')));
    if (!btns.length) return aviso(c.listo === false ? 'El aula se está configurando. Vuelve en unas horas.' : 'El acceso estará disponible muy pronto.', 'info');
    return h('div', { class: 'aula-proveedores' }, btns,
      c.microsoft ? h('small', null, 'Con Microsoft, usa tu cuenta personal (Outlook o Hotmail), no la de tu empresa.') : h('small', null, '¿Usas Outlook o Hotmail? Puedes crear una cuenta de Google con ese mismo correo.'),
      h('small', { class: 'aula-privacidad' }, 'Al continuar aceptas los ', h('a', { href: '/terminos/' }, 'Términos de uso'), ' y la ', h('a', { href: '/privacidad/' }, 'Política de privacidad'), '. Solo usamos tu nombre y tu correo para darte acceso a tus cursos.'));
  }
  function tarjetaAcceso(titulo, texto, volver) {
    return h('div', { class: 'card aula-acceso' }, h('p', { class: 'kicker' }, 'Acceso de alumnos'), h('h2', null, titulo), texto ? h('p', { class: 'lead' }, texto) : null, botonesAcceso(volver));
  }
  function barraUsuario() {
    var u = estado.yo && estado.yo.usuario;
    if (!u) return null;
    var inicial = (u.nombre || u.email).trim().charAt(0).toUpperCase();
    return h('div', { class: 'aula-usuario' },
      h('span', { class: 'aula-avatar', 'aria-hidden': 'true' }, inicial),
      h('span', { class: 'aula-quien' }, h('b', null, u.nombre), h('small', null, u.email)),
      estado.yo.admin ? h('a', { class: 'btn btn-sec aula-mini', href: 'admin/' }, 'Panel') : null,
      h('button', { type: 'button', class: 'btn btn-sec aula-mini', onclick: salir }, 'Salir'));
  }
  function salir() {
    api('auth/salir', {}).then(function () { estado.yo = null; estado.catalogo = null; location.hash = '#/'; location.reload(); }, function () { location.reload(); });
  }
  function progresoBarra(v, t) {
    var pct = t ? Math.round(v / t * 100) : 0;
    return h('div', { class: 'aula-prog', role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-valuenow': String(pct), 'aria-label': 'Avance del curso' },
      h('span', { class: 'aula-prog-b', style: 'width:' + pct + '%' }), h('small', null, v + ' de ' + t + ' vistas · ' + pct + ' %'));
  }
  function tarjetaCurso(c) {
    var acciones, chip = null;
    if (c.acceso) acciones = h('a', { class: 'btn btn-pri', href: '#/curso/' + encodeURIComponent(c.id) }, c.vistas ? 'Continuar' : 'Empezar', h('span', { 'aria-hidden': 'true' }, ' →'));
    else acciones = h('a', { class: 'btn btn-sec', href: '#/curso/' + encodeURIComponent(c.id) }, 'Ver curso', h('span', { 'aria-hidden': 'true' }, ' →'));
    if (!c.acceso && c.solicitud === 'pendiente') chip = h('span', { class: 'chip chip-rev' }, 'Pago en revisión');
    if (!c.publicado) chip = h('span', { class: 'chip chip-bor' }, 'Borrador');
    return h('article', { class: 'card aula-curso' },
      h('div', { class: 'aula-curso-cab' }, h('span', { class: 'chip' }, lecc(c.lecciones || 0)), chip, h('span', { class: 'aula-precio' + (Number(c.precio) === 0 ? ' gratis' : '') }, c.acceso && Number(c.precio) > 0 ? 'Inscrito' : dinero(c.precio, c.moneda))),
      h('h3', null, c.titulo),
      c.resumen ? h('p', { class: 'aula-resumen' }, c.resumen) : null,
      c.acceso && c.lecciones ? progresoBarra(c.vistas || 0, c.lecciones) : null,
      h('div', { class: 'aula-curso-pie' }, acciones));
  }

  // ---------- vistas ----------
  function vistaInicio() {
    var u = estado.yo && estado.yo.usuario;
    var cursos = (estado.catalogo && estado.catalogo.cursos) || [];
    var mios = cursos.filter(function (c) { return c.acceso; });
    var otros = cursos.filter(function (c) { return !c.acceso; });
    var q = new URLSearchParams(location.search);
    var err = q.get('error');
    var bloques = [];
    if (err && ERRORES[err]) {
      var cod = (q.get('codigo') || '').replace(/[^a-z0-9_]/gi, '').slice(0, 40);
      var extra = CODIGOS[cod] ? ' ' + CODIGOS[cod] : '';
      bloques.push(aviso(ERRORES[err] + extra + (cod ? ' (código: ' + cod + ')' : ''), 'error'));
    }
    if (!u) {
      bloques.push(h('div', { class: 'aula-intro' },
        h('div', { class: 'aula-intro-txt' },
          h('p', { class: 'kicker' }, 'Aula AEDIF'),
          h('h1', null, 'Aprende BIM y gestión de proyectos ', h('span', { class: 'degradado' }, 'con casos reales')),
          h('p', { class: 'sub' }, 'Entra con tu cuenta de ' + metodos() + '. Tus cursos, tu avance y tus clases quedan en un solo lugar, desde cualquier equipo.')),
        tarjetaAcceso('Entra a tu aula', null, '#/')));
    } else {
      bloques.push(h('div', { class: 'aula-bienvenida' },
        h('div', null, h('p', { class: 'kicker' }, 'Aula AEDIF'), h('h1', null, 'Hola, ' + (u.nombre || '').split(' ')[0])),
        barraUsuario()));
      bloques.push(h('section', { class: 'aula-bloque', 'aria-labelledby': 'mis-cursos' },
        h('h2', { id: 'mis-cursos' }, 'Mis cursos'),
        mios.length ? h('div', { class: 'aula-grid' }, mios.map(tarjetaCurso))
          : h('div', { class: 'card aula-vacio' }, h('p', null, 'Aún no tienes cursos. Elige uno del catálogo para empezar.'))));
    }
    var titCat = u ? 'Más cursos' : 'Catálogo';
    var lista = u ? otros : cursos;
    bloques.push(h('section', { class: 'aula-bloque', 'aria-labelledby': 'catalogo' },
      h('h2', { id: 'catalogo' }, titCat),
      lista.length ? h('div', { class: 'aula-grid' }, lista.map(tarjetaCurso))
        : h('div', { class: 'card aula-vacio' }, h('p', null, cursos.length ? 'Ya tienes todos los cursos disponibles.' : 'Estamos preparando los primeros cursos. Muy pronto los verás aquí.'))));
    pintar(bloques);
    if (err) history.replaceState(null, '', location.pathname + location.hash);
  }

  function agrupar(lecciones) {
    var grupos = [], actual = null;
    lecciones.forEach(function (l, i) {
      var m = l.modulo || '';
      if (!actual || actual.nombre !== m) { actual = { nombre: m, items: [] }; grupos.push(actual); }
      actual.items.push({ l: l, n: i + 1 });
    });
    return grupos;
  }

  function vistaCurso(id, sub) {
    cargando();
    api('curso/' + encodeURIComponent(id)).then(function (d) {
      var c = d.curso, L = d.lecciones || [];
      var vistas = new Set(d.vistas || []);
      var volver = h('a', { class: 'volver', href: '#/' }, h('span', { 'aria-hidden': 'true' }, '← '), 'Volver al aula');
      if (!d.acceso) { pintar(volver, fichaCurso(d, vistas)); return; }
      if (!L.length) { pintar(volver, h('h1', { class: 'aula-h1' }, c.titulo), aviso('Este curso todavía no tiene clases publicadas.', 'info')); return; }
      var actualId = parseInt(sub, 10);
      var idx = L.findIndex(function (l) { return l.id === actualId; });
      if (idx < 0) { idx = L.findIndex(function (l) { return !vistas.has(l.id); }); if (idx < 0) idx = 0; }
      pintar(volver, reproductor(d, idx, vistas));
    }, function (e) {
      pintar(h('a', { class: 'volver', href: '#/' }, '← Volver al aula'), aviso(e.message, 'error'));
    });
  }

  function fichaCurso(d, vistas) {
    var c = d.curso, L = d.lecciones || [];
    var u = d.usuario;
    var temario = h('ol', { class: 'aula-temario' }, agrupar(L).map(function (g) {
      return h('li', { class: 'aula-mod' }, g.nombre ? h('p', { class: 'aula-mod-t' }, g.nombre) : null,
        h('ul', null, g.items.map(function (it) {
          return h('li', null, svg(ICO.lock, 'ico-lock'), h('span', { class: 'n' }, String(it.n).padStart(2, '0')), h('span', { class: 't' }, it.l.titulo), it.l.duracion ? h('small', null, it.l.duracion) : null);
        })));
    }));
    var lado;
    var gratis = Number(c.precio) === 0;
    if (!u) {
      lado = tarjetaAcceso(gratis ? 'Entra gratis' : 'Inscríbete', gratis ? 'Este curso es gratuito: solo inicia sesión para empezar.' : 'Inicia sesión para inscribirte y ver tus clases.', '#/curso/' + c.id);
    } else if (d.solicitud && d.solicitud.estado === 'pendiente') {
      lado = h('div', { class: 'card aula-lado' }, h('p', { class: 'kicker' }, 'Pago en revisión'), h('h2', null, dinero(c.precio, c.moneda)),
        h('p', null, 'Recibimos tu solicitud. En cuanto confirmemos tu pago, el curso aparecerá en «Mis cursos».'),
        h('a', { class: 'btn btn-sec', href: '#/comprar/' + encodeURIComponent(c.id) }, 'Corregir datos del pago'));
    } else {
      var rech = d.solicitud && d.solicitud.estado === 'rechazada';
      lado = h('div', { class: 'card aula-lado' }, h('p', { class: 'kicker' }, 'Inscripción'), h('h2', null, dinero(c.precio, c.moneda)),
        h('p', null, 'Pago único. Acceso a todas las clases y a las que se agreguen al curso.'),
        rech ? aviso('No pudimos confirmar tu pago anterior' + (d.solicitud.nota_admin ? ': ' + d.solicitud.nota_admin : '.') + ' Revisa los datos y envíalos de nuevo.', 'error') : null,
        h('a', { class: 'btn btn-pri', href: '#/comprar/' + encodeURIComponent(c.id) }, 'Obtener acceso', h('span', { 'aria-hidden': 'true' }, ' →')));
    }
    return h('div', { class: 'aula-ficha' },
      h('div', { class: 'aula-ficha-txt' },
        h('p', { class: 'kicker' }, lecc(L.length)),
        h('h1', { class: 'aula-h1' }, c.titulo),
        c.resumen ? h('p', { class: 'lead' }, c.resumen) : null,
        h('h2', { class: 'aula-h2' }, 'Contenido del curso'), L.length ? temario : h('p', null, 'Pronto publicaremos el temario.')),
      h('aside', { class: 'aula-ficha-lado' }, lado));
  }

  var marcaTimer = null;
  function reproductor(d, idx, vistas) {
    var c = d.curso, L = d.lecciones, l = L[idx];
    var u = d.usuario || {};
    var origen = location.origin;
    var src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(l.youtube) + '?rel=0&fs=0&playsinline=1&iv_load_policy=3&modestbranding=1&enablejsapi=1&origin=' + encodeURIComponent(origen);
    var iframe = h('iframe', { src: src, title: l.titulo, allow: 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture', referrerpolicy: 'strict-origin-when-cross-origin', loading: 'eager' });
    var marca = h('span', { class: 'aula-marca', 'aria-hidden': 'true' }, u.email || '');
    var marco = h('div', { class: 'aula-rep', id: 'aula-rep' }, iframe, marca);
    var btnVisto = h('button', { type: 'button', class: 'btn btn-sec aula-visto', 'aria-pressed': vistas.has(l.id) ? 'true' : 'false' });
    var lista = h('div', { class: 'aula-lista' });
    var barra = h('div', { class: 'aula-lista-prog' });
    function pintarVisto() {
      var on = vistas.has(l.id);
      btnVisto.setAttribute('aria-pressed', on ? 'true' : 'false');
      btnVisto.textContent = '';
      agregar(btnVisto, [svg(ICO.check), h('span', null, on ? 'Vista' : 'Marcar como vista')]);
      barra.textContent = ''; agregar(barra, progresoBarra(vistas.size, L.length));
      Array.prototype.forEach.call(lista.querySelectorAll('[data-lid]'), function (a) {
        a.classList.toggle('vista', vistas.has(parseInt(a.getAttribute('data-lid'), 10)));
      });
    }
    function marcar(on) {
      if (on === vistas.has(l.id)) return;
      if (on) vistas.add(l.id); else vistas.delete(l.id);
      pintarVisto();
      api('progreso', { leccion: l.id, visto: on }).catch(function () { if (on) vistas.delete(l.id); else vistas.add(l.id); pintarVisto(); });
    }
    btnVisto.addEventListener('click', function () { marcar(!vistas.has(l.id)); });
    agrupar(L).forEach(function (g) {
      if (g.nombre) agregar(lista, h('p', { class: 'aula-mod-t' }, g.nombre));
      agregar(lista, h('ul', null, g.items.map(function (it) {
        var act = it.l.id === l.id;
        return h('li', null, h('a', { href: '#/curso/' + encodeURIComponent(c.id) + '/' + it.l.id, 'data-lid': String(it.l.id), class: act ? 'actual' : null, 'aria-current': act ? 'true' : null },
          h('span', { class: 'estado' }, svg(ICO.check)), h('span', { class: 'n' }, String(it.n).padStart(2, '0')), h('span', { class: 't' }, it.l.titulo), it.l.duracion ? h('small', null, it.l.duracion) : null));
      })));
    });
    var prev = L[idx - 1], next = L[idx + 1];
    function navBtn(x, txt, ico, cls) {
      return x ? h('a', { class: 'btn btn-sec aula-nav ' + cls, href: '#/curso/' + encodeURIComponent(c.id) + '/' + x.id }, cls === 'aula-ant' ? svg(ico) : null, h('span', null, txt), cls === 'aula-sig' ? svg(ico) : null)
        : h('span', { class: 'aula-nav-vacio' });
    }
    var btnFull = h('button', { type: 'button', class: 'aula-full', 'aria-label': 'Pantalla completa', title: 'Pantalla completa' }, svg(ICO.full));
    btnFull.addEventListener('click', function () { pantallaCompleta(marco); });
    marco.appendChild(btnFull);

    // Marca de agua: cambia de lugar cada cierto tiempo
    if (marcaTimer) clearInterval(marcaTimer);
    var pos = [[6, 8], [58, 14], [10, 72], [52, 80], [30, 44], [64, 52]], k = 0;
    function mover() { var p = pos[k++ % pos.length]; marca.style.left = p[0] + '%'; marca.style.top = p[1] + '%'; }
    mover(); marcaTimer = setInterval(mover, 20000);

    // Marcar como vista al terminar el video (mensajes del reproductor de YouTube)
    iframe.addEventListener('load', function () {
      try { iframe.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 1, channel: 'widget' }), '*'); } catch (e) { /* sin acceso */ }
    });
    escuchaYT = function (ev) {
      if (!/^https:\/\/www\.youtube(-nocookie)?\.com$/.test(ev.origin)) return;
      var dd; try { dd = typeof ev.data === 'string' ? JSON.parse(ev.data) : ev.data; } catch (e) { return; }
      if (!dd) return;
      var st = dd.event === 'onStateChange' ? dd.info : (dd.event === 'infoDelivery' && dd.info ? dd.info.playerState : null);
      if (st === 0) marcar(true);
    };

    setTimeout(pintarVisto, 0);
    arriba();
    return h('div', { class: 'aula-clase' },
      h('div', { class: 'aula-clase-main' },
        h('p', { class: 'kicker' }, c.titulo),
        marco,
        h('div', { class: 'aula-clase-pie' },
          h('div', { class: 'aula-clase-t' }, h('span', { class: 'n' }, 'Clase ' + (idx + 1) + ' de ' + L.length), h('h1', null, l.titulo)),
          btnVisto),
        h('div', { class: 'aula-clase-nav' }, navBtn(prev, 'Anterior', ICO.prev, 'aula-ant'), navBtn(next, 'Siguiente', ICO.next, 'aula-sig')),
        h('p', { class: 'aula-nota' }, 'Tu correo aparece sobre el video como marca de agua: el contenido es de uso personal.')),
      h('aside', { class: 'aula-clase-lado card' }, h('p', { class: 'kicker' }, 'Contenido'), barra, lista));
  }
  var escuchaYT = null;
  window.addEventListener('message', function (ev) { if (escuchaYT) escuchaYT(ev); });

  function pantallaCompleta(el) {
    var doc = document;
    var activo = doc.fullscreenElement || doc.webkitFullscreenElement;
    if (activo) { (doc.exitFullscreen || doc.webkitExitFullscreen).call(doc); return; }
    var pedir = el.requestFullscreen || el.webkitRequestFullscreen;
    if (pedir) {
      try { var p = pedir.call(el); if (p && p.catch) p.catch(function () { el.classList.toggle('cine'); }); return; } catch (e) { /* sigue */ }
    }
    el.classList.toggle('cine');
    document.body.classList.toggle('aula-cine', el.classList.contains('cine'));
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { var c = document.querySelector('.aula-rep.cine'); if (c) { c.classList.remove('cine'); document.body.classList.remove('aula-cine'); } }
  });

  function vistaComprar(id) {
    var u = estado.yo && estado.yo.usuario;
    var volver = h('a', { class: 'volver', href: '#/curso/' + encodeURIComponent(id) }, h('span', { 'aria-hidden': 'true' }, '← '), 'Volver al curso');
    if (!u) { pintar(volver, tarjetaAcceso('Inicia sesión para inscribirte', 'Así sabremos a qué cuenta darle el acceso.', '#/comprar/' + id)); return; }
    cargando();
    api('pago/' + encodeURIComponent(id)).then(function (d) {
      var c = d.curso;
      var err = h('p', { class: 'err-resumen', role: 'alert' });
      var medio = null;
      var chips = h('div', { class: 'aula-medios', role: 'radiogroup', 'aria-label': 'Medio de pago' }, d.medios.map(function (m) {
        var b = h('button', { type: 'button', role: 'radio', 'aria-checked': 'false', class: 'aula-medio' }, m);
        b.addEventListener('click', function () {
          medio = m;
          Array.prototype.forEach.call(chips.children, function (x) { x.setAttribute('aria-checked', x === b ? 'true' : 'false'); });
          err.textContent = '';
        });
        return b;
      }));
      var op = h('input', { id: 'pg-op', type: 'text', maxlength: '40', autocomplete: 'off', inputmode: 'text', placeholder: 'Ej.: 12345678' });
      var monto = h('input', { id: 'pg-monto', type: 'text', maxlength: '20', value: Number(c.precio) ? Number(c.precio).toFixed(2) : '' });
      var com = h('textarea', { id: 'pg-com', maxlength: '300', rows: '3', placeholder: 'Opcional: algo que debamos saber sobre tu pago' });
      var acepto = h('input', { id: 'pg-terminos', type: 'checkbox' });
      [op, monto, com, acepto].forEach(function (x) { x.addEventListener(x === acepto ? 'change' : 'input', function () { err.textContent = ''; }); });
      var enviar = h('button', { type: 'submit', class: 'btn btn-pri btn-l' }, h('span', { class: 'btn-txt' }, 'Enviar comprobante'));
      var form = h('form', { class: 'card aula-pago-form', novalidate: true },
        h('p', { class: 'kicker' }, 'Paso 2'), h('h2', null, 'Cuéntanos cómo pagaste'),
        h('div', { class: 'campo' }, h('span', { class: 'aula-etq', id: 'pg-medio-l' }, 'Medio de pago'), chips),
        h('div', { class: 'campo' }, h('label', { for: 'pg-op' }, 'Número de operación'), op, h('small', null, 'Aparece en la constancia de Yape, Plin o de tu banco.')),
        h('div', { class: 'campo' }, h('label', { for: 'pg-monto' }, 'Monto pagado'), monto),
        h('div', { class: 'campo' }, h('label', { for: 'pg-com' }, 'Comentario'), com),
        h('label', { class: 'aula-acepto', for: 'pg-terminos' }, acepto, h('span', null, 'Acepto los ', h('a', { href: '/terminos/', target: '_blank', rel: 'noopener' }, 'Términos de uso'), ' y la ', h('a', { href: '/privacidad/', target: '_blank', rel: 'noopener' }, 'Política de privacidad'), '.')),
        err, enviar);
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!medio) { err.textContent = 'Elige el medio de pago.'; return; }
        if (op.value.trim().length < 3) { err.textContent = 'Escribe el número de operación de tu constancia.'; op.focus(); return; }
        if (!acepto.checked) { err.textContent = 'Para inscribirte, acepta los Términos de uso y la Política de privacidad.'; acepto.focus(); return; }
        enviar.disabled = true; enviar.querySelector('.btn-txt').textContent = 'Enviando…';
        api('solicitud', { curso: c.id, medio: medio, operacion: op.value, monto: monto.value, comentario: com.value }).then(function () {
          avisarAdmin(u, c, medio, op.value, monto.value, com.value);
          estado.catalogo = null;
          pintar(volver, h('div', { class: 'card aula-ok', tabindex: '-1' },
            h('span', { class: 'ok-ico', 'aria-hidden': 'true' }, svg(ICO.check)),
            h('h2', null, 'Recibimos tu comprobante'),
            h('p', { class: 'lead' }, 'En cuanto confirmemos tu pago, «' + c.titulo + '» aparecerá en «Mis cursos». No necesitas volver a enviarlo.'),
            h('div', { class: 'acciones' }, h('a', { class: 'btn btn-pri', href: '#/' }, 'Ir a mi aula'))));
          var ok = raiz.querySelector('.aula-ok'); if (ok) ok.focus();
        }, function (e2) {
          err.textContent = e2.message;
          enviar.disabled = false; enviar.querySelector('.btn-txt').textContent = 'Enviar comprobante';
        });
      });
      var instr = (d.instrucciones || '').trim();
      var pagoCard = h('div', { class: 'card aula-pago-instr' },
        h('p', { class: 'kicker' }, 'Paso 1'), h('h2', null, 'Paga ' + dinero(c.precio, c.moneda)),
        instr ? h('div', { class: 'aula-instr' }, instr.split(/\n/).map(function (linea) { return h('p', null, linea); }))
          : h('p', null, 'Escríbenos desde la sección Contacto y te enviamos los datos de pago.'),
        h('p', { class: 'aula-nota' }, 'Guarda la constancia: el número de operación nos permite ubicar tu pago.'));
      pintar(volver, h('div', { class: 'aula-pago' },
        h('div', { class: 'aula-pago-cab' }, h('p', { class: 'kicker' }, 'Inscripción'), h('h1', { class: 'aula-h1' }, c.titulo), h('p', { class: 'lead' }, 'El acceso queda ligado a ' + u.email + '.')),
        pagoCard, form));
    }, function (e) { pintar(volver, aviso(e.message, 'error')); });
  }

  function avisarAdmin(u, c, medio, op, monto, com) {
    if (!FORM_AVISO) return;
    try {
      fetch(FORM_AVISO, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ _subject: 'Aula AEDIF: nuevo pago por revisar', _template: 'table', Alumno: u.nombre, Correo: u.email, Curso: c.titulo, Medio: medio, 'Número de operación': op, Monto: monto, Comentario: com || '—', Revisar: location.origin + '/aula/admin/' })
      }).catch(function () { /* el aviso es opcional */ });
    } catch (e) { /* opcional */ }
  }

  // ---------- arranque ----------
  function asegurar() {
    var p = [];
    if (!estado.config) p.push(api('config').then(function (c) { estado.config = c; }, function () { estado.config = { listo: false }; }));
    if (!estado.yo) p.push(api('yo').then(function (y) { estado.yo = y; }, function () { estado.yo = { usuario: null }; }));
    return Promise.all(p);
  }
  function render() {
    escuchaYT = null;
    if (marcaTimer) { clearInterval(marcaTimer); marcaTimer = null; }
    document.body.classList.remove('aula-cine');
    var r = ruta();
    cargando();
    asegurar().then(function () {
      if (r.vista === 'curso' && r.id) return vistaCurso(r.id, r.sub);
      if (r.vista === 'comprar' && r.id) return vistaComprar(r.id);
      return api('catalogo').then(function (cat) { estado.catalogo = cat; vistaInicio(); }, function (e) {
        pintar(estado.config && estado.config.listo === false ? tarjetaAcceso('El aula se está configurando', 'Vuelve en unas horas.') : aviso(e.message, 'error'));
      });
    });
  }
  window.addEventListener('hashchange', render);
  render();
})();
