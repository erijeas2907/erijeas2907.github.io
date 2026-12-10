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
