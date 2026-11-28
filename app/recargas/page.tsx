import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Check, ChevronDown, Monitor, ShoppingCart, Smartphone } from "lucide-react";
import { FaSpotify, FaWhatsapp, FaYoutube } from "react-icons/fa6";
import { HeroPixelField } from "@/components/hero-pixel-field";
import { ScrollReveal } from "@/components/product-page-shared";
import { RecargasCalculator } from "@/components/recargas-calculator";
import { SectionTitleWords } from "@/components/section-title-words";
import { SiteNavbar } from "@/components/site-navbar";

export const metadata: Metadata = {
  title: "Recargas, pago de servicios y gift cards | JRP Core",
  description: "Ofrece recargas de tiempo aire, cobra recibos y vende tarjetas de regalo en tu comercio con JRP Core.",
};

const whatsappUrl = "https://wa.me/529861133052?text=Hola%20JRP%20Core%2C%20quiero%20ofrecer%20recargas%2C%20pagos%20de%20servicios%20y%20tarjetas%20de%20regalo%20en%20mi%20negocio.";

const commissionUrl = "https://wa.me/529861133052?text=Hola%20JRP%20Core%2C%20quiero%20conocer%20las%20comisiones%20y%20condiciones%20para%20ofrecer%20recargas%20en%20mi%20negocio.";

const catalogGlass =
  "glass-sheen glass-card-edge relative isolate overflow-hidden rounded-xl bg-[#f8fbff]/80 bg-[radial-gradient(ellipse_at_85%_22%,#bdd9facc,transparent_72%)] backdrop-blur-xl before:-z-10 sm:rounded-2xl sm:shadow-[0_5px_14px_-5px_#1837612e,0_20px_36px_-24px_#18376152] dark:bg-[#0b1730]/70 dark:bg-[radial-gradient(ellipse_at_85%_22%,#204a7bcc,transparent_72%)]";

const categories = [
  {
    title: "Recargas de tiempo aire",
    description: "Vende saldo y paquetes para celulares.",
    rate: 5,
    features: ["Saldo y paquetes de datos", "Selecciona compañía, número y monto", "La recarga llega al celular del cliente"],
    brands: ["Telcel", "AT&T", "Movistar", "BAIT"],
    kind: "recargas",
  },
  {
    title: "Pago de servicios",
    description: "Cobra recibos desde el mostrador de tu negocio.",
    rate: 0,
    features: ["Recibos de luz, televisión e internet", "Registra la referencia y el importe", "Confirma el pago desde el sistema"],
    brands: ["CFE", "Sky", "izzi", "Megacable"],
    kind: "servicios",
  },
  {
    title: "Tarjetas de regalo",
    description: "Vende códigos digitales para compras y entretenimiento.",
    rate: 1,
    features: ["Entretenimiento, música y compras", "Elige el monto disponible de cada marca", "Tu cliente recibe un código para canjear"],
    brands: ["YouTube", "Spotify", "Amazon", "Google Play"],
    kind: "regalos",
  },
] as const;

const salesChannels = [
  { title: "App de TAECEL", text: "Haz recargas desde tu celular o tablet.", Icon: Smartphone },
  { title: "Portal web de TAECEL", text: "Atiende desde el navegador de tu computadora.", Icon: Monitor },
  { title: "Punto de venta Vendia", text: "Si ya usas Vendia, cobra recargas desde la misma caja y revísalas en tu corte.", Icon: ShoppingCart },
] as const;

const faqs = [
  {
    q: "¿Necesito un punto de venta para ofrecer recargas?",
    a: "No. Puedes ofrecer recargas, pagos y tarjetas en tu comercio con el alta de JRP Core. Si ya trabajas con Vendia, se cobran desde la misma caja y quedan en el mismo corte.",
  },
  {
    q: "¿Qué necesito para empezar?",
    a: "Un comercio en operación y conexión a internet. Revisamos el equipo que ya tienes y te decimos si hace falta algo más antes de darte de alta.",
  },
  {
    q: "¿Cuánto puedo ganar y cómo me pagan?",
    a: "La ganancia depende del producto: puedes llegar hasta 5% por venta. Al darte de alta te explicamos el esquema de comisiones y cómo se liquidan tus ventas.",
  },
  {
    q: "¿Qué servicios puedo cobrar?",
    a: "Recibos de luz, agua, internet, televisión y telefonía, además de recargas de tiempo aire y tarjetas de regalo. La cobertura depende de las marcas habilitadas para tu comercio.",
  },
];

function ElectricityReceipt() {
  return (
    <div className="w-full overflow-hidden rounded-md border border-white/70 border-t-4 border-t-[#168465] bg-[#fbfcfa] px-3 py-2 text-[10px] leading-tight text-slate-900 shadow-[0_14px_30px_-8px_#020a1d] sm:px-4 sm:py-3 dark:border-[#365651] dark:border-t-emerald-500 dark:bg-[#142c29] dark:text-slate-100">
      <div className="flex flex-wrap items-center justify-between gap-1">
        <div className="flex items-center gap-1.5 text-[#087956] dark:text-emerald-300">
          <span className="text-lg font-black italic tracking-tight">CFE</span>
          <span className="border-l border-emerald-200 pl-1.5 font-semibold">Recibo de luz</span>
        </div>
        <span className="text-[9px] font-medium text-slate-600 dark:text-slate-300">Ejemplo</span>
      </div>
      <div className="mt-2 flex items-start justify-between gap-2 rounded-sm bg-[#eef2f0] p-2 dark:bg-[#203a37]">
        <div>
          <p className="font-semibold">Cliente de ejemplo</p>
          <p className="mt-1 text-slate-600 dark:text-slate-300">Servicio •••• 2481</p>
        </div>
        <div className="shrink-0 text-right">
          <p className="text-[9px] font-semibold text-slate-600 dark:text-slate-300">Total a pagar</p>
          <p className="text-base font-bold tabular-nums">$485.00</p>
        </div>
      </div>
      <div className="mt-2 rounded-sm bg-[#168465] px-2 py-1 font-semibold text-white">Detalle del consumo</div>
      <div className="hidden justify-between gap-2 border-b border-slate-200 px-2 py-1.5 sm:flex dark:border-[#365651]"><span>Energía (kWh)</span><span className="tabular-nums">146 kWh</span></div>
      <div className="mt-2 flex items-center justify-between gap-2">
        <div aria-hidden="true" className="h-4 w-16 bg-[repeating-linear-gradient(90deg,#17241d_0px,#17241d_1px,transparent_1px,transparent_3px,#17241d_3px,#17241d_5px,transparent_5px,transparent_8px)] dark:brightness-[8]" />
        <span className="flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 font-semibold text-emerald-900 dark:bg-[#24483e] dark:text-emerald-200"><Check aria-hidden="true" className="size-3" /> Pagado</span>
      </div>
    </div>
  );
}

function CatalogArtwork({ kind }: { kind: (typeof categories)[number]["kind"] }) {
  return (
    <div aria-hidden="true" className="relative isolate mt-5 flex h-48 items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_50%_80%,#8cbaf033,transparent_70%)] dark:bg-[radial-gradient(ellipse_at_50%_80%,#4194df33,transparent_70%)] sm:h-56 [perspective:500px]">
      {kind === "recargas" && (
        <div className="w-[82%] max-w-[13rem] -rotate-6 rounded-2xl bg-[#14243e] p-1.5 shadow-[0_18px_30px_-10px_#0b173095] [transform:rotateY(13deg)] motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:-rotate-2 motion-safe:group-hover:[transform:rotateY(0deg)]">
          <div className="rounded-xl bg-white dark:bg-[#152842] p-2.5 text-[#0b1730] dark:text-slate-100 sm:p-3">
            <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
              <span className="flex items-center gap-1"><Smartphone className="size-3.5 shrink-0 text-blue-700 dark:text-sky-300" /> Recarga móvil</span>
              <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400">Ejemplo</span>
            </div>
            <ul className="mt-2 grid grid-cols-3 gap-1 text-center text-[10px] font-semibold text-[#183461] dark:text-sky-100">
              <li className="grid min-h-6 place-items-center rounded border border-blue-100 bg-white px-1">
                <span className="relative block aspect-[554/130] w-full max-w-12 overflow-hidden">
                  <Image src="/recargas/telcel.png" alt="Telcel" width={554} height={554} className="absolute top-[-160%] left-0 h-auto w-full" />
                </span>
              </li>
              <li className="grid min-h-6 place-items-center rounded border border-blue-100 dark:border-[#2b466a] bg-white dark:bg-[#152842] px-1">AT&amp;T</li>
              <li className="grid min-h-6 place-items-center rounded border border-blue-100 dark:border-[#2b466a] bg-white dark:bg-[#152842] px-1">Movistar</li>
            </ul>
            <div className="mt-2 flex items-center justify-between gap-2 rounded-lg bg-[#edf5ff] dark:bg-[#182f4c] px-2.5 py-1.5">
              <Image src="/recargas/bait.png" alt="" width={351} height={200} className="h-auto w-12 shrink-0" />
              <span className="text-lg font-bold tabular-nums">$100<span className="ml-0.5 text-[9px] font-medium">MXN</span></span>
            </div>
            <div className="mt-2 flex items-center gap-1.5 rounded-md bg-emerald-50 dark:bg-[#133b33] px-2 py-1.5 text-[11px] font-semibold text-emerald-900 dark:text-emerald-200">
              <Check className="size-3.5 shrink-0" /> Recarga confirmada
            </div>
          </div>
        </div>
      )}
      {kind === "servicios" && (
        <div className="w-[77%] max-w-[15rem] -rotate-3 motion-safe:transition-transform motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:rotate-0">
          <ElectricityReceipt />
        </div>
      )}

      {kind === "regalos" && (
        <div className="relative flex w-full items-center justify-center gap-1 [transform-style:preserve-3d]">
          <div className="z-10 aspect-[735/1103] h-36 shrink-0 overflow-hidden rounded-lg bg-[#20c775] shadow-[0_15px_26px_-8px_#0b173075] [transform:rotateY(15deg)_rotateZ(-10deg)] motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:[transform:translateY(-4px)_rotateY(6deg)_rotateZ(-6deg)] sm:h-44">
            <Image src="/recargas/spotify-referencia.png" alt="" width={735} height={1103} className="block h-full w-full object-cover" />
          </div>
          <div className="relative mt-3 aspect-[390/512] h-36 shrink-0 overflow-hidden rounded-lg bg-[#252527] shadow-[0_15px_26px_-8px_#0b173085] [transform:rotateY(-15deg)_rotateZ(9deg)] motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:[transform:translateY(-3px)_rotateY(-6deg)_rotateZ(5deg)] sm:h-44">
            <Image src="/recargas/amazon-tarjeta-vertical.png" alt="" width={512} height={512} unoptimized className="absolute inset-y-0 left-[-15.64%] h-full w-[131.28%] max-w-none" />
          </div>
        </div>
      )}
    </div>
  );
}

const primaryAction = "glass-cta glass-cta-primary inline-flex min-h-12 items-center justify-between gap-3 rounded-xl pl-4 pr-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 motion-safe:transition-colors";

export default function RecargasPage() {
  return (
    <>
      <SiteNavbar />
      <main className="home-canvas">
        <section className="mx-auto max-w-6xl px-5 pb-12 pt-6 sm:px-8 sm:pt-10">
          <div className="glass-sheen relative isolate grid items-center gap-5 overflow-hidden rounded-3xl bg-[#0b1730]/95 backdrop-blur-xl before:-z-10 before:opacity-40 lg:gap-12 bg-[radial-gradient(ellipse_at_85%_15%,#194b8c,transparent_68%)] px-4 py-8 text-white sm:p-12 lg:grid-cols-[1.12fr_1fr]">
            <div className="pointer-events-none absolute inset-0 -z-10 opacity-80 [mask-image:linear-gradient(110deg,#0003_5%,#000_72%)]">
              <HeroPixelField still />
            </div>
            <div className="contents lg:block">
              <h1 className="title-on-dark text-balance text-[clamp(2.4rem,8vw,4.25rem)] lg:max-w-[16ch] font-bold leading-[1.04] tracking-[-0.045em]">
                <SectionTitleWords
                  text="Ofrece recargas, pagos y"
                  accent="tarjetas de regalo"
                  accentClassName="font-accent font-normal italic tracking-[-0.02em]"
                />
              </h1>
              <p className="mt-5 max-w-md text-base leading-7 text-blue-100">
                Agrega estos servicios a tu comercio con JRP Core. Operamos con TAECEL como proveedor principal.
              </p>
              <div className="responsive-actions order-last flex flex-wrap gap-2 lg:mt-7 lg:gap-3">
                <a href={whatsappUrl} className={`${primaryAction} focus-visible:outline-sky-300`}>Quiero ofrecer recargas <span aria-hidden="true" className="glass-cta-icon grid size-8 shrink-0 place-items-center rounded-lg"><ArrowUpRight className="size-4" /></span></a>
                <a href="#catalogo" className="glass-cta inline-flex min-h-12 items-center justify-between gap-3 rounded-xl pl-4 pr-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-300 motion-safe:transition-colors">
                  Ver catálogo <span aria-hidden="true" className="glass-cta-icon grid size-8 shrink-0 place-items-center rounded-lg"><ArrowDown className="size-4" /></span>
                </a>
              </div>
            </div>
            <ul aria-label="Ejemplos de recargas y tarjetas de regalo" className="mx-auto flex w-full max-w-md items-center justify-center py-6 [perspective:850px] sm:py-10">
              <li className="flex aspect-[735/1103] w-[29%] shrink-0 flex-col overflow-hidden rounded-lg border border-emerald-200/40 bg-[#20c775] p-2 text-[#071912] shadow-[0_18px_28px_-8px_#020a1d] [transform:rotateY(18deg)_rotateZ(-12deg)] motion-safe:transition-transform motion-safe:duration-300 motion-safe:hover:[transform:translateY(-6px)_rotateY(4deg)_rotateZ(-5deg)] sm:p-3">
                <div className="flex items-start justify-between gap-1">
                  <span className="rounded-sm bg-[#071912] px-1 py-0.5 text-[8px] leading-none font-semibold text-white sm:text-[10px]">DIGITAL CODE</span>
                  <span aria-hidden="true" className="mt-0.5 h-1.5 w-5 shrink-0 rounded-full bg-[#f5fff9] sm:h-2 sm:w-6" />
                </div>
                <div className="grid flex-1 content-center justify-items-center gap-1.5">
                  <FaSpotify aria-hidden="true" className="size-9 sm:size-14" />
                  <span className="text-xs font-black tracking-tight sm:text-base">Spotify</span>
                </div>
              </li>
              <li className="relative z-10 -mx-1 flex aspect-[0.77] w-[43%] shrink-0 flex-col overflow-hidden rounded-xl border border-white/30 bg-[#191920] bg-[radial-gradient(ellipse_at_100%_0%,#59272e,transparent_74%)] p-3 text-white shadow-[0_24px_36px_-10px_#020a1d] [transform:translateY(-8px)_rotateX(7deg)] motion-safe:transition-transform motion-safe:duration-300 motion-safe:hover:[transform:translateY(-14px)_rotateX(0deg)] sm:rounded-2xl sm:p-5">
                <div className="flex items-start justify-between gap-1">
                  <span className="rounded-sm bg-[#d62b37] px-1.5 py-1 text-[8px] leading-none font-semibold tracking-wide text-white sm:text-[10px]">DIGITAL CODE</span>
                  <span aria-hidden="true" className="mt-0.5 h-1.5 w-6 shrink-0 rounded-full bg-white/90 sm:h-2 sm:w-8" />
                </div>
                <div className="grid flex-1 content-center justify-items-center gap-1">
                  <FaYoutube aria-hidden="true" className="size-12 text-[#ff4b55] sm:size-[4.5rem]" />
                  <span className="text-base font-black tracking-tight sm:text-2xl">YouTube</span>
                </div>
              </li>
              <li className="flex aspect-[0.82] w-[28%] shrink-0 rotate-12 flex-col justify-between rounded-xl border border-sky-100/50 bg-[#dcebff] p-2.5 text-[#133b72] shadow-lg [transform:rotateY(-18deg)] sm:p-4">
                <Smartphone aria-hidden="true" className="size-6 sm:size-8" />
                <span className="text-xs font-bold italic sm:text-sm">Telcel</span>
              </li>
            </ul>
          </div>
        </section>

        <section id="catalogo" aria-labelledby="recargas-catalogo" className="mx-auto max-w-6xl scroll-mt-24 px-5 pb-16 sm:px-8">
          <h2 id="recargas-catalogo" className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            <SectionTitleWords text="Qué puedes ofrecer" />
          </h2>
          <p className="mt-3 max-w-2xl text-pretty text-[15px] leading-7 text-muted-foreground">
            Compara lo que puedes ofrecer en tu mostrador y las comisiones de las categorías que las generan.
          </p>
          <div className="mt-7 grid gap-4 lg:grid-cols-3">
            {categories.map(({ title, description, brands, features, rate, kind }, index) => (
              <ScrollReveal key={title} delay={index * 0.08} yOffset={22} viewportAmount={0.25}>
                <div className={`${catalogGlass} recargas-catalog-card group flex h-full flex-col p-5 motion-safe:transition-shadow motion-safe:duration-200 hover:shadow-[0_16px_36px_-24px_#18346166] sm:p-6`}>
                  <div className="border-b border-blue-300/35 pb-4 text-[#0b1730] dark:border-sky-300/15 dark:text-white">
                    <h3 className="text-xl font-bold tracking-tight sm:text-2xl">{title}</h3>
                    <p className="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-1 text-sm font-medium text-[#244569] dark:text-blue-100">
                      {rate === 0 ? <span>Sin comisión</span> : (
                        <>
                          {kind === "recargas" && <span>Hasta</span>}
                          <strong className="text-5xl leading-none font-bold tracking-tight text-[#0b3f9e] tabular-nums sm:text-6xl dark:text-sky-200">{rate}%</strong>
                          <span>de comisión</span>
                        </>
                      )}
                    </p>
                  </div>
                  <p className="mt-4 text-sm leading-6 text-muted-foreground">{description}</p>
                  <ul className="mt-4 grid gap-2 text-sm leading-5 text-slate-700 dark:text-slate-300">
                    {features.map((feature) => (
                      <li key={feature} className="flex gap-2">
                        <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-blue-700 dark:text-sky-300" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto"><CatalogArtwork kind={kind} /></div>
                  {kind === "regalos" && <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">Diseños ilustrativos. Consulta precios y disponibilidad.</p>}
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {brands.map((brand) => (
                      <li key={brand} className="rounded-md border border-blue-100 dark:border-[#2b466a] bg-white dark:bg-[#152842] px-2.5 py-1 text-sm font-semibold text-[#183461] dark:text-sky-100">{brand}</li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        <section aria-labelledby="recargas-ganancias" className="mx-auto max-w-6xl px-5 pb-16 sm:px-8">
          <h2 id="recargas-ganancias" className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            <SectionTitleWords text="Cuánto deja y qué puedes cobrar" />
          </h2>
          <div className="mt-7 grid gap-4 lg:grid-cols-2">
            <ScrollReveal yOffset={22} viewportAmount={0.2}>
              <section aria-labelledby="recargas-cobertura" className="flex h-full flex-col items-start rounded-3xl bg-[#0b1730] bg-[radial-gradient(ellipse_at_88%_12%,#204d88,transparent_74%)] p-6 text-white sm:p-8">
                <p aria-hidden="true" className="text-6xl font-bold leading-none tracking-tight text-sky-200 sm:text-7xl">100+</p>
                <h3 id="recargas-cobertura" className="mt-3 text-2xl font-semibold tracking-tight">Más de 100 compañías de telefonía y servicios</h3>
                <p className="mt-3 max-w-md text-sm leading-6 text-blue-100">
                  Ofrece recargas de tiempo aire y cobra recibos de luz, agua, internet y televisión desde tu comercio.
                </p>
                <ul className="mt-4 flex flex-wrap gap-1.5 text-xs font-medium text-sky-100">
                  {["Luz", "Agua", "Internet", "Televisión", "Telefonía"].map((service) => (
                    <li key={service} className="rounded-md border border-white/15 bg-white/5 px-2 py-1">{service}</li>
                  ))}
                </ul>
                <a
                  href="https://taecel.com/portal/blog/vende-recargas-a-celular-y-tiempo-aire"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center gap-1 pt-5 text-xs font-medium text-sky-200/80 underline underline-offset-4 transition-colors hover:text-white"
                >
                  Ver cobertura publicada por TAECEL
                  <ArrowUpRight aria-hidden="true" size={12} />
                </a>
              </section>
            </ScrollReveal>

            <ScrollReveal delay={0.08} yOffset={22} viewportAmount={0.2}>
              <section aria-labelledby="recargas-comisiones" className={`${catalogGlass} flex h-full flex-col items-start p-6 sm:p-8`}>
                <h3 id="recargas-comisiones" className="text-2xl font-semibold tracking-tight text-[#0b1730] dark:text-slate-100">¿Cuánto puedes ganar por venta?</h3>
                <RecargasCalculator categories={categories.filter(({ rate }) => rate > 0).map(({ kind, title, rate }) => ({ kind, title, rate }))} />
                <a href={commissionUrl} className="glass-cta glass-cta-primary inline-flex min-h-12 items-center justify-between gap-3 rounded-xl pl-4 pr-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring motion-safe:transition-colors mt-5">
                  Consultar comisiones <span aria-hidden="true" className="glass-cta-icon grid size-8 shrink-0 place-items-center rounded-lg"><ArrowUpRight className="size-4" /></span>
                </a>
              </section>
            </ScrollReveal>
          </div>
        </section>

        <section aria-labelledby="recargas-faq" className="mx-auto max-w-3xl px-5 pb-16 sm:px-8">
          <h2 id="recargas-faq" className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            <SectionTitleWords text="Lo que más nos preguntan" />
          </h2>
          <div className="mt-8 divide-y divide-border border-y border-border">
            {faqs.map(({ q, a }) => (
              <details key={q} className="group py-1">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-[17px] font-semibold text-foreground [&::-webkit-details-marker]:hidden">
                  {q}
                  <ChevronDown aria-hidden="true" className="size-5 shrink-0 text-muted-foreground transition-transform duration-300 group-open:rotate-180" />
                </summary>
                <p className="pb-5 pr-8 text-[15px] leading-7 text-muted-foreground">{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="recargas-empezar"
          className="relative isolate px-5 py-20 text-center sm:px-8 sm:py-28"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-1/2 -z-10 w-full max-w-5xl -translate-x-1/2 bg-[radial-gradient(ellipse_closest-side_at_50%_46%,#cce2fd_0%,#d4e8ff80_45%,transparent_100%)] dark:bg-[radial-gradient(ellipse_closest-side_at_50%_46%,#16375c_0%,#16375c70_46%,transparent_100%)]"
          />
          <div className="mx-auto flex max-w-4xl flex-col items-center">
            <h2 id="recargas-empezar" className="max-w-3xl text-balance text-[clamp(2.5rem,6vw,4.75rem)] font-bold leading-none tracking-[-0.045em]">
              <SectionTitleWords
                text="Vende recargas"
                accent="desde tu negocio"
                accentClassName="font-accent font-normal italic tracking-[-0.02em]"
              />
            </h2>
            <p className="mt-6 max-w-xl text-pretty text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              Ofrece saldo, cobra recibos y vende tarjetas de regalo desde tu mostrador. Con una conexión a internet, te ayudamos a dar de alta tu comercio.
            </p>
            <div className="responsive-actions mt-8 flex flex-wrap justify-center gap-2 lg:gap-3">
              <a href={whatsappUrl} className={`${primaryAction} focus-visible:outline-ring`}>
                Dar de alta mi comercio
                <span aria-hidden="true" className="glass-cta-icon grid size-8 shrink-0 place-items-center rounded-lg">
                  <FaWhatsapp className="size-4" />
                </span>
              </a>
              <Link href="/vendia" className="glass-cta inline-flex min-h-12 items-center justify-between gap-3 rounded-xl pl-4 pr-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring motion-safe:transition-colors">
                Conoce Vendia
                <span aria-hidden="true" className="glass-cta-icon grid size-8 shrink-0 place-items-center rounded-lg">
                  <ArrowUpRight className="size-4" />
                </span>
              </Link>
            </div>
            <ul className="mt-12 grid w-full gap-5 border-t border-border/70 pt-7 sm:grid-cols-3 sm:gap-8">
              {salesChannels.map(({ title, text, Icon }) => (
                <li key={title} className="flex flex-col items-center gap-2">
                  <Icon aria-hidden="true" className="size-5 text-brand" />
                  <h3 className="text-sm font-semibold text-foreground">{title}</h3>
                  <p className="max-w-xs text-sm leading-6 text-muted-foreground">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
    </>
  );
}
