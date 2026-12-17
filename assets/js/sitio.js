window.AEDIF_BOT_CFG = {"bot": {"es": {"titulo": "Asistente AEDIF", "estado": "Responde al instante", "lanzador": "Abrir el asistente", "burbuja": "¿Te ayudo a encontrar lo que buscas?", "hola": "¡Hola! Soy el asistente de AEDIF. Te cuento sobre nuestras herramientas, servicios, soluciones y cursos, o te ayudo a escribirnos. ¿Qué te interesa?", "menu": [["VAADE", "vaade"], ["KREKT", "krekt"], ["Servicios", "servicios"], ["Soluciones innovadoras", "soluciones"], ["Cursos", "cursos"], ["Proteger mi desarrollo", "indecopi"], ["Pedir una propuesta", "contacto"]], "placeholder": "Escribe tu pregunta…", "enviar": "Enviar", "reiniciar": "Reiniciar", "agrandar": "Agrandar", "minimizar": "Minimizar", "cerrar": "Cerrar", "nota": "Asistente automático. Para algo puntual, déjanos tu mensaje.", "otra": "¿Algo más? Elige un tema o escríbeme.", "no_se": "No tengo esa respuesta todavía. Puedo ayudarte con VAADE, KREKT, nuestros servicios, Soluciones innovadoras o Cursos. Si prefieres, déjanos tu mensaje y te respondemos.", "form_t": "Déjanos tu mensaje y te respondemos por correo.", "f_nombre": "Nombre", "f_email": "Correo", "f_msj": "¿En qué te podemos ayudar?", "f_enviar": "Enviar mensaje", "f_cancelar": "Cancelar", "f_err": "Completa tu nombre, un correo válido y tu mensaje.", "f_asunto": "Consulta desde el asistente AEDIF", "f_ok": "¡Gracias! Recibimos tu mensaje y te responderemos al correo que dejaste.", "temas": "Temas consultados", "intenciones": [{"id": "saludo", "k": ["hola", "buenas", "buen dia", "buenos dias", "buenas tardes", "buenas noches", "que tal", "hey"], "r": "¡Hola! ¿Sobre qué quieres saber?", "menu": true}, {"id": "vaade", "k": ["vaade", "visor", "federad", "viewer", "aps", "autodesk platform", "forma", "navisworks", "visualizar", "comparar versiones", "curva s", "4d"], "r": "**VAADE** es nuestro visor web de modelos federados, construido sobre Autodesk Platform Services. Reúne en un solo lugar la revisión (filtros, sectores, comparación de versiones), la coordinación (interferencias con matriz por especialidad), la calidad (auditor de diseño, LOD, parámetros) y el seguimiento (cronograma 4D, curva S e incidencias con Autodesk Forma).", "a": [["Ver VAADE", "#herramientas"], ["Pedir una demo", "form:Quiero una demostración de VAADE."]]}, {"id": "krekt", "k": ["krekt", "auditor", "auditoria", "revit", "checkset", "parametro", "calidad del modelo", "add-in", "complemento", "inventario", "forense", "dwg"], "r": "**KREKT** es nuestro auditor de calidad de modelos para Revit. Revisa el cumplimiento de los requisitos BIM con sus módulos Checkset, Forense DWG, Parámetros e Inventarios, y entrega los resultados en tableros HTML interactivos: una versión ejecutiva y otra para el contratista.", "a": [["Ver KREKT", "#herramientas"], ["Pedir una demo", "form:Quiero una demostración de KREKT."]]}, {"id": "servicios", "k": ["servicio", "consultor", "ofrecen", "que hacen", "a que se dedican", "ayudan", "asesor"], "r": "Trabajamos en cuatro frentes: **Gestión BIM** (requisitos, BEP y control de entregables según NTP-ISO 19650), **Calidad y auditoría de modelos**, **Gestión de proyectos y contratos NEC** (NEC3 y NEC4, alertas tempranas, 4D y 5D) y **Capacitación**.", "a": [["Ver servicios", "#servicios"], ["Pedir una propuesta", "form"]]}, {"id": "gestion", "k": ["bep", "eir", "oir", "air", "pir", "requisito", "iso 19650", "19650", "ntp", "entregable", "plan de ejecucion", "terminos de referencia", "tdr", "bases", "lod", "loin"], "r": "En **Gestión BIM** definimos qué información se pide, cómo se entrega y cómo se acepta: requisitos BIM para términos de referencia y bases, Plan de Ejecución BIM (BEP) con matriz de responsabilidades y control de entregables según la NTP-ISO 19650.", "a": [["Ver servicios", "#servicios"], ["Consultar mi caso", "form:Quiero apoyo con la gestión BIM de mi proyecto."]]}, {"id": "nec", "k": ["nec", "ecc", "psc", "contrato", "alerta temprana", "evento compensable", "early warning", "compensation event"], "r": "Administramos contratos **NEC3 y NEC4** (ECC y PSC): alertas tempranas, eventos compensables, planificación 4D, control 5D y tableros de avance con datos del modelo. El fundador está certificado en NEC3 y NEC4 por UKDT (Reino Unido).", "a": [["Ver servicios", "#servicios"], ["Consultar mi contrato", "form:Quiero apoyo con un contrato NEC."]]}, {"id": "4d5d", "k": ["5d", "metrado", "costo", "presupuesto", "cronograma", "planificacion", "avance", "valorizacion"], "r": "Conectamos el modelo con el plazo y el costo: **planificación 4D, control 5D** y tableros de avance con datos del modelo. También lo enseñamos en nuestras capacitaciones.", "a": [["Ver servicios", "#servicios"], ["Consultar", "form:Quiero información sobre 4D y 5D."]]}, {"id": "capacitacion", "k": ["capacitacion", "capacitar", "formacion", "taller", "entrenamiento", "equipo", "aprender", "clases", "facility", "fm"], "r": "Formamos equipos que aplican BIM en sus propios proyectos: **BIM 4D y 5D, facility management con BIM, gestión de la información (NTP-ISO 19650)** y programas a medida para entidades y empresas.", "a": [["Ver capacitación", "#servicios"], ["Ver cursos", "#cursos"], ["Pedir un programa", "form:Quiero una capacitación para mi equipo."]]}, {"id": "soluciones", "k": ["solucion", "integracion", "plugin", "plug-in", "script", "dynamo", "pyrevit", "programe", "programa que", "desarrolle", "desarrollo propio", "mi herramienta", "publicar mi", "app"], "r": "En **Soluciones innovadoras** mostramos desarrollos BIM de la comunidad con el nombre de su autor y sus videos. Envías tu propuesta por un formulario, la revisamos y te damos feedback. Además, te acompañamos sin costo a registrar tu desarrollo ante Indecopi.", "a": [["Ver Soluciones", "#soluciones"], ["Publicar mi desarrollo", "p:publicar"]]}, {"id": "cursos", "k": ["curso", "instructor", "enseñar", "ensenar", "dictar", "docente", "vender mi curso", "publicar curso"], "r": "En la pestaña **Cursos** publicamos cursos de BIM y gestión de proyectos creados por profesionales en ejercicio. Si enseñas, puedes proponer el tuyo: lo revisamos, acordamos las condiciones por escrito y lo publicamos con la marca AEDIF. Los cursos se toman en el **Aula AEDIF**, entrando con tu cuenta de Google.", "a": [["Ir al aula", "p:aula"], ["Ver cursos", "#cursos"], ["Proponer mi curso", "p:cursos"]]}, {"id": "aportes", "k": ["aporte", "comunidad", "video gratis", "videos gratis", "gratuito", "youtube", "linkedin", "tutorial", "contenido gratis"], "r": "En **Aportes a la comunidad** compartimos videos cortos y gratuitos sobre gestión BIM y gestión de proyectos, con lecciones de proyectos reales. Puedes verlos en la web y comentar en LinkedIn.", "a": [["Ver aportes", "#aportes"], ["Ir al aula", "p:aula"]]}, {"id": "aula", "k": ["aula", "mis cursos", "iniciar sesion", "ingresar al curso", "entrar al curso", "acceso al curso", "no puedo entrar", "inscrib", "matricul", "compre el curso", "ya pague", "yape", "plin", "comprobante", "clases grabadas"], "r": "En el **Aula AEDIF** entras con tu cuenta de Google (si usas Outlook o Hotmail, puedes crear una cuenta de Google con ese mismo correo). Para inscribirte en un curso pagas por Yape, Plin o transferencia y envías el número de operación desde el aula; en cuanto confirmamos el pago, el curso aparece en «Mis cursos».", "a": [["Ir al aula", "p:aula"], ["Tengo un problema con mi acceso", "form:Tengo un problema para entrar a mi curso en el aula."]]}, {"id": "indecopi", "k": ["indecopi", "propiedad intelectual", "derecho de autor", "derechos de autor", "registrar", "registro", "proteger", "patente", "software registrado"], "r": "Tenemos una guía paso a paso para **proteger tu desarrollo ante Indecopi** y un formulario guiado que llena el formato oficial F-DDA-02/03 y lo descarga en PDF, todo en tu navegador.", "a": [["Ver la guía", "p:proteger"], ["Llenar el formulario", "p:formulario"]]}, {"id": "precio", "k": ["precio", "costo", "cuanto", "tarifa", "licencia", "cotiza", "pagar", "plan", "suscripcion"], "r": "VAADE y KREKT se ofrecen **bajo licencia o como parte de nuestros servicios**, y cada servicio se cotiza según el alcance del proyecto. Cuéntanos qué necesitas y te enviamos una propuesta.", "a": [["Pedir una propuesta", "form:Quiero una propuesta para "]]}, {"id": "demo", "k": ["demo", "demostracion", "prueba", "probar", "ver funcionando"], "r": "Con gusto te mostramos **VAADE** y **KREKT** funcionando. Déjanos tus datos y coordinamos la demostración.", "a": [["Pedir una demo", "form:Quiero una demostración de VAADE y KREKT."]]}, {"id": "contacto", "k": ["contacto", "contactar", "correo", "email", "mail", "escribir", "llamar", "telefono", "whatsapp", "hablar con", "propuesta", "reunion", "agendar"], "r": "Déjanos tu mensaje aquí mismo y te respondemos por correo.", "a": [["Escribir mensaje", "form"]]}, {"id": "nosotros", "k": ["quien", "quienes", "experiencia", "fundador", "nosotros", "empresa", "aedif es", "trayectoria", "erick"], "r": "AEDIF nace de la experiencia de su fundador en la gestión BIM de proyectos de infraestructura pública: **12 años** en proyectos de infraestructura, **9** en gestión y coordinación BIM y **6** aplicando BIM en contratos NEC, con certificación NEC3 y NEC4 (UKDT, Reino Unido).", "a": [["Ver Nosotros", "#nosotros"]]}, {"id": "lugar", "k": ["donde", "ubicad", "lima", "peru", "remoto", "presencial", "pais", "ciudad"], "r": "Estamos en **Lima, Perú**, y trabajamos de forma presencial y remota.", "a": [["Escribirnos", "form"]]}, {"id": "gracias", "k": ["gracias", "genial", "perfecto", "excelente", "chao", "adios", "hasta luego"], "r": "¡Gracias a ti! Si necesitas algo más, aquí estaré.", "menu": true}]}, "en": {"titulo": "AEDIF Assistant", "estado": "Instant answers", "lanzador": "Open the assistant", "burbuja": "Can I help you find something?", "hola": "Hi! I'm the AEDIF assistant. I can tell you about our tools, services, solutions and courses, or help you get in touch. What are you interested in?", "menu": [["VAADE", "vaade"], ["KREKT", "krekt"], ["Services", "servicios"], ["Innovative solutions", "soluciones"], ["Courses", "cursos"], ["Protect my work", "indecopi"], ["Request a proposal", "contacto"]], "placeholder": "Type your question…", "enviar": "Send", "reiniciar": "Restart", "agrandar": "Enlarge", "minimizar": "Minimise", "cerrar": "Close", "nota": "Automated assistant. For anything specific, leave us a message.", "otra": "Anything else? Pick a topic or type a question.", "no_se": "I don't have that answer yet. I can help with VAADE, KREKT, our services, Innovative solutions or Courses. Or leave us a message and we'll reply.", "form_t": "Leave us a message and we'll reply by email.", "f_nombre": "Name", "f_email": "Email", "f_msj": "How can we help?", "f_enviar": "Send message", "f_cancelar": "Cancel", "f_err": "Please enter your name, a valid email and your message.", "f_asunto": "Enquiry from the AEDIF assistant", "f_ok": "Thank you! We received your message and will reply to the email you left.", "temas": "Topics viewed", "intenciones": [{"id": "saludo", "k": ["hello", "hi", "hey", "good morning", "good afternoon", "hola"], "r": "Hi! What would you like to know?", "menu": true}, {"id": "vaade", "k": ["vaade", "viewer", "federated", "aps", "autodesk platform", "forma", "navisworks", "compare versions", "s-curve", "4d"], "r": "**VAADE** is our web viewer for federated models, built on Autodesk Platform Services. It brings review (filters, zones, version comparison), coordination (clashes with a discipline matrix), quality (design auditor, LOD, parameters) and tracking (4D schedule, S-curve and issues synced with Autodesk Forma) into one place.", "a": [["See VAADE", "#herramientas"], ["Request a demo", "form:I'd like a demo of VAADE."]]}, {"id": "krekt", "k": ["krekt", "auditor", "audit", "revit", "checkset", "parameter", "model quality", "add-in", "plugin for revit", "inventory", "forensic", "dwg"], "r": "**KREKT** is our model-quality auditor for Revit. It checks compliance with BIM requirements through its Checkset, DWG Forensics, Parameters and Inventories modules, and delivers interactive HTML dashboards: an executive version and one for the contractor.", "a": [["See KREKT", "#herramientas"], ["Request a demo", "form:I'd like a demo of KREKT."]]}, {"id": "servicios", "k": ["service", "consult", "what do you do", "offer", "help with", "advice"], "r": "We work on four fronts: **BIM management** (requirements, BEP and deliverable control under ISO 19650), **Model quality and audits**, **Project and NEC contract management** (NEC3 and NEC4, early warnings, 4D and 5D) and **Training**.", "a": [["See services", "#servicios"], ["Request a proposal", "form"]]}, {"id": "gestion", "k": ["bep", "eir", "oir", "air", "pir", "requirement", "iso 19650", "19650", "deliverable", "execution plan", "terms of reference", "lod", "loin"], "r": "In **BIM management** we define what information is required, how it is delivered and how it is accepted: BIM requirements for terms of reference and tender documents, a BIM Execution Plan (BEP) with a responsibility matrix, and deliverable control under ISO 19650.", "a": [["See services", "#servicios"], ["Ask about my project", "form:I'd like help with BIM management on my project."]]}, {"id": "nec", "k": ["nec", "ecc", "psc", "contract", "early warning", "compensation event"], "r": "We manage **NEC3 and NEC4** contracts (ECC and PSC): early warnings, compensation events, 4D planning, 5D control and progress dashboards fed by the model. Our founder holds NEC3 and NEC4 certification from UKDT (United Kingdom).", "a": [["See services", "#servicios"], ["Ask about my contract", "form:I'd like help with an NEC contract."]]}, {"id": "4d5d", "k": ["5d", "quantity", "cost", "budget", "schedule", "planning", "progress"], "r": "We connect the model with time and cost: **4D planning, 5D control** and progress dashboards fed by the model. We also teach it in our training.", "a": [["See services", "#servicios"], ["Ask us", "form:I'd like information about 4D and 5D."]]}, {"id": "capacitacion", "k": ["training", "train", "workshop", "team", "learn", "classes", "facility", "fm"], "r": "We train teams to apply BIM on their own projects: **4D and 5D BIM, facility management with BIM, information management (ISO 19650)** and tailored programmes for public bodies and companies.", "a": [["See training", "#servicios"], ["See courses", "#cursos"], ["Request a programme", "form:I'd like training for my team."]]}, {"id": "soluciones", "k": ["solution", "integration", "plugin", "plug-in", "script", "dynamo", "pyrevit", "i built", "my tool", "publish my", "app"], "r": "In **Innovative solutions** we showcase BIM developments from the community, with the author's name and videos. You send your proposal through a form, we review it and give you feedback. We also help you register your work with Indecopi, at no cost.", "a": [["See Solutions", "#soluciones"], ["Publish my work", "p:publicar"]]}, {"id": "cursos", "k": ["course", "instructor", "teach", "lecturer", "sell my course", "publish a course"], "r": "The **Courses** tab lists BIM and project management courses created by practising professionals. If you teach, you can propose yours: we review it, agree the terms in writing and publish it under the AEDIF brand. Courses are taken in the **AEDIF Campus** (in Spanish), signing in with your Google account.", "a": [["Go to the campus", "p:aula"], ["See courses", "#cursos"], ["Propose my course", "p:cursos"]]}, {"id": "aportes", "k": ["contribution", "community", "free video", "free videos", "youtube", "linkedin", "tutorial", "free content"], "r": "In **Community** we share short, free videos on BIM management and project management, with lessons from real projects (in Spanish). Watch them on the site and join the conversation on LinkedIn.", "a": [["See contributions", "#aportes"], ["Go to the campus", "p:aula"]]}, {"id": "aula", "k": ["campus", "my courses", "sign in", "log in", "login", "access my course", "can't access", "enrol", "enroll", "i paid", "receipt"], "r": "In the **AEDIF Campus** you sign in with your Google account (if you use Outlook or Hotmail, you can create a Google account with that same address). To enrol, you pay by Yape, Plin or bank transfer and submit the operation number from the campus; once we confirm the payment, the course appears under «Mis cursos».", "a": [["Go to the campus", "p:aula"], ["I have an access problem", "form:I have a problem accessing my course in the campus."]]}, {"id": "indecopi", "k": ["indecopi", "intellectual property", "copyright", "register", "registration", "protect", "patent"], "r": "We have a step-by-step guide to **protect your work with Indecopi**, Peru's IP office, and a guided form that fills in the official F-DDA-02/03 form and downloads it as a PDF, all in your browser.", "a": [["See the guide", "p:proteger"], ["Fill in the form", "p:formulario"]]}, {"id": "precio", "k": ["price", "cost", "how much", "fee", "licence", "license", "quote", "pay", "subscription"], "r": "VAADE and KREKT are available **under licence or as part of our services**, and each service is quoted according to the project's scope. Tell us what you need and we'll send you a proposal.", "a": [["Request a proposal", "form:I'd like a proposal for "]]}, {"id": "demo", "k": ["demo", "demonstration", "trial", "try it", "see it working"], "r": "We'll gladly show you **VAADE** and **KREKT** in action. Leave your details and we'll arrange the demo.", "a": [["Request a demo", "form:I'd like a demo of VAADE and KREKT."]]}, {"id": "contacto", "k": ["contact", "email", "mail", "write", "call", "phone", "whatsapp", "talk to", "proposal", "meeting", "book"], "r": "Leave us a message right here and we'll reply by email.", "a": [["Write a message", "form"]]}, {"id": "nosotros", "k": ["who", "experience", "founder", "about", "company", "background", "erick"], "r": "AEDIF was born from its founder's experience managing BIM on public infrastructure projects: **12 years** in infrastructure projects, **9** in BIM management and coordination and **6** applying BIM under NEC contracts, with NEC3 and NEC4 certification (UKDT, United Kingdom).", "a": [["See About", "#nosotros"]]}, {"id": "lugar", "k": ["where", "located", "lima", "peru", "remote", "on-site", "country", "city"], "r": "We are based in **Lima, Peru**, and work both on-site and remotely.", "a": [["Write to us", "form"]]}, {"id": "gracias", "k": ["thanks", "thank you", "great", "perfect", "bye", "goodbye"], "r": "Thank you! If you need anything else, I'm here.", "menu": true}]}}, "rutas": {"es": {"home": "", "publicar": "publicar/", "cursos": "cursos/", "proteger": "proteger/", "formulario": "proteger/formulario/", "aula": "aula/"}, "en": {"home": "en/", "publicar": "en/publish/", "cursos": "en/courses/", "proteger": "en/protect/", "formulario": "en/protect/form/", "aula": "aula/"}}, "form": "https://formsubmit.co/jeashon29_07@hotmail.com", "base": "https://aedif.pages.dev/", "marca": "<svg class=\"marca-ico\" viewBox=\"0 0 64 64\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M16 26V16h10M38 16h10v10M48 38v10H38M26 48H16V38\" fill=\"none\" stroke=\"#5CCFD9\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"32\" cy=\"32\" r=\"6\" fill=\"#5CCFD9\"/></svg>"};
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

/* Aportes a la comunidad: videos públicos de YouTube cargados desde el Panel del aula */
(function () {
  'use strict';
  var caja = document.getElementById('aportes-lista');
  if (!caja) return;
  var t = {}; try { t = JSON.parse(caja.getAttribute('data-t') || '{}'); } catch (e) {}
  var NS = 'http://www.w3.org/2000/svg';
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function ico(d, cls) { var s = document.createElementNS(NS, 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); s.setAttribute('focusable', 'false'); if (cls) s.setAttribute('class', cls); s.innerHTML = d; return s; }
  var PLAY = '<path d="M8 5.5v13l11-6.5z" fill="currentColor"/>';
  var LI = '<path fill="currentColor" d="M5.4 8.6h2.9V19H5.4zM6.8 4.2a1.7 1.7 0 1 1 0 3.4 1.7 1.7 0 0 1 0-3.4zM10.1 8.6h2.8V10h.04c.39-.74 1.35-1.52 2.77-1.52 2.96 0 3.5 1.95 3.5 4.48V19h-2.9v-5.3c0-1.27-.02-2.9-1.77-2.9-1.77 0-2.04 1.38-2.04 2.8V19h-2.9z"/>';
  var ENL = '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>';
  var ID = /^[A-Za-z0-9_-]{11}$/;
  function fecha(f) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(f || '')) return '';
    try { return new Date(f + 'T12:00:00').toLocaleDateString(t.locale || 'es-PE', { day: 'numeric', month: 'short', year: 'numeric' }); } catch (e) { return f; }
  }
  function miniatura(img, id, grande) {
    img.alt = ''; img.decoding = 'async';
    if (!grande) { img.loading = 'lazy'; img.src = 'https://i.ytimg.com/vi/' + id + '/mqdefault.jpg'; return; }
    img.src = 'https://i.ytimg.com/vi/' + id + '/maxresdefault.jpg';
    var alt = 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg';
    img.addEventListener('load', function () { if (img.naturalWidth && img.naturalWidth <= 120 && img.src !== alt) img.src = alt; });
    img.addEventListener('error', function () { if (img.src !== alt) img.src = alt; });
  }
  function aviso(txt) {
    var n = document.getElementById('ap-aviso');
    if (!n) { n = el('div', 'ap-aviso'); n.id = 'ap-aviso'; n.setAttribute('role', 'status'); document.body.appendChild(n); }
    n.textContent = txt; n.classList.add('ver'); clearTimeout(n._t); n._t = setTimeout(function () { n.classList.remove('ver'); }, 2600);
  }
  function copiar(txt) {
    function viejo() { var x = el('textarea'); x.value = txt; x.style.position = 'fixed'; x.style.left = '-9999px'; document.body.appendChild(x); x.select(); try { document.execCommand('copy'); } catch (e) {} x.remove(); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(function () { aviso(t.copiado); }, function () { viejo(); aviso(t.copiado); });
    else { viejo(); aviso(t.copiado); }
  }
  var lista = [], filtro = '', actual = null;
  var dest = el('div', 'ap-dest aparece'), chips = el('div', 'ap-chips'), grid = el('div', 'ap-grid');
  chips.setAttribute('role', 'group');
  function enlaceDe(a) { return location.origin + '/aportes/' + a.id; }
  function pintarDest(a, reproducir) {
    actual = a;
    dest.replaceChildren();
    var env = el('div', 'ap-rep-env'), rep = el('div', 'ap-rep');
    if (reproducir) {
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + a.youtube + '?autoplay=1&rel=0&playsinline=1';
      f.title = a.titulo; f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; fullscreen; gyroscope; picture-in-picture; web-share';
      f.setAttribute('allowfullscreen', ''); f.referrerPolicy = 'strict-origin-when-cross-origin';
      rep.appendChild(f);
    } else {
      var b = el('button', 'ap-fachada'); b.type = 'button'; b.setAttribute('aria-label', (t.reproducir || '') + ': ' + a.titulo);
      var im = new Image(); miniatura(im, a.youtube, true); b.appendChild(im);
      var p = el('span', 'ap-play'); p.appendChild(ico(PLAY)); b.appendChild(p);
      b.addEventListener('click', function () { pintarDest(a, true); });
      rep.appendChild(b);
    }
    env.appendChild(rep);
    ['tl', 'tr', 'bl', 'br'].forEach(function (q) { var c = el('span', 'ap-esq ' + q); c.setAttribute('aria-hidden', 'true'); env.appendChild(c); });
    var tx = el('div', 'ap-dest-txt');
    var meta = el('div', 'chips');
    if (lista[0] && lista[0].id === a.id) meta.appendChild(el('span', 'chip chip-ok', t.nuevo));
    if (a.tema) meta.appendChild(el('span', 'chip', a.tema));
    if (fecha(a.fecha)) meta.appendChild(el('span', 'chip ap-fecha', fecha(a.fecha)));
    tx.appendChild(meta);
    tx.appendChild(el('h3', 'ap-h', a.titulo));
    if (a.descripcion) tx.appendChild(el('p', 'ap-p', a.descripcion));
    var acc = el('div', 'ap-acc');
    if (a.linkedin && /^https:\/\/([a-z0-9-]+\.)*linkedin\.com\//i.test(a.linkedin)) {
      var l = el('a', 'btn btn-pri'); l.href = a.linkedin; l.target = '_blank'; l.rel = 'noopener';
      l.appendChild(ico(LI)); l.appendChild(el('span', null, t.linkedin)); acc.appendChild(l);
    }
    var c2 = el('button', 'btn btn-sec'); c2.type = 'button'; c2.appendChild(ico(ENL)); c2.appendChild(el('span', null, t.copiar));
    c2.addEventListener('click', function () { copiar(enlaceDe(a)); });
    acc.appendChild(c2);
    tx.appendChild(acc);
    dest.appendChild(env); dest.appendChild(tx);
    Array.prototype.forEach.call(grid.children, function (n) { n.classList.toggle('activo', n.getAttribute('data-id') === String(a.id)); n.setAttribute('aria-current', n.getAttribute('data-id') === String(a.id) ? 'true' : 'false'); });
  }
  function tarjeta(a) {
    var b = el('button', 'card ap-card aparece'); b.type = 'button'; b.setAttribute('data-id', String(a.id));
    var m = el('span', 'ap-mini'), im = new Image(); miniatura(im, a.youtube, false); m.appendChild(im);
    var p = el('span', 'ap-play ap-play-s'); p.appendChild(ico(PLAY)); m.appendChild(p);
    b.appendChild(m);
    var tx = el('span', 'ap-card-t');
    tx.appendChild(el('b', null, a.titulo));
    tx.appendChild(el('small', null, [a.tema, fecha(a.fecha)].filter(Boolean).join(' · ')));
    b.appendChild(tx);
    b.addEventListener('click', function () {
      pintarDest(a, true);
      try { history.replaceState(null, '', location.pathname + '?aporte=' + a.id + '#aportes'); } catch (e) {}
      requestAnimationFrame(function () {
        var cab = document.querySelector('.cabecera');
        var off = (cab && getComputedStyle(cab).position === 'sticky' ? cab.offsetHeight : 0) + 16;
        var top = dest.getBoundingClientRect().top;
        if (top < off || top > window.innerHeight * 0.5) window.scrollTo({ top: top + window.pageYOffset - off, behavior: 'smooth' });
      });
    });
    return b;
  }
  function pintarLista() {
    var vis = lista.filter(function (a) { return !filtro || a.tema === filtro; });
    grid.replaceChildren();
    vis.forEach(function (a) { grid.appendChild(tarjeta(a)); });
    grid.hidden = vis.length < 2;
    if (!actual || vis.indexOf(actual) < 0) pintarDest(vis[0], false);
    else pintarDest(actual, !!dest.querySelector('iframe'));
    Array.prototype.forEach.call(chips.children, function (c) { c.setAttribute('aria-pressed', c.getAttribute('data-t') === filtro ? 'true' : 'false'); });
  }
  function vacio() {
    var w = el('div', 'sol-vacio aparece'), a = el('div', 'sol-vacio-txt');
    a.appendChild(el('p', 'kicker', t.vacio_k)); a.appendChild(el('h3', null, t.vacio_h)); a.appendChild(el('p', 'lead-s', t.vacio_p));
    var b = el('a', 'btn btn-pri', t.vacio_btn); b.href = caja.getAttribute('data-aula') || '/aula/'; a.appendChild(b);
    var g = el('div', 'card sol-fantasma ap-fantasma'); g.setAttribute('aria-hidden', 'true');
    g.appendChild(el('span', 'sol-fantasma-tag', t.fantasma));
    var pt = el('span', 'ap-fan-rep'); var pl = el('span', 'ap-play ap-play-s'); pl.appendChild(ico(PLAY)); pt.appendChild(pl); g.appendChild(pt);
    var cs = el('div', 'chips'); cs.appendChild(el('span', 'chip', t.f_tema)); g.appendChild(cs);
    g.appendChild(el('span', 'fan-l fan-des', t.f_titulo));
    var bar = el('div', 'fan-barras'); bar.appendChild(el('span')); bar.appendChild(el('span')); g.appendChild(bar);
    w.appendChild(a); w.appendChild(g); caja.appendChild(w);
  }
  var enLinea = /^https?:$/.test(location.protocol);
  (enLinea ? fetch(caja.getAttribute('data-fuente'), { headers: { Accept: 'application/json' } }).then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; }) : Promise.resolve({}))
    .then(function (d) {
      lista = ((d && d.aportes) || []).filter(function (a) { return a && ID.test(a.youtube || '') && a.titulo; });
      caja.replaceChildren();
      if (!lista.length) { vacio(); return; }
      var temas = [];
      lista.forEach(function (a) { if (a.tema && temas.indexOf(a.tema) < 0) temas.push(a.tema); });
      if (temas.length > 1) {
        [''].concat(temas).forEach(function (tm) {
          var c = el('button', 'ap-chip'); c.type = 'button'; c.setAttribute('data-t', tm);
          var n = tm ? lista.filter(function (a) { return a.tema === tm; }).length : lista.length;
          c.appendChild(document.createTextNode(tm || t.todos)); c.appendChild(el('em', null, String(n)));
          c.addEventListener('click', function () { filtro = tm; actual = null; pintarLista(); });
          chips.appendChild(c);
        });
        caja.appendChild(chips);
      }
      caja.appendChild(dest);
      var titMas = el('p', 'kicker ap-mas', t.mas); caja.appendChild(titMas); caja.appendChild(grid);
      var q = null; try { q = parseInt(new URLSearchParams(location.search).get('aporte'), 10); } catch (e) {}
      var pedido = lista.filter(function (a) { return a.id === q; })[0];
      if (pedido) actual = pedido;
      pintarLista();
      titMas.hidden = grid.hidden;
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

/* Asistente AEDIF: respuestas al instante, sin servicios externos */
(function () {
  'use strict';
  var CFG = window.AEDIF_BOT_CFG; if (!CFG) return;
  var lang = (document.documentElement.lang || 'es').slice(0, 2) === 'en' ? 'en' : 'es';
  var C = CFG.bot[lang], R = CFG.rutas[lang];
  var raiz = (document.body.getAttribute('data-medios') || 'assets/media/').replace(/assets\/media\/$/, '');
  var enInicio = !!document.querySelector('main > section[data-panel]');
  var movil = window.matchMedia('(max-width: 600px)');
  var temas = [];
  function ruta(t) {
    if (t.charAt(0) === '#') return enInicio ? t : raiz + R.home + t;
    if (t.indexOf('p:') === 0) return raiz + R[t.slice(2)];
    return null;
  }
  function norm(x) { return String(x).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[¿?¡!.,;:()"']/g, ' ').replace(/\s+/g, ' ').trim(); }
  function esc(x) { return String(x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function rico(x) { return esc(x).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'); }
  function guardar(k, v) { try { localStorage.setItem('aedif-bot-' + k, JSON.stringify(v)); } catch (e) {} }
  function leer(k) { try { return JSON.parse(localStorage.getItem('aedif-bot-' + k)); } catch (e) { return null; } }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  // ---------- estructura ----------
  var lanz = el('button', 'bot-lanzar', CFG.marca + '<span class="bot-anillo" aria-hidden="true"></span>');
  lanz.type = 'button'; lanz.setAttribute('aria-label', C.lanzador); lanz.setAttribute('aria-expanded', 'false');
  var burb = el('div', 'bot-burbuja', '<span>' + esc(C.burbuja) + '</span><button type="button" aria-label="' + esc(C.cerrar) + '">×</button>');
  var panel = el('div', 'bot');
  panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', C.titulo); panel.hidden = true;
  panel.innerHTML =
    '<span class="bot-asa" aria-hidden="true"></span>' +
    '<div class="bot-cab"><span class="bot-av">' + CFG.marca + '</span><div class="bot-tit"><b>' + esc(C.titulo) + '</b><small><i></i>' + esc(C.estado) + '</small></div>' +
    '<button type="button" class="bot-b bot-re" title="' + esc(C.reiniciar) + '" aria-label="' + esc(C.reiniciar) + '"><svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v5h5"/></svg></button>' +
    '<button type="button" class="bot-b bot-max" title="' + esc(C.agrandar) + '" aria-label="' + esc(C.agrandar) + '"><svg viewBox="0 0 24 24"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg></button>' +
    '<button type="button" class="bot-b bot-x" title="' + esc(C.cerrar) + '" aria-label="' + esc(C.cerrar) + '"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>' +
    '<div class="bot-msgs" aria-live="polite"></div>' +
    '<form class="bot-entrada" autocomplete="off"><input type="text" maxlength="300" aria-label="' + esc(C.placeholder) + '" placeholder="' + esc(C.placeholder) + '">' +
    '<button type="submit" aria-label="' + esc(C.enviar) + '"><svg viewBox="0 0 24 24"><path d="M4 12l16-8-6 16-2.5-6.5z"/></svg></button></form>' +
    '<p class="bot-nota">' + esc(C.nota) + '</p>';
  document.body.appendChild(panel); document.body.appendChild(burb); document.body.appendChild(lanz);
  var msgs = panel.querySelector('.bot-msgs'), entrada = panel.querySelector('.bot-entrada'), inp = entrada.querySelector('input');

  // ---------- mensajes ----------
  function bajar() { msgs.scrollTop = msgs.scrollHeight; }
  function decir(html, chips, extra) {
    var escribe = el('div', 'msg de-bot escribiendo', '<i></i><i></i><i></i>');
    msgs.appendChild(escribe); bajar();
    setTimeout(function () {
      escribe.remove();
      var m = el('div', 'msg de-bot', html); msgs.appendChild(m);
      if (extra) m.appendChild(extra);
      if (chips && chips.length) {
        var c = el('div', 'bot-chips');
        chips.forEach(function (ch) { var b = el('button', 'bot-chip' + (ch[2] ? ' ' + ch[2] : ''), esc(ch[0])); b.type = 'button'; b.addEventListener('click', ch[1]); c.appendChild(b); });
        msgs.appendChild(c);
      }
      bajar();
    }, 380);
  }
  function yo(txt) { msgs.appendChild(el('div', 'msg yo', esc(txt))); bajar(); }
  function chipsMenu() { return C.menu.map(function (m) { return [m[0], function () { yo(m[0]); if (m[1] === 'contacto') formulario(''); else responder(intencion(m[1])); }, m[1] === 'contacto' ? 'pri' : '']; }); }
  function intencion(id) { for (var i = 0; i < C.intenciones.length; i++) if (C.intenciones[i].id === id) return C.intenciones[i]; return null; }
  function accion(a) {
    var t = a[1];
    if (t.indexOf('form') === 0) return [a[0], function () { formulario(t.indexOf(':') > 0 ? t.slice(5) : ''); }, 'pri'];
    var u = ruta(t);
    return [a[0], function () {
      if (t.charAt(0) === '#' && enInicio) { location.hash = t.slice(1); if (movil.matches) cerrar(); }
      else location.href = u;
    }, 'ir'];
  }
  function responder(it) {
    if (!it) { decir(rico(C.no_se), [[C.menu[C.menu.length - 1][0], function () { formulario(''); }, 'pri']].concat(chipsMenu().slice(0, -1))); return; }
    if (temas.indexOf(it.id) < 0 && it.id !== 'saludo' && it.id !== 'gracias') temas.push(it.id);
    var ch = (it.a || []).map(accion);
    if (it.menu) ch = ch.concat(chipsMenu());
    decir(rico(it.r), ch);
    if (!it.menu) setTimeout(function () { decir(esc(C.otra), chipsMenu()); }, 900);
  }
  function entender(txt) {
    var n = ' ' + norm(txt) + ' ', mejor = null, pts = 0;
    C.intenciones.forEach(function (it) {
      var p = 0;
      it.k.forEach(function (k) { var kk = norm(k); if (kk && n.indexOf(kk.length <= 3 ? ' ' + kk + ' ' : kk) >= 0) p += kk.length; });
      if (p > pts) { pts = p; mejor = it; }
    });
    return mejor;
  }
  entrada.addEventListener('submit', function (e) {
    e.preventDefault();
    var t = inp.value.trim(); if (!t) return;
    inp.value = ''; yo(t); responder(entender(t));
  });

  // ---------- formulario de contacto dentro del chat ----------
  function formulario(pre) {
    var f = el('form', 'bot-form');
    f.method = 'POST'; f.action = CFG.form; f.noValidate = true;
    var nombres = temas.map(function (id) { var m = C.menu.filter(function (x) { return x[1] === id; })[0]; return m ? m[0] : id; }).join(', ');
    f.innerHTML =
      '<p>' + esc(C.form_t) + '</p>' +
      '<label><span>' + esc(C.f_nombre) + '</span><input name="Nombre" type="text" maxlength="120" required></label>' +
      '<label><span>' + esc(C.f_email) + '</span><input name="email" type="email" maxlength="160" required></label>' +
      '<label><span>' + esc(C.f_msj) + '</span><textarea name="Mensaje" rows="3" maxlength="1500" required></textarea></label>' +
      '<input type="hidden" name="_subject" value="' + esc(C.f_asunto) + '">' +
      '<input type="hidden" name="_template" value="table"><input type="hidden" name="_captcha" value="false">' +
      '<input type="hidden" name="_next" value="' + esc(CFG.base + R.home + '?consulta=1') + '">' +
      '<input type="hidden" name="' + esc(C.temas) + '" value="' + esc(nombres || '—') + '">' +
      '<input type="hidden" name="Página" value="' + esc(location.pathname) + '">' +
      '<input type="text" name="_honey" class="bot-miel" tabindex="-1" autocomplete="off" aria-hidden="true">' +
      '<p class="bot-err" role="alert"></p>' +
      '<div class="bot-form-acc"><button type="submit" class="bot-chip pri">' + esc(C.f_enviar) + '</button><button type="button" class="bot-chip bot-cancel">' + esc(C.f_cancelar) + '</button></div>';
    f.querySelector('textarea').value = pre || '';
    f.addEventListener('input', function () { f.querySelector('.bot-err').textContent = ''; });
    f.addEventListener('submit', function (e) {
      var n = f.elements.Nombre.value.trim(), m = f.elements.email.value.trim(), t = f.elements.Mensaje.value.trim();
      if (!n || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m) || t.length < 3) { e.preventDefault(); f.querySelector('.bot-err').textContent = C.f_err; return; }
    });
    f.querySelector('.bot-cancel').addEventListener('click', function () { f.parentNode.remove(); decir(esc(C.otra), chipsMenu()); });
    decir('', null, f);
    setTimeout(function () { var x = f.querySelector('input[name=Nombre]'); if (x) x.focus(); }, 450);
  }

  // ---------- abrir, cerrar, mover, agrandar ----------
  var iniciado = false;
  function abrir() {
    panel.hidden = false; lanz.classList.add('abierto'); lanz.setAttribute('aria-expanded', 'true'); burb.classList.remove('ver');
    if (!movil.matches) { var g = leer('geo'); if (g) aplicar(g); }
    if (!iniciado) { iniciado = true; decir(rico(C.hola), chipsMenu()); }
    setTimeout(function () { inp.focus(); }, 50);
  }
  function cerrar() { panel.hidden = true; lanz.classList.remove('abierto'); lanz.setAttribute('aria-expanded', 'false'); lanz.focus(); }
  lanz.addEventListener('click', function () { if (panel.hidden) abrir(); else cerrar(); });
  panel.querySelector('.bot-x').addEventListener('click', cerrar);
  panel.querySelector('.bot-re').addEventListener('click', function () { msgs.innerHTML = ''; temas = []; decir(rico(C.hola), chipsMenu()); });
  panel.addEventListener('keydown', function (e) { if (e.key === 'Escape') cerrar(); });
  burb.querySelector('button').addEventListener('click', function (e) { e.stopPropagation(); burb.classList.remove('ver'); });
  burb.querySelector('span').addEventListener('click', abrir);
  try { if (!sessionStorage.getItem('aedif-bot-burbuja')) setTimeout(function () { if (panel.hidden) { burb.classList.add('ver'); try { sessionStorage.setItem('aedif-bot-burbuja', '1'); } catch (e) {} } }, 7000); } catch (e) {}

  function geo() { var r = panel.getBoundingClientRect(); return { r: innerWidth - r.right, b: innerHeight - r.bottom, w: r.width, h: r.height }; }
  function aplicar(g) {
    var w = Math.max(320, Math.min(g.w, innerWidth - 24)), h = Math.max(380, Math.min(g.h, innerHeight - 24));
    var r = Math.max(8, Math.min(g.r, innerWidth - w - 8)), b = Math.max(8, Math.min(g.b, innerHeight - h - 8));
    panel.style.width = w + 'px'; panel.style.height = h + 'px'; panel.style.right = r + 'px'; panel.style.bottom = b + 'px';
  }
  function arrastre(zona, fn) {
    zona.addEventListener('pointerdown', function (e) {
      if (movil.matches || e.button !== 0 || e.target.closest('button')) return;
      e.preventDefault(); var g0 = geo(), x0 = e.clientX, y0 = e.clientY; panel.classList.add('moviendo');
      function mov(ev) { aplicar(fn(g0, ev.clientX - x0, ev.clientY - y0)); }
      function fin() { panel.classList.remove('moviendo'); removeEventListener('pointermove', mov); removeEventListener('pointerup', fin); guardar('geo', geo()); }
      addEventListener('pointermove', mov); addEventListener('pointerup', fin);
    });
  }
  arrastre(panel.querySelector('.bot-cab'), function (g, dx, dy) { return { r: g.r - dx, b: g.b - dy, w: g.w, h: g.h }; });
  arrastre(panel.querySelector('.bot-asa'), function (g, dx, dy) { return { r: g.r, b: g.b, w: g.w - dx, h: g.h - dy }; });
  var previo = null;
  panel.querySelector('.bot-max').addEventListener('click', function () {
    if (movil.matches) return;
    if (previo) { aplicar(previo); previo = null; panel.classList.remove('grande'); }
    else { previo = geo(); aplicar({ r: 24, b: 24, w: Math.min(880, innerWidth - 48), h: Math.min(760, innerHeight - 48) }); panel.classList.add('grande'); }
    guardar('geo', geo());
  });

  // vuelta después de enviar el formulario
  try {
    var q = new URLSearchParams(location.search);
    if (q.get('consulta') === '1') {
      history.replaceState(null, '', location.pathname + location.hash);
      iniciado = true; abrir(); decir(rico(C.f_ok), chipsMenu());
    }
  } catch (e) {}
})();
