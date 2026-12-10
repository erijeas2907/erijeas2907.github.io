# Guía para publicar tu web en GitHub Pages

El ZIP trae dos cosas:

- **`portafolio-web/`**: la web. Su **contenido** es lo que se sube a GitHub.
- **Esta guía**: es solo para ti, no se sube.

La web queda en **https://erijeas2907.github.io** (español) y **https://erijeas2907.github.io/en/** (inglés). Publicarla en GitHub Pages es gratis.

---

## 1. Completa tus datos

Abre `portafolio-web/index.html` (español) y `portafolio-web/en/index.html` (inglés) con VS Code o el Bloc de notas. Usa **Ctrl + H** (buscar y reemplazar) para cambiar cada marcador:

| Español (`index.html`) | Inglés (`en/index.html`) | Qué escribir |
|---|---|---|
| `[AÑO DE INICIO]` | `[START YEAR]` | Año en que empezaste en ANIN |
| `[CARGO ANTERIOR]`, `[EMPRESA]`, `[AÑOS]` | `[PREVIOUS ROLE]`, `[COMPANY]`, `[YEARS]` | Tu experiencia anterior |
| `[TU CORREO]` (sale 2 veces en la misma línea) | `[YOUR EMAIL]` | Tu correo, por ejemplo `nombre@gmail.com` |
| `[TU PERFIL]` (sale 2 veces en la misma línea) | `[YOUR PROFILE]` | La parte final de tu enlace de LinkedIn: `linkedin.com/in/`**esto** |

Si no quieres mostrar la experiencia anterior, borra todo el bloque que empieza con `<article class="revelar" style="border: 1px dashed` y termina en su `</article>`. Está en las dos páginas.

Al buscar `[TU` o `[YOUR` no debería quedar nada.

---

## 2. Crea el repositorio

1. Entra a github.com con tu cuenta **erijeas2907**.
2. Arriba a la derecha, haz clic en **+** y luego en **New repository**.
3. En **Repository name** escribe exactamente: **`erijeas2907.github.io`**
4. Elige **Public**. Con la cuenta gratuita, GitHub Pages solo funciona con repositorios públicos.
5. Haz clic en **Create repository**.

> Si usas otro nombre, la web quedará en `erijeas2907.github.io/OTRO-NOMBRE/` y tendrás que hacer el paso 7.

---

## 3. Sube los archivos

1. En el repositorio recién creado, haz clic en **uploading an existing file** (o **Add file → Upload files**).
2. En el Explorador de Windows, entra a la carpeta `portafolio-web` y selecciona **todo su contenido** con Ctrl + A: `index.html`, la carpeta `en`, la carpeta `assets`, `.nojekyll`, `404.html`, etc.
3. Arrástralo a la página de GitHub. Son 26 archivos, dentro del límite de 100 por subida.
4. Abajo, en el mensaje, escribe `Primera versión` y haz clic en **Commit changes**.

> **Importante:** sube el *contenido* de la carpeta, no la carpeta misma. En el repositorio, `index.html` debe verse en la primera pantalla, no dentro de `portafolio-web`.

---

## 4. Activa GitHub Pages

1. En el repositorio, entra a **Settings**.
2. En la barra lateral, sección **Code and automation**, haz clic en **Pages**.
3. En **Build and deployment → Source**, elige **Deploy from a branch**.
4. En **Branch**, elige **main** y la carpeta **/ (root)**. Luego haz clic en **Save**.
5. Espera uno o dos minutos y recarga. Arriba aparecerá **"Your site is live at https://erijeas2907.github.io/"**.

---

## 5. Pon tus videos o imágenes (cuando los elijas)

Mientras no pongas nada, cada tarjeta muestra la animación. Cuando agregues tu archivo, la página lo cambia sola.

**Formato recomendado**
- **Video MP4** (lo mejor): 15 a 40 segundos, sin sonido, unos 1280 px de ancho y menos de 10 MB. La Herramienta Recortes de Windows (Win + Shift + R) graba directamente en MP4.
- **Imagen**: WebP, GIF, PNG o JPG.
- **Proporción ideal**: 16:10 (16:9 también funciona; quedará una franja oscura fina).
- **Nombre del archivo**: solo letras, números y guiones, por ejemplo `vaade.mp4` o `krekt-demo.mp4`.

**Pasos**
1. En GitHub, entra a `assets` → `media` → **Add file → Upload files**, sube tu archivo y haz **Commit changes**.
2. En la misma carpeta, abre **`medios.json`**, haz clic en el lápiz ✏️ y escribe el nombre del archivo entre las comillas:

```json
{
  "vaade": "vaade.mp4",
  "krekt": "krekt.mp4",
  "voz_es": "",
  "voz_en": ""
}
```

3. Haz **Commit changes**. En uno o dos minutos la tarjeta muestra tu video. Si no lo ves, recarga con Ctrl + F5.

Si dejas un nombre vacío (`""`), esa tarjeta vuelve a mostrar la animación.

> Antes de subir un video, revisa que no aparezca nada de ANIN: logo, nombres de proyectos ni datos.

---

## 6. Voz de bienvenida con tu propia voz (opcional)

Sin hacer nada, el botón **"Escuchar bienvenida"** usa la voz del dispositivo de quien visita la web. Para que suene tu voz:

1. Graba un audio de 10 a 15 segundos (puedes usar la Grabadora de sonidos de Windows) y guárdalo como MP3 o M4A.
2. Súbelo a `assets/media/` igual que en el paso 5.
3. En `medios.json`, escribe su nombre en `"voz_es"`. Si grabas una versión en inglés, va en `"voz_en"`.

Texto que dice hoy la voz automática, por si quieres usarlo como guion:
- **ES:** "Hola, te doy la bienvenida al portafolio de Erick Torres López, gestor BIM en infraestructura pública. Aquí conocerás VAADE y KREKT, sus herramientas para revisar y auditar modelos BIM."
- **EN:** "Hi, and welcome to the portfolio of Erick Torres López, a BIM manager in public infrastructure. Here you will find VAADE and KREKT, his tools for reviewing and auditing BIM models."

---

## 7. Solo si usas otra dirección

Haz este paso si el repositorio no se llama `erijeas2907.github.io` o si luego compras un dominio propio. Busca y reemplaza `https://erijeas2907.github.io/` por tu nueva dirección en estos cuatro archivos:

- `index.html`
- `en/index.html`
- `robots.txt`
- `sitemap.xml`

---

## 8. Cambios posteriores

- **Editar un texto:** abre el archivo en GitHub, haz clic en el lápiz ✏️, cambia el texto y haz **Commit changes**.
- **Reemplazar un archivo:** súbelo de nuevo con el mismo nombre.
- Los cambios aparecen en uno o dos minutos. Si no los ves, recarga con Ctrl + F5.

---

## 9. Revisión rápida después de publicar

- Abre la web en el celular y en la computadora. Prueba el botón ES/EN, **Escuchar bienvenida** y los enlaces de correo y LinkedIn.
- Pega el enlace en WhatsApp o LinkedIn: debe aparecer la tarjeta con tu foto y el nombre de tus herramientas. Si LinkedIn muestra una versión antigua, actualízala en el LinkedIn Post Inspector: https://www.linkedin.com/post-inspector/

---

## Qué hay dentro de `portafolio-web`

| Archivo o carpeta | Para qué sirve |
|---|---|
| `index.html` | Página en español |
| `en/index.html` | Página en inglés |
| `assets/css/estilos.css` | Diseño: colores, tipografía, animaciones |
| `assets/js/sitio.js` | Voz de bienvenida, cambio automático de videos y efectos al hacer scroll |
| `assets/media/medios.json` | Dónde declaras tus videos, imágenes y voz |
| `assets/img/` | Tu foto, íconos e imágenes para compartir en redes |
| `assets/fonts/` | Tipografías Inter, Space Grotesk y JetBrains Mono, alojadas en la propia web (licencia libre en `OFL.txt`) |
| `404.html` | Página que aparece si alguien entra a una dirección que no existe |
| `robots.txt`, `sitemap.xml` | Ayudan a que Google encuentre la web |
| `site.webmanifest` | Ícono y nombre si alguien guarda la web en su celular |
| `.nojekyll` | Le indica a GitHub que publique los archivos tal cual |
| `README.md` | Descripción corta que se ve en el repositorio |

---

## Fuentes (documentación oficial de GitHub)

- Crear un sitio de GitHub Pages (repositorio público con cuenta gratuita y nombre `<usuario>.github.io`): https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site
- Configurar la fuente de publicación (Settings → Pages → Deploy from a branch): https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- Guía rápida de GitHub Pages: https://docs.github.com/en/pages/quickstart
