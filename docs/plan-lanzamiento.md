# Plan de lanzamiento — finales de enero de 2027

Actualizado: 29/12/2026.

Este plan asume que el objetivo es **publicar oficialmente el sitio a finales de enero de 2027** y que los pedidos se siguen cerrando por **WhatsApp** (con seña del 50 % y entrega en 3 a 4 días). No incluye, por ahora, pagos en línea ni personalizador automático.

---

## 1. Punto de partida (lo que ya está listo)

- Sitio estático publicado en **https://leimartoro2700-debug.github.io/** (repositorio `leimartoro2700-debug.github.io`, rama `main`).
- WhatsApp real **0426-815 9233** visible en cabecera, pie, hero, Contacto y botón flotante móvil.
- Redes oficiales **@alcapitalsubliminacion** en Instagram y TikTok, reflejadas en el pie, en Contacto y en los datos estructurados.
- Catálogo de 36 productos con categorías, subcategorías, filtros, precios referenciales y disponibilidad.
- **8 fotos reales** optimizadas (ids 1, 4, 6, 8, 14, 16, 36, 38) y **28 productos con placeholder**.
- Ficha de producto con imagen completa sobre fondo desenfocado y zoom suave con el ratón en escritorio.
- Página de Quiénes somos con espacios `[COMPLETAR]`, Contacto, Personaliza (provisional), 404, PDF del sitio, favicons, SEO base, `robots.txt` y `sitemap.xml`.

---

## 2. Lo que realmente necesitas para lanzar

### 2.1 Imprescindible (sin esto no conviene anunciar el sitio)

1. **Definir qué productos estarán activos en el lanzamiento.** No es obligatorio tener fotos de los 36: se puede lanzar con una selección de los que realmente vendes y ocultar o dejar como «Consultar» el resto. Lo ideal es que **todos los productos visibles tengan foto real**.
2. **Fotos reales de los productos prioritarios.** Como mínimo, los 3 destacados de Inicio (hoy ya tienen foto) y los productos que más vendas o quieras promocionar. Las fotos se toman con el celular: buena luz, fondo limpio y sin editar en exceso.
3. **Precios y disponibilidad confirmados.** Todos los precios actuales dicen «referencial / por confirmar». Hay que decidir:
   - publicar precios definitivos en USD (o moneda local), o
   - mostrar «Consultar precio» en los que prefieras no publicar.
   También hay que revisar qué productos están agotados.
4. **Completar los textos pendientes:**
   - Frase principal del hero de Inicio.
   - Historia de A.L Capital, nombres y presentación de la pareja fundadora, y anécdota (opcional).
   - Foto real de la pareja para Quiénes somos.
   - Horario de atención en Contacto (y, si se quiere publicar, dirección exacta o zona).
5. **Resolver las dudas del catálogo** registradas en `docs/pendientes.md`: el id 25 de Gorras y los llaveros de metal que podrían estar duplicados.
6. **Revisión final en celular y computadora:** botones de WhatsApp, formulario de Personaliza, filtros, fotos y ortografía.

### 2.2 Recomendable (mejora el lanzamiento, pero no bloquea)

- **Dominio propio** (por ejemplo, `alcapitalsubliminacion.com`). Da más confianza y permite correo corporativo; es opcional. Si se usa, hay que comprarlo, conectarlo y actualizar `[COMPLETAR]` en `robots.txt`, `sitemap.xml`, `og:url` y las URL absolutas de Open Graph.
- **Fotos reales de todos los productos** (o de la mayor cantidad posible). Los 28 placeholders actuales son el principal punto débil visual del catálogo.
- **Cambiar los 3 destacados de Inicio** si prefieres otros productos; se edita `FEATURED_IDS` en `js/home.js` (hoy: Taza mágica, Termo de acero tapa rosada 600 ml y Libreta).
- **Abrir Instagram y TikTok** con el mismo nombre `@alcapitalsubliminacion` y publicar al menos 3–6 contenidos antes del lanzamiento (fotos de productos, detrás de escena, cómo pedir).
- **Perfil de Google Business** si atienden con cita o entrega en un punto fijo; opcional.
- **Regenerar el PDF** después de los últimos cambios.

### 2.3 No hace falta para este lanzamiento

- Personalizador visual automático (está planteado para una fase posterior; el formulario actual + WhatsApp es suficiente).
- Carrito de compras, pasarela de pagos o checkout en línea.
- Plugins, hosting pagado, base de datos o frameworks.
- Sesión de fotos profesional: con celular, luz natural y un fondo liso se obtienen fotos suficientes.
- App móvil ni versión en otro idioma.

---

## 3. Calendario sugerido (enero de 2027)

### Semana 1 · 5 al 11 de enero — Decisiones y contenido base

- [ ] Revisar la lista de 36 productos y decidir cuáles se quedan activos en el lanzamiento.
- [ ] Confirmar precio y disponibilidad de cada producto activo.
- [ ] Decidir el destino de las 11 fotos no utilizadas (ver `docs/pendientes.md`).
- [ ] Definir si el id 25 es un producto nuevo, un duplicado de Gorra azul o se elimina.
- [ ] Confirmar si los llaveros 23 y 34 son productos distintos.
- [ ] Escribir la frase principal del hero, la historia de la pareja, sus nombres y la anécdota.
- [ ] Confirmar horario de atención y si se publica dirección exacta.

### Semana 2 · 12 al 18 de enero — Fotos y decisiones de marca

- [ ] Tomar fotos de los productos prioritarios que aún no tienen foto real (empezar por los más vendidos y por las categorías con más placeholders: Llaveros, Ropa, Gorras).
- [ ] Tomar la foto de la pareja con los productos para Quiénes somos.
- [ ] Decidir dominio: usar la URL gratuita `leimartoro2700-debug.github.io` o comprar un dominio propio.
- [ ] Si se compra dominio: configurarlo en GitHub Pages (Settings → Pages → Custom domain) y esperar la propagación DNS.

### Semana 3 · 19 al 25 de enero — Carga y control de calidad

- [ ] Optimizar y subir las fotos nuevas a `img/productos/<id>.jpg` y `.webp` (máx. 1000 px, JPG/WebP ~82).
- [ ] Actualizar `data/products.json` (precios, agotados, productos retirados, subcategorías).
- [ ] Completar los textos en `index.html`, `nosotros.html` y `contacto.html`.
- [ ] Actualizar `docs/fotos-faltantes.md` y `docs/pendientes.md`.
- [ ] Hacer `commit` y `push` a `main`; verificar el sitio publicado.
- [ ] Probar en al menos dos celulares y una computadora: WhatsApp, teléfono, formulario, filtros y fotos.
- [ ] Regenerar el PDF si hubo cambios.

### Semana 4 · 26 al 31 de enero — Cierre y lanzamiento

- [ ] Congelar cambios de contenido (solo corregir errores).
- [ ] Si hay dominio propio: actualizar `robots.txt`, `sitemap.xml`, `og:url` y URL absolutas de `og:image`.
- [ ] Verificar que `https://…` cargue con candado y que el favicon aparezca en la pestaña.
- [ ] Publicar el enlace en Instagram, TikTok, estados de WhatsApp y Google Business (si aplica).
- [ ] Anunciar cómo pedir: WhatsApp 0426-815 9233, seña del 50 % y entrega en 3 a 4 días.

---

## 4. Checklist final antes de anunciar

- [ ] No queda ningún `[COMPLETAR]` visible en el sitio publicado.
- [ ] Todos los productos visibles tienen foto real o, como mínimo, los destacados y los más vendidos.
- [ ] Los precios están confirmados o dicen claramente «Consultar precio».
- [ ] La disponibilidad (`agotado`) está actualizada.
- [ ] WhatsApp y llamada funcionan desde celular y computadora.
- [ ] Instagram y TikTok abren las cuentas correctas (`@alcapitalsubliminacion`).
- [ ] El formulario de Personaliza genera el mensaje correcto.
- [ ] La historia, los nombres y la foto de la pareja están publicados.
- [ ] El horario está confirmado.
- [ ] La página 404 y el catálogo funcionan; no hay errores en consola.
- [ ] El PDF está actualizado (si se va a compartir).
- [ ] Si hay dominio propio, el certificado HTTPS está activo.

---

## 5. Costos orientativos

| Concepto | Costo | Nota |
| --- | --- | --- |
| GitHub Pages | 0 | Incluido con el repositorio público actual. |
| Netlify (alternativa) | 0 | Plan gratuito suficiente para un sitio estático. |
| Dominio propio | Opcional | Costo anual según proveedor y extensión (`.com`, `.com.ve`, etc.). Cotizar antes de decidir. |
| Fotos | 0 | Con celular, luz natural y fondo limpio. |
| Personalizador / tienda en línea | No incluido | Fase posterior; no es necesario para lanzar. |

---

## 6. Qué se necesita de parte de ustedes

1. La **lista definitiva de productos activos** y sus **precios confirmados**.
2. Las **fotos reales** de los productos prioritarios y la **foto de la pareja**.
3. Los **textos** pendientes: frase del hero, historia, nombres, anécdota y horario.
4. La decisión sobre el **id 25**, los **llaveros de metal** y las **11 fotos no usadas**.
5. La decisión sobre el **dominio** (seguir gratis en GitHub Pages o comprar uno propio).
6. La **revisión y aprobación final** del sitio antes del anuncio.
