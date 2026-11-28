import { ArrowDown, Scissors } from "lucide-react";
import { ScrollReveal } from "@/components/product-page-shared";
import { SectionTitleWords } from "@/components/section-title-words";
import { AgendaPreview, CommissionsPreview } from "@/components/barber-feature-previews";
import { BARBER_FEATURES } from "@/lib/product-features";

const capabilities = [
  { feature: BARBER_FEATURES[0], Preview: AgendaPreview, tilt: "-rotate-[3deg]" },
  { feature: BARBER_FEATURES[2], Preview: CommissionsPreview, tilt: "rotate-[3deg]" },
];

export function ProductBarber() {
  return (
    <>
      <section
        id="barber-pos"
        aria-labelledby="barber-title"
        className="relative isolate overflow-hidden px-5 pb-12 pt-14 sm:px-8 sm:pt-20 lg:px-10"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_65%_27rem_at_50%_9rem,#cfe4ff,transparent_75%)] dark:bg-[radial-gradient(ellipse_65%_27rem_at_50%_9rem,#153459,transparent_75%)]"
        />
        <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
          <h1 id="barber-title" className="font-heading text-[clamp(4rem,23vw,13rem)] font-bold leading-[0.98] tracking-[-0.065em]">
            <span className="hero-title-word inline-block">
              <span className="hero-title-gradient product-wordmark inline-block">Barbería</span>
            </span>
          </h1>
          <p className="mt-2 max-w-2xl text-balance font-heading text-[clamp(1.95rem,6vw,3.25rem)] font-semibold leading-[1.1] tracking-[-0.04em]">
            <SectionTitleWords
              text="Gestiona tus citas"
              accent="y comisiones."
              accentClassName="font-accent text-[1.08em] font-normal italic tracking-[-0.02em]"
            />
          </p>
          <p className="mt-5 max-w-lg text-pretty text-base leading-7 text-muted-foreground sm:text-lg">
            Estamos desarrollando un sistema para organizar la agenda por sillón y llevar las comisiones de tu equipo en un solo lugar.
          </p>
          <a
            href="#barber-funciones"
            className="glass-cta glass-cta-compact mt-6 inline-flex min-h-12 sm:mt-8 items-center justify-between gap-4 rounded-xl pl-4 pr-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring motion-safe:transition-colors"
          >
            Ver funciones en desarrollo
            <span aria-hidden="true" className="glass-cta-icon grid size-8 shrink-0 place-items-center rounded-lg">
              <ArrowDown className="size-4" />
            </span>
          </a>
        </div>
      </section>

      <section id="barber-funciones" aria-labelledby="barber-features-title" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        <h2 id="barber-features-title" className="mb-8 text-balance text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.05] tracking-[-0.045em]">
          <SectionTitleWords text="Funciones en desarrollo" />
        </h2>
        <ul className="grid gap-5 sm:grid-cols-2 lg:gap-6">
          {capabilities.map(({ feature, Preview, tilt }) => (
            <li key={feature.title}>
              <ScrollReveal yOffset={20} className="h-full">
                <article className="glass-sheen relative isolate flex h-full flex-col overflow-hidden rounded-3xl bg-[#0b1730]/95 backdrop-blur-xl before:-z-10 before:opacity-30 bg-[radial-gradient(ellipse_at_top_right,#225da5_0%,#122d57_44%,transparent_78%)] p-6 text-white shadow-[0_16px_36px_-24px_#133965a6] sm:p-8 dark:bg-[#0c1b31] dark:bg-[radial-gradient(ellipse_at_top_right,#183f71_0%,#102841_44%,transparent_78%)]">

                  <h3 className="text-balance text-[clamp(1.5rem,2.6vw,2.1rem)] font-bold leading-[1.08] tracking-[-0.04em]">
                    {feature.title}
                  </h3>
                  <p className="mt-3 max-w-md text-[15px] leading-6 text-blue-100">{feature.description}</p>
                  <div className="mt-auto pt-6">
                    <div aria-hidden="true" className={`rounded-lg bg-[#f6faff] p-3 text-sm text-[#183461] sm:p-4 dark:bg-[#142842] dark:text-sky-50 ${tilt}`}>
                      <Preview />
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            </li>
          ))}
        </ul>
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
            Próximamente
          </h2>
          <p className="mx-auto mt-3 max-w-md text-pretty text-[15px] leading-7 text-muted-foreground">
            Barbería sigue en desarrollo. Aquí compartiremos las novedades cuando estén listas.
          </p>
        </ScrollReveal>
      </section>
    </>
  );
}
