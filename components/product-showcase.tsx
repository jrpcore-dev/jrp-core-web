"use client";

import {
  ArrowRight,
  CalendarDays,
  Check,
  Clock3,
  UserRound,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { HeroPixelField } from "@/components/hero-pixel-field";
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
    caption: "vista previa · agenda",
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
] as const;

function BarberiaScreen({ reduceMotion }: { reduceMotion: boolean }) {
  const times = ["09:00", "10:00", "11:00", "12:00"];
  return (
    <div className="grid h-full grid-cols-[minmax(0,1fr)_minmax(92px,0.72fr)] bg-slate-50 text-slate-700 sm:grid-cols-[minmax(0,1fr)_minmax(128px,0.72fr)]">
      <div className="min-w-0 p-2.5 sm:p-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-[8px] font-semibold text-slate-800 sm:text-[10px]">Agenda de hoy</p>
            <p className="mt-0.5 text-[6px] text-slate-400 sm:text-[8px]">Estaciones y citas</p>
          </div>
          <span className="rounded-md border border-slate-200 bg-white px-2 py-1 text-[6px] text-slate-400 sm:text-[8px]">Semana</span>
        </div>
        <div className="mt-2.5 grid grid-cols-[28px_repeat(4,minmax(0,1fr))] gap-1 sm:mt-4 sm:grid-cols-[36px_repeat(4,minmax(0,1fr))] sm:gap-1.5">
          <span />
          {["Lun", "Mar", "Mié", "Jue"].map((day, index) => (
            <span key={day} className={`rounded-sm py-1 text-center text-[6px] font-medium sm:rounded-md sm:text-[8px] ${index === 1 ? "bg-brand text-white" : "bg-white text-slate-400"}`}>{day}</span>
          ))}
          {times.map((time, row) => (
            <div key={time} className="contents">
              <span className="py-1 text-[6px] text-slate-400 sm:text-[8px]">{time}</span>
              {[0, 1, 2, 3].map((column) => {
                const selected = row === 1 && column === 1;
                return (
                  <span
                    key={column}
                    className={`relative h-8 rounded-sm border sm:h-10 sm:rounded-md ${selected ? "border-brand/30 bg-brand-soft/60" : "border-slate-200/80 bg-white"}`}
                  >
                    {selected && (
                      <motion.span
                        initial={reduceMotion ? false : { opacity: 0, scale: 0.85, y: 4 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: reduceMotion ? 0 : 0.35, delay: reduceMotion ? 0 : 0.35 }}
                        className="absolute inset-x-0.5 top-0.5 flex h-[calc(100%_-_0.25rem)] items-center justify-center rounded-sm bg-brand px-0.5 text-[5px] font-medium leading-tight text-white sm:inset-x-1 sm:top-1 sm:h-[calc(100%_-_0.5rem)] sm:rounded-md sm:text-[7px]"
                      >
                        Cita
                      </motion.span>
                    )}
                  </span>
                );
              })}
            </div>
          ))}
        </div>
      </div>
      <div className="flex min-w-0 flex-col border-l border-slate-200 bg-white p-2.5 sm:p-4">
        <div className="flex items-center gap-1.5 border-b border-slate-100 pb-2">
          <CalendarDays aria-hidden="true" className="size-3 text-brand sm:size-4" />
          <span className="text-[7px] font-semibold text-slate-700 sm:text-[9px]">Nueva cita</span>
        </div>
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: 8 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: reduceMotion ? 0 : 0.4, delay: reduceMotion ? 0 : 0.5 }}
          className="mt-2 flex items-center gap-1.5 rounded-md bg-brand-soft/50 p-1.5 sm:mt-3 sm:gap-2 sm:rounded-lg sm:p-2"
        >
          <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-white text-brand sm:size-8">
            <UserRound aria-hidden="true" className="size-3 sm:size-4" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[6px] font-semibold text-slate-700 sm:text-[8px]">Cliente</span>
            <span className="block truncate text-[5px] text-slate-400 sm:text-[7px]">Servicio seleccionado</span>
          </span>
        </motion.div>
        <div className="mt-2 flex items-center gap-1 text-[6px] text-slate-400 sm:mt-3 sm:text-[8px]">
          <Clock3 aria-hidden="true" className="size-2.5 sm:size-3" />
          Horario disponible
        </div>
        <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-2 text-[6px] text-slate-500 sm:pt-3 sm:text-[8px]">
          <span>Confirmar cita</span>
          <span className="flex size-5 items-center justify-center rounded-md bg-brand text-white sm:size-6">
            <Check aria-hidden="true" className="size-3" />
          </span>
        </div>
      </div>
    </div>
  );
}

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

function BarberiaTabletScreen() {
  return (
    <div className="flex h-full w-full flex-col bg-slate-50 p-1.5 text-slate-700">
      <div className="flex items-center justify-between">
        <span className="text-[5px] font-semibold">Agenda</span>
        <span className="rounded-sm bg-brand px-1 py-0.5 text-[4px] font-semibold text-white">Hoy</span>
      </div>
      <div className="mt-1.5 grid flex-1 grid-cols-3 gap-1">
        {[0, 1, 2].map((column) => (
          <div key={column} className="space-y-1">
            <span className="block h-1 rounded-full bg-slate-200" />
            <span className={`block h-4 rounded-sm ${column === 1 ? "bg-brand" : column === 0 ? "bg-brand-soft/70" : "bg-white ring-1 ring-slate-200"}`} />
            <span className={`block h-3 rounded-sm ${column === 2 ? "bg-brand-soft/70" : "bg-white ring-1 ring-slate-200"}`} />
            <span className="block h-4 rounded-sm bg-white ring-1 ring-slate-200" />
            <span className={`block h-3 rounded-sm ${column === 1 ? "bg-brand/25" : "bg-white ring-1 ring-slate-200"}`} />
          </div>
        ))}
      </div>
    </div>
  );
}

function BarberiaPhoneScreen() {
  return (
    <div className="flex h-full w-full flex-col bg-slate-50 p-1.5 text-slate-700">
      <span className="text-[5px] font-semibold">Hoy</span>
      <span className="text-[4px] text-slate-400">3 citas</span>
      <div className="mt-1 space-y-1">
        {[0, 1, 2].map((row) => (
          <div key={row} className="flex items-center gap-1 rounded-sm bg-white p-1 ring-1 ring-slate-200">
            <span className={`size-2 shrink-0 rounded-full ${row === 0 ? "bg-brand" : "bg-brand-soft/80"}`} />
            <span className="flex-1 space-y-0.5">
              <span className="block h-0.5 w-full rounded-full bg-slate-300" />
              <span className="block h-0.5 w-2/3 rounded-full bg-slate-200" />
            </span>
            <span className="h-0.5 w-1.5 rounded-full bg-slate-300" />
          </div>
        ))}
      </div>
      <div className="mt-auto flex items-center justify-center gap-0.5 rounded-sm bg-brand py-1 text-[4px] font-semibold text-white">
        Nueva cita
      </div>
    </div>
  );
}

function LaptopDemo({
  product,
  reduceMotion,
}: {
  product: "vendia" | "barberia";
  reduceMotion: boolean;
}) {
  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-[17rem] sm:max-w-[40rem]">
      {product === "vendia" ? (
        <>
          <BarcodeScanner className="absolute -right-8 bottom-8 z-0 hidden w-24 -scale-x-100 sm:block" />
          <ReceiptPrinter className="absolute -left-7 bottom-0 z-20 hidden w-32 sm:block" />
        </>
      ) : (
        <>
          <div className="absolute -left-6 bottom-8 z-0 hidden w-32 -rotate-6 sm:block lg:-left-6 lg:w-36">
            <div className="overflow-hidden rounded-[12px] border-[4px] border-slate-800 bg-slate-800 shadow-[0_18px_34px_-20px_oklch(0.17_0.04_258/0.55)]">
              <div className="aspect-[3/4] overflow-hidden rounded-[7px] bg-slate-50">
                <BarberiaTabletScreen />
              </div>
            </div>
          </div>
          <div className="absolute -right-6 bottom-0 z-[5] hidden w-20 rotate-3 sm:block lg:-right-8 lg:w-24">
            <div className="overflow-hidden rounded-[14px] border-[4px] border-slate-800 bg-slate-800 shadow-[0_16px_30px_-18px_oklch(0.17_0.04_258/0.6)]">
              <div className="aspect-[9/19] overflow-hidden rounded-[10px] bg-slate-50">
                <BarberiaPhoneScreen />
              </div>
            </div>
          </div>
        </>
      )}
      <div className={`relative z-10 mx-auto w-full ${product === "vendia" ? "max-w-[34rem]" : "max-w-[27rem]"}`}>
      <div className="rounded-t-[1rem] border-[5px] border-b-0 border-slate-800 bg-slate-800 p-1.5 shadow-[0_24px_52px_-26px_oklch(0.17_0.04_258/0.5)] sm:rounded-t-[1.35rem] sm:border-[7px] sm:p-2">
        {product === "barberia" && (
          <div className="mb-1.5 flex items-center gap-1 sm:mb-2">
            <span className="size-1.5 rounded-full bg-rose-300 sm:size-2" />
            <span className="size-1.5 rounded-full bg-amber-300 sm:size-2" />
            <span className="size-2 rounded-full bg-emerald-300 sm:size-2" />
            <span className="ml-2 flex h-3 flex-1 items-center rounded bg-slate-700/80 px-2 text-[5px] text-slate-400 sm:h-4 sm:text-[7px]">
              agenda.barberia
            </span>
          </div>
        )}
        <div className="aspect-[16/9] overflow-hidden rounded-sm bg-white sm:rounded-md">
          {product === "vendia" ? (
            <VendiaTerminal />
          ) : (
            <BarberiaScreen reduceMotion={reduceMotion} />
          )}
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

        <div className="grid gap-4 sm:gap-8">
          {products.map(({ id, name, category, status, caption, claim, benefits, prompt, cta, secondary }, index) => {
            const mediaFirst = index % 2 === 1;
            const isVendia = id === "vendia";

            return (
              <motion.article
                key={id}
                aria-labelledby={`producto-${id}`}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.55, delay: shouldReduceMotion ? 0 : index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className={`relative grid gap-4 px-4 pt-10 pb-5 sm:gap-8 sm:px-8 sm:pt-16 sm:pb-10 lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-10 lg:pb-12 ${isVendia ? "isolate overflow-hidden rounded-2xl sm:rounded-3xl bg-[#0b1d38] bg-[radial-gradient(ellipse_at_90%_12%,#1b4370,transparent_65%)] dark:bg-[#0b1730] dark:bg-[radial-gradient(ellipse_at_90%_12%,#183858,transparent_65%)] text-white lg:min-h-[30rem]" : "lg:min-h-[27rem]"}`}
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
                <div className={`contents lg:block lg:min-w-0 lg:col-span-5 ${mediaFirst ? "lg:order-last" : ""}`}>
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
                  <div className={`responsive-actions order-last grid grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] gap-2 sm:flex sm:flex-wrap sm:items-center lg:mt-7 lg:gap-x-6 ${isVendia ? "sm:max-lg:gap-3" : ""}`}>
                    <a
                      href={whatsappHref(prompt)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`glass-cta glass-cta-primary inline-flex min-h-12 items-center justify-between gap-3 rounded-xl pl-4 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring motion-safe:transition-colors pr-2`}
                    >
                      <span className="min-w-0">{cta}</span>
                      <span aria-hidden="true" className="glass-cta-icon grid size-8 shrink-0 place-items-center rounded-lg"><ArrowRight className="size-4" /></span>
                    </a>
                    <Link
                      href={`/${id}`}
                      className={`glass-cta inline-flex min-h-12 items-center justify-between gap-3 rounded-xl pl-4 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring motion-safe:transition-colors pr-2`}
                    >
                      <span className="min-w-0">{secondary}</span>
                      <span aria-hidden="true" className="glass-cta-icon grid size-8 shrink-0 place-items-center rounded-lg"><ArrowRight className="size-4" /></span>
                    </Link>
                  </div>
                </div>

                <div className={`min-w-0 lg:col-span-7 ${mediaFirst ? "lg:order-first" : ""}`}>
                  <figure className="min-w-0">
                    {caption && (
                      <figcaption className={`mb-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] ${isVendia ? "text-blue-100" : "text-muted-foreground"}`}>
                        <span aria-hidden="true" className={`size-1.5 rounded-full ${isVendia ? "bg-sky-300" : "bg-brand/60"}`} />
                        {caption}
                      </figcaption>
                    )}
                    <LaptopDemo product={id} reduceMotion={shouldReduceMotion} />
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
