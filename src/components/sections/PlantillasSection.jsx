import React from 'react'
import { Link } from 'react-router-dom'
import { FadeUp } from '@components/animations'
import WhatsAppIcon from '@components/ui/WhatsAppIcon'
import { plantillas, localizePlantilla } from '@data/plantillas'
import { preciosDe } from '@data/precios'
import { WHATSAPP_NUMBER } from '@data/config'
import { responsiveImage } from '@data/responsive-image'
import { useLanguage } from '@i18n/LanguageContext'
import { t } from '@i18n/uiText'

/**
 * Las plantillas de /servicios/abono-mensual: primero las tiendas, después las
 * páginas de servicios y al final las páginas con turnos y seña, cada grupo con
 * su abono (src/data/precios.js), y al final la consulta por un diseño
 * personalizado. Datos en src/data/plantillas.js.
 *
 * Cada plantilla va en una "tira" (elegida el 07/12/2026 entre tres maquetas):
 * sus tres pantallas de celular y la de la compu a la vista. En el celular la
 * tira se desliza de costado.
 *
 * Arriba de cada grupo, lo que trae (plantillas.incluye en uiText.js) y una
 * tarjeta con el abono, el pago inicial y un botón de WhatsApp (elegido por
 * Ezequiel el 07/12/2026 entre dos maquetas). Sin precio cargado, va solo la lista.
 */

const whatsapp = (msg) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`

function Telefono({ src, alt, sizes }) {
  const img = responsiveImage(src, sizes)
  return (
    <div className="rounded-[1.4rem] border border-white/15 bg-bg-secondary p-1.5 shadow-card-hover">
      <div className="aspect-[390/844] overflow-hidden rounded-[1.05rem] bg-white">
        <img src={img.src} srcSet={img.srcSet} sizes={img.sizes} alt={alt} width="390" height="844"
             loading="lazy" decoding="async" className="h-full w-full object-cover object-top" />
      </div>
    </div>
  )
}

function Notebook({ src, alt, sizes }) {
  const img = responsiveImage(src, sizes)
  return (
    <div className="px-3">
      <div className="rounded-t-xl border border-white/10 bg-bg-secondary p-2 shadow-card-hover">
        <div className="aspect-video overflow-hidden rounded-md bg-bg-elevated">
          <img src={img.src} srcSet={img.srcSet} sizes={img.sizes} alt={alt} width="1600" height="900"
               loading="lazy" decoding="async" className="h-full w-full object-cover object-top" />
        </div>
      </div>
      <div className="-mx-3 h-2.5 rounded-b-xl border-x border-b border-white/10 bg-gradient-to-b from-[#252c39] to-[#11161f]"
           aria-hidden="true" />
    </div>
  )
}

function Incluye({ tipo, precio, precios, tx, lang }) {
  return (
    <div className={`mb-8 grid gap-5 ${precio ? 'lg:grid-cols-[1fr_360px] lg:items-start' : ''}`}>
      <div className="glass-card p-5 sm:p-7">
        <p className="mb-4 font-semibold text-text-primary">{tx('incluyeTitulo')[tipo]}</p>
        <ul className="grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
          {tx('incluye')[tipo].map((item) => (
            <li key={item} className="flex gap-2.5 text-sm text-text-secondary leading-relaxed">
              <span className="text-violet-300 shrink-0" aria-hidden="true">✓</span>
              {item}
            </li>
          ))}
        </ul>
      </div>
      {precio && (
        <div className="glass-card p-5 sm:p-7 border border-violet-400/40">
          <p className="text-sm text-text-secondary">{tx('abono')}</p>
          <p className="mt-1">
            <span className="text-4xl font-bold text-text-primary">{precio.monto}</span>{' '}
            <span className="text-text-secondary">{t(lang, 'serviceDetail.perMonth')}</span>
          </p>
          {(precios.inicial || precios.nota) && (
            <p className="mt-3 text-sm text-text-muted leading-relaxed">
              {[precios.inicial?.texto, precios.nota].filter(Boolean).join(' ')}
            </p>
          )}
          {/* data-cta: ver docs/MEDICION.md. */}
          <a href={whatsapp(tx('grupoMsg')[tipo])} target="_blank" rel="noopener noreferrer"
             data-cta={`plantillas_grupo_${tipo}`}
             className="mt-5 flex w-full items-center justify-center gap-2 px-6 py-3 rounded-pill font-semibold text-white text-sm
                        bg-gradient-violet-cyan hover:opacity-90 active:scale-95 transition-all duration-200
                        focus-visible:ring-2 focus-visible:ring-violet-400">
            <WhatsAppIcon />
            {tx('grupoCta')[tipo]}
          </a>
          <p className="mt-3 text-center text-xs text-text-muted">{tx('sinPermanencia')}</p>
        </div>
      )}
    </div>
  )
}

function Plantilla({ p, tx }) {
  return (
    <article className="glass-card p-5 sm:p-7" aria-labelledby={`plantilla-${p.id}`}>
      <div className="lg:flex lg:items-end lg:justify-between lg:gap-10">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-violet-300">{p.rubro}</p>
          <h4 className="mt-1 text-2xl font-bold text-text-primary" id={`plantilla-${p.id}`}>{p.nombre}</h4>
          <p className="mt-2 text-sm text-text-secondary leading-relaxed">{p.descripcion}</p>
          <p className="mt-2 text-sm text-text-muted">
            <span className="text-text-secondary">{tx('idealPara')}:</span> {p.idealPara}.
          </p>
        </div>
        {/* El mensaje nombra la plantilla, así se sabe cuál eligió. data-cta: ver docs/MEDICION.md. */}
        <div className="mt-5 lg:mt-0 shrink-0">
          <a href={whatsapp(tx('whatsappMsg')[p.tipo](p.nombre))} target="_blank" rel="noopener noreferrer"
             data-cta={`plantilla_${p.id}`}
             className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-pill font-semibold text-white text-sm
                        bg-gradient-violet-cyan hover:opacity-90 active:scale-95 transition-all duration-200
                        focus-visible:ring-2 focus-visible:ring-violet-400">
            <WhatsAppIcon />
            {tx('cta')}
          </a>
        </div>
      </div>
      {/* En el celular se ven una pantalla y media: la que asoma invita a deslizar. */}
      <div className="mt-6 -mx-5 px-5 sm:mx-0 sm:px-0 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 lg:items-start">
        {p.pantallas.map((s) => (
          <figure key={s.src} className="snap-start shrink-0 w-[56%] sm:w-[30%] lg:w-[16%]">
            <Telefono src={s.src} alt={tx('altCelular')(p.nombre, s.etiqueta)}
                      sizes="(min-width: 1024px) 190px, (min-width: 640px) 30vw, 56vw" />
            <figcaption className="mt-2 text-center text-xs text-text-muted">{s.etiqueta}</figcaption>
          </figure>
        ))}
        <figure className="snap-start shrink-0 w-[88%] sm:w-[60%] lg:w-auto lg:flex-1 lg:pl-4">
          <Notebook src={p.compu} alt={tx('altCompu')(p.nombre)}
                    sizes="(min-width: 1024px) 520px, (min-width: 640px) 60vw, 88vw" />
          <figcaption className="mt-3 text-center text-xs text-text-muted">{tx('compu')}</figcaption>
        </figure>
      </div>
    </article>
  )
}

export default function PlantillasSection() {
  const { lang } = useLanguage()
  const tx = (k) => t(lang, `plantillas.${k}`)

  const precios = preciosDe('abono-mensual', lang)
  const lista = plantillas.map((p) => localizePlantilla(p, lang))
  const grupos = ['tienda', 'sitio', 'turnos']
    .map((tipo) => ({ tipo, items: lista.filter((p) => p.tipo === tipo), precio: precios?.paquetes.find((x) => x.id === tipo) }))
    .filter((g) => g.items.length)

  return (
    <section id="plantillas" className="py-20 border-t border-subtle scroll-mt-16" aria-labelledby="plantillas-heading">
      <div className="container-custom">
        <FadeUp>
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-display-md font-bold text-text-primary" id="plantillas-heading">{tx('heading')}</h2>
            <p className="mt-3 text-text-secondary leading-relaxed">{tx('intro')}</p>
          </div>
        </FadeUp>

        {grupos.map((g) => (
          <div key={g.tipo} className="mt-12">
            <div className="mb-5 border-b border-subtle pb-3">
              <h3 className="text-lg font-bold text-text-primary">{tx('grupos')[g.tipo]}</h3>
            </div>
            <Incluye tipo={g.tipo} precio={g.precio} precios={precios} tx={tx} lang={lang} />
            <div className="flex flex-col gap-6">
              {g.items.map((p) => <Plantilla key={p.id} p={p} tx={tx} />)}
            </div>
          </div>
        ))}

        {/* Si ninguna va con su marca: diseño personalizado. */}
        <div className="mt-14 glass-card p-6 sm:p-8 sm:flex sm:items-center sm:justify-between sm:gap-8">
          <div>
            <h3 className="text-xl font-bold text-text-primary">{tx('medidaTitulo')}</h3>
            <p className="mt-2 text-text-secondary leading-relaxed">{tx('medidaTexto')}</p>
          </div>
          <div className="mt-5 sm:mt-0 flex flex-col items-start sm:items-end gap-3 shrink-0">
            <a href={whatsapp(tx('medidaMsg'))} target="_blank" rel="noopener noreferrer" data-cta="plantillas_a_medida"
               className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-pill font-semibold text-sm
                          text-text-primary bg-white/8 border border-default hover:bg-white/12 hover:border-strong
                          active:scale-95 transition-all duration-200 focus-visible:ring-2 focus-visible:ring-violet-400">
              <WhatsAppIcon />
              {tx('medidaCta')}
            </a>
            <Link to="/servicios/diseno-web"
                  className="text-sm text-violet-300 underline decoration-white/25 underline-offset-4 hover:decoration-violet-400">
              {tx('medidaLink')}
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
