# Precios "desde"

Los montos están en [`src/data/precios.json`](../src/data/precios.json), junto con la nota de Tiendanube. Los nombres de los paquetes y los demás textos están en [`src/data/precios.js`](../src/data/precios.js), que lee el JSON y arma lo que se ve.

El JSON va aparte para que el panel de MT Studio (https://panel.mtstudio.dev, pestaña Precios) lo pueda cambiar sin tocar el código: el panel lo guarda en GitHub y Vercel publica solo. Es la etapa 4 de `COBROS.md`, en el sistema de tiendas.

Los precios se muestran en la primera pantalla de cada servicio que tiene precio, entre la prueba y los botones. Este archivo no repite los montos: los vigentes son los de `precios.json`, y cada cambio queda en su historial en GitHub.

## Qué hay en `precios.json`

| Campo | Qué es | Dónde se ve |
|---|---|---|
| `diseno-web` → `landing` | Landing page, "desde" | https://mtstudio.dev/servicios/diseno-web |
| `diseno-web` → `sitio` | Sitio web de hasta 5 páginas, "desde" | La misma página |
| `tiendanube` → `tienda` | Tienda de hasta 30 productos, "desde" | https://mtstudio.dev/servicios/tiendanube |
| `tiendanube` → `cada-20-productos` | "Cada 20 productos más, $ …." | La misma página, debajo de "Qué incluye" |
| `tiendanube` → `nota` | La frase debajo del precio, en castellano (`es`) y en inglés (`en`) | La misma página |
| `abono-mensual` → `tienda` | Tienda online, por mes | https://mtstudio.dev/servicios/abono-mensual y la tarjeta de las plantillas de tiendas |
| `abono-mensual` → `sitio` | Página para tu servicio, por mes | La misma página y la tarjeta de las plantillas de páginas de servicios |
| `abono-mensual` → `turnos` | Página con turnos y seña, por mes | La misma página y la tarjeta de las páginas con turnos (Esmaltia) |
| `abono-mensual` → `inicial` | El pago al empezar, por única vez | La misma página, las tres tarjetas y el paso 2 de "Cómo funciona" |

Lo que se decidió de cada uno:

- **Diseño web:** los dos paquetes incluyen dominio y alojamiento por 1 año (`incluye`, en `precios.js`).
- **Tiendanube:** el adicional va debajo de "Qué incluye" y no en la primera pantalla: ahí alargaba la página y en un teléfono de 360×740 dejaba afuera la última línea.
- **Web con abono mensual**, decidido por Ezequiel el 07/12/2026:
  - El pago inicial y la nota, "Precio final, con Factura C." (en `precios.js`), van en el mismo párrafo, para que la primera pantalla entre en un teléfono de 360×740.
  - La tarjeta de cada grupo de plantillas toma el abono de su paquete por el `id` (`tienda`, `sitio` o `turnos`), con el pago inicial y la nota.
  - El paso 2 de "Cómo funciona" toma el monto de `inicial`: al cambiar un número, cambia en todos lados.
  - Los mensajes de WhatsApp de las plantillas no llevan el precio, así no quedan viejos.
- **Página con turnos y seña** (la plantilla de uñas, Esmaltia): $15.900 por mes y el mismo pago inicial, decidido por Ezequiel el 10/12/2026; en la web desde el 20/12/2026. Es el plan Turnos Mensual de Mercado Pago. En inglés el paquete se llama «Booking page»: con un nombre más largo ocupaba dos renglones y el último botón quedaba afuera de la primera pantalla de 360×740.

## El 1/1/2027: fin del precio de diciembre

En `precios.json`, en `tiendanube`:

1. `"tienda": 130000` pasa a `"tienda": 150000`.
2. La `nota` pierde la promoción: `"es": "Precio final, con Factura C."` y `"en": "Final price (Type C invoice)."`
3. El mismo día: las publicaciones de Instagram y los anuncios que muestren el precio de diciembre. En Google Ads, el grupo Tiendanube tiene el título "Desde $130.000 en Diciembre" y la descripción "Precio de diciembre: …" (ver [GOOGLE-ADS.md](GOOGLE-ADS.md)). También la imagen del presupuesto, en `Downloads\mtstudio-tiendanube\presupuesto\`.

Cuando el panel cambie los precios de la web (etapa 4), los pasos 1 y 2 se pueden dejar programados ahí para el 1/1/2027.

## Cómo cambiarlos

Con la etapa 4, desde la pestaña Precios del panel. Hasta entonces, o si el panel no anda, a mano desde GitHub, en el navegador o el teléfono:

1. Entrá a https://github.com/Eze-Pertini/mt-studio/blob/main/src/data/precios.json
2. Tocá el lápiz (**Edit this file**).
3. Cambiá el número: entero, sin comillas, sin puntos ni signos (`250000`, no `"250.000"` ni `"$250.000"`). La nota va entre comillas, en `es` y en `en`; con las dos vacías (`""`), no se muestra nota.
4. **Commit changes…** → dejá **Commit directly to the `main` branch** → **Commit changes**.
5. Vercel compila y publica solo. Revisá la página para confirmar que se ve el cambio.

**Los abonos no se cambian solo en GitHub:** también son los planes de Mercado Pago y lo que ven los clientes en «Mi abono». Hasta la etapa 4, primero se cambian en la pestaña Precios del panel, que crea el plan nuevo, y el mismo día en `precios.json`. El de turnos, por ahora, siempre así: el panel lo muestra en «Solo en Mercado Pago» y no lo cambia en la web.

Si un número está mal escrito o falta, el build falla a propósito y Vercel deja publicada la versión anterior: el sitio nunca muestra "$NaN". El error dice qué campo está mal, y se ve en el panel de Vercel, en **Deployments**.

## Qué hay que cuidar

- **El anuncio tiene que decir lo mismo que la página.** Si cambiás un precio, actualizá el anuncio en Google Ads ese mismo día: dos títulos, dos descripciones y el texto destacado "Precios desde…" (ver [GOOGLE-ADS.md](GOOGLE-ADS.md)). También las publicaciones de Instagram que muestran precios.
- **El precio es una promesa.** El "desde" tiene que existir de verdad, y lo que dice `incluye` se entrega con cualquiera de los paquetes. Lo que diga la nota también tiene que ser cierto (ver [AFIRMACIONES.md](AFIRMACIONES.md)).
- **La nota se escribe entera**, en castellano y en inglés; si falta uno de los dos idiomas, el build falla. La de Tiendanube está en `precios.json`; la del abono, en `precios.js`.
- **El adicional y el pago inicial llevan `{monto}`** en su texto, en `precios.js`: el número sale de `precios.json`, así que al cambiar el monto cambia la frase sola.
- **"Factura C" y los montos dentro de una frase no se cortan en dos renglones.** El espacio que no corta la línea lo pone `precios.js`: en el JSON se escribe con espacios comunes.
- **`incluye` va sin el verbo** (`'dominio y alojamiento por 1 año'`). La página arma "Incluye" o "Incluyen" según cuántos paquetes se vean.
- **La moneda es una sola para todos los precios.** Con `MONEDA = 'ARS'` (en `precios.js`) se ve "$ 200.000"; con `'USD'`, "US$ 300". Si está en pesos, conviene revisarlo seguido.
- **Abono:** en `precios.js`, un paquete lleva `desde` (se ve "desde $ 250.000") o `mensual` (se ve "$ 19.900 por mes"), uno solo; si lleva los dos o ninguno, el build falla.
- **Precios para otro servicio:**
  - sus montos van en `precios.json`;
  - su slug va en `precios`, en `precios.js`, con la misma forma: cada monto se lee con `monto('servicio', 'campo')`;
  - su campo va en la pestaña Precios del panel.
