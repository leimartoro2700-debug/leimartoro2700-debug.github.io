# A.L Capital Sublimación — Sitio web estático

Sitio web de **A.L Capital Sublimación**, taller de sublimación y DTF en Caracas, Venezuela.

Está hecho con **HTML, CSS y JavaScript vanilla**, sin frameworks, sin dependencias externas y sin paso de compilación. Se puede publicar gratis en **GitHub Pages** o **Netlify**.

---

## 1. Estructura del proyecto

```text
al-capital-web/
├── index.html              Inicio: hero, 3 productos destacados, cómo pedir y CTA
├── catalogo.html           Catálogo con filtros por categoría (carga data/products.json)
├── nosotros.html           Historia de la pareja fundadora y espacio para su foto
├── contacto.html           WhatsApp, Instagram, ubicación general y horario
├── personaliza.html        Página provisional "Próximamente" + formulario de WhatsApp
├── 404.html                Página de error (la usan GitHub Pages y Netlify automáticamente)
├── README.md               Este archivo
├── .gitignore
├── css/
│   ├── variables.css       Colores, tipografía y tokens provisionales derivados del logo
│   ├── base.css            Reset, utilidades, accesibilidad y animaciones de aparición
│   ├── components.css      Cabecera, navegación, pie, botones, tarjetas y estados
│   └── pages.css           Estilos específicos de cada página
├── js/
│   ├── config.js           WHATSAPP e INSTAGRAM (lo único que debes editar para los enlaces)
│   ├── main.js             Menú responsive, año automático, WhatsApp/Instagram, animaciones
│   ├── products.js         Carga de productos y tarjetas reutilizables
│   ├── home.js             Selección de los 3 productos destacados de Inicio
│   ├── catalogo.js         Filtros por categoría, URL compartible y estados de carga/error
│   └── personaliza.js      Construcción del mensaje de WhatsApp del formulario
├── data/
│   └── products.json       36 productos: id, nombre, categoria, precio_usd, agotado
├── fonts/
│   ├── anton-latin-400.woff2      Anton (titulares)
│   └── manrope-latin-var.woff2    Manrope variable 400–800 (texto e interfaz)
└── img/
    ├── logo.png                    Logo optimizado (640 × 511 px, fondo transparente)
    ├── favicon.svg                 Favicon provisional
    ├── favicon-32.png              Favicon PNG de respaldo
    ├── apple-touch-icon.png        Icono para iOS (180 × 180 px)
    ├── og-image.jpg                Imagen para Open Graph (1200 × 630 px)
    ├── placeholder-producto.svg    Respaldo SVG si una foto de producto falta o falla
    ├── placeholder-nosotros.svg    Espacio reservado para la foto de la pareja
    └── productos/
        ├── 1.jpg … 38.jpg          Un JPG por producto (36 en total)
```

> **Sobre `img/productos/`:** los 36 archivos `.jpg` que vienen incluidos son **placeholders temporales** con el texto "Foto próximamente". Se incluyeron para que el catálogo no genere errores 404 ni errores en consola mientras no existen las fotos reales. Debes reemplazarlos por tus fotos definitivas manteniendo el mismo nombre.

---

## 2. Cómo ver el sitio en local

El catálogo y los productos destacados se cargan con `fetch()` desde `data/products.json`. Por eso **no abras los HTML con doble clic** (`file://`): el navegador bloqueará la lectura del JSON. Usa un servidor local sencillo.

### Opción A: Python (recomendada)

Desde la carpeta `al-capital-web`:

```bash
python -m http.server 8000
```

Luego abre en el navegador:

```text
http://localhost:8000
```

- En Windows, si `python` no funciona, prueba `py -m http.server 8000`.
- Para detener el servidor, pulsa `Ctrl + C` en la terminal.
- En macOS o Linux puede usarse `python3 -m http.server 8000`.

### Opción B: extensión Live Server de VS Code

Abre la carpeta `al-capital-web` en VS Code, instala la extensión **Live Server** y pulsa **Go Live**. Se abrirá una URL local similar a `http://127.0.0.1:5500`.

### Opción C: cualquier servidor estático

Sirven `npx serve`, `php -S localhost:8000`, Laragon, XAMPP, etc. Lo importante es que la raíz del servidor sea la carpeta `al-capital-web` y que se sirva por HTTP.

---

## 3. Configuración: WhatsApp e Instagram

Toda la configuración de contacto está en **`js/config.js`**:

```js
const WHATSAPP = "58XXXXXXXXXX";
const INSTAGRAM = "[COMPLETAR]";
```

| Variable | Qué escribir | Comportamiento actual |
| --- | --- | --- |
| `WHATSAPP` | Número completo con código de país, **sin** `+`, espacios, guiones ni paréntesis. Ejemplo (Venezuela): `"584121234567"`. | Todos los botones de WhatsApp del sitio generan `https://wa.me/58XXXXXXXXXX?text=...`. Mientras no lo cambies, el número no es real. |
| `INSTAGRAM` | URL completa del perfil, por ejemplo `"https://www.instagram.com/tu_usuario/"`. También acepta `"@tu_usuario"`. | Mientras sea `"[COMPLETAR]"`, los enlaces de Instagram se ocultan y se muestra un texto neutral ("próximamente" / "Cuenta por confirmar") en el pie y en Contacto. |

No hace falta tocar el HTML para cambiar estos datos: los enlaces se generan al cargar la página. Después de editar `js/config.js`, recarga el navegador.

---

## 4. Catálogo y productos

### 4.1 `data/products.json`

Es una lista de objetos. Cada producto tiene exactamente estos cinco campos:

| Campo | Tipo | Descripción |
| --- | --- | --- |
| `id` | número | Identificador único. Define el nombre de la foto: `img/productos/<id>.jpg`. |
| `nombre` | texto | Nombre visible del producto y texto que se envía en el mensaje de WhatsApp. |
| `categoria` | texto | Categoría visible y usada por los filtros. |
| `precio_usd` | número | Precio en USD. Si es `0`, la tarjeta muestra **"Consultar precio"**. |
| `agotado` | booleano | Si es `true`, la tarjeta muestra el distintivo **"Agotado"** y el botón de pedido queda deshabilitado. |

Las tallas de las franelas (`S, M, L`) están dentro del `nombre` porque el esquema solicitado solo contempla esos cinco campos.

**Comportamiento actual del catálogo:**

- Categorías y orden de los filtros se generan automáticamente según la primera aparición de cada `categoria` en el JSON: Tazas, Termos y vasos, Llaveros, Ropa y gorras, Hogar y papelería y Combos.
- El filtro actualiza la URL, por ejemplo `catalogo.html?categoria=tazas`, para que el enlace se pueda compartir. El slug se calcula solo (minúsculas, sin acentos y con guiones).
- Las tarjetas con `precio_usd: 0` muestran **"Consultar precio"** (Plato de cerámica grande y Plato de cerámica pequeño).
- La tarjeta con `agotado: true` (Lámpara) muestra el distintivo **"Agotado"**, la imagen atenuada y un botón deshabilitado.
- El botón de cada producto abre `https://wa.me/<WHATSAPP>?text=Hola, quiero pedir: <nombre del producto>`.
- Los precios se muestran como `USD 6` o `USD 2,50` y llevan la nota "Precio referencial". Los textos de la página aclaran que están en USD y por confirmar.

**Para agregar o editar productos:**

1. Edita `data/products.json` con cuidado (comas, comillas y sin coma final antes de `]` o `}`).
2. Si agregas un producto, usa un `id` nuevo y coloca su foto en `img/productos/<id>.jpg`.
3. Si agregas una categoría nueva, aparecerá automáticamente como filtro.
4. Si quieres cambiar los productos destacados de Inicio, edita `FEATURED_IDS` al inicio de `js/home.js` (por defecto `[6, 14, 20]`: Taza mágica, Termo de acero tapa rosada 600 ml y Franela oversize).

### 4.2 Fotos de productos

- Ruta y nombre: **`img/productos/<id>.jpg`** (por ejemplo, `img/productos/6.jpg` para la Taza mágica).
- Formato recomendado: JPG, proporción 4:3 (por ejemplo, 1200 × 900 px), optimizado para web (idealmente menos de 300 KB).
- Reemplaza el archivo existente conservando el mismo nombre; no hace falta cambiar el JSON.
- Si un archivo falta o falla, `js/products.js` intenta mostrar `img/placeholder-producto.svg`. Ten en cuenta que, si el archivo no existe, el navegador registrará un 404 en la pestaña Red/Consola; por eso lo recomendable es **reemplazar** los JPG provisionales, no borrarlos.
- Las fotos se cargan con `loading="lazy"` y `decoding="async"`. Las imágenes del encabezado y del hero se cargan de inmediato por estar sobre el pliegue.

### 4.3 Logo, favicon e imagen Open Graph

- `img/logo.png`: versión optimizada del logo entregado (640 × 511 px, transparencia, ~100 KB). Se usa en cabecera, hero y pie.
- `img/favicon.svg` + `img/favicon-32.png` + `img/apple-touch-icon.png`: favicon provisional con una "A" cian sobre fondo oscuro.
- `img/og-image.jpg`: imagen 1200 × 630 px para compartir en redes (logo + "Sublimación & DTF" + "Caracas, Venezuela").
- `img/placeholder-nosotros.svg`: ilustración neutral para el espacio de la foto de la pareja en `nosotros.html`.

---

## 5. Textos, diseño y placeholders

### 5.1 Paleta y tipografía provisionales

Todo el diseño está gobernado por variables en **`css/variables.css`**:

- Colores derivados del logo: negro profundo (`#070b10`), superficies grafito, cian (`#19dee8`), blanco y grises.
- Tipografía: **Anton** para titulares y **Manrope** para texto e interfaz, autoalojadas en `fonts/`.
- Cuando exista la paleta definitiva del logo, basta con actualizar los valores de `:root` en `css/variables.css`.

### 5.2 Páginas

| Página | Contenido principal |
| --- | --- |
| `index.html` | Hero con H1 neutral + comentario `[COMPLETAR]` para la frase principal, botones "Pedir por WhatsApp" y "Personaliza tu producto", 3 productos destacados, sección "Cómo pedir" (seña del 50 % y entrega en 3 a 4 días) y CTA final. |
| `catalogo.html` | Carga `data/products.json`, filtros por categoría, 36 tarjetas, "Consultar precio", "Agotado" y botón de WhatsApp por producto. |
| `nosotros.html` | Historia en primera persona del plural con párrafos neutrales y comentarios `[COMPLETAR]`, espacio para foto y sección "Lo que hacemos". |
| `contacto.html` | Tarjetas de WhatsApp, Instagram, ubicación general (Caracas, Venezuela) y horario con `[COMPLETAR]`. |
| `personaliza.html` | Página provisional con distintivo "Próximamente", explicación del editor visual futuro y formulario que arma un mensaje de WhatsApp con producto, texto y comentarios. |
| `404.html` | Página de error con enlaces a Inicio, Catálogo y WhatsApp. |

### 5.3 Accesibilidad y rendimiento

- HTML semántico (`header`, `nav`, `main`, `footer`, `section`, `article`), un solo `h1` por página y jerarquía de encabezados.
- Enlace "Saltar al contenido principal" visible al recibir foco.
- Menú móvil con `button` + `aria-expanded` / `aria-controls`, cierre con `Escape` (devolviendo el foco al botón), clic fuera y clic en un enlace.
- Foco visible en todos los controles, áreas táctiles de al menos 44 px y estados `aria-pressed` en los filtros, `aria-live` en resultados y `role="alert"` en errores del formulario.
- Colores de texto con contraste AA sobre los fondos oscuros (el detalle está documentado en los comentarios de `variables.css` y se verificó con cálculo de luminancia).
- Imágenes con atributos `alt`, `width`/`height` y `loading="lazy"` cuando corresponde.
- Respeto a `prefers-reduced-motion`: se desactivan la cinta deslizante, las animaciones de aparición y las transiciones.
- Sin librerías externas, sin fuentes remotas y sin peticiones a terceros: solo HTML, CSS, JS, fuentes locales e imágenes locales.
- Si JavaScript está desactivado, el catálogo muestra un aviso con enlace a Contacto y el formulario no se envía.

---

## 6. Publicar en GitHub Pages (paso a paso)

El repositorio ya está inicializado y con un primer commit en la rama `main`.

1. Crea un repositorio **público** y vacío en GitHub llamado, por ejemplo, `al-capital-web`. No marques "Add a README" ni ".gitignore" para evitar conflictos.
2. En la terminal, dentro de `al-capital-web`, conecta tu repositorio y sube el código:

   ```bash
   git remote add origin https://github.com/TU_USUARIO/al-capital-web.git
   git push -u origin main
   ```

   Si el repositorio ya tuviera un `origin` distinto, usa `git remote set-url origin ...`.

3. En GitHub, entra al repositorio y ve a **Settings → Pages**.
4. En **Build and deployment**, elige **Source: Deploy from a branch**.
5. Selecciona **Branch: main** y carpeta **/ (root)**. Pulsa **Save**.
6. Espera 1–2 minutos (GitHub muestra el avance en la pestaña **Actions**). La URL quedará así:

   ```text
   https://TU_USUARIO.github.io/al-capital-web/
   ```

   Si el repositorio se llama `TU_USUARIO.github.io`, la URL será `https://TU_USUARIO.github.io/`.

7. Abre la URL y comprueba Inicio, Catálogo, Nosotros, Contacto, Personaliza y una ruta inexistente (debe aparecer `404.html`).

**Actualizaciones futuras:**

```bash
git add .
git commit -m "Descripción del cambio"
git push
```

GitHub Pages vuelve a desplegar automáticamente en cada `push` a `main`.

> Si en vez de crear el repositorio vacío prefieres descargar el proyecto como ZIP y subirlo manualmente, GitHub Pages también funciona, pero el flujo recomendado es Git.

### Después de publicar en GitHub Pages

- Agrega `<meta property="og:url" content="https://TU_USUARIO.github.io/al-capital-web/">` en cada página y cambia `og:image` / `twitter:image` por la URL absoluta de `img/og-image.jpg`. En el código están marcados con comentarios `[COMPLETAR]`.
- Verifica que `js/config.js` ya tenga el WhatsApp real y el Instagram real antes de difundir el enlace.

---

## 7. Publicar en Netlify (paso a paso)

Netlify reconoce `404.html` automáticamente y no necesita comando de build.

### Opción A: conectado a GitHub (recomendado)

1. Sube primero el proyecto a GitHub (pasos 1 y 2 de la sección anterior).
2. Entra a [app.netlify.com](https://app.netlify.com/) e inicia sesión.
3. Pulsa **Add new site → Import an existing project**.
4. Elige **GitHub**, autoriza el acceso y selecciona el repositorio `al-capital-web`.
5. Configura:
   - **Build command:** déjalo vacío.
   - **Publish directory:** `.` (punto).
6. Pulsa **Deploy site**. En unos segundos tendrás una URL parecida a `https://nombre-aleatorio.netlify.app`.
7. Opcional: en **Site configuration → General → Site details → Change site name**, elige un subdominio como `al-capital-sublimacion.netlify.app`.

Cada `git push` a la rama configurada (normalmente `main`) vuelve a desplegar el sitio automáticamente.

### Opción B: publicación manual (arrastrar y soltar)

1. Entra a [app.netlify.com/drop](https://app.netlify.com/drop).
2. Arrastra la **carpeta** `al-capital-web` completa (no un archivo HTML suelto).
3. Netlify publicará el sitio y te dará una URL inmediata.

> La opción manual es útil para una prueba rápida, pero cada cambio requiere volver a arrastrar la carpeta. Para el día a día, usa la Opción A.

### Después de publicar en Netlify

- Actualiza `og:url`, `og:image` y `twitter:image` con la URL absoluta de tu dominio de Netlify (o dominio propio).
- Si más adelante conectas un dominio propio, actualiza esas mismas URL absolutas.

---

## 8. Pruebas realizadas

Se verificó el sitio publicado en un servidor local con Chrome headless (Playwright) en escritorio (1440 px) y móvil (390 px), además de comprobar desbordamiento horizontal en 320, 360, 768, 1024 y 1920 px:

- Las 6 páginas cargan con HTTP 200, sin errores de JavaScript, sin errores en consola, sin peticiones fallidas y sin respuestas 404/500.
- Todos los enlaces internos (incluido el ancla `index.html#como-pedir`) resuelven correctamente.
- El catálogo muestra los 36 productos, 6 grupos y 7 filtros (Todos + 6 categorías). Los filtros actualizan tarjetas, texto de estado, `aria-pressed` y URL; los enlaces profundos `?categoria=...` funcionan.
- "Consultar precio" aparece exactamente en los 2 productos con precio 0; "Agotado" aparece en la Lámpara con botón deshabilitado.
- Los 35 botones de productos disponibles generan enlaces `wa.me` con el mensaje `Hola, quiero pedir: <producto>` correctamente codificado; el producto agotado muestra un botón deshabilitado.
- El formulario de Personaliza valida el producto, arma el mensaje con producto/texto/comentarios, genera el enlace de WhatsApp y oculta el resultado si se editan los campos.
- El menú móvil abre/cierra con botón, `Escape`, clic fuera y clic en enlaces; el enlace "Saltar al contenido" recibe foco y funciona con teclado.
- Se probó el sitio con `js/config.js` modificado (WhatsApp e Instagram reales de prueba): los enlaces y el texto de Instagram se actualizan correctamente.
- Se probó el estado de error del catálogo y el botón "Reintentar".
- Se probó `prefers-reduced-motion` y la carga diferida de imágenes.

---

## 9. Pendientes `[COMPLETAR]`

Busca `[COMPLETAR` en el proyecto para localizar cada punto. Los marcadores están en comentarios HTML o en `js/config.js` y no se muestran como texto crudo al visitante.

| # | Archivo | Marcador o dato pendiente | Qué hacer |
| --- | --- | --- | --- |
| 1 | `js/config.js` | `WHATSAPP = "58XXXXXXXXXX"` | Escribir el número real con código de país, sin `+`, espacios ni guiones (ejemplo: `"584121234567"`). |
| 2 | `js/config.js` | `INSTAGRAM = "[COMPLETAR]"` | Escribir la URL completa del perfil de Instagram. Mientras falte, se muestra un texto neutral. |
| 3 | `index.html` | `[COMPLETAR]` Frase principal del hero (comentario antes del `h1`) | Sustituir el H1 neutral "Sublimación & DTF en Caracas" por la frase principal definitiva. |
| 4 | `nosotros.html` | `[COMPLETAR]` Cómo empezó A.L Capital | Reemplazar el párrafo neutral por la historia real, en primera persona del plural. |
| 5 | `nosotros.html` | `[COMPLETAR]` Nombres de la pareja fundadora | Escribir sus nombres y una breve presentación. |
| 6 | `nosotros.html` | `[COMPLETAR]` Anécdota o momento clave (opcional) | Agregar una anécdota o eliminar ese párrafo si no se desea. |
| 7 | `nosotros.html` | `[COMPLETAR]` Foto real de la pareja | Reemplazar `img/placeholder-nosotros.svg` por la foto definitiva, actualizar `src`, `alt` y el pie de foto. |
| 8 | `contacto.html` | `[COMPLETAR]` Horario de atención | Cambiar "Por confirmar" y el texto neutral por los días y horas reales. |
| 9 | `contacto.html` | `[COMPLETAR]` Dirección exacta, zona o punto de entrega (opcional) | Agregar el dato solo si se decide publicar; la ubicación general ya indica Caracas, Venezuela. |
| 10 | `catalogo.html` | `[COMPLETAR]` Fotos reales de los productos | Reemplazar los 36 JPG provisionales de `img/productos/<id>.jpg` por fotos reales, conservando el nombre. |
| 11 | Las 6 páginas HTML (`<head>`) | `[COMPLETAR]` `og:url` y URL absoluta de `og:image` | Al publicar el sitio, agregar `og:url` y usar la URL absoluta de `img/og-image.jpg` en Open Graph y Twitter Card. |

### Datos a confirmar que no llevan marcador `[COMPLETAR]`

- **Precios:** todos los precios de `data/products.json` son referenciales y la interfaz indica "por confirmar". Confírmalos antes de publicar.
- **Disponibilidad:** solo la Lámpara está marcada como `agotado: true`. Actualiza ese valor cuando cambie el inventario.
- **Fotos reales:** mientras no reemplaces los JPG provisionales, las tarjetas mostrarán el diseño "Foto próximamente".
- **Logo y paleta:** el logo usado es el entregado; los colores de `css/variables.css` son provisionales y derivados de ese logo.

---

## 10. Créditos y licencias

- **Logo:** imagen proporcionada por A.L Capital Sublimación; se optimizó para web sin modificar su diseño.
- **Tipografías:** Anton y Manrope, bajo SIL Open Font License, autoalojadas en `fonts/`.
- **Iconos:** WhatsApp e Instagram basados en los trazos de Simple Icons (CC0); el resto son SVG propios.
- **Ilustraciones de respaldo:** `placeholder-producto.svg` y `placeholder-nosotros.svg` son creaciones propias para este sitio.
- **Código:** HTML, CSS y JavaScript propios, sin librerías de terceros.
