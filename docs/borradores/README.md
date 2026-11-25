# Guías 03 y 04 — estado editorial

Preparadas el 30/10/2026. La guía 03 se publicó el 06/11/2026 y la guía 04 se activó el 13/11/2026. El HTML es la fuente del texto y `guias-03-04.json` conserva las fichas editoriales.

| Guía | Tema | Archivo | Estado | Lectura estimada |
|---|---|---|---|---|
| 03 | Qué información enviar para consultar por una filtración | `../../blogs/que-enviar-para-consultar-por-una-filtracion/index.html` | Publicada | 7 min |
| 04 | Qué puede incluir una revisión profesional del techo | `../../blogs/revision-profesional-del-techo/index.html` | Publicada | 8 min |

## Decisiones editoriales

- Ambas páginas reutilizan la navegación, tipografía, contenedores y componentes de `blogs/guides.css`; no se cambia CSS compartido.
- La guía 03 enseña a construir un mensaje y sostener el intercambio, sin volver a enumerar señales de humedad.
- La guía 04 enseña a acordar el alcance y entender límites/devolución. No describe un protocolo propio del negocio ni promete visita, informe, prueba, precio o plazo.
- La guía 03 no agrega fotos repetidas ni descargas; mantiene la apertura textual y componentes compartidos.
- Cada artículo tiene un CTA contextual a WhatsApp. No se inventan fechas de publicación ni prestaciones.

## Publicación de la guía 03

- Se retiraron `noindex, nofollow`, la etiqueta visible de borrador y el valor `creativeWorkStatus: Draft` únicamente de la guía 03.
- Se agregó un enlace interno con título, resumen y tiempo de lectura a la sección de guías de la home y al índice `/blogs/`.
- Se añadió únicamente la URL de la guía 03 a `sitemap.xml`. En esa etapa, la guía 04 todavía no estaba enlazada ni incluida en el sitemap.
- No se agregó una fecha de publicación hasta verificar el despliegue efectivo.
- La publicación no se programa automáticamente. La rama `main` requiere confirmación del manifiesto exacto antes del commit/push.

## Publicación de la guía 04 — 13/11/2026

- Se retiraron `noindex, nofollow` y la etiqueta visible de borrador; `creativeWorkStatus` pasa a `Published`.
- Se activó la guía en la home y en `/blogs/`, y se añadió su URL canónica a `sitemap.xml` y `llms.txt`.
- Supabase se actualiza después de verificar la versión servida.

## Revisión prevista

Antes de publicar, validar metadatos, canonical, JSON-LD, enlaces, WhatsApp, menú y vista móvil/escritorio con herramientas disponibles. Diferenciar validación estática del sitio realmente servido; un cambio en el repo no prueba que el despliegue haya terminado.

## Guías 05 y 06

| Guía | Tema | Archivo | Estado |
|---|---|---|---|
| 05 | Antes de impermeabilizar un techo: qué conviene preguntar | [HTML](../../blogs/antes-de-impermeabilizar-un-techo/index.html) | Publicada el 20/11/2026 |
| 06 | Canaletas y bajadas: cómo reconocer señales de desborde | [HTML](../../blogs/canaletas-bajadas-senales-desborde/index.html) | Publicada el 25/11/2026 |
