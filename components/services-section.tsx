import { ArrowUpRight } from "lucide-react";
import { SectionTitleWords } from "@/components/section-title-words";
import { ScrollReveal } from "@/components/product-page-shared";
import { ServiceCrmPreview } from "@/components/service-crm-preview";
import { ServiceConsolePreview } from "@/components/service-console-preview";
import { ServiceDesktopPreview } from "@/components/service-desktop-preview";
import { ServiceAutomationPreview } from "@/components/service-automation-preview";

const services = [
  {
    label: "Páginas web",
    title: "Haz que más personas conozcan tu negocio",
    description: "Presenta tus servicios, productos y proyectos en una landing hecha para que te encuentren y sepan qué ofreces.",
    visual: "web",
    action: "Cotizar sitio web",
  },
  {
    label: "Software a la medida",
    title: "El sistema que tu operación necesita",
    description: "No es un programa cerrado: diseñamos el software de escritorio a la medida de tus procesos, con los módulos, permisos y reportes que tú definas.",
    visual: "pos",
    action: "Cotizar un sistema",
  },
  {
    label: "Automatización",
    title: "Menos tareas manuales, más tiempo para tu negocio",
    description: "Automatizar es conectar las herramientas que ya usas para que lo repetitivo se haga solo: los datos se mueven entre sistemas, las tareas se ejecutan sin intervención y tu equipo recibe avisos cuando algo requiere atención.",
    visual: "automation",
    action: "Cotizar automatización",
  },
  {
    label: "CRM y sistemas de gestión",
    title: "Organiza tu operación y mide el avance",
    description: "Reúne contactos, ventas, tareas y reportes en un sistema de gestión a la medida. Asigna responsables, da seguimiento a tus procesos y consulta el avance de tu equipo.",
    visual: "crm",
    action: "Cotizar un CRM o sistema de gestión",
  },
] as const;

const previews = { web: ServiceConsolePreview, pos: ServiceDesktopPreview, automation: ServiceAutomationPreview, crm: ServiceCrmPreview };

const stages = {
  web: "bg-[radial-gradient(ellipse_at_78%_32%,#bdd9facc,transparent_66%)] dark:bg-[#12294a]/70 dark:bg-[radial-gradient(ellipse_at_95%_8%,#204a7bcc,transparent_68%)]",
  pos: "bg-[radial-gradient(ellipse_at_52%_74%,#bad4f4cc,transparent_72%)] dark:bg-[#0b1730]/70 dark:bg-[radial-gradient(ellipse_at_52%_110%,#245789cc,transparent_79%)]",
  automation: "bg-[radial-gradient(ellipse_at_32%_44%,#c2ddf7cc,transparent_70%)] dark:bg-[#0b1730]/70 dark:bg-[radial-gradient(ellipse_at_32%_44%,#204a7bcc,transparent_70%)]",
  crm: "bg-[radial-gradient(ellipse_at_66%_46%,#c8def8cc,transparent_70%)] dark:bg-[#0b1730]/70 dark:bg-[radial-gradient(ellipse_at_66%_46%,#243f63cc,transparent_70%)]",
};

function ServiceFeature({ service, reverse }: { service: (typeof services)[number]; reverse: boolean }) {
  const type = service.visual;
  const centered = type === "web";
  const Preview = previews[type];
  const contactUrl = `https://wa.me/529861133052?text=${encodeURIComponent(`Hola JRP Core, me interesa cotizar: ${service.label}.`)}`;

  return (
    <article aria-labelledby={`servicio-${type}`} className="grid items-center gap-6 py-8 sm:gap-8 sm:py-10 md:grid-cols-12 lg:gap-12">
      <div className={`contents md:block md:min-w-0 md:col-span-5 ${centered ? "text-center" : ""} ${reverse ? "md:order-last" : ""}`}>
        <div className="min-w-0">
          <h3 id={`servicio-${type}`} className="text-balance font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-strong">
            {service.label}
          </h3>
          <p className={`mt-3 max-w-[18ch] text-balance font-heading text-[clamp(1.8rem,3.4vw,3rem)] leading-[1.06] font-bold tracking-[-0.043em] text-foreground ${centered ? "mx-auto" : ""}`}>{service.title}</p>
          <p className={`mt-3 max-w-sm text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7 ${centered ? "mx-auto" : ""}`}>{service.description}</p>
        </div>
        <div className={`responsive-actions order-last flex flex-wrap items-center gap-2 md:mt-5 ${centered ? "justify-center" : "max-md:justify-center"}`}>
          <a
            href={contactUrl}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-[linear-gradient(180deg,#ffffff_0%,#e8f1fd_100%)] pl-5 pr-2 text-sm font-semibold text-[#071225] shadow-[inset_0_1px_0_#fff,0_12px_26px_-18px_rgba(11,63,158,0.6)] ring-1 ring-[#0b3f9e]/12 motion-safe:transition-[transform,box-shadow,background-color] motion-safe:duration-200 hover:-translate-y-0.5 hover:bg-[linear-gradient(180deg,#ffffff_0%,#dbe9fd_100%)] hover:shadow-[inset_0_1px_0_#fff,0_16px_30px_-18px_rgba(11,63,158,0.7)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            {service.action}
            <span
              aria-hidden="true"
              className="grid size-9 shrink-0 place-items-center rounded-full bg-[linear-gradient(180deg,#3b8dff_0%,#0b52c8_100%)] text-white shadow-[inset_0_1px_0_#ffffff66,0_6px_14px_-8px_#061a3a]"
            >
              <ArrowUpRight className="size-4" />
            </span>
          </a>
        </div>
      </div>
      <div className={`glass-sheen @container relative flex min-w-0 items-center overflow-hidden rounded-xl bg-[#f8fbff]/80 px-4 py-4 backdrop-blur-xl sm:rounded-2xl sm:shadow-[0_5px_14px_-5px_rgba(24,55,97,0.18),0_20px_36px_-24px_rgba(24,55,97,0.32)] sm:px-8 sm:py-8 md:col-span-7 lg:min-h-[17rem] dark:sm:shadow-[0_22px_50px_-40px_rgba(0,0,0,0.85)] ${stages[type]}`}>
        <div className={`relative mx-auto w-full max-w-[33rem] ${type === "pos" || type === "crm" ? "max-sm:[zoom:0.78]" : ""}`} aria-hidden="true"><Preview /></div>
      </div>
    </article>
  );
}


export function ServicesSection() {
  return (
    <section id="sistemas" aria-labelledby="services-title" className="scroll-mt-20 overflow-x-clip bg-[#e9f2fc] px-5 pt-9 pb-16 sm:px-8 sm:pt-12 sm:pb-20 lg:px-10 dark:bg-[#0b1a30]">
      <div className="mx-auto max-w-6xl">
        <h2 id="services-title" className="mb-7 max-w-3xl text-balance text-[clamp(2.2rem,5vw,3.8rem)] leading-[1.04] font-bold tracking-[-0.045em] text-foreground sm:mb-9">
          <SectionTitleWords text="¿Qué quieres mejorar en tu negocio?" />
        </h2>
        <div className="space-y-1">
          {services.map((service, index) => {
            const reverse = index % 2 === 1;

            return (
              <ScrollReveal
                key={service.visual}
                xOffset={reverse ? 38 : -38}
                yOffset={12}
                duration={0.58}
                viewportAmount={0.2}
                className="motion-reduce:transform-none! motion-reduce:opacity-100!"
              >
                <ServiceFeature service={service} reverse={reverse} />
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
