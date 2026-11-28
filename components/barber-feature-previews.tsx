"use client";

import { motion, useReducedMotion } from "framer-motion";

export function AgendaPreview() {
  const reducedMotion = useReducedMotion() === true;

  return (
    <motion.div initial={reducedMotion ? false : "before"} whileInView={reducedMotion ? undefined : "after"} viewport={{ once: true, amount: 0.45 }}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-blue-100 pb-2 dark:border-sky-200/20">
        <p className="font-semibold">Agenda por estación</p>
        <span className="text-xs text-slate-600 dark:text-sky-200">Hoy</span>
      </div>
      <div className="mt-3 grid grid-cols-[auto_1fr_1fr] items-center gap-1.5 text-[11px] sm:gap-2 sm:text-xs">
        <span />
        <span className="font-medium">Sillón 1</span>
        <span className="font-medium">Sillón 2</span>
        <span className="tabular-nums text-slate-600 dark:text-blue-200">10:00</span>
        <span className="rounded bg-blue-100 px-2 py-2 font-medium text-blue-900 dark:bg-[#254976] dark:text-blue-100">Corte</span>
        <div className="grid overflow-hidden rounded">
          {!reducedMotion && (
            <motion.span variants={{ before: { opacity: 1 }, after: { opacity: 0, transition: { delay: 0.4, duration: 0.2 } } }} className="border border-dashed border-blue-300 px-2 py-[7px] [grid-area:1/1] dark:border-sky-200/40">
              Disponible
            </motion.span>
          )}
          <motion.span variants={{ before: { opacity: 0, y: 4 }, after: { opacity: 1, y: 0, transition: { delay: 0.55, duration: 0.32 } } }} className="bg-[#1859a5] px-2 py-2 font-semibold text-white [grid-area:1/1]">
            Corte · Luis
          </motion.span>
        </div>
        <span className="tabular-nums text-slate-600 dark:text-blue-200">10:30</span>
        <span className="rounded border border-dashed border-blue-200 px-2 py-[7px] dark:border-sky-200/35">Disponible</span>
        <span className="rounded bg-blue-100 px-2 py-2 font-medium text-blue-900 dark:bg-[#254976] dark:text-blue-100">Barba</span>
      </div>
    </motion.div>
  );
}

const services = [
  { name: "Corte", price: "$200", commission: "$80" },
  { name: "Barba", price: "$120", commission: "$48" },
] as const;

export function CommissionsPreview() {
  const reducedMotion = useReducedMotion() === true;

  return (
    <motion.div initial={reducedMotion ? false : "before"} whileInView={reducedMotion ? undefined : "after"} viewport={{ once: true, amount: 0.45 }}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-blue-100 pb-2 dark:border-sky-200/20">
        <p className="font-semibold">Comisiones de Luis</p>
        <span className="text-xs text-slate-600 dark:text-sky-200">Ejemplo al 40%</span>
      </div>
      <dl className="mt-2 divide-y divide-blue-100 text-xs dark:divide-sky-200/15">
        {services.map(({ name, price, commission }, index) => (
          <motion.div
            key={name}
            variants={{ before: { opacity: 0.4, x: -4 }, after: { opacity: 1, x: 0, transition: { delay: index * 0.28, duration: 0.28 } } }}
            className="flex items-center justify-between gap-2 py-2"
          >
            <dt>{name} <span className="text-slate-600 dark:text-sky-200">· {price} × 40%</span></dt>
            <dd className="font-semibold tabular-nums">{commission}</dd>
          </motion.div>
        ))}
        <motion.div variants={{ before: { opacity: 0.4 }, after: { opacity: 1, transition: { delay: 0.63, duration: 0.3 } } }} className="flex justify-between gap-2 rounded bg-blue-100 px-2 py-2 font-semibold text-blue-900 dark:bg-[#24476c] dark:text-sky-100">
          <dt>Total de comisión</dt>
          <dd className="tabular-nums">$128</dd>
        </motion.div>
      </dl>
    </motion.div>
  );
}

