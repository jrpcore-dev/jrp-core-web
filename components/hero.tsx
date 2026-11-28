import { ArrowUpRight, Mail } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { HeroPixelField } from "@/components/hero-pixel-field";
import { HeroTitle } from "@/components/hero-title";

const whatsappHref =
  "https://wa.me/529861133052?text=Hola%20JRP%20Core%2C%20me%20interesa%20conocer%20m%C3%A1s%20sobre%20sus%20productos%20y%20servicios.";


export function Hero() {
  return (
    <section
      id="soluciones"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[calc(100svh_-_4rem)] scroll-mt-28 lg:min-h-[calc(100svh_-_4.5rem)] items-center overflow-hidden bg-[#050b16] px-5 pt-14 pb-12 text-white sm:px-8 sm:pt-16 lg:px-10 lg:pt-20 lg:pb-16"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_60%_at_50%_35%,#0b1d38_0%,#050b16_58%,#02060d_100%)]" />


        <div className="hero-glow absolute -left-[8%] top-1/2 h-[30rem] w-[36%] rounded-full bg-[radial-gradient(closest-side,#0063fd38,transparent_72%)]" />
        <div className="hero-glow absolute -right-[8%] top-1/2 h-[30rem] w-[36%] rounded-full bg-[radial-gradient(closest-side,#00c6fd30,transparent_72%)] [animation-delay:-14s]" />

        <HeroPixelField />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_52%_50%_at_49%_48%,#050b16de,transparent_96%)]" />
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#050b16] to-transparent" />
      </div>

      <div className="mx-auto flex w-full max-w-6xl flex-col items-center text-center">
        <div className="w-full lg:[container-type:inline-size] lg:[--hero-lead-size:8.5cqw] lg:[--hero-tail-size:calc(var(--hero-lead-size)*0.84)]">
          <HeroTitle />
        </div>

        <p className="mt-6 max-w-2xl text-pretty text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
          Desde páginas web hasta sistemas de ventas, inventario y clientes: creamos las
          herramientas que ordenan tu operación y te ayudan a vender más.
        </p>

        <div className="mt-9 grid w-full max-w-xs grid-cols-2 gap-2 sm:flex sm:w-auto sm:max-w-none sm:items-center sm:gap-3">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="hero-primary group inline-flex min-h-12 items-center justify-center gap-2 rounded-full sm:gap-3 bg-[linear-gradient(180deg,#ffffff_0%,#e6effc_100%)] pl-1.5 pr-2 text-sm sm:pl-2 sm:pr-5 font-semibold text-[#071225] shadow-[inset_0_1px_0_#fff,0_16px_34px_-20px_rgba(0,0,0,0.95),0_0_46px_-18px_rgba(59,141,255,0.85)] ring-1 ring-white/25 motion-safe:transition-[transform,box-shadow,background-color] motion-safe:duration-200 hover:-translate-y-0.5 hover:bg-[linear-gradient(180deg,#ffffff_0%,#dbe9fd_100%)] hover:shadow-[inset_0_1px_0_#fff,0_20px_38px_-20px_rgba(0,0,0,0.95),0_0_60px_-14px_rgba(59,141,255,1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/70"
          >
            <span
              aria-hidden="true"
              className="hero-primary-icon grid size-8 shrink-0 place-items-center sm:size-9 rounded-full bg-[linear-gradient(180deg,#3b8dff_0%,#0b52c8_100%)] text-white shadow-[inset_0_1px_0_#ffffff66,0_6px_14px_-8px_#061a3a]"
            >
              <FaWhatsapp className="size-[17px]" />
            </span>
            <span className="sm:hidden">WhatsApp</span><span className="hidden sm:inline">Hablemos de tu proyecto</span>
            <ArrowUpRight
              aria-hidden="true"
              className="hidden size-4 shrink-0 opacity-45 sm:block motion-safe:transition-[transform,opacity] motion-safe:duration-200 group-hover:opacity-80 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
            />
          </a>
          <a
            href="mailto:contacto@jrpstudios.dev"
            className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full sm:gap-3 border border-white/12 bg-[linear-gradient(180deg,rgba(255,255,255,0.09)_0%,rgba(255,255,255,0.03)_100%)] pl-1.5 pr-2 text-sm sm:pl-2 sm:pr-5 font-semibold text-slate-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-md motion-safe:transition-colors motion-safe:duration-200 hover:border-white/25 hover:bg-[linear-gradient(180deg,rgba(255,255,255,0.14)_0%,rgba(255,255,255,0.06)_100%)] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/40"
          >
            <span
              aria-hidden="true"
              className="grid size-8 shrink-0 place-items-center sm:size-9 rounded-full border border-white/10 bg-white/[0.06] text-sky-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
            >
              <Mail className="size-4" />
            </span>
            <span className="sm:hidden">Correo</span><span className="hidden sm:inline">Escríbenos por correo</span>
          </a>
        </div>

        <p className="mt-4 text-xs text-slate-500">Respuesta en menos de 24 h · Sin compromiso</p>
      </div>
    </section>
  );
}
