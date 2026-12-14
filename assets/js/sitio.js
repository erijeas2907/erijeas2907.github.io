/* Erick Torres López — portafolio: voz de bienvenida, medios y movimiento */
(function () {
  'use strict';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var enLinea = /^https?:$/.test(location.protocol);

  /* Año del pie de página */
  document.querySelectorAll('[data-anio]').forEach(function (n) { n.textContent = String(new Date().getFullYear()); });

  /* Aparición suave de bloques al hacer scroll */
  var bloques = document.querySelectorAll('.revelar');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    bloques.forEach(function (b) { io.observe(b); });
  } else {
    bloques.forEach(function (b) { b.classList.add('visto'); });
  }

  /* Sección activa en el menú */
  var enlaces = {};
  document.querySelectorAll('.nav nav a[href^="#"]').forEach(function (a) { enlaces[a.getAttribute('href').slice(1)] = a; });
  if ('IntersectionObserver' in window) {
    var marcar = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting || !enlaces[e.target.id]) return;
        Object.keys(enlaces).forEach(function (k) { enlaces[k].removeAttribute('aria-current'); });
        enlaces[e.target.id].setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(enlaces).forEach(function (id) { var s = document.getElementById(id); if (s) marcar.observe(s); });
  }

  /* Videos, imágenes y voz propios: se declaran en assets/media/medios.json */
  var base = document.body.getAttribute('data-medios') || 'assets/media/';
  var medios = enLinea
    ? fetch(base + 'medios.json', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; })
    : Promise.resolve({});
  function limpio(nombre) {
    nombre = String(nombre || '').trim();
    return /^[\w.\- ]+\.(mp4|webm|webp|gif|png|jpe?g|mp3|m4a|ogg)$/i.test(nombre) ? nombre : '';
  }

  var verVideo = ('IntersectionObserver' in window) ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      var v = e.target;
      if (e.isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else { v.pause(); }
    });
  }, { threshold: 0.25 }) : null;
  medios.then(function (cfg) { document.querySelectorAll('[data-media]').forEach(function (caja) {
      var archivo = limpio(cfg[caja.getAttribute('data-media')]);
      if (!archivo) return;
      var r = { url: base + archivo, ext: archivo.split('.').pop().toLowerCase() };
      var alt = caja.getAttribute('data-alt') || '';
      var el;
      if (r.ext === 'mp4' || r.ext === 'webm') {
        el = document.createElement('video');
        el.muted = true; el.loop = true; el.playsInline = true; el.preload = 'metadata';
        el.setAttribute('muted', ''); el.setAttribute('playsinline', '');
        el.setAttribute('aria-label', alt);
        if (reduce) { el.controls = true; }
        el.addEventListener('loadedmetadata', function () {
          caja.replaceChildren(el); caja.classList.add('con-media');
          if (!reduce) { if (verVideo) verVideo.observe(el); else el.play(); }
        }, { once: true });
        el.src = r.url; el.load();
      } else {
        el = new Image();
        el.alt = alt; el.decoding = 'async';
        el.addEventListener('load', function () { caja.replaceChildren(el); caja.classList.add('con-media'); }, { once: true });
        el.src = r.url;
      }
      el.className = 'media-real';
  }); });

  /* Voz de bienvenida: archivo propio si existe; si no, la voz del dispositivo */
  var btn = document.getElementById('voz');
  if (!btn) return;
  var texto = btn.querySelector('.voz-texto');
  var onda = btn.querySelector('.wave');
  var d = btn.dataset;
  var audio = null, hablando = false;
  var ss = window.speechSynthesis;
  if (ss && ss.getVoices) { try { ss.getVoices(); ss.addEventListener && ss.addEventListener('voiceschanged', function () { ss.getVoices(); }); } catch (e) {} }
  medios.then(function (cfg) {
    var archivo = limpio(cfg['voz_' + (document.documentElement.lang || 'es')]);
    if (!archivo) return;
    audio = new Audio(base + archivo);
    audio.preload = 'auto';
    audio.addEventListener('ended', function () { estado(false); });
  });
  function estado(on) {
    hablando = on;
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    texto.textContent = on ? d.stop : d.idle;
    onda.classList.toggle('on', on);
  }
  function elegirVoz() {
    var voces = (ss && ss.getVoices && ss.getVoices()) || [];
    var prefs = (d.prefs || '').split(',');
    var mejor = null, puntaje = -1;
    voces.forEach(function (v) {
      var l = String(v.lang || '').toLowerCase().replace('_', '-');
      var i = prefs.findIndex(function (p) { return l.indexOf(p) === 0; });
      if (i < 0) return;
      var s = (prefs.length - i) * 10;
      if (/natural|neural|online/i.test(v.name)) s += 100;
      if (/google/i.test(v.name)) s += 50;
      if (s > puntaje) { puntaje = s; mejor = v; }
    });
    return mejor;
  }
  btn.addEventListener('click', function () {
    if (hablando) {
      if (audio) { audio.pause(); audio.currentTime = 0; }
      if (ss) ss.cancel();
      estado(false);
      return;
    }
    if (audio) {
      audio.currentTime = 0;
      var p = audio.play();
      estado(true);
      if (p && p.catch) p.catch(function () { estado(false); });
      return;
    }
    if (!ss || typeof window.SpeechSynthesisUtterance !== 'function') { texto.textContent = d.none; return; }
    var u = new window.SpeechSynthesisUtterance(d.texto);
    var v = elegirVoz();
    u.lang = v ? v.lang : d.lang;
    if (v) u.voice = v;
    u.onend = function () { estado(false); };
    u.onerror = function () { estado(false); };
    ss.cancel();
    ss.speak(u);
    estado(true);
  });
})();

/* Soluciones innovadoras y formulario para publicar */
(function () {
  'use strict';
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function lee(nodo) { try { return JSON.parse(nodo.getAttribute('data-t') || '{}'); } catch (e) { return {}; } }
  function videoInfo(url) {
    url = String(url || '').trim();
    if (!/^https:\/\//i.test(url)) return null;
    var m = url.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^#]*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/i);
    if (m) return { tipo: 'yt', embed: 'https://www.youtube-nocookie.com/embed/' + m[1] + '?autoplay=1&rel=0', thumb: 'https://i.ytimg.com/vi/' + m[1] + '/hqdefault.jpg', url: url };
    m = url.match(/drive\.google\.com\/file\/d\/([\w-]+)/i);
    if (m) return { tipo: 'drive', embed: 'https://drive.google.com/file/d/' + m[1] + '/preview', url: url };
    return { tipo: 'link', url: url };
  }
  function videoCaja(url, etiqueta, t) {
    var fig = el('figure', 'sol-video'), marco = el('div', 'sol-video-marco'), info = videoInfo(url);
    if (info && info.tipo !== 'link') {
      var b = el('button', 'sol-play'); b.type = 'button'; b.setAttribute('aria-label', (t.aria_play || 'Play') + ': ' + etiqueta);
      if (info.thumb) b.style.backgroundImage = 'url("' + info.thumb + '")';
      b.appendChild(el('span', 'sol-play-ico'));
      b.addEventListener('click', function () {
        var f = document.createElement('iframe');
        f.src = info.embed; f.title = etiqueta; f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
        f.setAttribute('allowfullscreen', ''); f.referrerPolicy = 'strict-origin-when-cross-origin';
        marco.replaceChildren(f);
      });
      marco.appendChild(b);
    } else if (info) {
      var a = el('a', 'sol-play sol-play-link'); a.href = info.url; a.target = '_blank'; a.rel = 'noopener';
      a.appendChild(el('span', 'sol-play-ico')); a.appendChild(el('span', 'sol-play-txt', t.ver)); marco.appendChild(a);
    } else { marco.classList.add('sol-video-vacio'); }
    fig.appendChild(marco); fig.appendChild(el('figcaption', null, etiqueta));
    return fig;
  }
  var ESCUDO_SVG = '<svg class="escudo" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 3 5 6v6c0 4.2 3 7.4 7 9 4-1.6 7-4.8 7-9V6l-7-3Z"/><path d="m9 12 2.2 2.2L15.5 10"/></svg>';
  function esquinas(n) { ['tl', 'tr', 'bl', 'br'].forEach(function (p) { var e = el('span', 'esq ' + p); e.setAttribute('aria-hidden', 'true'); n.appendChild(e); }); }
  function ficha(s, base, t) {
    var art = el('article', 'card sol-ficha aparece');
    var fc = el('div', 'sol-foto'); fc.appendChild(el('div', 'foto-halo'));
    var mf = el('div', 'sol-foto-marco');
    if (s.foto) {
      var img = new Image(); var src = String(s.foto).trim();
      img.src = /^https:\/\//i.test(src) ? src : base + src.replace(/^\/+/, '');
      img.alt = s.nombre; img.loading = 'lazy'; img.decoding = 'async'; mf.appendChild(img);
    }
    fc.appendChild(mf); esquinas(fc);
    var tx = el('div', 'sol-txt');
    var q = el('div', 'sol-quien'); q.appendChild(el('b', null, s.nombre)); if (s.cargo) q.appendChild(el('span', null, s.cargo)); tx.appendChild(q);
    var r = s.registro;
    if (r && (r.tipo || r.numero)) {
      var conUrl = r.url && /^https:\/\//i.test(r.url), rg = el(conUrl ? 'a' : 'div', 'sol-reg');
      if (conUrl) { rg.href = r.url; rg.target = '_blank'; rg.rel = 'noopener'; }
      rg.insertAdjacentHTML('afterbegin', ESCUDO_SVG);
      var rt = el('span', 'sol-reg-txt'); rt.appendChild(el('b', null, t.reg_chip));
      var tipo = (document.documentElement.lang === 'en' && r.tipo_en) || r.tipo;
      var det = [tipo, r.numero ? (t.reg_n + ' ' + r.numero) : ''].filter(Boolean).join(' · ');
      if (det) rt.appendChild(el('span', null, det));
      rg.appendChild(rt); tx.appendChild(rg);
    }
    var tec = Array.isArray(s.tecnologias) ? s.tecnologias : String(s.tecnologias || '').split(',');
    tec = tec.map(function (x) { return String(x).trim(); }).filter(Boolean);
    if (tec.length) { var ch = el('div', 'chips'); tec.slice(0, 6).forEach(function (x) { ch.appendChild(el('span', 'chip', x)); }); tx.appendChild(ch); }
    tx.appendChild(el('h3', 'sol-h', s.desarrollo));
    if (s.descripcion) tx.appendChild(el('p', 'sol-p', s.descripcion));
    if (s.motivacion) { var bq = el('blockquote', 'sol-motiv'); bq.appendChild(el('span', 'k', t.motiv)); bq.appendChild(el('p', null, s.motivacion)); tx.appendChild(bq); }
    var vs = el('div', 'sol-videos'); vs.appendChild(videoCaja(s.video_funciones, t.v1, t)); vs.appendChild(videoCaja(s.video_caso, t.v2, t)); tx.appendChild(vs);
    if (s.enlace && /^https:\/\//i.test(s.enlace)) {
      var a = el('a', 'enlace-demo', (t.perfil || '') + ' '); a.href = s.enlace; a.target = '_blank'; a.rel = 'noopener';
      var f = el('span', null, '→'); f.setAttribute('aria-hidden', 'true'); a.appendChild(f); tx.appendChild(a);
    }
    art.appendChild(fc); art.appendChild(tx);
    return art;
  }
  function vacio(caja, t) {
    var w = el('div', 'sol-vacio aparece');
    var a = el('div', 'sol-vacio-txt');
    a.appendChild(el('p', 'kicker', t.vacio_k)); a.appendChild(el('h3', null, t.vacio_h)); a.appendChild(el('p', 'lead-s', t.vacio_p));
    var b = el('a', 'btn btn-pri', t.vacio_btn); b.href = caja.getAttribute('data-publicar') || '#'; a.appendChild(b);
    var g = el('div', 'card sol-fantasma'); g.setAttribute('aria-hidden', 'true');
    g.appendChild(el('span', 'sol-fantasma-tag', t.fantasma));
    var top = el('div', 'fan-top'); top.appendChild(el('span', 'fan-foto'));
    var ln = el('div', 'fan-lineas'); ln.appendChild(el('span', 'fan-l fan-nombre', t.f_nombre)); ln.appendChild(el('span', 'fan-l fan-cargo', t.f_cargo)); ln.appendChild(el('span', 'fan-l fan-des', t.f_des));
    top.appendChild(ln); g.appendChild(top);
    var bar = el('div', 'fan-barras'); bar.appendChild(el('span')); bar.appendChild(el('span')); bar.appendChild(el('span')); g.appendChild(bar);
    var vv = el('div', 'fan-videos');
    [t.v1, t.v2].forEach(function (x) { var v = el('div', 'fan-v'); var c = el('span', 'fan-play'); v.appendChild(c); v.appendChild(el('small', null, x)); vv.appendChild(v); });
    g.appendChild(vv);
    w.appendChild(a); w.appendChild(g); caja.appendChild(w);
  }
  var caja = document.getElementById('soluciones-lista');
  if (caja) {
    var t = lee(caja), base = caja.getAttribute('data-media-base') || '';
    var enLinea = /^https?:$/.test(location.protocol);
    (enLinea ? fetch(caja.getAttribute('data-fuente'), { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : []; }).catch(function () { return []; }) : Promise.resolve([]))
      .then(function (d) {
        var lista = Array.isArray(d) ? d : (d && Array.isArray(d.soluciones) ? d.soluciones : []);
        lista = lista.filter(function (s) { return s && s.publicar !== false && s.nombre && s.desarrollo; });
        caja.replaceChildren();
        if (!lista.length) { vacio(caja, t); return; }
        lista.forEach(function (s) { caja.appendChild(ficha(s, base, t)); });
      });
  }

  var form = document.getElementById('form-publicar') || document.getElementById('form-curso');
  if (!form) return;
  var tf = lee(form), ok = document.getElementById('publicar-ok');
  if (/[?&]enviado=1\b/.test(location.search) && ok) {
    var oa = ok.querySelector('.ok-acomp'); if (oa && /[?&]acomp=1\b/.test(location.search)) oa.hidden = false;
    form.hidden = true; ok.hidden = false; ok.focus({ preventScroll: true });
    window.scrollTo(0, 0);
    return;
  }
  var reVideo = /^https:\/\/([\w-]+\.)*(youtube\.com|youtu\.be|youtube-nocookie\.com|drive\.google\.com|onedrive\.live\.com|1drv\.ms|sharepoint\.com)\//i;
  function marca(id, msg) {
    var c = form.querySelector('[data-campo="' + id + '"]'); if (!c) return;
    c.classList.toggle('error', !!msg);
    var e = c.querySelector('.err'); if (e) e.textContent = msg || '';
    var i = c.querySelector('input,textarea'); if (i) i.setAttribute('aria-invalid', msg ? 'true' : 'false');
  }
  function valida(i) {
    var v = (i.value || '').trim(), id = i.id;
    if (i.type === 'checkbox') return (!i.required || i.checked) ? '' : tf.err_consent;
    if (i.type === 'file') {
      var f = i.files && i.files[0]; if (!f) return tf.err_foto;
      if (!/^image\/(jpeg|png|webp)$/.test(f.type)) return tf.err_foto;
      if (f.size > 5 * 1024 * 1024) return tf.err_foto_peso;
      return '';
    }
    if (!v) return i.required ? tf.err_req : '';
    if (i.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return tf.err_email;
    if (i.type === 'url' && !/^https:\/\/\S+\.\S+/i.test(v)) return tf.err_url;
    if (i.hasAttribute('data-video') && !reVideo.test(v)) return tf.err_video;
    return '';
  }
  var campos = Array.prototype.slice.call(form.querySelectorAll('input[id^="f-"],textarea[id^="f-"]'));
  campos.forEach(function (i) {
    var ev = (i.type === 'checkbox' || i.type === 'file') ? 'change' : 'blur';
    i.addEventListener(ev, function () { marca(i.id, valida(i)); });
    i.addEventListener('input', function () { if (i.closest('.campo').classList.contains('error')) marca(i.id, valida(i)); });
  });
  form.querySelectorAll('[data-contador]').forEach(function (ta) {
    var max = +ta.getAttribute('maxlength'), c = el('small', 'contador', '0 / ' + max);
    ta.parentNode.insertBefore(c, ta.nextSibling);
    ta.addEventListener('input', function () { c.textContent = ta.value.length + ' / ' + max; });
  });
  var reg = document.getElementById('f-reg'), regNum = form.querySelector('.reg-num'), acomp = document.getElementById('f-acomp');
  if (reg && regNum) {
    var syncReg = function () { var no = reg.value === 'No'; regNum.hidden = no; if (no) { var n = document.getElementById('f-regnum'); if (n) n.value = ''; } };
    reg.addEventListener('change', syncReg); syncReg();
  }
  if (acomp && /[?&]registro=1\b/.test(location.search)) acomp.checked = true;
  var info = document.getElementById('acomp-info');
  if (acomp && info) { var syncA = function () { info.hidden = !acomp.checked; }; acomp.addEventListener('change', syncA); syncA(); }
  var foto = document.getElementById('f-foto');
  if (foto) foto.addEventListener('change', function () {
    var prev = form.querySelector('.foto-prev'), txt = form.querySelector('.foto-btn-txt'), f = foto.files && foto.files[0];
    if (prev) { prev.style.backgroundImage = ''; prev.classList.remove('con-foto'); }
    if (f && /^image\//.test(f.type) && prev) {
      var u = URL.createObjectURL(f); prev.style.backgroundImage = 'url("' + u + '")'; prev.classList.add('con-foto');
      if (txt) txt.textContent = tf.foto_cambiar;
    }
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var primero = null;
    campos.forEach(function (i) { var m = valida(i); marca(i.id, m); if (m && !primero) primero = i; });
    var res = form.querySelector('.err-resumen');
    if (primero) { if (res) res.textContent = tf.err_resumen; primero.focus(); return; }
    if (res) res.textContent = '';
    var subj = form.querySelector('input[name="_subject"]'), des = document.getElementById('f-desarrollo'), nom = document.getElementById('f-nombre');
    if (subj) subj.value = tf.subject + ': ' + des.value.trim() + ' — ' + nom.value.trim();
    if (acomp && acomp.checked) {
      var ar = form.querySelector('input[name="_autoresponse"]'), nx = form.querySelector('input[name="_next"]');
      if (ar && tf.autoresp_acomp && ar.value.indexOf(tf.autoresp_acomp) < 0) ar.value += tf.autoresp_acomp;
      if (nx && !/[?&]acomp=1\b/.test(nx.value)) nx.value += '&acomp=1';
    }
    var btn = form.querySelector('button[type="submit"]');
    if (btn) { btn.disabled = true; btn.querySelector('.btn-txt').textContent = tf.enviando; }
    form.submit();
  });
})();

/* Formulario F-DDA-02 guiado */
(function () {
  'use strict';
  var form = document.getElementById('fdda');
  if (!form) return;
  var KEY = 'aedif-fdda02-v1', t = {};
  try { t = JSON.parse(form.getAttribute('data-t') || '{}'); } catch (e) {}
  var autores = 1, timer = null;
  var esc = window.CSS && CSS.escape ? CSS.escape : function (s) { return String(s).replace(/["\\]/g, '\\$&'); };
  function inputs(name) { return form.querySelectorAll('input[name="' + esc(name) + '"]'); }
  function cumple(cond) {
    if (cond.indexOf('&') >= 0) return cond.split('&').every(cumple);
    var ne = cond.indexOf('!=');
    if (ne > 0) return !cumple(cond.slice(0, ne) + '=' + cond.slice(ne + 2));
    var i = cond.indexOf('='), k = cond.slice(0, i), v = cond.slice(i + 1);
    var r = form.querySelector('input[name="' + esc(k) + '"][value="' + esc(v) + '"]:checked');
    if (r) return true;
    var tx = form.querySelector('input[name="' + esc(k) + '"]:not([type=radio]):not([type=checkbox])');
    return !!(tx && tx.value === v);
  }
  function aplicar() {
    form.querySelectorAll('[data-autor]').forEach(function (a) { a.hidden = +a.getAttribute('data-autor') > autores; });
    form.querySelectorAll('[data-show]').forEach(function (el) { el.hidden = !cumple(el.getAttribute('data-show')); });
    var ag = form.querySelector('[data-agregar]');
    if (ag) { ag.hidden = autores >= 3; ag.textContent = (ag.getAttribute('data-tpl') || '').replace('{n}', autores + 1); }
  }
  function visible(el) { return !el.closest('[hidden]'); }
  function lleno(ff) {
    var c = ff.querySelectorAll('input');
    for (var i = 0; i < c.length; i++) {
      if ((c[i].type === 'radio' || c[i].type === 'checkbox') ? c[i].checked : c[i].value.trim()) return true;
    }
    return false;
  }
  function progreso() {
    var tot = 0, ok = 0;
    form.querySelectorAll('[data-sec]').forEach(function (sec) {
      var n = 0, f = 0;
      sec.querySelectorAll('.ff:not([data-opc])').forEach(function (ff) { if (!visible(ff)) return; n++; if (lleno(ff)) f++; });
      tot += n; ok += f;
      var p = sec.querySelector('[data-prog]'); if (p) { p.textContent = f + '/' + n; p.hidden = n === 0; }
      sec.classList.toggle('completa', n > 0 && f === n);
      var li = document.querySelector('[data-ind="' + sec.id + '"]');
      if (li) { li.querySelector('.ind-p').textContent = n ? f + '/' + n : ''; li.classList.toggle('completa', n > 0 && f === n); }
    });
    var pct = tot ? Math.round(ok * 100 / tot) : 0;
    var b = document.querySelector('.fd-barra'); if (b) { b.setAttribute('aria-valuenow', pct); b.firstElementChild.style.width = pct + '%'; }
    var pc = document.querySelector('[data-pct]'); if (pc) pc.textContent = pct + '%';
  }
  function leer() {
    var d = { __autores: autores };
    form.querySelectorAll('input[name]').forEach(function (i) {
      if (i.type === 'radio') { if (i.checked) d[i.name] = i.value; }
      else if (i.type === 'checkbox') { if (i.checked) (d[i.name] = d[i.name] || []).push(i.value); }
      else if (i.value) d[i.name] = i.value;
    });
    return d;
  }
  function guardar() {
    clearTimeout(timer);
    timer = setTimeout(function () {
      try { localStorage.setItem(KEY, JSON.stringify(leer())); var g = document.querySelector('[data-guardado]'); if (g) g.textContent = t.guardado || ''; } catch (e) {}
    }, 300);
  }
  function cargar() {
    var d = null;
    try { d = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { d = null; }
    if (!d || typeof d !== 'object') return;
    autores = Math.min(3, Math.max(1, +d.__autores || 1));
    form.querySelectorAll('input[name]').forEach(function (i) {
      var v = d[i.name]; if (v == null) return;
      if (i.type === 'radio') i.checked = v === i.value;
      else if (i.type === 'checkbox') i.checked = Array.isArray(v) && v.indexOf(i.value) >= 0;
      else i.value = String(v);
    });
  }
  function refrescar() { aplicar(); progreso(); guardar(); }
  form.addEventListener('input', refrescar);
  form.addEventListener('change', refrescar);
  form.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b || !form.contains(b)) return;
    if (b.hasAttribute('data-agregar')) { autores = Math.min(3, autores + 1); refrescar(); var nv = form.querySelector('[data-autor="' + autores + '"] input'); if (nv) nv.focus(); }
    else if (b.hasAttribute('data-quitar')) {
      var n = +b.getAttribute('data-quitar');
      for (var k = n; k <= 3; k++) {
        var src = form.querySelector('[data-autor="' + (k + 1) + '"]'), dst = form.querySelector('[data-autor="' + k + '"]');
        dst.querySelectorAll('input[name]').forEach(function (i) {
          var nm = i.name.replace(/^a\d/, 'a' + (k + 1)), o = src ? src.querySelector('input[name="' + esc(nm) + '"]' + (i.type === 'radio' || i.type === 'checkbox' ? '[value="' + esc(i.value) + '"]' : '')) : null;
          if (i.type === 'radio' || i.type === 'checkbox') i.checked = !!(o && o.checked); else i.value = o ? o.value : '';
        });
      }
      autores = Math.max(1, autores - 1); refrescar();
    }
    else if (b.hasAttribute('data-copiar')) {
      ['nombre', 'sexo', 'doc', 'num', 'fnac', 'pais', 'fdef', 'dom', 'dir', 'dist', 'prov', 'dep', 'tel'].forEach(function (s) {
        var a = inputs('a1_' + s), p = inputs('p_' + s);
        if (!a.length || !p.length) return;
        if (a[0].type === 'radio') { var sel = form.querySelector('input[name="a1_' + s + '"]:checked'); p.forEach(function (x) { x.checked = !!sel && x.value === sel.value; }); }
        else p[0].value = a[0].value;
      });
      refrescar();
    }
  });
  var borrar = document.querySelector('[data-borrar]'), bt = null;
  if (borrar) borrar.addEventListener('click', function () {
    if (!borrar.classList.contains('confirmar')) {
      borrar.classList.add('confirmar'); borrar.textContent = t.borrar2 || '';
      clearTimeout(bt); bt = setTimeout(function () { borrar.classList.remove('confirmar'); borrar.textContent = t.borrar || ''; }, 4000);
      return;
    }
    clearTimeout(bt); borrar.classList.remove('confirmar'); borrar.textContent = t.borrar || '';
    try { localStorage.removeItem(KEY); } catch (e) {}
    form.reset(); autores = 1; aplicar(); progreso();
    var g = document.querySelector('[data-guardado]'); if (g) g.textContent = '';
  });
  /* Formato oficial lleno: escribe cada dato sobre el PDF oficial F-DDA-02/03 (pdf-lib, en el navegador) */
  var mapa = [];
  try { mapa = JSON.parse((document.getElementById('fdda-mapa') || {}).textContent || '[]'); } catch (e) { mapa = []; }
  var PDF_H = 842.04;
  function val(id) {
    var ins = inputs(id); if (!ins.length || !visible(ins[0])) return '';
    if (ins[0].type === 'radio' || ins[0].type === 'checkbox') { var c = form.querySelector('input[name="' + esc(id) + '"]:checked'); return c ? c.value : ''; }
    return ins[0].value.trim();
  }
  function cargarLib(src) {
    if (window.PDFLib) return Promise.resolve();
    return new Promise(function (ok, ko) { var sc = document.createElement('script'); sc.src = src; sc.onload = ok; sc.onerror = ko; document.head.appendChild(sc); });
  }
  function fechaPartes(v) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v || ''); return m ? [m[3], m[2], m[1]] : null; }
  async function construirPDF() {
    await cargarLib(form.getAttribute('data-pdflib'));
    var L = window.PDFLib;
    var bytes = await fetch(form.getAttribute('data-pdf')).then(function (r) { if (!r.ok) throw new Error('pdf'); return r.arrayBuffer(); });
    var doc = await L.PDFDocument.load(bytes);
    var font = await doc.embedFont(L.StandardFonts.Helvetica);
    var negrita = await doc.embedFont(L.StandardFonts.HelveticaBold);
    var negro = L.rgb(0.05, 0.05, 0.1), pages = doc.getPages();
    function limpio(t) {
      var o = '';
      for (var i = 0; i < t.length; i++) { var ch = t[i]; try { font.encodeText(ch); o += ch; } catch (e) { o += '?'; } }
      return o;
    }
    function texto(pg, t, b, centro) {
      t = limpio(String(t)); if (!t) return;
      var x0 = b[0], top = b[1], x1 = b[2], bot = b[3], w = x1 - x0 - 8, h = bot - top, size = Math.min(9, h * 0.68);
      while (size > 5.5 && font.widthOfTextAtSize(t, size) > w) size -= 0.25;
      while (t.length > 1 && font.widthOfTextAtSize(t, size) > w) t = t.slice(0, -2) + '…';
      var tw = font.widthOfTextAtSize(t, size);
      var x = centro ? x0 + (x1 - x0 - tw) / 2 : x0 + 4;
      var y = PDF_H - bot + (h - size * 0.72) / 2;
      pg.drawText(t, { x: x, y: y, size: size, font: font, color: negro });
    }
    mapa.forEach(function (m) {
      var pg = pages[m.p]; if (!pg) return;
      if (m.if && val(m.if[0]) !== m.if[1]) return;
      if (m.k === 'f') { texto(pg, m.txt, m.b); return; }
      var v = val(m.id); if (!v) return;
      if (m.k === 'x') {
        if (v !== m.v) return;
        var bx = m.b, hx = bx[3] - bx[1], sx = Math.min(10, hx * 0.92), wx = negrita.widthOfTextAtSize('X', sx);
        pg.drawText('X', { x: bx[0] + (bx[2] - bx[0] - wx) / 2, y: PDF_H - bx[3] + (hx - sx * 0.72) / 2, size: sx, font: negrita, color: negro });
        return;
      }
      if (m.k === 'd' || m.k === 'd3') {
        var f = fechaPartes(v); if (!f) return;
        if (m.k === 'd') { texto(pg, f.join('/'), m.b); return; }
        var b = m.b, c = m.c;
        texto(pg, f[0], [b[0], b[1], c[0], b[3]], true);
        texto(pg, f[1], [c[1], b[1], c[2], b[3]], true);
        texto(pg, f[2], [c[3], b[1], b[2], b[3]], true);
        return;
      }
      texto(pg, (m.pre || '') + v, m.b);
    });
    return await doc.save();
  }
  window.__fddaPDF = construirPDF;
  var bb = document.querySelector('[data-borrador]'), bbTxt = bb ? bb.textContent : '';
  if (bb) bb.addEventListener('click', async function () {
    var err = document.querySelector('[data-pdf-error]'); if (err) err.textContent = '';
    bb.disabled = true; bb.textContent = t.generando || bbTxt;
    try {
      var out = await construirPDF();
      var url = URL.createObjectURL(new Blob([out], { type: 'application/pdf' }));
      var a = document.createElement('a'); a.href = url; a.download = t.archivo || 'F-DDA-02-03.pdf';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
    } catch (e) { if (err) err.textContent = t.error_pdf || ''; }
    bb.disabled = false; bb.textContent = bbTxt;
  });
  cargar(); aplicar(); progreso();
})();

/* Pestañas del inicio: cada parte de la web se muestra sola */
(function () {
  'use strict';
  var paneles = document.querySelectorAll('main > section[data-panel]');
  if (!paneles.length) return;
  var links = document.querySelectorAll('.nav nav a[href^="#"]');
  function destino() {
    var id = ''; try { id = decodeURIComponent(location.hash.replace(/^#/, '')); } catch (e) {}
    var n = id ? document.getElementById(id) : null, s = n ? n.closest('main > section[data-panel]') : null;
    return { panel: s ? s.getAttribute('data-panel') : 'inicio', nodo: s ? n : null };
  }
  function ir(mover) {
    var d = destino(), primero = null;
    paneles.forEach(function (s) {
      var on = s.getAttribute('data-panel') === d.panel;
      s.classList.toggle('panel-on', on);
      if (on && !primero) primero = s;
    });
    links.forEach(function (a) {
      if (a.getAttribute('href').slice(1) === d.panel) {
        a.setAttribute('aria-current', 'true');
        var nav = a.parentNode; if (nav && nav.scrollWidth > nav.clientWidth) nav.scrollLeft = a.offsetLeft - (nav.clientWidth - a.offsetWidth) / 2;
      } else a.removeAttribute('aria-current');
    });
    if (!mover) return;
    if (d.nodo && d.nodo !== primero) d.nodo.scrollIntoView({ behavior: 'instant', block: 'start' });
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }
  window.addEventListener('hashchange', function () { ir(true); });
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (a && a.getAttribute('href').length > 1 && a.getAttribute('href') === location.hash) { e.preventDefault(); ir(true); }
  });
  ir(!!location.hash);
})();

/* Cursos: fichas desde assets/data/cursos.json */
(function () {
  'use strict';
  var caja = document.getElementById('cursos-lista');
  if (!caja) return;
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  var t = {}; try { t = JSON.parse(caja.getAttribute('data-t') || '{}'); } catch (e) {}
  var base = caja.getAttribute('data-media-base') || '';
  function ficha(c) {
    var a = el('article', 'card cur-ficha aparece');
    if (c.portada) {
      var src = String(c.portada).trim(), img = new Image();
      img.src = /^https:\/\//i.test(src) ? src : base + src.replace(/^\/+/, '');
      img.alt = ''; img.loading = 'lazy'; img.decoding = 'async';
      var m = el('div', 'cur-portada'); m.appendChild(img); a.appendChild(m);
    }
    var b = el('div', 'cur-txt');
    var ch = [c.nivel, c.duracion, c.modalidad].map(function (x) { return String(x || '').trim(); }).filter(Boolean);
    if (ch.length) { var cs = el('div', 'chips'); ch.forEach(function (x) { cs.appendChild(el('span', 'chip', x)); }); b.appendChild(cs); }
    b.appendChild(el('h3', null, c.titulo));
    if (c.descripcion) b.appendChild(el('p', 'cur-p', c.descripcion));
    var q = el('p', 'cur-inst'); q.appendChild(el('span', null, (t.por || '') + ' ')); q.appendChild(el('b', null, c.instructor));
    if (c.cargo) q.appendChild(el('small', null, c.cargo));
    b.appendChild(q);
    var pie = el('div', 'cur-pie');
    if (c.precio) pie.appendChild(el('span', 'cur-precio', c.precio));
    if (c.enlace && /^https:\/\//i.test(c.enlace)) {
      var l = el('a', 'btn btn-pri', (t.ver || '') + ' '); l.href = c.enlace; l.target = '_blank'; l.rel = 'noopener sponsored';
      var f = el('span', null, '↗'); f.setAttribute('aria-hidden', 'true'); l.appendChild(f); pie.appendChild(l);
    }
    b.appendChild(pie); a.appendChild(b);
    return a;
  }
  function vacio() {
    var w = el('div', 'sol-vacio aparece'), a = el('div', 'sol-vacio-txt');
    a.appendChild(el('p', 'kicker', t.vacio_k)); a.appendChild(el('h3', null, t.vacio_h)); a.appendChild(el('p', 'lead-s', t.vacio_p));
    var b = el('a', 'btn btn-pri', t.vacio_btn); b.href = caja.getAttribute('data-publicar') || '#'; a.appendChild(b);
    var g = el('div', 'card sol-fantasma cur-fantasma'); g.setAttribute('aria-hidden', 'true');
    g.appendChild(el('span', 'sol-fantasma-tag', t.fantasma));
    g.appendChild(el('span', 'cur-fan-portada'));
    var cs = el('div', 'chips'); (t.f_chips || []).forEach(function (x) { cs.appendChild(el('span', 'chip', x)); }); g.appendChild(cs);
    g.appendChild(el('span', 'fan-l fan-des', t.f_titulo)); g.appendChild(el('span', 'fan-l fan-cargo', t.f_inst));
    var bar = el('div', 'fan-barras'); bar.appendChild(el('span')); bar.appendChild(el('span')); g.appendChild(bar);
    w.appendChild(a); w.appendChild(g); caja.appendChild(w);
  }
  var enLinea = /^https?:$/.test(location.protocol);
  (enLinea ? fetch(caja.getAttribute('data-fuente'), { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : []; }).catch(function () { return []; }) : Promise.resolve([]))
    .then(function (d) {
      var lista = (Array.isArray(d) ? d : []).filter(function (c) { return c && c.publicar !== false && c.titulo && c.instructor; });
      caja.replaceChildren();
      if (!lista.length) { vacio(); return; }
      caja.classList.add('cur-grid');
      lista.forEach(function (c) { caja.appendChild(ficha(c)); });
    });
})();

/* Video de la portada: en silencio mientras se ve; con sonido al pedirlo */
(function () {
  'use strict';
  var v = document.getElementById('vid-portada');
  if (!v) return;
  var marco = document.getElementById('vid-marco'), bs = marco.querySelector('.vid-sonido'), bf = marco.querySelector('.vid-full'), bp = marco.querySelector('.vid-play');
  var lab = bs.querySelector('span');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var visible = false;
  function jugar() { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
  function modo(sonido) {
    marco.classList.toggle('con-sonido', sonido);
    bs.setAttribute('aria-pressed', sonido ? 'true' : 'false');
    lab.textContent = sonido ? bs.dataset.on : bs.dataset.off;
    v.muted = !sonido; v.loop = !sonido; v.controls = sonido;
  }
  function conSonido() {
    if (window.speechSynthesis) { try { window.speechSynthesis.cancel(); } catch (e) {} }
    modo(true); v.currentTime = 0; jugar(); marco.classList.add('activo');
  }
  function vistaPrevia() { modo(false); if (!reduce && visible) jugar(); else v.pause(); }
  bs.addEventListener('click', function () { if (v.muted) conSonido(); else vistaPrevia(); });
  bp.addEventListener('click', conSonido);
  v.addEventListener('click', function () { if (v.muted) conSonido(); });
  v.addEventListener('ended', function () { vistaPrevia(); v.currentTime = 0; });
  bf.addEventListener('click', function () {
    if (v.muted) conSonido();
    if (v.requestFullscreen) v.requestFullscreen().catch(function () {});
    else if (v.webkitEnterFullscreen) v.webkitEnterFullscreen();
  });
  if (reduce) { marco.classList.add('quieto'); return; }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        visible = e.isIntersecting;
        if (visible) { if (v.muted || marco.classList.contains('activo')) jugar(); } else v.pause();
      });
    }, { threshold: 0.35 }).observe(v);
  } else { visible = true; jugar(); }
})();
