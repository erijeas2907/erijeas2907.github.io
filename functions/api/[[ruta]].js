// AEDIF · Aula — servidor (Cloudflare Pages Functions + D1)
// Inicio de sesión con Google o Microsoft, cursos con videos de YouTube no listados,
// solicitudes de acceso con pago directo (Yape, Plin, transferencia) aprobadas desde el panel.
// Variables en Cloudflare: SESSION_SECRET, ADMIN_EMAILS, GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET,
// MS_CLIENT_ID, MS_CLIENT_SECRET (opcionales: BASE_URL). Base de datos D1 enlazada como DB.

const COOKIE_SES = 'aedif_s';
const COOKIE_OA = 'aedif_o';
const DIA = 86400;
const MS_CONSUMIDORES = '9188040d-6c67-4c5b-b112-36a304b66dad';
const MEDIOS = ['Yape', 'Plin', 'Transferencia', 'Otro'];

class Falla extends Error {
  constructor(msg, status = 400) { super(msg); this.status = status; }
}

export async function onRequest(ctx) {
  try {
    return await rutear(ctx.request, ctx.env);
  } catch (e) {
    if (e instanceof Falla) return json({ error: e.message }, e.status);
    console.error('aula', e && e.stack || e);
    return json({ error: 'Ocurrió un error en el aula. Inténtalo de nuevo en un momento.' }, 500);
  }
}

// ---------- utilidades ----------
function json(obj, status = 200, extra) {
  const h = new Headers({ 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' });
  if (extra) for (const [k, v] of extra) h.append(k, v);
  return new Response(JSON.stringify(obj), { status, headers: h });
}
function redirigir(loc, cookies = []) {
  const h = new Headers({ Location: loc, 'cache-control': 'no-store' });
  for (const c of cookies) h.append('Set-Cookie', c);
  return new Response(null, { status: 302, headers: h });
}
const ahora = () => Math.floor(Date.now() / 1000);
const iso = () => new Date().toISOString();
const enc = new TextEncoder();
function b64u(bytes) {
  let s = '';
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function desB64u(s) {
  s = s.replace(/-/g, '+').replace(/_/g, '/');
  while (s.length % 4) s += '=';
  const bin = atob(s);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
const azar = (n) => b64u(crypto.getRandomValues(new Uint8Array(n)));
async function sha256(txt) { return new Uint8Array(await crypto.subtle.digest('SHA-256', enc.encode(txt))); }

const llaves = new Map();
async function llave(secreto) {
  if (!llaves.has(secreto)) {
    llaves.set(secreto, crypto.subtle.importKey('raw', enc.encode(secreto), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']));
  }
  return llaves.get(secreto);
}
async function firmar(obj, secreto) {
  const cuerpo = b64u(enc.encode(JSON.stringify(obj)));
  const firma = new Uint8Array(await crypto.subtle.sign('HMAC', await llave(secreto), enc.encode(cuerpo)));
  return cuerpo + '.' + b64u(firma);
}
async function verificar(token, secreto) {
  if (!token || token.indexOf('.') < 1) return null;
  const [cuerpo, firma] = token.split('.');
  let ok = false;
  try { ok = await crypto.subtle.verify('HMAC', await llave(secreto), desB64u(firma), enc.encode(cuerpo)); } catch (e) { ok = false; }
  if (!ok) return null;
  try {
    const obj = JSON.parse(new TextDecoder().decode(desB64u(cuerpo)));
    return obj && obj.x && obj.x > ahora() ? obj : null;
  } catch (e) { return null; }
}
function galletas(req) {
  const out = {};
  for (const par of (req.headers.get('Cookie') || '').split(';')) {
    const i = par.indexOf('=');
    if (i > 0) out[par.slice(0, i).trim()] = par.slice(i + 1).trim();
  }
  return out;
}
const galleta = (nombre, valor, maxAge) => `${nombre}=${valor}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${maxAge}`;
function cargaJwt(t) {
  const partes = String(t || '').split('.');
  if (partes.length < 2) return null;
  try { return JSON.parse(new TextDecoder().decode(desB64u(partes[1]))); } catch (e) { return null; }
}
const limpio = (v, max) => String(v == null ? '' : v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, max);
const correoValido = (e) => /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']{2,}$/.test(e) && e.length <= 254;
const normCorreo = (e) => limpio(e, 254).toLowerCase();
function slug(t) {
  return limpio(t, 120).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60) || 'curso';
}
function idYoutube(v) {
  v = limpio(v, 300);
  if (/^[A-Za-z0-9_-]{11}$/.test(v)) return v;
  const m = v.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/|v\/))([A-Za-z0-9_-]{11})/);
  return m ? m[1] : null;
}
async function cuerpo(req) {
  try { return await req.json(); } catch (e) { throw new Falla('Datos no válidos.'); }
}

// ---------- configuración ----------
function base(env, url) { return (env.BASE_URL || url.origin).replace(/\/+$/, ''); }
// Limpia valores pegados con espacios, comillas, «http://» o «/» al final.
const valor = (v) => String(v == null ? '' : v).trim().replace(/^['"]+|['"]+$/g, '').trim();
const idCliente = (v) => valor(v).replace(/^https?:\/\//i, '').replace(/\/+$/, '');
function proveedores(env) {
  const gId = idCliente(env.GOOGLE_CLIENT_ID), gSec = valor(env.GOOGLE_CLIENT_SECRET);
  const mId = idCliente(env.MS_CLIENT_ID), mSec = valor(env.MS_CLIENT_SECRET);
  return {
    google: gId && gSec ? {
      nombre: 'Google', id: gId, secreto: gSec,
      auth: env.GOOGLE_AUTH_URL || 'https://accounts.google.com/o/oauth2/v2/auth',
      token: env.GOOGLE_TOKEN_URL || 'https://oauth2.googleapis.com/token',
      extra: { prompt: 'select_account' }, scopeEnToken: false,
      correo: (c) => (['https://accounts.google.com', 'accounts.google.com'].includes(c.iss) && (c.email_verified === true || c.email_verified === 'true')) ? c.email : null,
    } : null,
    microsoft: mId && mSec ? {
      nombre: 'Microsoft', id: mId, secreto: mSec,
      auth: env.MS_AUTH_URL || 'https://login.microsoftonline.com/consumers/oauth2/v2.0/authorize',
      token: env.MS_TOKEN_URL || 'https://login.microsoftonline.com/consumers/oauth2/v2.0/token',
      extra: { prompt: 'select_account', response_mode: 'query' }, scopeEnToken: true,
      // Solo cuentas personales (Outlook, Hotmail, Live): su correo lo verifica Microsoft.
      correo: (c) => (c.tid === MS_CONSUMIDORES && c.iss === `https://login.microsoftonline.com/${MS_CONSUMIDORES}/v2.0`) ? (c.email || c.preferred_username) : null,
    } : null,
  };
}
function bd(env) {
  if (!env.DB) throw new Falla('El aula aún no tiene base de datos: falta enlazar D1 con el nombre DB en Cloudflare.', 503);
  return env.DB;
}
function secreto(env) {
  if (!env.SESSION_SECRET || env.SESSION_SECRET.length < 32) throw new Falla('Falta la variable SESSION_SECRET (mínimo 32 caracteres) en Cloudflare.', 503);
  return env.SESSION_SECRET;
}
const admins = (env) => String(env.ADMIN_EMAILS || '').toLowerCase().split(/[\s,;]+/).filter(Boolean);
const esAdmin = (u, env) => !!u && admins(env).includes(u.email);

let esquemaListo = false;
async function esquema(db) {
  if (esquemaListo) return;
  await db.batch([
    db.prepare('CREATE TABLE IF NOT EXISTS usuarios (email TEXT PRIMARY KEY, nombre TEXT, proveedor TEXT, creado TEXT, ultimo TEXT)'),
    db.prepare('CREATE TABLE IF NOT EXISTS cursos (id TEXT PRIMARY KEY, titulo TEXT NOT NULL, resumen TEXT, precio REAL DEFAULT 0, moneda TEXT DEFAULT \'PEN\', publicado INTEGER DEFAULT 0, orden INTEGER DEFAULT 0, creado TEXT, actualizado TEXT)'),
    db.prepare('CREATE TABLE IF NOT EXISTS lecciones (id INTEGER PRIMARY KEY AUTOINCREMENT, curso_id TEXT NOT NULL, modulo TEXT, titulo TEXT NOT NULL, youtube TEXT NOT NULL, duracion TEXT, orden INTEGER DEFAULT 0)'),
    db.prepare('CREATE INDEX IF NOT EXISTS lecciones_curso ON lecciones (curso_id, orden)'),
    db.prepare('CREATE TABLE IF NOT EXISTS accesos (email TEXT NOT NULL, curso_id TEXT NOT NULL, origen TEXT, estado TEXT DEFAULT \'activo\', nota TEXT, creado TEXT, actualizado TEXT, PRIMARY KEY (email, curso_id))'),
    db.prepare('CREATE TABLE IF NOT EXISTS solicitudes (id INTEGER PRIMARY KEY AUTOINCREMENT, email TEXT NOT NULL, nombre TEXT, curso_id TEXT NOT NULL, medio TEXT, operacion TEXT, monto TEXT, comentario TEXT, estado TEXT DEFAULT \'pendiente\', nota_admin TEXT, creado TEXT, resuelto TEXT)'),
    db.prepare('CREATE INDEX IF NOT EXISTS solicitudes_estado ON solicitudes (estado, creado)'),
    db.prepare('CREATE TABLE IF NOT EXISTS progreso (email TEXT NOT NULL, leccion_id INTEGER NOT NULL, curso_id TEXT, creado TEXT, PRIMARY KEY (email, leccion_id))'),
    db.prepare('CREATE TABLE IF NOT EXISTS ajustes (clave TEXT PRIMARY KEY, valor TEXT)'),
  ]);
  esquemaListo = true;
}

async function sesion(req, env) {
  if (!env.SESSION_SECRET) return null;
  const s = await verificar(galletas(req)[COOKIE_SES], env.SESSION_SECRET);
  return s && s.e ? { email: s.e, nombre: s.n || s.e, proveedor: s.p || '' } : null;
}
async function exigirSesion(req, env) {
  const u = await sesion(req, env);
  if (!u) throw new Falla('Inicia sesión para continuar.', 401);
  return u;
}
async function exigirAdmin(req, env) {
  const u = await exigirSesion(req, env);
  if (!esAdmin(u, env)) throw new Falla('Esta sección es solo para administración.', 403);
  return u;
}
function mismoOrigen(req, url) {
  const o = req.headers.get('Origin');
  if (o) return o === url.origin;
  return req.headers.get('Sec-Fetch-Site') === 'same-origin';
}
async function tieneAcceso(db, email, cursoId) {
  const r = await db.prepare('SELECT 1 FROM accesos WHERE email = ? AND curso_id = ? AND estado = \'activo\'').bind(email, cursoId).first();
  if (r) return true;
  // Un curso publicado con precio 0 es libre para cualquier alumno con sesión iniciada.
  const g = await db.prepare('SELECT 1 FROM cursos WHERE id = ? AND publicado = 1 AND precio = 0').bind(cursoId).first();
  return !!g;
}

// ---------- rutas ----------
async function rutear(req, env) {
  const url = new URL(req.url);
  const ruta = url.pathname.replace(/^\/api\/?/, '').replace(/\/+$/, '');
  const partes = ruta.split('/');
  const m = req.method;

  if (m === 'POST' && !mismoOrigen(req, url)) throw new Falla('Solicitud no permitida.', 403);

  if (ruta === 'config' && m === 'GET') {
    const p = proveedores(env);
    return json({ google: !!p.google, microsoft: !!p.microsoft, listo: !!(env.DB && env.SESSION_SECRET && env.SESSION_SECRET.length >= 32) });
  }

  // Inicio de sesión: /api/auth/{google|microsoft} y /api/auth/{proveedor}/callback
  if (partes[0] === 'auth' && m === 'GET' && partes[1] && partes.length <= 3) {
    if (partes.length === 2) return iniciar(partes[1], url, env);
    if (partes[2] === 'callback') return volver(partes[1], req, url, env);
  }
  if (ruta === 'auth/salir' && m === 'POST') {
    return json({ ok: true }, 200, [['Set-Cookie', galleta(COOKIE_SES, '', 0)]]);
  }

  const db = bd(env);
  await esquema(db);

  if (ruta === 'yo' && m === 'GET') {
    const u = await sesion(req, env);
    return json({ usuario: u, admin: esAdmin(u, env) });
  }
  if (ruta === 'catalogo' && m === 'GET') return catalogo(req, env, db);
  if (partes[0] === 'curso' && partes[1] && partes.length === 2 && m === 'GET') return curso(req, env, db, partes[1]);
  if (ruta === 'progreso' && m === 'POST') return progreso(req, env, db);
  if (partes[0] === 'pago' && partes[1] && m === 'GET') return pago(req, env, db, partes[1]);
  if (ruta === 'solicitud' && m === 'POST') return solicitud(req, env, db);

  if (partes[0] === 'admin') {
    await exigirAdmin(req, env);
    const accion = partes.slice(1).join('/');
    if (accion === 'estado' && m === 'GET') return adminEstado(env, db);
    if (m === 'POST') {
      const d = await cuerpo(req);
      if (accion === 'curso') return adminCurso(db, d);
      if (accion === 'curso/borrar') return adminCursoBorrar(db, d);
      if (accion === 'leccion') return adminLeccion(db, d);
      if (accion === 'leccion/borrar') return adminLeccionBorrar(db, d);
      if (accion === 'leccion/mover') return adminLeccionMover(db, d);
      if (accion === 'acceso') return adminAcceso(db, d);
      if (accion === 'solicitud') return adminSolicitud(db, d);
      if (accion === 'ajustes') return adminAjustes(db, d);
    }
  }
  throw new Falla('No encontrado.', 404);
}

// ---------- OAuth ----------
async function iniciar(prov, url, env) {
  const p = proveedores(env)[prov];
  if (!p) return redirigir('/aula/?error=proveedor');
  const clave = secreto(env);
  const verificador = azar(48);
  const reto = b64u(await sha256(verificador));
  const estado = azar(24);
  let r = limpio(url.searchParams.get('r'), 200);
  if (!/^#\/[A-Za-z0-9/_-]*$/.test(r)) r = '';
  const oa = await firmar({ s: estado, v: verificador, p: prov, r, x: ahora() + 600 }, clave);
  const q = new URLSearchParams({
    client_id: p.id,
    redirect_uri: `${base(env, url)}/api/auth/${prov}/callback`,
    response_type: 'code',
    scope: 'openid email profile',
    state: estado,
    code_challenge: reto,
    code_challenge_method: 'S256',
    ...p.extra,
  });
  return redirigir(`${p.auth}?${q}`, [galleta(COOKIE_OA, oa, 600)]);
}

async function volver(prov, req, url, env) {
  const p = proveedores(env)[prov];
  const borrarOa = galleta(COOKIE_OA, '', 0);
  if (!p) return redirigir('/aula/?error=proveedor', [borrarOa]);
  const clave = secreto(env);
  const oa = await verificar(galletas(req)[COOKIE_OA], clave);
  if (url.searchParams.get('error')) return redirigir('/aula/?error=cancelado', [borrarOa]);
  const code = url.searchParams.get('code');
  if (!oa || oa.p !== prov || oa.s !== url.searchParams.get('state') || !code) return redirigir('/aula/?error=sesion', [borrarOa]);
  const form = new URLSearchParams({
    grant_type: 'authorization_code', code,
    redirect_uri: `${base(env, url)}/api/auth/${prov}/callback`,
    client_id: p.id, client_secret: p.secreto, code_verifier: oa.v,
  });
  if (p.scopeEnToken) form.set('scope', 'openid email profile');
  let datos = null, codigo = '';
  try {
    const r = await fetch(p.token, { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded', accept: 'application/json' }, body: form });
    const txt = await r.text();
    try { datos = JSON.parse(txt); } catch (e) { datos = null; }
    if (!r.ok) {
      // Código del proveedor (p. ej. invalid_client, redirect_uri_mismatch): ayuda a corregir la configuración.
      codigo = (datos && typeof datos.error === 'string' ? datos.error : 'http_' + r.status).replace(/[^a-z0-9_]/gi, '').slice(0, 40);
      console.error('aula token', prov, r.status, txt.slice(0, 300));
      datos = null;
    }
  } catch (e) { console.error('aula token', prov, e); codigo = 'sin_conexion'; }
  const fallo = (cod) => redirigir('/aula/?error=proveedor_respuesta&codigo=' + encodeURIComponent(cod), [borrarOa]);
  if (!datos) return fallo(codigo || 'sin_respuesta');
  // El id_token llega directo del proveedor por HTTPS a cambio del secreto del cliente.
  const c = cargaJwt(datos.id_token);
  if (!c) return fallo('sin_id_token');
  if (c.aud !== p.id) return fallo('aud');
  if (!(c.exp > ahora() - 60)) return fallo('exp');
  const correo = normCorreo(p.correo(c) || '');
  if (!correoValido(correo)) return redirigir('/aula/?error=correo', [borrarOa]);
  const nombre = limpio(c.name || c.given_name || correo, 80);
  const db = bd(env);
  await esquema(db);
  await db.prepare('INSERT INTO usuarios (email, nombre, proveedor, creado, ultimo) VALUES (?, ?, ?, ?, ?) ON CONFLICT(email) DO UPDATE SET nombre = excluded.nombre, proveedor = excluded.proveedor, ultimo = excluded.ultimo')
    .bind(correo, nombre, p.nombre, iso(), iso()).run();
  const ses = await firmar({ e: correo, n: nombre, p: p.nombre, x: ahora() + 30 * DIA }, clave);
  return redirigir('/aula/' + (oa.r || ''), [galleta(COOKIE_SES, ses, 30 * DIA), borrarOa]);
}

// ---------- alumnos ----------
async function catalogo(req, env, db) {
  const u = await sesion(req, env);
  const admin = esAdmin(u, env);
  // Un curso despublicado sigue visible para quien ya tiene acceso (no pierde lo que pagó).
  const filtro = admin ? '' : (u ? 'WHERE c.publicado = 1 OR c.id IN (SELECT curso_id FROM accesos WHERE email = ?1 AND estado = \'activo\')' : 'WHERE c.publicado = 1');
  const consulta = db.prepare(
    `SELECT c.id, c.titulo, c.resumen, c.precio, c.moneda, c.publicado,
            (SELECT COUNT(*) FROM lecciones l WHERE l.curso_id = c.id) AS lecciones
       FROM cursos c ${filtro} ORDER BY c.orden, c.creado`);
  const { results: cursos } = await (!admin && u ? consulta.bind(u.email) : consulta).all();
  if (u) {
    const acc = await db.prepare('SELECT curso_id FROM accesos WHERE email = ? AND estado = \'activo\'').bind(u.email).all();
    const sol = await db.prepare('SELECT curso_id, estado FROM solicitudes WHERE email = ? ORDER BY id DESC').bind(u.email).all();
    const vis = await db.prepare('SELECT curso_id, COUNT(*) AS n FROM progreso WHERE email = ? GROUP BY curso_id').bind(u.email).all();
    const conAcceso = new Set(acc.results.map((r) => r.curso_id));
    const ultSol = {};
    for (const s of sol.results) if (!(s.curso_id in ultSol)) ultSol[s.curso_id] = s.estado;
    const vistas = Object.fromEntries(vis.results.map((r) => [r.curso_id, r.n]));
    for (const c of cursos) {
      c.acceso = conAcceso.has(c.id) || (c.publicado === 1 && Number(c.precio) === 0);
      c.solicitud = c.acceso ? null : (ultSol[c.id] || null);
      c.vistas = vistas[c.id] || 0;
    }
  }
  return json({ cursos, usuario: u, admin });
}

async function curso(req, env, db, id) {
  const u = await sesion(req, env);
  const admin = esAdmin(u, env);
  const c = await db.prepare('SELECT id, titulo, resumen, precio, moneda, publicado FROM cursos WHERE id = ?').bind(id).first();
  if (!c) throw new Falla('Este curso no está disponible.', 404);
  const acceso = admin || (u ? await tieneAcceso(db, u.email, id) : false);
  if (!c.publicado && !acceso) throw new Falla('Este curso no está disponible.', 404);
  const { results } = await db.prepare('SELECT id, modulo, titulo, youtube, duracion, orden FROM lecciones WHERE curso_id = ? ORDER BY orden, id').bind(id).all();
  const lecciones = results.map((l) => (acceso ? l : { id: l.id, modulo: l.modulo, titulo: l.titulo, duracion: l.duracion, orden: l.orden }));
  let vistas = [], solicitud = null;
  if (u) {
    vistas = (await db.prepare('SELECT leccion_id FROM progreso WHERE email = ? AND curso_id = ?').bind(u.email, id).all()).results.map((r) => r.leccion_id);
    if (!acceso) {
      const s = await db.prepare('SELECT estado, nota_admin FROM solicitudes WHERE email = ? AND curso_id = ? ORDER BY id DESC LIMIT 1').bind(u.email, id).first();
      solicitud = s || null;
    }
  }
  return json({ curso: c, lecciones, acceso, vistas, solicitud, usuario: u, admin });
}

async function progreso(req, env, db) {
  const u = await exigirSesion(req, env);
  const d = await cuerpo(req);
  const id = parseInt(d.leccion, 10);
  const l = Number.isFinite(id) ? await db.prepare('SELECT id, curso_id FROM lecciones WHERE id = ?').bind(id).first() : null;
  if (!l) throw new Falla('Lección no encontrada.', 404);
  if (!esAdmin(u, env) && !(await tieneAcceso(db, u.email, l.curso_id))) throw new Falla('No tienes acceso a este curso.', 403);
  if (d.visto) {
    await db.prepare('INSERT OR IGNORE INTO progreso (email, leccion_id, curso_id, creado) VALUES (?, ?, ?, ?)').bind(u.email, l.id, l.curso_id, iso()).run();
  } else {
    await db.prepare('DELETE FROM progreso WHERE email = ? AND leccion_id = ?').bind(u.email, l.id).run();
  }
  return json({ ok: true });
}

async function pago(req, env, db, id) {
  await exigirSesion(req, env);
  const c = await db.prepare('SELECT id, titulo, precio, moneda FROM cursos WHERE id = ? AND publicado = 1').bind(id).first();
  if (!c) throw new Falla('Este curso no está disponible.', 404);
  const a = await db.prepare('SELECT valor FROM ajustes WHERE clave = \'pago\'').first();
  return json({ curso: c, instrucciones: a ? a.valor : '', medios: MEDIOS });
}

async function solicitud(req, env, db) {
  const u = await exigirSesion(req, env);
  const d = await cuerpo(req);
  const cursoId = limpio(d.curso, 80);
  const c = await db.prepare('SELECT id, titulo FROM cursos WHERE id = ? AND publicado = 1').bind(cursoId).first();
  if (!c) throw new Falla('Este curso no está disponible.', 404);
  if (await tieneAcceso(db, u.email, c.id)) throw new Falla('Ya tienes acceso a este curso.', 409);
  // (los cursos gratuitos ya dan acceso: nunca llegan a pedir pago)
  const medio = MEDIOS.includes(d.medio) ? d.medio : null;
  const operacion = limpio(d.operacion, 40);
  const monto = limpio(d.monto, 20);
  const comentario = limpio(d.comentario, 300);
  if (!medio) throw new Falla('Elige el medio de pago.');
  if (operacion.length < 3) throw new Falla('Escribe el número de operación que aparece en tu comprobante.');
  const previa = await db.prepare('SELECT id FROM solicitudes WHERE email = ? AND curso_id = ? AND estado = \'pendiente\'').bind(u.email, c.id).first();
  if (previa) {
    await db.prepare('UPDATE solicitudes SET medio = ?, operacion = ?, monto = ?, comentario = ?, nombre = ?, creado = ? WHERE id = ?')
      .bind(medio, operacion, monto, comentario, u.nombre, iso(), previa.id).run();
    return json({ ok: true, id: previa.id, actualizada: true });
  }
  const pend = await db.prepare('SELECT COUNT(*) AS n FROM solicitudes WHERE email = ? AND estado = \'pendiente\'').bind(u.email).first();
  if (pend && pend.n >= 5) throw new Falla('Tienes varias solicitudes en revisión. Espera a que las aprobemos antes de enviar otra.', 429);
  const r = await db.prepare('INSERT INTO solicitudes (email, nombre, curso_id, medio, operacion, monto, comentario, estado, creado) VALUES (?, ?, ?, ?, ?, ?, ?, \'pendiente\', ?)')
    .bind(u.email, u.nombre, c.id, medio, operacion, monto, comentario, iso()).run();
  return json({ ok: true, id: r.meta && r.meta.last_row_id });
}

// ---------- administración ----------
async function adminEstado(env, db) {
  const cursos = (await db.prepare('SELECT * FROM cursos ORDER BY orden, creado').all()).results;
  const lecciones = (await db.prepare('SELECT * FROM lecciones ORDER BY curso_id, orden, id').all()).results;
  const solicitudes = (await db.prepare('SELECT * FROM solicitudes ORDER BY (estado = \'pendiente\') DESC, id DESC LIMIT 400').all()).results;
  const accesos = (await db.prepare('SELECT a.*, u.nombre FROM accesos a LEFT JOIN usuarios u ON u.email = a.email ORDER BY a.actualizado DESC LIMIT 1500').all()).results;
  const usuarios = (await db.prepare('SELECT * FROM usuarios ORDER BY ultimo DESC LIMIT 500').all()).results;
  const totalUsuarios = (await db.prepare('SELECT COUNT(*) AS n FROM usuarios').first()).n;
  const a = await db.prepare('SELECT valor FROM ajustes WHERE clave = \'pago\'').first();
  const p = proveedores(env);
  return json({
    cursos: cursos.map((c) => ({ ...c, lecciones: lecciones.filter((l) => l.curso_id === c.id) })),
    solicitudes, accesos, usuarios, totalUsuarios,
    ajustes: { pago: a ? a.valor : '' },
    config: { google: !!p.google, microsoft: !!p.microsoft, admins: admins(env).length },
  });
}

async function adminCurso(db, d) {
  const titulo = limpio(d.titulo, 120);
  if (titulo.length < 3) throw new Falla('Escribe el título del curso.');
  const resumen = limpio(d.resumen, 1200);
  const precio = Math.max(0, Math.round((parseFloat(d.precio) || 0) * 100) / 100);
  const moneda = ['PEN', 'USD'].includes(d.moneda) ? d.moneda : 'PEN';
  const publicado = d.publicado ? 1 : 0;
  const orden = parseInt(d.orden, 10) || 0;
  let id = limpio(d.id, 80);
  if (id) {
    const r = await db.prepare('UPDATE cursos SET titulo = ?, resumen = ?, precio = ?, moneda = ?, publicado = ?, orden = ?, actualizado = ? WHERE id = ?')
      .bind(titulo, resumen, precio, moneda, publicado, orden, iso(), id).run();
    if (!r.meta || !r.meta.changes) throw new Falla('No encontré ese curso.', 404);
  } else {
    const raiz = slug(titulo);
    id = raiz;
    for (let i = 2; await db.prepare('SELECT 1 FROM cursos WHERE id = ?').bind(id).first(); i++) id = `${raiz}-${i}`;
    await db.prepare('INSERT INTO cursos (id, titulo, resumen, precio, moneda, publicado, orden, creado, actualizado) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)')
      .bind(id, titulo, resumen, precio, moneda, publicado, orden, iso(), iso()).run();
  }
  return json({ ok: true, id });
}

async function adminCursoBorrar(db, d) {
  const id = limpio(d.id, 80);
  const alumnos = await db.prepare('SELECT COUNT(*) AS n FROM accesos WHERE curso_id = ?').bind(id).first();
  if (alumnos && alumnos.n > 0) throw new Falla('Este curso tiene alumnos. Despublícalo en lugar de borrarlo, así no pierden su acceso ni su historial.', 409);
  await db.batch([
    db.prepare('DELETE FROM lecciones WHERE curso_id = ?').bind(id),
    db.prepare('DELETE FROM solicitudes WHERE curso_id = ?').bind(id),
    db.prepare('DELETE FROM cursos WHERE id = ?').bind(id),
  ]);
  return json({ ok: true });
}

async function adminLeccion(db, d) {
  const cursoId = limpio(d.curso, 80);
  const titulo = limpio(d.titulo, 160);
  const yt = idYoutube(d.video);
  if (!(await db.prepare('SELECT 1 FROM cursos WHERE id = ?').bind(cursoId).first())) throw new Falla('Elige un curso válido.');
  if (titulo.length < 2) throw new Falla('Escribe el título de la lección.');
  if (!yt) throw new Falla('Pega el enlace del video de YouTube (o su código de 11 caracteres).');
  const modulo = limpio(d.modulo, 120);
  const duracion = limpio(d.duracion, 20);
  const id = parseInt(d.id, 10);
  if (id) {
    const r = await db.prepare('UPDATE lecciones SET modulo = ?, titulo = ?, youtube = ?, duracion = ? WHERE id = ? AND curso_id = ?')
      .bind(modulo, titulo, yt, duracion, id, cursoId).run();
    if (!r.meta || !r.meta.changes) throw new Falla('No encontré esa lección.', 404);
    return json({ ok: true, id });
  }
  const max = await db.prepare('SELECT COALESCE(MAX(orden), 0) AS m FROM lecciones WHERE curso_id = ?').bind(cursoId).first();
  const r = await db.prepare('INSERT INTO lecciones (curso_id, modulo, titulo, youtube, duracion, orden) VALUES (?, ?, ?, ?, ?, ?)')
    .bind(cursoId, modulo, titulo, yt, duracion, (max ? max.m : 0) + 1).run();
  return json({ ok: true, id: r.meta && r.meta.last_row_id });
}

async function adminLeccionBorrar(db, d) {
  const id = parseInt(d.id, 10);
  await db.batch([
    db.prepare('DELETE FROM progreso WHERE leccion_id = ?').bind(id),
    db.prepare('DELETE FROM lecciones WHERE id = ?').bind(id),
  ]);
  return json({ ok: true });
}

async function adminLeccionMover(db, d) {
  const id = parseInt(d.id, 10);
  const l = await db.prepare('SELECT id, curso_id FROM lecciones WHERE id = ?').bind(id).first();
  if (!l) throw new Falla('No encontré esa lección.', 404);
  const lista = (await db.prepare('SELECT id FROM lecciones WHERE curso_id = ? ORDER BY orden, id').bind(l.curso_id).all()).results.map((r) => r.id);
  const i = lista.indexOf(id);
  const j = i + (d.dir < 0 ? -1 : 1);
  if (j < 0 || j >= lista.length) return json({ ok: true });
  [lista[i], lista[j]] = [lista[j], lista[i]];
  await db.batch(lista.map((lid, k) => db.prepare('UPDATE lecciones SET orden = ? WHERE id = ?').bind(k + 1, lid)));
  return json({ ok: true });
}

async function adminAcceso(db, d) {
  const email = normCorreo(d.email);
  const cursoId = limpio(d.curso, 80);
  if (!correoValido(email)) throw new Falla('Escribe un correo válido.');
  if (!(await db.prepare('SELECT 1 FROM cursos WHERE id = ?').bind(cursoId).first())) throw new Falla('Elige un curso válido.');
  const nota = limpio(d.nota, 200);
  if (d.accion === 'quitar') {
    await db.prepare('UPDATE accesos SET estado = \'retirado\', nota = ?, actualizado = ? WHERE email = ? AND curso_id = ?').bind(nota || 'Retirado desde el panel', iso(), email, cursoId).run();
  } else {
    await db.prepare('INSERT INTO accesos (email, curso_id, origen, estado, nota, creado, actualizado) VALUES (?, ?, \'panel\', \'activo\', ?, ?, ?) ON CONFLICT(email, curso_id) DO UPDATE SET estado = \'activo\', origen = \'panel\', nota = excluded.nota, actualizado = excluded.actualizado')
      .bind(email, cursoId, nota || 'Dado desde el panel', iso(), iso()).run();
  }
  return json({ ok: true });
}

async function adminSolicitud(db, d) {
  const id = parseInt(d.id, 10);
  const s = await db.prepare('SELECT * FROM solicitudes WHERE id = ?').bind(id).first();
  if (!s) throw new Falla('No encontré esa solicitud.', 404);
  const nota = limpio(d.nota, 300);
  if (d.accion === 'aprobar') {
    await db.batch([
      db.prepare('UPDATE solicitudes SET estado = \'aprobada\', nota_admin = ?, resuelto = ? WHERE id = ?').bind(nota, iso(), id),
      db.prepare('INSERT INTO accesos (email, curso_id, origen, estado, nota, creado, actualizado) VALUES (?, ?, \'pago\', \'activo\', ?, ?, ?) ON CONFLICT(email, curso_id) DO UPDATE SET estado = \'activo\', origen = \'pago\', nota = excluded.nota, actualizado = excluded.actualizado')
        .bind(s.email, s.curso_id, `${s.medio || ''} ${s.operacion || ''}`.trim(), iso(), iso()),
    ]);
  } else if (d.accion === 'rechazar') {
    await db.prepare('UPDATE solicitudes SET estado = \'rechazada\', nota_admin = ?, resuelto = ? WHERE id = ?').bind(nota, iso(), id).run();
  } else {
    throw new Falla('Acción no válida.');
  }
  return json({ ok: true });
}

async function adminAjustes(db, d) {
  const pagoTxt = limpio(d.pago, 2000);
  await db.prepare('INSERT INTO ajustes (clave, valor) VALUES (\'pago\', ?) ON CONFLICT(clave) DO UPDATE SET valor = excluded.valor').bind(pagoTxt).run();
  return json({ ok: true });
}
