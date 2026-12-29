# Pendientes y decisiones abiertas

Revisión: 28/12/2026.

Este archivo registra la información ambigua o incompleta que **no se adivinó** durante la actualización del sitio. Cada punto indica qué se hizo mientras tanto y qué decisión o dato falta.

---

## 1. Fotos de productos

### 1.1 Ruta de origen y garantía sobre los originales

- `RUTA_FOTOS` utilizada: `C:\Users\usuario\al-capital-web` (raíz del proyecto, que es donde estaban los 19 archivos `producto 1 (1).jpg` … `producto 1 (19).jpg`).
- Los 19 originales **no se movieron, modificaron ni borraron**. Solo se leyeron y se copiaron optimizados a `img/productos/`.
- Los originales quedaron fuera del control de versiones mediante `.gitignore` para no mezclarlos con los archivos publicados del sitio.
- Los nombres `producto 1 (n).jpg` no contienen el id del producto; el emparejamiento se hizo por inspección visual y similitud con el nombre del catálogo.

### 1.2 Fotos utilizadas (8)

| Archivo original | ID | Producto | Motivo del emparejamiento |
| --- | --- | --- | --- |
| `producto 1 (1).jpg` | 1 | Taza 11 oz | Taza blanca clásica personalizada; es la única taza blanca lisa del lote. |
| `producto 1 (11).jpg` | 4 | Termo doble tapa | Se ven las dos tapas (tapa deportiva y tapa con agarradera) y el empaque. |
| `producto 1 (19).jpg` | 6 | Taza mágica | Tazas negras que revelan una foto al calentarse. |
| `producto 1 (3).jpg` | 8 | Rompecabezas 19x24 (12 piezas) | Rompecabezas rectangular con foto, formato y piezas compatibles con la descripción. |
| `producto 1 (8).jpg` | 14 | Termo de acero tapa rosada 600 ml | Termo blanco con aro rosa en la tapa y personalización fotográfica. |
| `producto 1 (16).jpg` | 16 | Taza blanca con tapa y base de silicón rosada | Tazas blancas con tapa y base de silicón; incluye la variante rosada. |
| `producto 1 (14).jpg` | 36 | Libreta | Libreta de espiral rosada con lazo estampado. |
| `producto 1 (9).jpg` | 38 | Termo skinny | Vaso alto y delgado con pitillo y diseño personalizado. |

### 1.3 Fotos no utilizadas (11)

No se asignaron porque no hay certeza suficiente o porque muestran productos que no existen en `data/products.json`. No se borraron.

| Archivo original | Qué muestra | Por qué no se usó / posible destino |
| --- | --- | --- |
| `producto 1 (2).jpg` | Rompecabezas con forma de corazón y foto de pareja | No coincide con la forma rectangular 19x24 del único rompecabezas del catálogo. Podría ser una variante nueva. |
| `producto 1 (4).jpg` | Rompecabezas rectangular tipo collage de fotos | Es otro rompecabezas, pero no hay forma de confirmar si es el mismo producto 8 u otra variante; se prefirió la foto (3), que muestra el formato de 12 piezas con piezas separadas. |
| `producto 1 (5).jpg` | Mouse pad rectangular con diseño gamer | El único producto del catálogo es **Mouse pad redondo** (id 9); la forma no coincide. |
| `producto 1 (6).jpg` | Mouse pad rectangular con frase y flores | Mismo caso: el catálogo solo tiene mouse pad redondo. |
| `producto 1 (7).jpg` | Termo blanco con tapa negra/aro rosa y caja de regalo personalizada | Podría ser el mismo modelo que el id 14, pero incluye una caja de regalo que no está descrita en el catálogo y la base del termo queda cortada en la foto. Se usó (8) para el id 14. |
| `producto 1 (10).jpg` | Vaso/termo blanco con borde azul y estampado científico | No se ve la tapa ni características suficientes para distinguir entre Termo skinny (38), Vaso vinero (24) o Termo de rosca 750 ml (15). |
| `producto 1 (12).jpg` | Tres botellas infantiles con personajes y nombres (Gael, Laura, Hektor) | No existe un producto de botella/termo infantil en el catálogo actual. |
| `producto 1 (13).jpg` | Botella infantil rosa con personaje y nombre (Alicia) | Igual que la anterior: producto no listado. |
| `producto 1 (15).jpg` | Tazas negras brillantes con logo azul “TWS” | Podría relacionarse con Taza negra (27), pero el producto se llama “Taza negra con parche blanco” y la foto no muestra parche blanco. |
| `producto 1 (17).jpg` | Taza blanca con interior y asa negros, nombre “Amanda” y cuchara | No hay producto “taza con cuchara” en el catálogo; no se puede confirmar si es de 11 oz o 9 oz. |
| `producto 1 (18).jpg` | Taza blanca con interior y asa negros, nombre “CUSTOM NAME” | Tampoco se puede confirmar si corresponde a Taza 11 oz (1) o Taza 9 oz (7); la taza blanca lisa (1) ya se asignó a la foto (1). |

**Decisión pendiente:** confirmar si alguna de estas fotos corresponde a un producto existente (por ejemplo, (10) a Termo de rosca 750 ml o Vaso vinero, o (15) a Taza negra con parche blanco) o si conviene crear productos nuevos para variantes como rompecabezas en forma de corazón, mouse pads rectangulares, termos infantiles o tazas con cuchara.

---

## 2. Categorías, subcategorías y posibles productos repetidos

### 2.1 Id 25 en Gorras

La asignación recibida dice: **Gorras → Gorras (3, 17, 18, 25, 26)**. Sin embargo, `data/products.json` solo contiene los ids **3, 17, 18 y 26** en Gorras; **el id 25 no existe** en el catálogo.

- No se creó ningún producto 25 porque faltan nombre, precio, disponibilidad y foto.
- El filtro **Gorras** muestra 4 productos (no 5).
- **Decisión pendiente:** indicar si el id 25 es un duplicado de Gorra azul (id 3), si es una gorra distinta (y cuáles son sus datos) o si debe eliminarse de la lista.

### 2.2 Llaveros de metal

Los siguientes productos se mantuvieron separados, sin fusionar:

- `13` — Llavero redondo de acero
- `22` — Llavero rectangular de acero
- `23` — Llavero redondo de aluminio
- `34` — Llavero de metal

**Decisión pendiente:** confirmar si `23` (redondo de aluminio) y `34` (de metal, genérico) son productos distintos o si `34` duplica a `13`/`23`. Tampoco se fusionaron entre sí.

### 2.3 Categorías renombradas y divididas

Para aplicar la nueva clasificación se cambió la categoría de algunos productos:

- La antigua **Ropa y gorras** se dividió en **Ropa** (ids 19, 21, 20, 32, 37) y **Gorras** (ids 3, 17, 18, 26).
- La antigua **Hogar y papelería** pasó a **Hogar y escritorio** (ids 9, 8, 36, 10, 11, 2).
- La **Caja para tazas** (id 5) salió de Hogar y papelería y ahora pertenece a **Empaque → Cajas para tazas**.

No se eliminó ni modificó ningún precio, nombre o disponibilidad.

---

## 3. Otros pendientes del sitio

### 3.1 Contenido marcado con `[COMPLETAR]`

- `index.html`: frase principal del hero (el H1 actual es la descripción neutral “Sublimación & DTF en Caracas”).
- `nosotros.html`: cómo empezó A.L Capital, nombres/presentación de la pareja fundadora, anécdota opcional y foto real de la pareja.
- `contacto.html`: horario de atención y, opcionalmente, dirección exacta o zona.
- `catalogo.html`: nota de fotos reales (la lista de cuáles faltan está en `docs/fotos-faltantes.md`).
- `<head>` de las seis páginas: `og:url` y URL absoluta de `og:image` / `twitter:image` cuando exista el dominio final.

> Las redes oficiales ya están configuradas: **@alcapitalsubliminacion** en Instagram y TikTok (`js/config.js`). Los enlaces del pie y de Contacto se generan desde ahí; ya no hay `[COMPLETAR]` pendiente para Instagram.

### 3.2 Dominio, publicación y PDF

- `robots.txt` y `sitemap.xml` usan `https://[COMPLETAR]/...` como dominio provisional; deben actualizarse con el dominio real cuando se confirme.
- Los `<link rel="icon">` usan rutas absolutas de raíz (`/favicon.ico?v=2`, etc.) según lo solicitado. Para que funcionen, el sitio se publica en el repositorio raíz `leimartoro2700-debug.github.io` (URL `https://leimartoro2700-debug.github.io/`), en un dominio propio o en Netlify. Si se mueve a un GitHub Pages de proyecto (`https://usuario.github.io/repo/`), hay que cambiar esas rutas o el manifest.
- Las etiquetas `og:url` y las URL absolutas de `og:image` / `twitter:image` siguen pendientes de completarse con el dominio final.
- El PDF completo del sitio está en `docs/pdf/al-capital-sublimacion-web.pdf` (17 páginas). Si cambia el contenido, conviene regenerarlo.
- Los precios siguen siendo referenciales y están por confirmar.
