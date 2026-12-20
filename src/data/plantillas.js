/**
 * MT Studio — Plantillas del abono mensual
 * ─────────────────────────────────────────────────────────────────
 * Las plantillas que se muestran en /servicios/abono-mensual, en este orden:
 * primero las tiendas, después las páginas de servicios y al final las páginas
 * con turnos y seña. Son las del sistema de tiendas de WordPress, con sus
 * marcas de ejemplo.
 *
 * tipo       'tienda', 'sitio' o 'turnos': de ahí sale el abono
 *            (src/data/precios.js, paquete con ese id) y el mensaje de WhatsApp.
 * pantallas  capturas de celular, 390x844 con pantalla x2 (780x1688).
 * compu      captura del inicio en una compu, 1600x900.
 *
 * Las capturas son del 07/12/2026 (kit 0.8.0): las de Nácar, Bardal, Lirea,
 * Amelia y Tu Contador, de las tiendas de la compu; la de Manos Mágicas, de
 * su demo en Cloudways. Las de Esmaltia, del 20/12/2026 (kit 0.11.4), de su
 * demo en Cloudways. Qué afirma cada descripción y de dónde sale: ver
 * docs/AFIRMACIONES.md.
 */

export const plantillas = [
  {
    id: 'nacar',
    nombre: 'Nácar',
    tipo: 'tienda',
    rubro: 'Regalos y deco',
    descripcion: 'Portada con una foto grande, categorías con foto y los productos más regalados. Cada producto puede tener tamaños, ofertas y etiquetas como «Listo para regalar».',
    idealPara: 'velas y aromas, deco, regalería y bazar',
    pantallas: [
      { src: '/plantillas/nacar/celular-inicio.webp', etiqueta: 'Inicio' },
      { src: '/plantillas/nacar/celular-tienda.webp', etiqueta: 'Tienda' },
      { src: '/plantillas/nacar/celular-ficha.webp', etiqueta: 'Producto' },
    ],
    compu: '/plantillas/nacar/compu-inicio.webp',
    en: {
      rubro: 'Gifts and home decor',
      descripcion: 'A home page with one large photo, categories with photos, and the most-gifted products. Each product can have sizes, sales, and labels such as “Ready to gift”.',
      idealPara: 'candles and scents, home decor, gift shops, and homeware',
      etiquetas: ['Home', 'Shop', 'Product'],
    },
  },
  {
    id: 'bardal',
    nombre: 'Bardal',
    tipo: 'tienda',
    rubro: 'Ropa',
    descripcion: 'Portada con hasta 4 fotos a todo el ancho, filtros por categoría, color y talle, guía de talles y cuotas sin interés. En cada prenda, los colores se eligen con foto.',
    idealPara: 'marcas de ropa, de hombre o de mujer',
    pantallas: [
      { src: '/plantillas/bardal/celular-inicio.webp', etiqueta: 'Inicio' },
      { src: '/plantillas/bardal/celular-tienda.webp', etiqueta: 'Tienda' },
      { src: '/plantillas/bardal/celular-ficha.webp', etiqueta: 'Producto' },
    ],
    compu: '/plantillas/bardal/compu-inicio.webp',
    en: {
      rubro: 'Clothing',
      descripcion: 'A home page with up to 4 full-width photos, filters by category, color, and size, a size guide, and interest-free installments. On each item, colors are picked by photo.',
      idealPara: 'clothing brands, menswear or womenswear',
      etiquetas: ['Home', 'Shop', 'Product'],
    },
  },
  {
    id: 'lirea',
    nombre: 'Lirea',
    tipo: 'tienda',
    rubro: 'Belleza y cosmética',
    descripcion: 'Buscador a la vista que encuentra por marca, tono o tipo de piel, tonos con foto, filtros por marca y tipo de piel, y una rutina de 2 a 4 productos que se agregan juntos.',
    idealPara: 'cosmética, skincare y maquillaje, de una marca o multimarca',
    pantallas: [
      { src: '/plantillas/lirea/celular-inicio.webp', etiqueta: 'Inicio' },
      { src: '/plantillas/lirea/celular-tienda.webp', etiqueta: 'Tienda' },
      { src: '/plantillas/lirea/celular-ficha.webp', etiqueta: 'Producto' },
    ],
    compu: '/plantillas/lirea/compu-inicio.webp',
    en: {
      rubro: 'Beauty and cosmetics',
      descripcion: 'A search bar in plain sight that finds products by brand, shade, or skin type, shades with photos, filters by brand and skin type, and a routine of 2 to 4 products added to the cart together.',
      idealPara: 'cosmetics, skincare, and makeup, single-brand or multi-brand',
      etiquetas: ['Home', 'Shop', 'Product'],
    },
  },
  {
    id: 'amelia',
    nombre: 'Amelia',
    tipo: 'tienda',
    rubro: 'Perfumería',
    descripcion: 'Tamaños en ml con botones, notas de salida, corazón y fondo en cada perfume, buscador por familia olfativa y concentración, y categorías para mujer, hombre, unisex y sets de regalo.',
    idealPara: 'perfumerías y marcas de fragancias',
    pantallas: [
      { src: '/plantillas/amelia/celular-inicio.webp', etiqueta: 'Inicio' },
      { src: '/plantillas/amelia/celular-tienda.webp', etiqueta: 'Tienda' },
      { src: '/plantillas/amelia/celular-ficha.webp', etiqueta: 'Producto' },
    ],
    compu: '/plantillas/amelia/compu-inicio.webp',
    en: {
      rubro: 'Perfumery',
      descripcion: 'Sizes in ml with buttons, top, heart, and base notes for each perfume, search by olfactory family and concentration, and categories for women, men, unisex, and gift sets.',
      idealPara: 'perfume shops and fragrance brands',
      etiquetas: ['Home', 'Shop', 'Product'],
    },
  },
  {
    id: 'manos',
    nombre: 'Manos Mágicas',
    tipo: 'sitio',
    rubro: 'Masajes y bienestar',
    descripcion: 'Tus servicios con su duración y su precio, cada uno con «Reservar por WhatsApp» y el servicio ya escrito. Suma quién sos, opiniones, preguntas frecuentes y un formulario de consulta que te llega por mail.',
    idealPara: 'masajistas, estética, terapias y centros de bienestar',
    pantallas: [
      { src: '/plantillas/manos/celular-inicio.webp', etiqueta: 'Inicio' },
      { src: '/plantillas/manos/celular-servicios.webp', etiqueta: 'Servicios' },
      { src: '/plantillas/manos/celular-contacto.webp', etiqueta: 'Contacto' },
    ],
    compu: '/plantillas/manos/compu-inicio.webp',
    en: {
      rubro: 'Massage and wellness',
      descripcion: 'Your services with their length and price, each with a “Book on WhatsApp” button and the service already typed in. Plus an about section, reviews, FAQs, and an inquiry form that reaches you by email.',
      idealPara: 'massage therapists, beauty treatments, therapies, and wellness centers',
      etiquetas: ['Home', 'Services', 'Contact'],
    },
  },
  {
    id: 'contador',
    nombre: 'Tu Contador',
    tipo: 'sitio',
    rubro: 'Estudios y profesionales',
    descripcion: 'La misma estructura con otro estilo: servicios con «Consultar por WhatsApp», el estudio, opiniones de clientes, preguntas frecuentes y el formulario de consulta.',
    idealPara: 'estudios contables o jurídicos, consultores y profesionales',
    pantallas: [
      { src: '/plantillas/contador/celular-inicio.webp', etiqueta: 'Inicio' },
      { src: '/plantillas/contador/celular-servicios.webp', etiqueta: 'Servicios' },
      { src: '/plantillas/contador/celular-contacto.webp', etiqueta: 'Contacto' },
    ],
    compu: '/plantillas/contador/compu-inicio.webp',
    en: {
      rubro: 'Firms and professionals',
      descripcion: 'The same structure in another style: services with “Ask on WhatsApp”, the firm, client reviews, FAQs, and the inquiry form.',
      idealPara: 'accounting or law firms, consultants, and professionals',
      etiquetas: ['Home', 'Services', 'Contact'],
    },
  },
  {
    id: 'esmaltia',
    nombre: 'Esmaltia',
    tipo: 'turnos',
    rubro: 'Uñas y estética',
    descripcion: 'Reserva online en tres pasos: el servicio, el día y la hora libres, y los datos. La seña se paga con Mercado Pago o por transferencia, y la agenda la manejás desde tu panel. Es una agenda de una sola persona.',
    idealPara: 'manicuras y estudios de uñas, cejas y pestañas, y otros servicios con turno que atiende una sola persona',
    pantallas: [
      { src: '/plantillas/esmaltia/celular-inicio.webp', etiqueta: 'Inicio' },
      { src: '/plantillas/esmaltia/celular-servicios.webp', etiqueta: 'Servicios' },
      { src: '/plantillas/esmaltia/celular-reservar.webp', etiqueta: 'Reservar' },
    ],
    compu: '/plantillas/esmaltia/compu-inicio.webp',
    en: {
      rubro: 'Nails and beauty',
      descripcion: 'Online booking in three steps: the service, an open day and time, and their details. The deposit is paid through Mercado Pago or by bank transfer, and you manage the schedule from your dashboard. It is a one-person schedule.',
      idealPara: 'nail artists and nail studios, brows and lashes, and other appointment-based services run by one person',
      etiquetas: ['Home', 'Services', 'Booking'],
    },
  },
]

/** La plantilla en el idioma pedido: el sub-objeto en reemplaza los textos. */
export function localizePlantilla(p, lang) {
  if (lang !== 'en' || !p.en) return p
  const { en, ...base } = p
  return {
    ...base,
    rubro: en.rubro,
    descripcion: en.descripcion,
    idealPara: en.idealPara,
    pantallas: base.pantallas.map((s, i) => ({ ...s, etiqueta: en.etiquetas?.[i] ?? s.etiqueta })),
  }
}
