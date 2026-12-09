# Páginas de destino de los anuncios

Cada grupo de anuncios va a la página de su servicio, nunca a la home.

| Grupo de anuncios | Página | H1 |
|---|---|---|
| Diseño web | https://mtstudio.dev/servicios/diseno-web | Diseño de páginas web y landing pages para tu negocio |
| Landing page | La misma de diseño web | El mismo |
| Tiendas online | https://mtstudio.dev/servicios/ecommerce | Tiendas online con Mercado Pago para tu negocio |
| Tiendanube | https://mtstudio.dev/servicios/tiendanube | Armado y diseño de tu tienda en Tiendanube |

- **Tiendanube tiene página propia desde el 23/11/2026 y grupo de anuncios desde el 24/11/2026**, creado en pausa (ver [GOOGLE-ADS.md](GOOGLE-ADS.md)). El grupo Tiendas online sigue excluyendo "tiendanube" y "tienda nube", para que esas búsquedas vayan al grupo Tiendanube.
- **Web con abono mensual tiene página propia desde el 07/12/2026:** https://mtstudio.dev/servicios/abono-mensual. Se subió como borrador y se publicó el mismo día, con el OK de Ezequiel. Todavía no tiene grupo de anuncios.

- **Landing page no tiene página propia** (decisión del 29/10/2026). Va como grupo aparte, con anuncios propios, a la página de diseño web: así se mide por separado sin mantener otra página. Si ese grupo convierte, se evalúa hacerle una.
- **La integración con ARCA es solo orgánica:** no lleva grupo de anuncios.
- **Diseño web se anuncia para todo el país.**

## Primera pantalla

Las ocho páginas de servicio tienen la misma estructura, en este orden:

1. El H1, que tiene que coincidir con lo que la persona buscó. Arriba va una etiqueta con el nombre del servicio, o con `etiqueta` si la ficha la tiene (en Tiendanube: "Partners certificados de Tiendanube").
2. Para quién es.
3. La prueba: un proyecto en producción, con enlace al caso. Tiene que figurar en [AFIRMACIONES.md](AFIRMACIONES.md). Hay dos excepciones. En Tiendanube, la prueba es Lento, una tienda de ejemplo. En Web con abono mensual todavía no hay un cliente para mostrar: la prueba baja a las plantillas de la misma página (`prueba.ancla`), y en la compu la primera pantalla muestra dos plantillas (`heroCapturas`) en lugar de un proyecto.
4. Los precios: "desde" en diseño web y en Tiendanube; en Web con abono mensual, el abono de cada paquete y el pago inicial (ver [PRECIOS.md](PRECIOS.md)).
5. "Escribinos por WhatsApp", con un mensaje precargado que nombra el servicio.
6. "Dejá tu consulta", que baja al formulario de la misma página (`#consulta`).
7. "Te respondemos dentro de las 24 horas."

**Medido el 29/10/2026 con Playwright:** en diseño web y tiendas online entra completa a 360×740, 390×844, 768×1024 y 1280×800. A 320×568, el tamaño del iPhone SE de 2016, los botones quedan en la segunda pantalla; el botón flotante de WhatsApp sí se ve en la primera (aparece a los 2 segundos de cargar). Si un cambio alarga el H1, el subtítulo o la prueba, hay que volver a medir.

**Tiendanube, medido el 23/11/2026:** entra completa a 360×740 (la última línea termina en 735), 390×844, 412×915, 768×1024 y 1280×800. A 375×667, el tamaño del iPhone SE de 2020, "Te respondemos dentro de las 24 horas." queda 12 px abajo (diseño web, 26 px). A 320×568 los botones quedan en la segunda pantalla, como en las demás. Por eso "Cada 20 productos más" va debajo de "Qué incluye" y no junto al precio: en la primera pantalla sumaba una línea y en 360×740 la última quedaba afuera.

**Web con abono mensual, medido el 07/12/2026** en la compu, con la versión compilada que se publicó: entra completa a 360×740 (la última línea termina en 713), 390×844, 412×915, 768×1024 y 1280×800. A 375×667 entra el botón de WhatsApp, pero "Dejá tu consulta" no, y "Te respondemos dentro de las 24 horas." queda 46 px abajo. A 320×568 los botones quedan en la segunda pantalla, como en las demás. Para que entre a 360×740, la nota "Precio final, con Factura C." va en el mismo párrafo que el pago inicial.

## Dónde se cambia cada cosa

| Qué | Dónde |
|---|---|
| H1, para quién, prueba | `src/data/services.js`: `heroTitle`, `heroSubtitle`, `prueba`, también en el sub-objeto `en`. Con `prueba.ancla` en lugar de `prueba.slug`, la prueba baja a una sección de la misma página, y las capturas de la primera pantalla salen de `heroCapturas` |
| Opción que viene elegida en el formulario | `src/data/services.js`: `formulario`. Tiene que ser uno de los `id` de `contact.serviceOptions`; sin `formulario`, viene sin elegir. La opción de un servicio en borrador solo aparece en su propia página |
| Precios | Los montos y la nota de Tiendanube, en `src/data/precios.json`; los nombres de los paquetes y los demás textos, en `src/data/precios.js` (ver [PRECIOS.md](PRECIOS.md)) |
| Textos de los botones, tiempo de respuesta y mensaje precargado de WhatsApp | `src/i18n/uiText.js`: `serviceDetail.ctaWhatsapp`, `ctaFormulario`, `respuesta`, `whatsappMsg` |
| Título y subtítulo de arriba del formulario | `src/data/services.js`: `cta.title`, `cta.subtitle` |
| Opciones del formulario | `src/i18n/uiText.js`: `contact.serviceOptions`. El `id` es lo que llega a GA4 como `form_service`: si se cambia, los informes lo ven como otro servicio (ver [MEDICION.md](MEDICION.md)) |
| El formulario | [`src/components/ui/ContactForm.jsx`](../src/components/ui/ContactForm.jsx), el mismo que en /contacto |
| Plantillas de Web con abono mensual: nombre, rubro, descripción, para quién y capturas | `src/data/plantillas.js`, también el sub-objeto `en`. Las capturas van en `public/plantillas/<id>/`; después de cambiar una, correr `python scripts/generate-image-variants.py` (ver [SEO.md](SEO.md)) |
| Textos de la sección de plantillas: título, lo que trae cada grupo (`incluye`), la tarjeta del abono, botones, mensajes de WhatsApp y diseño personalizado | `src/i18n/uiText.js`: `plantillas`. Antes de sumar un punto a `incluye`, ver [AFIRMACIONES.md](AFIRMACIONES.md) |
| Pasos de "Cómo funciona" (por ahora, solo en Web con abono mensual) | `src/data/services.js`: `pasos`, también en `en`. `{inicial}` se reemplaza por el pago inicial de `precios.json` |
