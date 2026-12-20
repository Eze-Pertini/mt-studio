/**
 * MT Studio — Precios "desde"
 * ─────────────────────────────────────────────────────────────────
 * Los montos y la nota de Tiendanube están en precios.json, y se cambian desde
 * el panel de MT Studio (panel.mtstudio.dev, pestaña Precios): el panel guarda
 * el archivo en GitHub y Vercel compila y publica solo. Paso a paso en
 * docs/PRECIOS.md. Acá quedan los nombres de los paquetes y los textos fijos.
 *
 * Cada servicio con precios lleva:
 *   paquetes  lista de { nombre, desde } o de { id, nombre, mensual }.
 *             desde:   número entero, sin puntos ni signos (250000, no "$250.000").
 *                      Se ve "desde $ 250.000".
 *             mensual: lo mismo, para un abono fijo: se ve "$ 19.900 por mes".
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
 *   adicional opcional: lo que cuesta de más, { monto, texto: { es, en } } como
 *             inicial. No va en la primera pantalla sino debajo de "Qué incluye",
 *             para que no la alargue.
 *
 * Si cambiás un precio, cambiá también el del anuncio en Google Ads: el
 * anuncio y la página tienen que decir lo mismo.
 */

import valores from './precios.json'

// 'ARS' (pesos) o 'USD' (dólares). Vale para todos los precios.
export const MONEDA = 'ARS'

const SIMBOLO = {
  ARS: { es: '$', en: 'ARS' },
  USD: { es: 'US$', en: 'USD' },
}

// Un precio mal cargado tiene que frenar el build, no publicarse como "$NaN":
// si el build falla, Vercel deja publicada la versión anterior.
if (!SIMBOLO[MONEDA]) throw new Error(`precios.js: MONEDA tiene que ser 'ARS' o 'USD', no "${MONEDA}"`)
const montoValido = (n) => Number.isInteger(n) && n > 0

/** Un monto de precios.json. Si falta o está mal escrito, el build frena con el nombre del campo. */
function monto(servicio, campo) {
  const n = valores[servicio]?.[campo]
  if (!montoValido(n)) {
    const hay = n === undefined ? 'no está' : `es ${JSON.stringify(n)}`
    throw new Error(`precios.json: "${campo}" de "${servicio}" tiene que ser un número entero, sin puntos ni signos (ej. 250000), y ${hay}`)
  }
  return n
}

/** La nota de precios.json: { es, en }, o null si las dos están vacías. */
function nota(servicio) {
  const v = valores[servicio]?.nota
  const es = typeof v?.es === 'string' ? v.es.trim() : ''
  const en = typeof v?.en === 'string' ? v.en.trim() : ''
  if (!es && !en) return null
  if (!es || !en) {
    throw new Error(`precios.json: la nota de "${servicio}" tiene que estar en castellano (es) y en inglés (en), o vacía en las dos`)
  }
  return { es, en }
}

export const precios = {
  'diseno-web': {
    paquetes: [
      { nombre: { es: 'Landing page', en: 'Landing page' }, desde: monto('diseno-web', 'landing') },
      { nombre: { es: 'Sitio web de hasta 5 páginas', en: 'Website with up to 5 pages' }, desde: monto('diseno-web', 'sitio') },
    ],
    incluye: { es: 'dominio y alojamiento por 1 año', en: 'domain and hosting for 1 year' },
  },
  'tiendanube': {
    paquetes: [
      { nombre: { es: 'Tienda de hasta 30 productos', en: 'Store with up to 30 products' }, desde: monto('tiendanube', 'tienda') },
    ],
    nota: nota('tiendanube'),
    adicional: {
      monto: monto('tiendanube', 'cada-20-productos'),
      texto: { es: 'Cada 20 productos más, {monto}.', en: 'Every 20 extra products, {monto}.' },
    },
  },
  // Web con abono mensual: tiendas, páginas de servicios y páginas con turnos
  // hechas con nuestras plantillas de WordPress. Precios y condiciones decididos
  // el 07/12/2026, y el de turnos el 10/12/2026 (ver docs/PRECIOS.md). Cada
  // plantilla toma su abono de acá por el id. Los abonos son también los planes
  // de Mercado Pago: el panel cambia juntos los de tienda y sitio; el de turnos,
  // por ahora, solo en Mercado Pago (acá se cambia a mano).
  'abono-mensual': {
    paquetes: [
      { id: 'tienda', nombre: { es: 'Tienda online', en: 'Online store' }, mensual: monto('abono-mensual', 'tienda') },
      { id: 'sitio', nombre: { es: 'Página para tu servicio', en: 'Page for your service' }, mensual: monto('abono-mensual', 'sitio') },
      { id: 'turnos', nombre: { es: 'Página con turnos y seña', en: 'Booking page' }, mensual: monto('abono-mensual', 'turnos') },
    ],
    inicial: {
      monto: monto('abono-mensual', 'inicial'),
      texto: {
        es: 'Al empezar, {monto} por única vez, que reservan tu dominio y el servidor.',
        en: 'To get started, a one-time {monto} that reserves your domain and the server.',
      },
    },
    nota: {
      es: 'Precio final, con Factura C.',
      en: 'Final price (Type C invoice).',
    },
  },
}

for (const [slug, s] of Object.entries(precios)) {
  for (const p of s.paquetes) {
    // Cada paquete lleva desde o mensual, no los dos.
    if (('desde' in p) === ('mensual' in p)) {
      throw new Error(`precios.js: el paquete "${p.nombre.es}" (${slug}) tiene que llevar "desde" o "mensual", uno solo`)
    }
    if (!montoValido(p.desde ?? p.mensual)) {
      throw new Error(`precios.js: el precio de "${p.nombre.es}" (${slug}) tiene que ser un número entero, sin puntos ni signos (ej. 250000)`)
    }
  }
  for (const campo of ['inicial', 'adicional']) {
    const v = s[campo]
    if (!v) continue
    if (!montoValido(v.monto)) {
      throw new Error(`precios.js: el monto de "${campo}" de "${slug}" tiene que ser un número entero, sin puntos ni signos (ej. 20000)`)
    }
    for (const idioma of ['es', 'en']) {
      if (!(typeof v.texto?.[idioma] === 'string' && v.texto[idioma].includes('{monto}'))) {
        throw new Error(`precios.js: el texto de "${campo}" de "${slug}" en "${idioma}" tiene que existir y llevar {monto} donde va el importe`)
      }
    }
  }
  const v = s.nota
  if (v && !(typeof v.es === 'string' && v.es && typeof v.en === 'string' && v.en)) {
    throw new Error(`precios.js: la nota de "${slug}" tiene que tener el texto en castellano (es) y en inglés (en)`)
  }
}

// A mano y no con Intl: Node y el navegador pueden separar el símbolo con
// espacios distintos, y esa diferencia rompe la hidratación del HTML.
function formatear(n, en) {
  return `${SIMBOLO[MONEDA][en ? 'en' : 'es']} ${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, en ? ',' : '.')}`
}

// Dentro de una frase, un espacio que no corta la línea ( ): así "$" y
// "20.000", o "Factura" y "C", no quedan partidos en dos renglones. Va acá y
// no en precios.json para que el panel y el lápiz de GitHub escriban texto común.
const enFrase = (n, en) => formatear(n, en).replace(' ', ' ')
const sinCortar = (texto) => texto.replace(/\b(Factura|Type) C\b/g, '$1 C')

/**
 * Paquetes con precio de un servicio, listos para mostrar; null si no hay ninguno.
 * Cada paquete: { id, nombre, monto, mensual }, con mensual = true si es un abono.
 * inicial: { texto, monto } o null.
 */
export function preciosDe(slug, lang) {
  const s = precios[slug]
  const en = lang === 'en'
  const idioma = en ? 'en' : 'es'
  const paquetes = (s?.paquetes ?? []).map((p) => ({
    id: p.id ?? null,
    nombre: p.nombre[idioma],
    monto: formatear(p.desde ?? p.mensual, en),
    mensual: 'mensual' in p,
  }))
  if (!paquetes.length) return null
  const texto = s.incluye?.[idioma]
  let incluye = null
  if (texto) {
    incluye = en
      ? `${texto.charAt(0).toUpperCase()}${texto.slice(1)} included.`
      : `${paquetes.length === 1 ? 'Incluye' : 'Incluyen'} ${texto}.`
  }
  const nota = s.nota ? sinCortar(s.nota[idioma]) : null
  const conMonto = (v) => {
    const m = enFrase(v.monto, en)
    return { monto: m, texto: v.texto[idioma].replace('{monto}', m) }
  }
  const adicional = s.adicional ? conMonto(s.adicional).texto : null
  const inicial = s.inicial ? conMonto(s.inicial) : null
  return { paquetes, incluye, nota, adicional, inicial }
}
