import { ArrowUpRight, Mail } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { technologies } from "@/components/tech-stack";
import { SectionTitleWords } from "@/components/section-title-words";

const closingTechnologies = [
  { technology: technologies["next.js"], position: "xl:top-[17%] xl:left-[6%]" },
  { technology: technologies.typescript, position: "xl:top-[43%] xl:left-[12%]" },
  { technology: technologies.python, position: "xl:bottom-[15%] xl:left-[5%]" },
  { technology: technologies.react, position: "xl:top-[17%] xl:right-[6%]" },
  { technology: technologies["node.js"], position: "xl:top-[43%] xl:right-[12%]" },
  { technology: technologies.postgresql, position: "xl:bottom-[15%] xl:right-[5%]" },
] as const;

const whatsappUrl =
  "https://wa.me/529861133052?text=Hola%20JRP%20Core%2C%20quiero%20platicar%20sobre%20un%20proyecto%20para%20mi%20negocio.";

/** Closing call to action at the end of the page, right before the footer. */
export function FinalCta() {
  return (
    <section
      id="contacto"
      aria-labelledby="final-cta-title"
      className="relative isolate scroll-mt-20 overflow-hidden px-5 py-24 sm:px-8 sm:py-28 lg:px-10 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_45%,#dcecff_0%,transparent_69%)] dark:bg-[radial-gradient(ellipse_at_50%_43%,#122e52_0%,#0e2038a6_37%,transparent_72%)]"
      />
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <h2
          id="final-cta-title"
          className="text-balance text-[clamp(2.5rem,6vw,4.75rem)] font-bold leading-[1] tracking-[-0.045em] text-[#0b1730] dark:text-white"
        >
          <SectionTitleWords
            text="Construyamos lo que"
            accent="tu negocio necesita"
            accentClassName="font-accent font-normal italic tracking-[-0.02em]"
          />
        </h2>
        <p className="mt-6 max-w-xl text-pretty text-base leading-7 text-slate-600 dark:text-slate-300 sm:text-lg sm:leading-8">
          Cuéntanos qué quieres mejorar. Te ayudamos a definir el primer paso, desde una app para tus clientes hasta un sistema para tu operación.
        </p>
        <div className="responsive-actions mt-7 flex flex-wrap justify-center gap-2 sm:mt-10 sm:gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-cta glass-cta-primary inline-flex min-h-12 items-center justify-between gap-3 rounded-xl pl-4 pr-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring motion-safe:transition-colors"
          >
            <FaWhatsapp aria-hidden="true" className="size-[18px]" />
            Hablemos por WhatsApp
            <span aria-hidden="true" className="glass-cta-icon grid size-8 shrink-0 place-items-center rounded-lg"><ArrowUpRight className="size-4" /></span>
          </a>
          <a
            href="mailto:contacto@jrpstudios.dev"
            className="glass-cta inline-flex min-h-12 items-center justify-between gap-3 rounded-xl pl-4 pr-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring motion-safe:transition-colors"
          >
            <span aria-hidden="true" className="glass-cta-icon grid size-8 shrink-0 place-items-center rounded-lg"><Mail className="size-4" /></span>
            Enviar un correo
          </a>
        </div>
      </div>
      <ul aria-label="Tecnologías de JRP Core" className="mx-auto mt-8 flex w-fit items-center justify-center gap-2 sm:gap-3 xl:pointer-events-none xl:absolute xl:inset-0 xl:mt-0 xl:w-full xl:max-w-[90rem]">
        {closingTechnologies.map(({ technology: { icon: Icon, label }, position }) => (
          <li
            key={label}
            className={`grid size-10 place-items-center rounded-lg border border-blue-200/75 bg-white/65 text-[#0754ce]/80 dark:border-sky-200/20 dark:bg-[#163257]/65 dark:text-sky-200 sm:size-12 xl:absolute xl:size-16 2xl:size-[4.5rem] ${position}`}
            title={label}
          >
            <Icon aria-hidden="true" className="size-5 sm:size-6 xl:size-8 2xl:size-9" />
            <span className="sr-only">{label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
