/**
 * MT Studio — Precios "desde"
 * ─────────────────────────────────────────────────────────────────
 * Este es el único archivo que hay que tocar para cambiar un precio, y se
 * puede editar desde github.com con el lápiz: al guardar el cambio en main,
 * Vercel compila y publica solo. Paso a paso en docs/PRECIOS.md.
 *
 * Cada servicio con precios lleva:
 *   paquetes  lista de { nombre, desde } o de { id, nombre, mensual }.
 *             desde:   número entero, sin puntos ni signos (250000, no "$250.000").
 *                      Se ve "desde $ 250.000".
 *             mensual: lo mismo, para un abono fijo: se ve "$ 19.900 por mes".
 *             null = ese paquete no se muestra.
 *             id:      opcional; con él, otras partes de la página toman ese
 *                      precio (las plantillas, el suyo según sean tienda o sitio).
 *   inicial   opcional: lo que se paga una sola vez al empezar.
 *             { monto, texto: { es, en } }: monto es un número entero, como
 *             desde, y el texto lleva {monto} donde va el importe.
 *   incluye   lo que va con cualquiera de los paquetes, sin el verbo: la página
 *             arma "Incluye" o "Incluyen" según cuántos paquetes se vean.
 *             Es una promesa: tiene que ser cierta (docs/AFIRMACIONES.md).
 *   nota      opcional: una frase que va debajo del precio, tal cual, en
 *             { es, en }. Sirve para una promoción con fecha o si el precio es final.
 *   adicional opcional: lo que cuesta de más, en { es, en }. No va en la primera
 *             pantalla sino debajo de "Qué incluye", para que no la alargue.
 *
 * Si cambiás un precio, cambiá también el del anuncio en Google Ads: el
 * anuncio y la página tienen que decir lo mismo.
 */

// 'ARS' (pesos) o 'USD' (dólares). Vale para todos los precios.
export const MONEDA = 'ARS'

export const precios = {
  'diseno-web': {
    paquetes: [
      { nombre: { es: 'Landing page', en: 'Landing page' }, desde: 200000 },
      { nombre: { es: 'Sitio web de hasta 5 páginas', en: 'Website with up to 5 pages' }, desde: 350000 },
    ],
    incluye: { es: 'dominio y alojamiento por 1 año', en: 'domain and hosting for 1 year' },
  },
  // Precio de diciembre de 2026. El 1/1/2027 pasa a 150000 y la nota pierde
  // la promoción: paso a paso en docs/PRECIOS.md.
  'tiendanube': {
    paquetes: [
      { nombre: { es: 'Tienda de hasta 30 productos', en: 'Store with up to 30 products' }, desde: 130000 },
    ],
    //   es un espacio que no corta la línea: así "Factura C" y "$ 20.000"
    // no quedan partidos en dos renglones.
    nota: {
      es: 'Precio de diciembre, para tiendas contratadas hasta el 31/12. Precio final, con Factura C.',
      en: 'December price, for stores booked by December 31. Final price (Type C invoice).',
    },
    adicional: {
      es: 'Cada 20 productos más, $ 20.000.',
      en: 'Every 20 extra products, ARS 20,000.',
    },
  },
  // Web con abono mensual: tiendas y páginas de servicios hechas con nuestras
  // plantillas de WordPress. Precios y condiciones decididos el 07/12/2026
  // (ver docs/PRECIOS.md). Cada plantilla toma su abono de acá por el id.
  'abono-mensual': {
    paquetes: [
      { id: 'tienda', nombre: { es: 'Tienda online', en: 'Online store' }, mensual: 19900 },
      { id: 'sitio', nombre: { es: 'Página para tu servicio', en: 'Page for your service' }, mensual: 10900 },
    ],
    inicial: {
      monto: 20000,
      texto: {
        es: 'Al empezar, {monto} por única vez, que reservan tu dominio y el servidor.',
        en: 'To get started, a one-time {monto} that reserves your domain and the server.',
      },
    },
    nota: {
      es: 'Precio final, con Factura C.',
      en: 'Final price (Type C invoice).',
    },
  },
}

const SIMBOLO = {
  ARS: { es: '$', en: 'ARS' },
  USD: { es: 'US$', en: 'USD' },
}

// Un precio mal cargado tiene que frenar el build, no publicarse como "$NaN":
// si el build falla, Vercel deja publicada la versión anterior.
if (!SIMBOLO[MONEDA]) throw new Error(`precios.js: MONEDA tiene que ser 'ARS' o 'USD', no "${MONEDA}"`)
const montoValido = (n) => Number.isInteger(n) && n > 0
for (const [slug, s] of Object.entries(precios)) {
  for (const p of s.paquetes) {
    // Cada paquete lleva desde o mensual, no los dos.
    if (('desde' in p) === ('mensual' in p)) {
      throw new Error(`precios.js: el paquete "${p.nombre.es}" (${slug}) tiene que llevar "desde" o "mensual", uno solo`)
    }
    const monto = p.desde ?? p.mensual
    if (monto !== null && !montoValido(monto)) {
      throw new Error(`precios.js: el precio de "${p.nombre.es}" (${slug}) tiene que ser un número entero, sin puntos ni signos (ej. 250000)`)
    }
  }
  if (s.inicial) {
    if (!montoValido(s.inicial.monto)) {
      throw new Error(`precios.js: el monto de "inicial" de "${slug}" tiene que ser un número entero, sin puntos ni signos (ej. 20000)`)
    }
    for (const idioma of ['es', 'en']) {
      if (!(typeof s.inicial.texto?.[idioma] === 'string' && s.inicial.texto[idioma].includes('{monto}'))) {
        throw new Error(`precios.js: el texto de "inicial" de "${slug}" en "${idioma}" tiene que existir y llevar {monto} donde va el importe`)
      }
    }
  }
  for (const campo of ['nota', 'adicional']) {
    const v = s[campo]
    if (v && !(typeof v.es === 'string' && v.es && typeof v.en === 'string' && v.en)) {
      throw new Error(`precios.js: "${campo}" de "${slug}" tiene que tener el texto en castellano (es) y en inglés (en)`)
    }
  }
}

// A mano y no con Intl: Node y el navegador pueden separar el símbolo con
// espacios distintos, y esa diferencia rompe la hidratación del HTML.
function formatear(n, en) {
  return `${SIMBOLO[MONEDA][en ? 'en' : 'es']} ${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, en ? ',' : '.')}`
}

/**
 * Paquetes con precio de un servicio, listos para mostrar; null si no hay ninguno.
 * Cada paquete: { id, nombre, monto, mensual }, con mensual = true si es un abono.
 * inicial: { texto, monto } o null.
 */
export function preciosDe(slug, lang) {
  const s = precios[slug]
  const en = lang === 'en'
  const paquetes = (s?.paquetes ?? [])
    .filter((p) => (p.desde ?? p.mensual) !== null)
    .map((p) => ({
      id: p.id ?? null,
      nombre: en ? p.nombre.en : p.nombre.es,
      monto: formatear(p.desde ?? p.mensual, en),
      mensual: 'mensual' in p,
    }))
  if (!paquetes.length) return null
  const texto = en ? s.incluye?.en : s.incluye?.es
  let incluye = null
  if (texto) {
    incluye = en
      ? `${texto.charAt(0).toUpperCase()}${texto.slice(1)} included.`
      : `${paquetes.length === 1 ? 'Incluye' : 'Incluyen'} ${texto}.`
  }
  const nota = s.nota ? (en ? s.nota.en : s.nota.es) : null
  const adicional = s.adicional ? (en ? s.adicional.en : s.adicional.es) : null
  let inicial = null
  if (s.inicial) {
    const monto = formatear(s.inicial.monto, en)
    inicial = { monto, texto: s.inicial.texto[en ? 'en' : 'es'].replace('{monto}', monto) }
  }
  return { paquetes, incluye, nota, adicional, inicial }
}
