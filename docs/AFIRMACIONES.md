# Afirmaciones — qué dice el sitio y de dónde sale

**Todo lo que el sitio afirma tiene que ser cierto y comprobable.** Una frase absoluta que no se puede respaldar es publicidad engañosa, y Google Ads revisa la página de destino con ese criterio. Este archivo es el registro: antes de cambiar una cifra o una promesa, buscala acá para saber dónde vive y de dónde sale.

## Reglas de redacción

- **Sin absolutos** que no se puedan sostener: "nunca", "siempre", "al 100%", "sin pérdida de información", "cero clics" (salvo que se diga en qué condición).
- **Cifras solo con fuente.** Si no hay fuente o medición propia, la cifra no va.
- **Promesas que se cumplen a mano: solo lo que se puede sostener.** El tiempo de respuesta es **dentro de las 24 horas**, en todos los canales (formulario, WhatsApp y mail).
- **Primera persona del plural** ("desarrollamos", "te respondemos"), sin decir "equipo".
- **Clientes:** de Argentina, abiertos a proyectos de otros países. No decir "de todo el mundo".
- **"clic"**, no "click". Un texto armado con un número contempla el 1.
- **Todo cambio va en los dos idiomas:** el sub-objeto `en` de cada ficha en `src/data/` y `ui.en` en `src/i18n/uiText.js`.

## Registro

| Dato | Dónde vive | Fuente | Confirmado |
|---|---|---|---|
| Carga Directa: ~300 ventas por mes, 6 categorías, 50+ productos, entregas instantáneas | `projects.js`: `description`, `metrics`, `heroProof` (hero de la home) | Ezequiel, con el OK del cliente para publicarlo | 29/10/2026 |
| Factu en producción desde septiembre de 2026, emitiendo comprobantes con CAE | `projects.js`: `description`, `heroProof`; `services.js`: integracion-arca | Ezequiel | 29/10/2026 |
| Factu: más de 1.000 tests automatizados, análisis estático en nivel 6, Vultr + Laravel Forge | `projects.js`: `longDescription`, `metrics` | Ezequiel | 29/10/2026 |
| Factu: Laravel 13, PHP 8.4, PostgreSQL, Redis, Inertia + React 19 + TypeScript, Tailwind 4 | `projects.js`: `tags`, `longDescription` | Ezequiel | 29/10/2026 |
| Factu: packs de créditos sin suscripción y plan mensual | `projects.js`: `longDescription` | tufactu.app/planes | 29/10/2026 |
| Factu: 0 clics por factura, **en modo automático** | `projects.js`: `metrics` | La facturación automática es opcional | 29/10/2026 |
| ARCA: Factura C y Nota de Crédito C en producción; delegación por el Administrador de Relaciones, homologación, CAE y su vencimiento, QR de la RG 4892, envío por mail, varios puntos de venta, otras fuentes de cobro además de Mercado Pago | `services.js`: integracion-arca | Ezequiel, hecho en Factu | 29/10/2026 |
| Respuesta dentro de las 24 horas | `uiText.js`: `contact.*`, `serviceDetail.respuesta`, `home.benefitsItems`; `services.js`: mantenimiento-web | Ezequiel | 29/10/2026 |
| Tecnologías (ver tabla abajo) | `HomeExtras.jsx`: `techs`; `services.js`: `technologies` | El proyecto que respalda cada una | 29/10/2026 |
| Precios desde de la landing page y del sitio web de hasta 5 páginas, con dominio y alojamiento por 1 año. Los montos son los de `precios.json` | `precios.json`: diseno-web (`landing`, `sitio`); los nombres y lo que incluye, `precios.js` (ver [PRECIOS.md](PRECIOS.md)) | Ezequiel. Los montos los cambia él, y cada cambio queda en el historial de `precios.json` en GitHub | 10/11/2026 |
| Prueba de la primera pantalla de cada servicio: tufactu.app (sitio, landing y sistema, hechos íntegramente por el estudio), Carga Directa (~300 ventas por mes), Factu (factura con ARCA; Factura C y Nota de Crédito C con CAE) | `services.js`: `prueba` | Ezequiel | 29/10/2026 |
| Tiendas en Tiendanube: precio desde de la tienda de hasta 30 productos, lo que cuesta cada 20 productos más y la nota debajo del precio: precio final, con Factura C, y el precio de diciembre para tiendas contratadas hasta el 31/12/2026. El 1/1/2027 cambia el precio y la nota pierde la promoción (ver [PRECIOS.md](PRECIOS.md)). Los montos y la nota son los de `precios.json`; lo que diga la nota también tiene que ser cierto | `precios.json`: tiendanube (`tienda`, `cada-20-productos`, `nota`); los nombres y la frase del adicional, `precios.js` | Ezequiel. Los montos y la nota los cambia él, y cada cambio queda en el historial de `precios.json` en GitHub | 23/11/2026 |
| Tiendas en Tiendanube: entrega en 5 días hábiles desde que tenemos el logo, las fotos y los datos de los productos. El trabajo real lleva 1 a 2 días: el margen cubre varias tiendas a la vez y los feriados. La conexión de los medios de pago se hace con el cliente en la videollamada, así que no cuenta como material | `services.js`: tiendanube (`features`) | Ezequiel | 23/11/2026 |
| "Partners certificados de Tiendanube": Ezequiel completó la Certificación Base del Programa de Partners de Tiendanube y la cuenta de socio está aprobada | `services.js`: tiendanube (`etiqueta`) | Certificado del 23/11/2026, en PDF; aprobación confirmada por Ezequiel | 23/11/2026 |
| Tiendas en Tiendanube, qué incluye: diseño con la marca sobre una plantilla de Tiendanube, carrusel y banners para celular y computadora, carga de hasta 30 productos con las fotos del cliente, tarjetas y fichas de producto trabajadas (con un plan pago de Tiendanube; ver abajo), páginas de información, menús y pie, envíos y medios de pago con las cuentas del cliente, revisión en celular, tablet y computadora, entrega por videollamada, transferencia de la tienda y 30 días de soporte. No incluye el plan de Tiendanube, el dominio propio (opcional: la tienda funciona con la dirección gratis de Tiendanube, como `lentovelas.mitiendanube.com`), las comisiones de pagos y envíos ni la producción de fotos | `services.js`: tiendanube (`features`, `benefits`, `excluye`) | Ezequiel; las fichas trabajadas, decisión de Ezequiel del 26/11/2026 | 27/11/2026 (antes: 23/11/2026) |
| Lento: tienda de ejemplo de una marca imaginaria, con los productos que no están a la venta y opiniones de ejemplo; 15 productos en 5 categorías; promo 3x2 en velas (creada en la tienda); 7 tamaños de pantalla revisados, de 320 a 1920 px | `projects.js`: lento (`description`, `metrics`, `services`, `beforeAfter`); `services.js`: tiendanube (`prueba`) | Contado en la tienda publicada y medido con Playwright (7 anchos, otra vez el 27/11/2026, con el diseño nuevo) | 27/11/2026 (antes: 23/11/2026) |
| TooM: tienda de ejemplo de una marca imaginaria de ropa, con los productos que no están a la venta y opiniones de ejemplo; 4 productos, 76 combinaciones de color y talle, 40 fotos de producto; estampas y fotos hechas por el estudio (las estampas, aplicadas sobre fotos de banco); revisada en celular (390 px) y computadora (1280 y 1366 px) | `projects.js`: toom (`description`, `metrics`, `services`, `beforeAfter`) | Contado en la tienda con el conector de Tiendanube (productos, variantes y fotos) y medido con Playwright | 26/11/2026 |
| Web con abono mensual: el abono por mes de la tienda online, el de la página para tu servicio y el de la página con turnos y seña, y el pago al empezar, por única vez, que reserva el dominio y el servidor (los montos son los de `precios.json`); precio final, con Factura C. El abono se paga por adelantado: el primer mes al publicar la página, y después se renueva solo cada 30 días con Mercado Pago. Sin permanencia y hasta 2 cambios por mes. Si se va, el cliente se lleva sus textos y sus fotos (y en una tienda, sus pedidos y sus clientes en una planilla), y el dominio sigue siendo suyo | `precios.json`: abono-mensual (`tienda`, `sitio`, `turnos`, `inicial`); los textos y la nota, `precios.js` (ver [PRECIOS.md](PRECIOS.md)); `services.js`: abono-mensual (`benefits`, `pasos`) | Ezequiel: la permanencia y la baja, el 06/12/2026; los precios, el pago, los cambios y la Factura C, el 07/12/2026. Los montos los cambia él, y cada cambio queda en el historial de `precios.json` en GitHub. La renovación: un plan mensual de Mercado Pago, que cobra el mismo día de cada mes (él lo comprobó en otra web con planes, 08/12/2026; cómo se cobra, en `COBROS.md` del sistema de tiendas). La página con turnos: $15.900 por mes y el mismo pago inicial, decidido por él el 10/12/2026; su plan, Turnos Mensual, creado en Mercado Pago el 20/12/2026 | 20/12/2026 (antes: 07/12/2026) |
| Web con abono mensual, qué incluye: la plantilla armada con la marca del cliente; su dominio .com.ar, con la renovación de cada año (sin «a tu nombre» desde el 20/12/2026, pedido por Ezequiel: el dominio lo registra él mientras dura el abono y, si el cliente se va, se lo transfiere); servidor con https y el envío de los mails del sitio; copias de seguridad todas las noches, cifradas y fuera del servidor; actualizaciones y seguridad; el panel «Mi tienda» o «Mi sitio»; hasta 2 cambios por mes; en las tiendas, Mercado Pago con su cuenta, descuento por transferencia, envíos con sus tarifas, retiro en el local, cuenta para los compradores y la carga de hasta 30 productos desde una planilla; en las páginas de servicios, botón de WhatsApp por servicio, opiniones, preguntas frecuentes y un formulario que llega por mail y queda en el panel; en las páginas con turnos, la reserva online con día y hora y la seña con Mercado Pago o por transferencia. No incluye las comisiones de Mercado Pago ni las de los envíos, la producción de fotos ni secciones o funciones nuevas | `services.js`: abono-mensual (`features`, `benefits`, `excluye`) | Ezequiel: los 30 productos, la renovación del dominio y la Factura C, el 07/12/2026. Lo que hace el sistema: ESTADO.md del sistema de tiendas; las páginas con turnos, `plantillas/unas/NOTAS.md` | 20/12/2026 (antes: 07/12/2026) |
| Plantillas del abono: Nácar (regalos y deco), Bardal (ropa), Lirea (belleza y cosmética), Amelia (perfumería), Manos Mágicas (masajes y bienestar), Tu Contador (estudios y profesionales) y Esmaltia (uñas y estética, con turnos y seña). Qué trae cada una, para quién es y sus capturas en celular y compu | `plantillas.js` (`descripcion`, `idealPara`, `pantallas`, `compu`); las capturas, en `public/plantillas/` | El `NOTAS.md` de cada plantilla y ESTADO.md del sistema de tiendas; capturas sacadas el 07/12/2026 de las plantillas en la compu; las de Esmaltia, el 20/12/2026, de su demo en Cloudways (kit 0.11.4) | 20/12/2026 (antes: 07/12/2026) |
| Web con abono mensual, "Tu tienda viene lista con": Mercado Pago con la cuenta del cliente y transferencia con descuento; envíos con costo por zona, envío gratis desde un monto y retiro en el local; catálogo que maneja el cliente (productos, fotos, precios, ofertas y variantes); stock que se descuenta con cada venta; pedidos, clientes y estadísticas en su panel; cuenta para los compradores; botón de arrepentimiento; carga de hasta 30 productos desde una planilla. "Tu página viene lista con": servicios con duración y precio opcional, botón de WhatsApp por servicio, formulario que llega por mail y queda en el panel, opiniones y preguntas frecuentes, quién sos, cómo trabajás, horarios y dirección, y el panel para cambiarlos. Sin factura electrónica (Ezequiel, 07/12/2026: quizás más adelante, solo Factura C) ni cuotas sin interés (falta probarlas con una cuenta real de Mercado Pago) | `uiText.js`: `plantillas.incluye` | ESTADO.md y LEEME.md del sistema de tiendas: Mercado Pago, transferencias, envíos (`zonas`, `envio_gratis_desde`), stock en las pruebas de compra, Estadísticas y Clientes en el panel (kit 0.7.3), cuenta del comprador, arrepentimiento en `probar-compra.cjs`; panel "Mi sitio" de la plantilla de servicios. "Tu página con turnos viene lista con": reserva en tres pasos (servicio, día y hora, y datos); seña fija por servicio con Mercado Pago con la cuenta de la clienta o por transferencia; el horario apartado mientras pagan (15 minutos con Mercado Pago, 1 hora con transferencia); mail de confirmación y recordatorio el día anterior (el recordatorio, si se reservó con un día o más de anticipación); en «Mi sitio», confirmar transferencias, cambiar turnos y devolver la seña de Mercado Pago con un botón; horarios, días que no atiende y política de cambios antes de pagar; servicios, opiniones, preguntas frecuentes y WhatsApp. Es una agenda de una sola persona, y la descripción de Esmaltia lo dice. Fuente: `plantillas/unas/NOTAS.md` y `probar-turnos.cjs` (173 de 173, con Mercado Pago simulado); en vivo, la demo en Cloudways en modo de muestra (20/12/2026). **Todavía sin una seña real con Mercado Pago en Cloudways:** hacerla antes de entregar el primer sitio con turnos | 20/12/2026 (antes: 07/12/2026) |
| Guía de facturación: **todavía dice** que al monotributista se le emite Factura B. Según la RG 5003/2021, vigente desde el 1/7/2021, el responsable inscripto le emite A | `blog.js`: facturacion-electronica-afip-para-independientes | RG 5003/2021 | **Pendiente: corregir cuando lo confirme el contador** |

### Cuidado con los créditos de Factu

En tufactu.app los packs dicen "No vencen*", con la nota "*Créditos válidos por 12 meses. Si comprás antes de que venzan, se corre el plazo". Por eso el portfolio **no** dice "créditos que no vencen": sin la aclaración sería la misma frase que hubo que corregir en Factu. Si el portfolio vuelve a mencionar el vencimiento, tiene que copiar la condición tal cual figura en tufactu.app/planes.

**Las capturas también afirman.** La portada vieja de Factu mostraba "Tus créditos no vencen" y la captura de créditos decía "No vencen." sin la condición. El 29/10/2026 la portada se reemplazó por la home actual de tufactu.app (y su versión de teléfono, que usa el hero de la home), y la captura de créditos se sacó de la galería. Cuando Factu cambie su home, hay que volver a capturarla.

### Lento es una tienda de ejemplo

La prueba de la primera pantalla tiene que ser un proyecto en producción. Hay dos excepciones: Web con abono mensual (ver abajo) y la página de Tiendas en Tiendanube, cuya prueba es Lento, una tienda de ejemplo que no es de un cliente. Por eso cada texto que la nombra dice "de ejemplo", la ficha del portfolio lleva la etiqueta "Tienda de ejemplo" en lugar de "En vivo", y no enlaza a la tienda. Cuando haya una tienda de un cliente publicada, pasa a ser la prueba.

Desde el 26/11/2026 Lento sigue el mismo criterio que TooM (abajo): la tienda ya no tiene contraseña ni avisos de ejemplo y muestra opiniones de ejemplo, así que el portfolio no la enlaza y cada texto que menciona las opiniones dice "de ejemplo". Su antes y después compara la plantilla Ipanema de fábrica (un borrador con los mismos productos y la misma promo 3x2, capturado el 26/11/2026) contra la tienda publicada el 27/11/2026: las dos versiones muestran la misma etiqueta de la promo, así que no hay diferencias de datos entre las capturas.

### TooM también es una tienda de ejemplo

TooM es la segunda tienda de ejemplo, con la etiqueta "Tienda de ejemplo" igual que Lento. La tienda no lleva avisos de ejemplo (Ezequiel la muestra así a los clientes) y tiene opiniones y estrellas inventadas; desde el 26/11/2026 Lento también. Por eso:

- La ficha del portfolio **no enlaza a la tienda**: quien entre desde el sitio no tendría cómo saber que las opiniones son de ejemplo.
- Cada texto que menciona las opiniones dice "de ejemplo", también el del antes y después, porque **las capturas también afirman** (muestran "4,9 (64)" y similares).
- El antes es del 25/11/2026, con la plantilla Baires como viene y los productos ya cargados; el después, del 26/11/2026. En el medio se creó la promoción por cantidad: por eso el buzo dice "-10% OFF" en el antes y "Hasta 15% OFF" en el después. Si se vuelven a sacar, hay que mantener esa aclaración o sacar las dos en el mismo estado.
- Las fotos de producto se armaron con las estampas del estudio aplicadas sobre fotos de banco: el sitio dice "armamos las fotos de producto", no que hicimos una sesión de fotos.

### Partners de Tiendanube

Desde el 23/11/2026 la página de Tiendas en Tiendanube dice "Partners certificados de Tiendanube": Ezequiel completó la Certificación Base del Programa de Partners y su cuenta de socio está aprobada. Tres límites, decididos por Ezequiel:

- **Sin el logo de Tiendanube**, ni un sello que el portal no haya dado con sus reglas de uso.
- **Sin nombrar un nivel del programa.** El estudio sigue en "Member" hasta su primera tienda paga creada desde el portal de socios; "Silver" o cualquier otro nivel solo se dice cuando figure en el portal.
- **Sin prometer beneficios para los clientes.** Las páginas de niveles de Tiendanube solo describen beneficios para el socio (comisiones y bonos). Si el portal ofrece alguno para clientes, se agrega con sus palabras exactas y la fuente.

El soporte de Tiendanube lo confirmó por escrito el 26/11/2026:

- con el certificado de Partner Academy se puede mencionar la certificación en el sitio y en las redes;
- el sello oficial de socio es recién desde el nivel Silver;
- los clientes de un socio no tienen descuentos ni días de prueba, en ningún nivel. Lo único es que no pagan el plan mientras la tienda está en desarrollo: lo empiezan a pagar cuando se la transferimos.

### Fichas trabajadas en el armado

Desde el 27/11/2026 la lista de Tiendas en Tiendanube incluye "Tarjetas y fichas de producto trabajadas: etiquetas en color, precio sin centavos, cuánto ahorrás, promo destacada y fecha estimada de entrega (con un plan pago de Tiendanube)". Lo decidió Ezequiel el 26/11/2026. Es lo que muestran TooM y Lento, y sus antes y después del portfolio.

- **"Con un plan pago":** en TooM el script de las fichas se carga con Google Tag Manager. Según la ayuda de Tiendanube y la tabla de planes (vista el 27/11/2026), la integración con Tag Manager está "disponible únicamente en nuestros planes pagos", y el plan Inicial no la tiene. En Lento va en el bloque de código de una sección de Ipanema, y la ayuda no le pone límite de plan, pero eso no está probado en Inicial.
- **Sin estrellas ni opiniones:** en TooM y Lento son de ejemplo. En una tienda real solo se muestran con opiniones de compradores reales, con una app de reseñas que paga el cliente, así que no entran en lo que se incluye.
- **"Promo destacada" y "cuánto ahorrás"** se ven cuando el producto tiene una promoción o un precio de oferta cargados.

### Las plantillas del abono llevan marcas de ejemplo

La página Web con abono mensual (publicada el 07/12/2026) muestra siete plantillas con marcas de ejemplo: Nácar, Bardal, Lirea, Amelia, Manos Mágicas, Tu Contador y Esmaltia (sumada el 20/12/2026). En las capturas de Lirea y Amelia también se ven marcas de producto inventadas: Almena, Olea 9, Trazo y Salviar (Lirea), y Velmar, Orvella, Lumbre, Ondara y Terral (Amelia). Por eso:

- **Los nombres:** antes de mostrarlos había que comprobarlos en Instagram y en el registro de marcas del INPI (la búsqueda gratuita, por caracteres idénticos y solo vigentes, en portaltramites.inpi.gob.ar). El 07/12/2026 una búsqueda web no encontró negocios del mismo rubro con esos nombres, y ese mismo día Ezequiel dio el OK para publicar la página. El 08/12/2026 Ezequiel confirmó que los comprobó todos (Instagram y registro de marcas) y están bien. Si aparece un conflicto con alguno, se cambia la marca de ejemplo y se vuelven a sacar sus capturas. Esmaltia: el 20/12/2026 una búsqueda web no encontró negocios, marcas ni cuentas con ese nombre, y ese mismo día Ezequiel confirmó que la comprobó en Instagram y en el registro de marcas, y dio el OK para publicarla.
- **La sección dice que son marcas de ejemplo:** "Acá las ves con marcas de ejemplo".
- **No enlaza a los sitios**, aunque Nácar y Manos Mágicas están en el servidor: solo capturas (decisión de Ezequiel del 07/12/2026), así nadie compra en una demo por error.
- **La prueba de la primera pantalla no es un proyecto:** baja a las plantillas. Cuando haya un cliente con abono publicado, pasa a ser la prueba.
- **Las capturas también afirman.** Los precios y las opiniones de las marcas de ejemplo son inventados, y las medidas de la guía de talles de Bardal son de ejemplo. Si una plantilla cambia, hay que volver a sacar sus capturas.
- **Cuotas sin interés (Bardal):** la tienda muestra las cuotas que el cliente pone en «Mi tienda», y solo con Mercado Pago conectado. El número tiene que coincidir con lo que tiene activado en su cuenta de Mercado Pago, porque no se lee de ahí (ver `plantillas/indumentaria/NOTAS.md` del sistema de tiendas).
- **Mails:** el sistema envía los mails del sitio (pedidos, avisos y consultas), pero no arma casillas de correo con el dominio del cliente. Por eso la lista dice "el envío de los mails de tu sitio" y no "mails con tu marca". La página no menciona las casillas, ni como incluidas ni como aparte (decisión de Ezequiel del 07/12/2026).

### Factura A y B: no se ofrecen

En Factu solo están probadas en producción la Factura C y la Nota de Crédito C. La página de integración con ARCA ofrece solo eso. Ofrecer A y B, aclarando que se implementan y prueban en homologación para cada caso, es una decisión de negocio de Ezequiel.

## Tecnologías y qué proyecto las respalda

Una tecnología entra en el sitio solo si un proyecto real la usó.

| Tecnología | Proyecto |
|---|---|
| React, TypeScript, Laravel, PHP, PostgreSQL, Redis, Inertia, Tailwind CSS | Factu |
| WordPress, WooCommerce, PHP, Mercado Pago | Carga Directa y el sistema de tiendas de WordPress (Nácar, en Cloudways); Mercado Pago también en Factu |
| React, Vite, Tailwind CSS, Framer Motion, Vercel | Este sitio |
| Vultr, Laravel Forge | Infraestructura de Factu |
| ARCA WSFEv1, SOAP | Factu |
| Tiendanube | Lento (tienda de ejemplo) |

## Lo que se sacó y por qué (29/10/2026)

- **Hero de la home:** "20+ proyectos · 100% satisfacción · 5★ valoración" y el tablero con "24 proyectos · 18 clientes · $42k revenue". Venían de la plantilla inicial y no eran datos reales. En su lugar van las dos pruebas de `heroProof`.
- **Contacto:** "Respuesta en minutos" y "en menos de 24 horas" se unificaron en "dentro de las 24 horas". "Clientes de todo el mundo" pasó a "clientes de Argentina, abiertos a otros países".
- **Factu:** "créditos que no vencen" (ver arriba), Laravel 12 y 833 tests.
- **Integración con ARCA:** "Factura A, B o C", "5 a 15 minutos", "8 a 15 campos" y "cero clics por comprobante".
- **Mantenimiento:** "al 100%", "restauramos sin pérdida de información", "sabemos si algo falla antes de que lo note un cliente", "nada que rompa sin aviso", "siempre seguro".
- **Sistemas web:** CRMs, ERPs y GraphQL, que no tienen un proyecto que los respalde.
- **Blog:** "tres segundos", "el 80% de los casos", "entre 30 minutos y 2 horas" y "entre 5 y 15 minutos", que no tenían fuente.
- **Tecnologías:** Next.js, Node.js, MongoDB, Docker, Figma, Make, Zapier, OpenAI API, Nginx, Cloudflare y GitHub Actions.
