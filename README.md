# A.L Capital Sublimación — Sitio web estático

Sitio web de **A.L Capital Sublimación**, taller de sublimación y DTF en Caracas, Venezuela.

Hecho con **HTML, CSS y JavaScript vanilla**, sin frameworks, sin dependencias externas y sin paso de compilación. Se puede publicar gratis en **GitHub Pages** o **Netlify**.

- **WhatsApp / teléfono:** 0426-815 9233 (`https://wa.me/584268159233`)
- **Ubicación general:** Caracas, Venezuela
- **Instagram:** [@alcapitalsubliminacion](https://www.instagram.com/alcapitalsubliminacion/)
- **TikTok:** [@alcapitalsubliminacion](https://www.tiktok.com/@alcapitalsubliminacion)
- **PDF del sitio:** [`docs/pdf/al-capital-sublimacion-web.pdf`](docs/pdf/al-capital-sublimacion-web.pdf)
- **Plan de lanzamiento (finales de enero):** [`docs/plan-lanzamiento.md`](docs/plan-lanzamiento.md)

---

## 1. Estructura del proyecto

```text
al-capital-web/
├── index.html                  Inicio: hero, 3 destacados, cómo pedir y CTA
├── catalogo.html               Catálogo con filtros de categoría y subcategoría
├── nosotros.html               Historia de la pareja fundadora y espacio para su foto
├── contacto.html               WhatsApp, teléfono, Instagram, TikTok, ubicación y horario
├── personaliza.html            Página provisional "Próximamente" + formulario de WhatsApp
├── 404.html                    Página de error (GitHub Pages y Netlify la usan automáticamente)
├── favicon.ico                 Favicon multi-tamaño (16, 32 y 48 px)
├── favicon-32x32.png           Favicon 32 px
├── favicon-48x48.png           Favicon 48 px
├── favicon-192x192.png         Icono 192 px para el manifest
├── favicon-512x512.png         Icono 512 px para el manifest
├── apple-touch-icon.png        Icono iOS 180 px
├── site.webmanifest            Manifest de la PWA (nombre y theme_color de la marca)
├── robots.txt                  Rastreo permitido + Sitemap con dominio [COMPLETAR]
├── sitemap.xml                 URLs del sitio con dominio https://[COMPLETAR]
├── README.md                   Este archivo
├── .gitignore
├── css/
│   ├── variables.css           Colores, tipografía y tokens derivados del logo
│   ├── base.css                Reset, utilidades, accesibilidad y estilos de impresión/PDF
│   ├── components.css          Cabecera, navegación, pie, botones, tarjetas y botón flotante
│   └── pages.css               Estilos específicos de cada página
├── js/
│   ├── config.js               WHATSAPP, WHATSAPP_DISPLAY, INSTAGRAM y TIKTOK (fuente de verdad)
│   ├── main.js                 Menú, año automático, WhatsApp/teléfono/redes sociales, animaciones
│   ├── products.js             Carga de productos, agrupación y tarjetas con <picture>
│   ├── home.js                 Selección de los 3 productos destacados de Inicio
│   ├── catalogo.js             Filtros de dos niveles, URL compartible y estados de carga/error
│   └── personaliza.js          Construcción del mensaje de WhatsApp del formulario
├── data/
│   └── products.json           36 productos con categoria, subcategoria, precio_usd y agotado
├── fonts/
│   ├── anton-latin-400.woff2      Anton (titulares)
│   └── manrope-latin-var.woff2    Manrope variable 400–800 (texto e interfaz)
├── img/
│   ├── logo.png                Logo optimizado (640 × 511 px, fondo transparente)
│   ├── og-image.jpg            Imagen Open Graph (1200 × 630 px)
│   ├── placeholder-producto.svg Respaldo SVG si una foto de producto falta o falla
│   ├── placeholder-nosotros.svg Espacio reservado para la foto de la pareja
│   └── productos/
│       ├── <id>.jpg            Foto optimizada (JPG de respaldo) o placeholder
│       └── <id>.webp           Foto optimizada en WebP (se usa primero) o placeholder
└── docs/
    ├── pendientes.md           Decisiones abiertas, fotos no usadas y productos duplicados
    ├── fotos-faltantes.md      Productos que aún no tienen foto real
    ├── plan-lanzamiento.md     Plan y requisitos para lanzar a finales de enero
    └── pdf/
        └── al-capital-sublimacion-web.pdf   PDF completo del sitio
```

---

## 2. Cómo ver el sitio en local

El catálogo y los productos destacados se cargan con `fetch()` desde `data/products.json`. Por eso **no abras los HTML con doble clic** (`file://`): el navegador bloqueará la lectura del JSON. Usa un servidor local:

```bash
cd al-capital-web
python -m http.server 8000
```

Abre `http://localhost:8000`. Para detenerlo, pulsa `Ctrl + C`.

- En Windows, si `python` no funciona, usa `py -m http.server 8000`.
- Alternativa: extensión **Live Server** de VS Code.
- El servidor debe iniciarse desde la raíz `al-capital-web` para que funcionen las rutas absolutas del favicon (`/favicon.ico?v=2`, `/favicon-32x32.png?v=2`, etc.).

---

## 3. Configuración: WhatsApp, teléfono, Instagram y TikTok

Toda la configuración de contacto y redes está en **`js/config.js`**:

```js
const WHATSAPP = "584268159233";
const WHATSAPP_DISPLAY = "0426-815 9233";
const INSTAGRAM = "@alcapitalsubliminacion";
const TIKTOK = "@alcapitalsubliminacion";
```

| Variable | Uso |
| --- | --- |
| `WHATSAPP` | Número internacional sin `+`, espacios ni guiones. Se usa para todos los enlaces `https://wa.me/584268159233?text=...` y para construir los enlaces telefónicos `tel:+584268159233`. |
| `WHATSAPP_DISPLAY` | Número escrito que se muestra en el sitio: `0426-815 9233`. |
| `INSTAGRAM` | Usuario con `@` o URL completa. El sitio construye `https://www.instagram.com/alcapitalsubliminacion` y muestra `@alcapitalsubliminacion`. |
| `TIKTOK` | Usuario con `@` o URL completa. El sitio construye `https://www.tiktok.com/@alcapitalsubliminacion` y muestra `@alcapitalsubliminacion`. |

**Una sola fuente de verdad:** los botones y enlaces del sitio usan atributos `data-wa` (se convierten en `wa.me`), `data-whatsapp-display` (muestran `WHATSAPP_DISPLAY`), `data-tel` (se convierten en `tel:+...`), `data-instagram-link` / `data-tiktok-link` (enlaces de redes) y `data-instagram-handle` / `data-tiktok-handle` (usuarios mostrados). No hay números ni usuarios escritos a mano en los enlaces del HTML.

**Dónde se muestra el número:**

1. Cabecera de escritorio (desde 1024 px): enlace a WhatsApp + botón de llamada.
2. Pie de página: enlaces «WhatsApp: 0426-815 9233» y «Llamar: 0426-815 9233».
3. Hero de Inicio: línea «WhatsApp 0426-815 9233 · Llamar».
4. Página de Contacto: tarjeta de WhatsApp con número, botón de WhatsApp y botón de llamada.
5. Botón flotante de WhatsApp en móvil (hasta 959 px), visible en todas las páginas.

**Redes sociales:** Instagram y TikTok aparecen en el pie de las seis páginas y como tarjetas propias en Contacto, con enlace directo a `@alcapitalsubliminacion`. Si el usuario cambia en `js/config.js`, los enlaces y los textos `@...` se actualizan solos.

**JSON-LD:** `index.html` y `contacto.html` incluyen datos estructurados `LocalBusiness` con `name`, `telephone` (`+584268159233`), `addressLocality` (`Caracas`), `addressCountry` (`VE`) y `sameAs` con Instagram y TikTok. Si cambia el número o las redes en `js/config.js`, actualiza también el JSON-LD.

---

## 4. Fotos de productos

### 4.1 Estado actual

- **36 productos** en total; **8 con foto real** y **28 con placeholder** «Foto próximamente».
- Cada producto tiene dos archivos: `img/productos/<id>.jpg` (respaldo) y `img/productos/<id>.webp` (se sirve primero mediante `<picture>`).
- Las fotos reales se tomaron de `RUTA_FOTOS = C:\Users\usuario\al-capital-web` (raíz donde estaban los originales `producto 1 (1).jpg` … `producto 1 (19).jpg`).
- Los originales **no se modificaron, movieron ni borraron**; solo se copiaron y optimizaron. Están ignorados por Git mediante `.gitignore`.
- La lista de productos sin foto real está en [`docs/fotos-faltantes.md`](docs/fotos-faltantes.md).
- Las fotos que no se pudieron emparejar con certeza están en [`docs/pendientes.md`](docs/pendientes.md).

| ID | Producto | Foto original usada |
| --- | --- | --- |
| 1 | Taza 11 oz | `producto 1 (1).jpg` |
| 4 | Termo doble tapa | `producto 1 (11).jpg` |
| 6 | Taza mágica | `producto 1 (19).jpg` |
| 8 | Rompecabezas 19x24 (12 piezas) | `producto 1 (3).jpg` |
| 14 | Termo de acero tapa rosada 600 ml | `producto 1 (8).jpg` |
| 16 | Taza blanca con tapa y base de silicón rosada | `producto 1 (16).jpg` |
| 36 | Libreta | `producto 1 (14).jpg` |
| 38 | Termo skinny | `producto 1 (9).jpg` |

### 4.2 Cómo se optimizaron

- Orientación EXIF corregida y metadatos eliminados.
- **Composición de tarjeta 4:3 de 1000 × 750 px para las 8 fotos reales:** la foto completa se coloca centrada y sin deformarse (máximo 900 × 670 px) sobre la misma foto ampliada, desenfocada y oscurecida como fondo. Así el producto se ve completo, sin recortes, y la tarjeta mantiene su proporción 4:3.
- JPG con calidad ~82, optimizado y progresivo; WebP con calidad ~82. Los placeholders miden 640 × 480 px (también 4:3).
- La tarjeta usa `object-fit: cover` dentro de un marco 4:3. Como la foto ya es 4:3, no se recorta nada en reposo.
- **Zoom con el ratón estable:** solo se activa en equipos con puntero fino y hover real (`@media (hover: hover) and (pointer: fine)`): la tarjeta se eleva 3 px y la imagen escala suavemente a 1.06 en 620 ms, sin mover el layout. En pantallas táctiles no queda zoom ni elevación «pegados», y los productos agotados no hacen zoom. El margen de la composición (40 px arriba/abajo) evita que el zoom corte el producto.
- Texto alternativo generado automáticamente con el nombre del producto y la ciudad, por ejemplo: `Termo doble tapa personalizado en Caracas` o `Taza mágica personalizada en Caracas`.
- Si un archivo falta o falla, `js/products.js` retira el `<source>` WebP y muestra `img/placeholder-producto.svg`.

### 4.3 Cómo agregar una foto nueva

1. **No modifiques ni borres el original.** Cópialo o trabaja sobre una copia.
2. Identifica el `id` del producto en `data/products.json`. Si el nombre del archivo no empieza por el id (por ejemplo, `producto 1 (20).jpg`), verifica visualmente a qué producto corresponde. Si hay duda, no lo asignes: anótalo en `docs/pendientes.md`.
3. Prepara la imagen de tarjeta:
   - Lienzo de **1000 × 750 px** (4:3) con fondo oscuro o con la misma foto desenfocada.
   - Coloca la foto completa centrada, sin deformar, dentro de un área máxima de 900 × 670 px (deja ~40 px arriba y abajo para que el zoom no corte el producto).
   - Guarda `img/productos/<id>.jpg` (calidad ~82, orientación corregida) y `img/productos/<id>.webp` (misma imagen, calidad ~82).
4. Reemplaza los archivos existentes conservando exactamente el nombre `<id>.jpg` / `<id>.webp`. No hace falta tocar el HTML ni el JSON.
5. Quita ese producto de `docs/fotos-faltantes.md`.
6. Sirve el sitio en local y comprueba que la tarjeta muestra la foto completa (en la pestaña Red debe cargarse `<id>.webp`) y que el `alt` tiene sentido.

El texto alternativo se calcula en `js/products.js` (`buildProductAlt`). Si el nombre del producto no encaja con la concordancia automática (`personalizado` / `personalizada`), ajusta esa función.

---

## 5. Catálogo, categorías y filtros

### 5.1 `data/products.json`

Cada producto tiene estos campos:

| Campo | Tipo | Descripción |
| --- | --- | --- |
| `id` | número | Identificador único. Define el nombre de las fotos: `img/productos/<id>.jpg` y `.webp`. |
| `nombre` | texto | Nombre visible y texto del mensaje de WhatsApp. |
| `categoria` | texto | Categoría de primer nivel. |
| `subcategoria` | texto | Subcategoría de segundo nivel. |
| `precio_usd` | número | Precio en USD. Si es `0`, la tarjeta muestra **«Consultar precio»**. |
| `agotado` | booleano | Si es `true`, muestra el distintivo **«Agotado»** y el botón de pedido queda deshabilitado. |

Ejemplo:

```json
{
  "id": 6,
  "nombre": "Taza mágica",
  "categoria": "Tazas",
  "subcategoria": "Tazas mágicas",
  "precio_usd": 10,
  "agotado": false
}
```

### 5.2 Categorías y subcategorías actuales

| Categoría | Subcategorías (ids) | Total |
| --- | --- | --- |
| Tazas | Tazas blancas (1, 7); Tazas mágicas (6); Tazas especiales (12, 16, 27) | 6 |
| Termos y vasos | Termos (4, 14, 15, 38); Vasos (24) | 5 |
| Llaveros | Llaveros de metal (13, 22, 23, 34); Llaveros de MDF (29); Llaveros destapadores (31) | 6 |
| Ropa | Franelas (19, 21); Oversize (20); Suéteres (32); Boxers (37) | 5 |
| Gorras | Gorras (3, 17, 18, 26) | 4 |
| Hogar y escritorio | Mouse pads (9); Rompecabezas (8); Libretas (36); Platos de cerámica (10, 11); Lámparas (2) | 6 |
| Combos | Combos (28, 30, 33) | 3 |
| Empaque | Cajas para tazas (5) | 1 |

> **Nota:** la asignación recibida menciona el id 25 dentro de Gorras, pero ese producto no existe en `data/products.json`. No se inventó; está registrado en `docs/pendientes.md`.

### 5.3 Cómo funcionan los filtros

- **Nivel 1 (Categoría):** chips con contador por categoría (`Tazas 6`, `Termos y vasos 5`, etc.). En móvil son una fila deslizable horizontal para no desbordar la pantalla; en escritorio se envuelven en varias líneas.
- **Nivel 2 (Subcategoría):** al elegir una categoría con más de una subcategoría aparece una segunda fila con sus chips y contadores. Las categorías con una sola subcategoría (Gorras, Combos, Empaque) no muestran segundo nivel.
- Los productos se muestran agrupados por categoría y, dentro de cada una, por subcategoría, con contador visible en cada nivel.
- **URLs compartibles:**
  - `catalogo.html?categoria=tazas`
  - `catalogo.html?categoria=tazas&subcategoria=tazas-especiales`
  - `catalogo.html?categoria=ropa&subcategoria=oversize`
  - Al elegir «Todas» se limpian ambos parámetros.
- Los slugs se generan automáticamente a partir de `categoria` y `subcategoria` (minúsculas, sin acentos, con guiones).
- Si la URL trae una categoría o subcategoría inexistente, se ignora y se muestra el nivel válido o todo el catálogo.

### 5.4 Cómo agregar o editar productos

1. Edita `data/products.json` con comillas, comas correctas y sin coma final antes de `]` o `}`.
2. Usa un `id` nuevo, un `nombre` claro, `categoria`, `subcategoria`, `precio_usd` y `agotado`.
3. Agrega las fotos `img/productos/<id>.jpg` y `.webp`. Mientras no existan, se intentará mostrar el SVG de respaldo (y el navegador registrará un 404 en Red; lo ideal es poner al menos el placeholder).
4. Las categorías y subcategorías nuevas aparecen automáticamente como filtros y se ordenan según su primera aparición en el JSON.
5. Si quieres cambiar los 3 productos destacados de Inicio, edita `FEATURED_IDS` al inicio de `js/home.js` (por defecto `[6, 14, 36]`: Taza mágica, Termo de acero tapa rosada 600 ml y Libreta; los tres ya tienen foto real).
6. Los precios siguen siendo referenciales y están por confirmar.

---

## 6. Favicon, SEO e indexación

### 6.1 Favicon

El set se genera a partir del isotipo **A.L** del logo (recortado, centrado con ~10 % de margen y sobre el fondo oscuro de la marca `#070b10`). Se conservaron los trazos cian y blancos para que «A.L» se lea mejor a 16 y 32 px, descartando los grises de fondo del logo.

Archivos en la raíz:

- `favicon.ico` (16, 32 y 48 px)
- `favicon-32x32.png` y `favicon-48x48.png`
- `favicon-192x192.png` y `favicon-512x512.png`
- `apple-touch-icon.png` (180 px)
- `site.webmanifest` (`name`: «A.L Capital Sublimación», `theme_color`: `#070b10`)

Las seis páginas incluyen exactamente los mismos enlaces, con rutas absolutas de raíz y `?v=2`:

```html
<link rel="icon" href="/favicon.ico?v=2" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png?v=2">
<link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png?v=2">
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png?v=2">
<link rel="manifest" href="/site.webmanifest?v=2">
```

Los antiguos favicons provisionales de `img/` fueron eliminados.

> **Importante para publicar:** estas rutas absolutas funcionan en un dominio propio, en Netlify o en un repositorio `usuario.github.io`. Si publicas en un GitHub Pages de proyecto (`https://usuario.github.io/al-capital-web/`), `/favicon.ico` apunta al dominio raíz y no al subdirectorio; en ese caso habría que usar rutas relativas o publicar en el repositorio raíz `usuario.github.io`.

### 6.2 SEO

- `title` y `meta description` únicos en las 6 páginas, con términos como «sublimación en Caracas», «DTF en Caracas» y «tazas y termos personalizados».
- Open Graph y Twitter Card actualizados con el título y la descripción de cada página.
- `robots.txt`: permite el rastreo e incluye `Sitemap: https://[COMPLETAR]/sitemap.xml`.
- `sitemap.xml`: incluye Inicio, Catálogo, Nosotros, Contacto y Personaliza con `https://[COMPLETAR]/...` (no incluye 404).
- Al publicar con dominio final, reemplaza `[COMPLETAR]` en `robots.txt`, `sitemap.xml` y añade `og:url` + URL absoluta de `og:image` / `twitter:image` en las seis páginas.

---

## 7. Publicar en GitHub Pages

El repositorio local está en la rama `main`. Para publicarlo en la cuenta `leimartoro2700-debug` se creó el repositorio **`leimartoro2700-debug.github.io`**, de modo que el sitio queda en la raíz del dominio y las rutas `/favicon...` funcionan:

```text
https://leimartoro2700-debug.github.io/
```

Pasos equivalentes si necesitas recrearlo:

1. Crea un repositorio público llamado `leimartoro2700-debug.github.io` (o usa uno existente).
2. Desde la carpeta del proyecto:

   ```bash
   git remote add origin https://github.com/leimartoro2700-debug/leimartoro2700-debug.github.io.git
   git push -u origin main
   ```

3. En GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: main, carpeta / (root) → Save**.
4. Espera 1–2 minutos y abre la URL. `404.html` se usa automáticamente.

Para actualizaciones futuras:

```bash
git add .
git commit -m "Descripción del cambio"
git push
```

### Netlify (alternativa)

1. En [app.netlify.com](https://app.netlify.com/) elige **Add new site → Import an existing project** y selecciona el repositorio.
2. **Build command:** vacío. **Publish directory:** `.`.
3. Publica. Netlify reconoce `404.html` automáticamente.
4. También puedes usar [app.netlify.com/drop](https://app.netlify.com/drop) arrastrando la carpeta `al-capital-web` (publicación manual).

---

## 8. PDF del sitio

El PDF completo está en [`docs/pdf/al-capital-sublimacion-web.pdf`](docs/pdf/al-capital-sublimacion-web.pdf) (17 páginas): Inicio, Catálogo, Nosotros, Contacto, Personaliza tu producto y 404.

Se generó con Chrome headless en formato de página 1240 × 1754 px (proporción A4, diseño de escritorio) y fondo oscuro. Para regenerarlo tras cambios de contenido:

1. Sirve el sitio con `python -m http.server 8000`.
2. Abre cada página en Chrome y usa **Imprimir → Guardar como PDF** con fondo gráfico activado, o genera los PDF con una herramienta de automatización y únelos en el mismo orden.

---

## 9. Pruebas realizadas

Comprobado con Chrome headless (Playwright) sirviendo el sitio con `python -m http.server 8000`:

- Las 6 páginas cargan con HTTP 200, sin errores de JavaScript, sin errores de consola ni respuestas 404/500.
- Todos los enlaces internos y anclas funcionan.
- Todos los enlaces `wa.me` usan `584268159233` y mensaje prellenado; todos los `tel:` usan `tel:+584268159233`.
- El número `0426-815 9233` aparece en cabecera de escritorio, pie, hero de Inicio, Contacto y botón flotante móvil.
- JSON-LD `LocalBusiness` válido en `index.html` y `contacto.html`, con `sameAs` a Instagram y TikTok.
- Instagram y TikTok (`@alcapitalsubliminacion`) visibles en el pie de las 6 páginas y como tarjetas en Contacto; los enlaces se generan desde `js/config.js`.
- Las 36 tarjetas cargan su imagen (`<id>.webp` mediante `<picture>`), incluidas las 8 fotos reales (composición 4:3 de 1000 × 750 px) y los 28 placeholders; textos alternativos descriptivos con «en Caracas».
- Zoom con ratón probado en escritorio (escala 1 → 1.06 → 1 con transición suave y sin mover el layout), desactivado en táctil y en productos agotados.
- Filtros de dos niveles probados en escritorio (1440 px) y móvil (390, 360 y 320 px): contadores, URLs compartibles, categorías con una sola subcategoría, enlaces profundos inválidos y ausencia de desbordamiento horizontal.
- «Consultar precio» en los 2 platos con precio 0 y «Agotado» con botón deshabilitado en la Lámpara.
- Formulario de Personaliza: validación, mensaje con producto/texto/comentarios y enlace de WhatsApp.
- Menú móvil accesible (botón, `Escape`, clic fuera, clic en enlaces), enlace «Saltar al contenido» y `prefers-reduced-motion`.
- Contacto probado en escritorio y móvil (5 tarjetas, con Horario a ancho completo en escritorio) sin desbordamiento horizontal.
- Favicon: los 5 enlaces del `<head>` son iguales en las 6 páginas, resuelven 200, el ICO contiene 16/32/48 px y el manifest tiene `name` y `theme_color` correctos.
- Verificado también en el sitio publicado (`https://leimartoro2700-debug.github.io/`): páginas, iconos, filtros, fotos y PDF responden correctamente.

---

## 10. Pendientes

Consulta [`docs/pendientes.md`](docs/pendientes.md) para el detalle completo. Resumen:

- Confirmar el destino de las **11 fotos originales no utilizadas** (puzles de corazón, mouse pads rectangulares, termos infantiles, tazas con cuchara, etc.).
- Confirmar el **id 25 de Gorras** (no existe en el catálogo) y si hay duplicados entre los **llaveros de metal** (13, 22, 23 y 34).
- Completar `[COMPLETAR]`: frase principal del hero, historia/nombres/anécdota/foto de la pareja, horario y dirección exacta opcional.
- Completar el dominio final en `robots.txt`, `sitemap.xml` y las URLs absolutas de Open Graph.
- Sustituir las 28 fotos placeholder por fotos reales (ver [`docs/fotos-faltantes.md`](docs/fotos-faltantes.md)).
- Confirmar los precios referenciales.
- Consultar [`docs/plan-lanzamiento.md`](docs/plan-lanzamiento.md) para el calendario y los requisitos de lanzamiento de finales de enero.

---

## 11. Créditos y licencias

- **Logo:** proporcionado por A.L Capital Sublimación; se optimizó para web sin modificar su diseño.
- **Tipografías:** Anton y Manrope, bajo SIL Open Font License, autoalojadas en `fonts/`.
- **Iconos:** WhatsApp, Instagram y TikTok basados en los trazos de Simple Icons (CC0); el resto son SVG propios.
- **Ilustraciones de respaldo:** `placeholder-producto.svg` y `placeholder-nosotros.svg` son creaciones propias para este sitio.
- **Código:** HTML, CSS y JavaScript propios, sin librerías de terceros.
