import type { Metadata } from "next";
import { ArrowDown, Utensils } from "lucide-react";
import { ProductDevelopmentClosing } from "@/components/product-development-closing";
import { ScrollReveal } from "@/components/product-page-shared";
import { RestaurantKitchenMockup, RestaurantTablesMockup } from "@/components/restaurant-feature-mockups";
import { RestaurantTabletPreview } from "@/components/restaurant-tablet-preview";
import { SectionTitleWords } from "@/components/section-title-words";
import { SiteNavbar } from "@/components/site-navbar";

export const metadata: Metadata = {
  title: "Restaurantes | JRP Core",
  description: "Sistema en desarrollo de JRP Core para gestionar mesas y comandas de cocina.",
};

const featureCard = "min-w-0 rounded-3xl border border-sky-200/15 bg-[#0b1730] bg-[radial-gradient(ellipse_at_top_right,#1c4678_0%,#142d4c_44%,transparent_90%)] p-5 text-white shadow-[0_16px_36px_-24px_#133965a6] sm:p-8";

export default function RestaurantesPage() {
  return (
    <>
      <SiteNavbar />
      <main className="home-canvas">
        <section aria-labelledby="restaurant-title" className="relative isolate overflow-hidden px-5 pt-14 pb-12 sm:px-8 sm:pt-20 lg:px-10">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_65%_27rem_at_50%_9rem,#cfe4ff,transparent_75%)] dark:bg-[radial-gradient(ellipse_65%_27rem_at_50%_9rem,#153459,transparent_75%)]" />
          <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
            <h1 id="restaurant-title" className="font-heading text-[clamp(2.65rem,10vw,8.75rem)] leading-[0.98] font-bold tracking-[-0.065em]">
              <span className="hero-title-word inline-block">
                <span className="hero-title-gradient product-wordmark inline-block">Restaurantes</span>
              </span>
            </h1>
            <p className="mt-5 max-w-lg text-pretty leading-7 text-muted-foreground sm:text-lg">
              Explora cómo el sistema conecta el servicio en mesas con las comandas que llegan a cocina.
            </p>
            <a href="#restaurantes-funciones" className="glass-cta glass-cta-compact mt-6 inline-flex min-h-12 items-center gap-3 rounded-xl py-1 pr-2 pl-4 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
              Ver pantallas
              <span aria-hidden="true" className="glass-cta-icon grid size-8 place-items-center rounded-lg"><ArrowDown className="size-4" /></span>
            </a>
            <ScrollReveal yOffset={22} className="mt-8 w-full max-w-4xl text-left sm:mt-12 motion-reduce:opacity-100! motion-reduce:transform-none!">
              <RestaurantTabletPreview />
            </ScrollReveal>
          </div>
        </section>

        <section id="restaurantes-funciones" aria-labelledby="restaurant-features-title" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-10 sm:px-8 sm:py-14 lg:px-10">
          <h2 id="restaurant-features-title" className="mb-8 text-balance text-[clamp(2rem,4vw,3rem)] leading-[1.05] font-bold tracking-[-0.045em]">
            <SectionTitleWords text="Pantallas del sistema" />
          </h2>
          <div className="grid gap-5 sm:gap-6 md:grid-cols-2">
            <article className={featureCard}>
              <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">Control de mesas</h3>
              <p className="mt-3 mb-5 text-blue-100">Consulta qué mesas están disponibles y cuáles tienen una cuenta por cobrar.</p>
              <RestaurantTablesMockup />
            </article>
            <article className={featureCard}>
              <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">Cocina</h3>
              <p className="mt-3 mb-5 text-blue-100">Revisa los platillos y las notas de cada comanda y marca el pedido cuando esté listo.</p>
              <RestaurantKitchenMockup />
            </article>
          </div>
        </section>
        <ProductDevelopmentClosing
          id="restaurantes-desarrollo"
          title="En desarrollo"
          description="Ya puedes ver las primeras pantallas. Compartiremos aquí las novedades del sistema conforme estén listas."
          icon={<Utensils className="size-4" />}
        />
      </main>
    </>
  );
}
