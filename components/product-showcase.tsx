"use client";

import {
  ArrowRight,
  Check,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { FilumAppointmentsMotion } from "@/components/filum-appointments-motion";
import { HeroPixelField } from "@/components/hero-pixel-field";
import { RestaurantTabletPreview } from "@/components/restaurant-tablet-preview";
import { SectionTitleWords } from "@/components/section-title-words";
import { VendiaTerminal } from "@/components/vendia-terminal";

const products = [
  {
    id: "vendia",
    name: "Vendia",
    category: "Punto de venta para comercios",
    status: "Disponible",
    caption: null,
    claim: "Cobra, controla tu inventario y cierra caja en un mismo lugar.",
    benefits: [
      "Cortes por cajero, sin cuadres a mano",
      "Recargas y pago de servicios desde la caja",
      "Stock y ventas desde la app móvil Android",
      "Funciona con tu lector, impresora y báscula",
    ],
    prompt: "Hola JRP Core, quiero agendar una demo de Vendia para mi negocio.",
    cta: "Agendar una demo",
    secondary: "Ver Vendia",
  },
  {
    id: "barberia",
    name: "Barbería",
    category: "CRM para barberías",
    status: "Próximamente",
    caption: "Vista previa · Filum",
    claim: "Agenda, clientes y comisiones sin hojas de cálculo.",
    benefits: [
      "Agenda por estación y por barbero",
      "Comisiones calculadas solas",
      "Historial de cada cliente",
    ],
    prompt: "Hola JRP Core, quiero que me avisen cuando esté disponible el CRM para barberías.",
    cta: "Avísame cuando salga",
    secondary: "Ver avance",
  },
  {
    id: "restaurantes",
    name: "Restaurantes",
    category: "Gestión para restaurantes",
    status: "En desarrollo",
    caption: "Vista previa · tablet",
    claim: "Organiza el servicio desde el salón hasta la cocina.",
    benefits: [
      "Control de mesas y pedidos",
      "Comandas para el equipo de cocina",
      "Seguimiento de cada pedido",
    ],
    prompt: "Hola JRP Core, quiero recibir novedades del sistema para restaurantes.",
    cta: "Avísame cuando salga",
    secondary: "Ver avance",
  },
] as const;

function ReceiptPrinter({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 140 120" className={className} aria-hidden="true">
      <ellipse cx="70" cy="107" rx="50" ry="6" className="fill-slate-900/10" />
      <path d="M50 10h40v34H50z" className="fill-white stroke-slate-300" strokeWidth="2" />
      <path d="M58 20h24M58 26h16M58 32h20" className="stroke-slate-300" strokeWidth="2" strokeLinecap="round" />
      <rect x="30" y="44" width="80" height="50" rx="8" className="fill-slate-200 stroke-slate-300" strokeWidth="2" />
      <rect x="42" y="50" width="56" height="6" rx="3" className="fill-slate-400/70" />
      <rect x="42" y="64" width="34" height="18" rx="3" className="fill-white stroke-slate-300" strokeWidth="1.5" />
      <path d="M48 70h14M48 75h9" className="stroke-slate-300" strokeWidth="2" strokeLinecap="round" />
      <circle cx="95" cy="71" r="3" className="fill-slate-400" />
      <circle cx="95" cy="81" r="3" className="fill-slate-300" />
      <rect x="38" y="92" width="10" height="4" rx="2" className="fill-slate-400/60" />
      <rect x="92" y="92" width="10" height="4" rx="2" className="fill-slate-400/60" />
    </svg>
  );
}

function BarcodeScanner({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 130" className={className} aria-hidden="true">
      <ellipse cx="60" cy="120" rx="30" ry="5" className="fill-slate-900/10" />
      <path d="M42 112h36l-5-12H47z" className="fill-slate-300" />
      <path d="M60 60 50 104h20L70 60z" className="fill-slate-400" />
      <rect x="36" y="24" width="48" height="40" rx="12" className="fill-slate-200 stroke-slate-300" strokeWidth="2" />
      <rect x="44" y="34" width="32" height="10" rx="5" className="fill-slate-700" />
      <path d="M76 39l26-4v8z" className="fill-rose-500/15" />
      <path d="M77 39h25" className="stroke-rose-500/80" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function VendiaLaptopDemo() {
  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-[17rem] sm:max-w-[40rem]">
      <BarcodeScanner className="absolute -right-8 bottom-8 z-0 hidden w-24 -scale-x-100 sm:block" />
      <ReceiptPrinter className="absolute -left-7 bottom-0 z-20 hidden w-32 sm:block" />
      <div className="relative z-10 mx-auto w-full max-w-[34rem]">
        <div className="rounded-t-[1rem] border-[5px] border-b-0 border-slate-800 bg-slate-800 p-1.5 shadow-[0_24px_52px_-26px_oklch(0.17_0.04_258/0.5)] sm:rounded-t-[1.35rem] sm:border-[7px] sm:p-2">
          <div className="aspect-[16/9] overflow-hidden rounded-sm bg-white sm:rounded-md">
            <VendiaTerminal />
          </div>
        </div>
        <div className="relative mx-auto h-2.5 w-[108%] -translate-x-[3.7%] rounded-b-[45%] bg-gradient-to-b from-slate-300 via-slate-400 to-slate-500 shadow-[0_14px_24px_-16px_oklch(0.17_0.04_258/0.6)] sm:h-3">
          <span className="absolute left-1/2 top-0 h-1 w-[22%] -translate-x-1/2 rounded-b-md bg-slate-500/60" />
        </div>
      </div>
    </div>
  );
}

const whatsappHref = (prompt: string) =>
  `https://wa.me/529861133052?text=${encodeURIComponent(prompt)}`;

export function ProductShowcase() {
  const shouldReduceMotion = useReducedMotion() === true;

  return (
    <section
      id="productos"
      aria-labelledby="products-title"
      className="relative isolate overflow-hidden px-4 py-12 sm:px-8 sm:py-24 lg:px-10 lg:py-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_50%_35%_at_50%_30%,color-mix(in_oklab,var(--brand)_7%,transparent),transparent_70%)]" />
      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="mb-6 sm:mb-14">
          <p className="flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-brand">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-brand" />
            Productos JRP Core
          </p>
          <h2 id="products-title" className="mt-3 max-w-5xl text-balance sm:mt-5 text-[clamp(2.5rem,6vw,4.6rem)] leading-[0.98] font-semibold tracking-[-0.055em] text-foreground">
            <SectionTitleWords text="Soluciones propias para operaciones distintas." />
          </h2>
        </div>

        <div className="grid gap-4 sm:gap-8 lg:grid-cols-2">
          {products.map(({ id, name, category, status, caption, claim, benefits, prompt, cta, secondary }, index) => {
            const isVendia = id === "vendia";

            return (
              <motion.article
                key={id}
                aria-labelledby={`producto-${id}`}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.55, delay: shouldReduceMotion ? 0 : index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className={`relative grid min-w-0 gap-4 rounded-2xl px-4 pt-10 pb-5 sm:gap-8 sm:rounded-3xl sm:px-8 sm:pt-16 sm:pb-10 ${isVendia ? "isolate overflow-hidden bg-[#0b1d38] bg-[radial-gradient(ellipse_at_90%_12%,#1b4370,transparent_65%)] text-white lg:col-span-2 lg:min-h-[30rem] lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-10 lg:pb-12 dark:bg-[#0b1730] dark:bg-[radial-gradient(ellipse_at_90%_12%,#183858,transparent_65%)]" : "grid-rows-[auto_1fr_auto] border border-border bg-background/40"}`}
              >
                {isVendia && (
                  <div className="pointer-events-none absolute inset-0 -z-10 opacity-80 [mask-image:linear-gradient(110deg,#0003_5%,#000_72%)]">
                    <HeroPixelField still />
                  </div>
                )}
                <span className={`absolute top-3 right-4 z-20 inline-flex flex-row-reverse items-center gap-1.5 text-xs sm:gap-2 sm:text-sm font-semibold sm:top-6 sm:right-8 lg:right-10 ${isVendia ? "text-emerald-200" : "text-brand-strong"}`}>
                  {isVendia ? (
                    <span aria-hidden="true" className="relative grid size-3 place-items-center">
                      {!shouldReduceMotion && (
                        <motion.span
                          className="absolute size-2 rounded-full border border-emerald-300"
                          initial={{ opacity: 0, scale: 0.9 }}
                          whileInView={{ opacity: [0, 0.85, 0], scale: [0.9, 1.4, 2.4] }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, repeat: 1 }}
                        />
                      )}
                      <span className="size-2 rounded-full bg-emerald-300" />
                    </span>
                  ) : (
                    <span aria-hidden="true" className="flex h-3 items-center gap-0.5">
                      {[0, 1, 2].map((step) => (
                        <motion.span
                          key={step}
                          className="h-2 w-0.5 rounded-full bg-current"
                          initial={shouldReduceMotion ? false : { opacity: 0.3, scaleY: 0.45 }}
                          whileInView={{ opacity: 1, scaleY: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: shouldReduceMotion ? 0 : 0.28, delay: shouldReduceMotion ? 0 : step * 0.15 }}
                        />
                      ))}
                    </span>
                  )}
                  {status}
                </span>
                <div className={`contents ${isVendia ? "lg:col-span-5 lg:block lg:min-w-0" : ""}`}>
                  <div className="min-w-0">
                    <p className={`flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em] ${isVendia ? "text-blue-100" : "text-muted-foreground"}`}>
                      <span aria-hidden="true" className="tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                      <span aria-hidden="true" className={`h-px w-6 ${isVendia ? "bg-sky-200/45" : "bg-border"}`} />
                      <span>{category}</span>
                    </p>

                    <div className="mt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 sm:mt-4 lg:justify-start">
                      <h3 id={`producto-${id}`} className={`text-[clamp(2.45rem,5vw,4.2rem)] leading-none font-bold tracking-[-0.05em] ${isVendia ? "text-white" : "text-foreground"}`}>
                        {name}
                      </h3>
                    </div>

                    <p className={`mt-2 max-w-md text-pretty sm:mt-4 text-[clamp(1.2rem,2.4vw,1.65rem)] leading-[1.22] font-semibold tracking-tight ${isVendia ? "text-white" : "text-foreground/90"}`}>{claim}</p>

                    <ul className="mt-3 grid gap-1 sm:mt-5 sm:gap-2.5">
                      {benefits.map((benefit) => (
                        <li key={benefit} className={`flex items-start gap-2 text-sm leading-5 sm:leading-6 ${isVendia ? "text-blue-100" : "text-muted-foreground"}`}>
                          <Check aria-hidden="true" className={`mt-1 size-3.5 shrink-0 ${isVendia ? "text-sky-200" : "text-brand"}`} strokeWidth={2.6} />
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className={`responsive-actions order-last grid gap-2 sm:flex sm:flex-wrap sm:items-center ${secondary ? "grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]" : ""} ${isVendia ? "sm:max-lg:gap-3 lg:mt-7 lg:gap-x-6" : ""}`}>
                    <a
                      href={whatsappHref(prompt)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`glass-cta glass-cta-primary inline-flex min-h-12 items-center justify-between gap-3 rounded-xl pl-4 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring motion-safe:transition-colors pr-2`}
                    >
                      <span className="min-w-0">{cta}</span>
                      <span aria-hidden="true" className="glass-cta-icon grid size-8 shrink-0 place-items-center rounded-lg"><ArrowRight className="size-4" /></span>
                    </a>
                    {secondary && <Link
                      href={`/${id}`}
                      className={`glass-cta inline-flex min-h-12 items-center justify-between gap-3 rounded-xl pl-4 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring motion-safe:transition-colors pr-2`}
                    >
                      <span className="min-w-0">{secondary}</span>
                      <span aria-hidden="true" className="glass-cta-icon grid size-8 shrink-0 place-items-center rounded-lg"><ArrowRight className="size-4" /></span>
                    </Link>}
                  </div>
                </div>

                <div className={`min-w-0 ${isVendia ? "lg:col-span-7" : "self-center"}`}>
                  <figure className="min-w-0">
                    {caption && (
                      <figcaption className={`mb-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] ${isVendia ? "text-blue-100" : "text-muted-foreground"}`}>
                        <span aria-hidden="true" className={`size-1.5 rounded-full ${isVendia ? "bg-sky-300" : "bg-brand/60"}`} />
                        {caption}
                      </figcaption>
                    )}
                    {id === "vendia" && <VendiaLaptopDemo />}
                    {id === "barberia" && <FilumAppointmentsMotion />}
                    {id === "restaurantes" && <div className="mx-auto w-[94%] max-w-[26rem]"><RestaurantTabletPreview /></div>}
                    {id === "vendia" && (
                      <p className="mt-2 hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-blue-100 sm:flex">
                        <span aria-hidden="true" className="size-1.5 rounded-[1px] border border-sky-200/45" />
                        Lector e impresora: accesorios opcionales
                      </p>
                    )}
                    {id === "barberia" && (
                      <p className="mt-2 hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground sm:flex">
                        <span aria-hidden="true" className="size-1.5 rounded-[1px] border border-muted-foreground/50" />
                        Funciona en computadora, tablet y móvil
                      </p>
                    )}
                  </figure>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
