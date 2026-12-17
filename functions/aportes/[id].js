// AEDIF · Enlace para compartir un aporte (p. ej. en LinkedIn).
// Los buscadores y redes leen la vista previa (título, descripción y miniatura del video);
// las personas pasan directo a la pestaña «Aportes a la comunidad» con ese video.
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export async function onRequestGet({ params, env, request }) {
  const url = new URL(request.url);
  const base = (env.BASE_URL || url.origin).replace(/\/+$/, '');
  const id = parseInt(params.id, 10);
  let a = null;
  try {
    if (env.DB && id > 0) a = await env.DB.prepare('SELECT id, youtube, titulo, descripcion FROM aportes WHERE id = ? AND publicado = 1').bind(id).first();
  } catch (e) { a = null; }
  if (!a) return Response.redirect(`${base}/#aportes`, 302);
  const destino = `${base}/?aporte=${a.id}#aportes`;
  const propia = `${base}/aportes/${a.id}`;
  // Miniatura grande si YouTube la tiene; si no, la estándar.
  let img = `https://i.ytimg.com/vi/${a.youtube}/hqdefault.jpg`;
  try {
    const r = await fetch(`https://i.ytimg.com/vi/${a.youtube}/maxresdefault.jpg`, { method: 'HEAD', signal: AbortSignal.timeout(2000) });
    if (r.ok) img = `https://i.ytimg.com/vi/${a.youtube}/maxresdefault.jpg`;
  } catch (e) { /* se queda la estándar */ }
  const desc = a.descripcion || 'Aporte a la comunidad de AEDIF: gestión BIM y gestión de proyectos con casos reales.';
  const html = `<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(a.titulo)} | AEDIF</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${esc(propia)}">
<meta property="og:type" content="video.other">
<meta property="og:site_name" content="AEDIF">
<meta property="og:title" content="${esc(a.titulo)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${esc(img)}">
<meta property="og:url" content="${esc(propia)}">
<meta name="twitter:card" content="summary_large_image">
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#070A0E;color:#E8EDF2;font:16px/1.5 system-ui,sans-serif;text-align:center;padding:24px}a{color:#5CCFD9}</style>
</head><body><p>Abriendo el aporte…<br><a href="${esc(destino)}">Ver «${esc(a.titulo)}» en AEDIF</a></p>
<script>location.replace(${JSON.stringify(destino)})</script>
</body></html>`;
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300' } });
}
