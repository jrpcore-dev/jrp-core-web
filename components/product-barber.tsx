import { ArrowDown, Scissors } from "lucide-react";
import { Bitter } from "next/font/google";
import { FilumAppointmentsMotion } from "@/components/filum-appointments-motion";
import { FilumHeroTablet } from "@/components/filum-hero-tablet";
import { FilumClientsMotion, FilumLoyaltyMotion } from "@/components/filum-clients-motion";
import { FilumPayoutsMotion, FilumReportsMotion } from "@/components/filum-operations-motion";
import { FilumScreen } from "@/components/filum-screen";
import { ScrollReveal } from "@/components/product-page-shared";
import { SectionTitleWords } from "@/components/section-title-words";
import turnosClaro from "@/public/filum/turnos-claro.png";
import turnosOscuro from "@/public/filum/turnos.png";

const bitter = Bitter({ subsets: ["latin"], variable: "--font-filum-bitter" });

const screenCard = "min-w-0 overflow-hidden rounded-3xl border border-sky-200/15 bg-[#0b1730] bg-[radial-gradient(ellipse_at_top_right,#1c4678_0%,#142d4c_44%,transparent_90%)] p-5 text-white shadow-[0_16px_36px_-24px_#133965a6] sm:p-8";
const compactCard = `${screenCard} flex flex-col sm:p-5!`;

export function ProductBarber() {
  return (
    <>
      <section
        id="barber-pos"
        aria-labelledby="barber-title"
        className={`${bitter.variable} relative isolate overflow-hidden px-5 pb-12 pt-14 sm:px-8 sm:pt-20 lg:px-10`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_65%_27rem_at_50%_9rem,#cfe4ff,transparent_75%)] dark:bg-[radial-gradient(ellipse_65%_27rem_at_50%_9rem,#153459,transparent_75%)]"
        />
        <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
          <h1 id="barber-title" className="font-heading text-[clamp(4rem,23vw,13rem)] font-bold leading-[0.98] tracking-[-0.065em]">
            <span className="hero-title-word inline-block">
              <span className="hero-title-gradient product-wordmark inline-block">Filum</span>
            </span>
          </h1>
          <h2 className="mt-4 font-heading text-[clamp(2.5rem,8vw,5.5rem)] leading-none font-bold tracking-[-0.05em] text-brand">Barbería</h2>
          <p className="mt-2 max-w-2xl text-balance font-heading text-[clamp(1.95rem,6vw,3.25rem)] font-semibold leading-[1.1] tracking-[-0.04em]">
            <SectionTitleWords
              text="Gestiona tus citas"
              accent="y comisiones."
              accentClassName="font-accent text-[1.08em] font-normal italic tracking-[-0.02em]"
            />
          </p>
          <p className="mt-5 max-w-lg text-pretty text-base leading-7 text-muted-foreground sm:text-lg">
            Filum ya va tomando forma. Explora la agenda por barbero, las recompensas para tus clientes y el control de las comisiones de tu equipo.
          </p>
          <a
            href="#barber-funciones"
            className="glass-cta glass-cta-compact mt-6 inline-flex min-h-12 sm:mt-8 items-center justify-between gap-4 rounded-xl pl-4 pr-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring motion-safe:transition-colors"
          >
            Ver pantallas de Filum
            <span aria-hidden="true" className="glass-cta-icon grid size-8 shrink-0 place-items-center rounded-lg">
              <ArrowDown className="size-4" />
            </span>
          </a>
          <FilumHeroTablet />
        </div>
      </section>

      <section id="barber-funciones" aria-labelledby="barber-features-title" className={`${bitter.variable} mx-auto max-w-6xl scroll-mt-24 px-5 py-12 sm:px-8 sm:py-16 lg:px-10`}>
        <h2 id="barber-features-title" className="mb-8 text-balance text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.05] tracking-[-0.045em]">
          <SectionTitleWords text="Pantallas de Filum" />
        </h2>
        <div className="grid gap-5 sm:gap-6 md:grid-cols-2">
          <article className={`${screenCard} grid items-center gap-6 md:col-span-2 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)]`}>
            <div>
              <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">Gestión de citas</h3>
              <p className="mt-3 max-w-md text-blue-100">Revisa las citas en lista o calendario y consulta la agenda de cada barbero en turno.</p>
            </div>
            <FilumAppointmentsMotion />
          </article>
          <article className={screenCard}>
            <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">Gestión de clientes</h3>
            <p className="mb-6 mt-3 max-w-lg text-blue-100">Busca a tus clientes por nombre, teléfono o correo y abre su ficha para consultar sus datos.</p>
            <FilumClientsMotion />
          </article>
          <article className={screenCard}>
            <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">Fidelidad y recompensas</h3>
            <p className="mb-6 mt-3 max-w-lg text-blue-100">Consulta los sellos acumulados y cuánto le falta a cada cliente para obtener su descuento.</p>
            <FilumLoyaltyMotion />
          </article>
          <div className="grid gap-5 sm:gap-6 md:col-span-2 md:grid-cols-3">
            <article className={compactCard}>
              <h3 className="text-xl font-bold tracking-tight">Lleva el control de tu barbería</h3>
              <p className="mb-4 mt-2 text-sm text-blue-100">Consulta cortes, ingresos y los servicios más vendidos.</p>
              <div className="mt-auto"><FilumReportsMotion /></div>
            </article>
            <article className={compactCard}>
              <h3 className="text-xl font-bold tracking-tight">Pagos y comisiones</h3>
              <p className="mb-4 mt-2 text-sm text-blue-100">Revisa las comisiones del equipo y cuánto queda por pagar a cada barbero.</p>
              <div className="mt-auto"><FilumPayoutsMotion /></div>
            </article>
            <article className={compactCard}>
              <h3 className="text-xl font-bold tracking-tight">Pantalla de turnos</h3>
              <p className="mb-4 mt-2 text-sm text-blue-100">Muestra en recepción las sillas disponibles y los próximos turnos.</p>
              <div className="mt-auto">
                <FilumScreen
                  lightImage={turnosClaro}
                  darkImage={turnosOscuro}
                  alt="Pantalla de turnos de Filum con dos sillas disponibles y la lista de próximos turnos"
                />
              </div>
            </article>
          </div>
        </div>
      </section>

      <section aria-labelledby="barber-soon-title" className="relative isolate px-5 pb-20 pt-12 text-center sm:px-8 sm:pb-28 sm:pt-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/2 -z-10 w-full max-w-5xl -translate-x-1/2 bg-[radial-gradient(ellipse_closest-side_at_50%_46%,#cce2fd_0%,#d4e8ff80_45%,transparent_100%)] dark:bg-[radial-gradient(ellipse_closest-side_at_50%_46%,#16375c_0%,#16375c70_46%,transparent_100%)]"
        />
        <ScrollReveal yOffset={18} className="mx-auto max-w-5xl">
          <div aria-hidden="true" className="relative mx-auto mb-7 h-14 w-28">
            <span className="absolute bottom-0 left-3 h-9 w-1.5 -rotate-12 rounded-full bg-[#6b97c7] dark:bg-[#4776a5]" />
            <span className="absolute bottom-0 right-3 h-9 w-1.5 rotate-12 rounded-full bg-[#6b97c7] dark:bg-[#4776a5]" />
            <span className="barber-construction-stripes absolute inset-x-0 top-2 grid h-8 place-items-center rounded-md shadow-[0_6px_14px_-8px_#174581]">
              <Scissors className="size-6 rounded-full bg-[#f2f8ff] p-1 text-[#1757a5]" />
            </span>
          </div>
          <h2 id="barber-soon-title" className="inline-block bg-linear-to-br from-[#0754ce] to-[#086c9f] bg-clip-text px-[0.06em] pb-[0.08em] text-[clamp(2.25rem,7.8vw,5.25rem)] font-bold leading-[1.07] tracking-[-0.055em] text-transparent dark:from-[#91c9ff] dark:to-[#5bdaf6]">
            Filum sigue avanzando
          </h2>
          <p className="mx-auto mt-3 max-w-md text-pretty text-[15px] leading-7 text-muted-foreground">
            Ya puedes conocer las primeras pantallas. Compartiremos las novedades de Filum aquí conforme estén listas.
          </p>
        </ScrollReveal>
      </section>
    </>
  );
}
