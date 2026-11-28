"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CalendarDays, FileText, MessageCircle, UserRound } from "lucide-react";

const activity = [
  { Icon: UserRound, title: "Pidió un catálogo", detail: "Nuevo contacto desde la página web" },
  { Icon: MessageCircle, title: "Recibió seguimiento", detail: "El equipo le escribió por WhatsApp" },
  { Icon: FileText, title: "Recibió su cotización", detail: "Propuesta por $2,400 MXN" },
] as const;

const pipeline = [{ label: "Nuevas", count: 4 }, { label: "En seguimiento", count: 6 }, { label: "Cotizadas", count: 3 }] as const;
const maxCount = Math.max(...pipeline.map(({ count }) => count));

export function ServiceCrmPreview() {
  const reducedMotion = useReducedMotion() === true;

  return (
    <motion.div
      className="w-full rounded-sm bg-[#fbfdff] pb-5 text-[#122541] [mask-image:linear-gradient(to_bottom,black_calc(100%_-_30px),transparent)] dark:bg-[#101e33] dark:text-slate-100"
      initial={reducedMotion ? false : "waiting"}
      whileInView={reducedMotion ? undefined : "shown"}
      viewport={{ once: true, amount: 0.45 }}
    >
      <div className="grid @sm:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#d5e4f3] bg-[#e8f2ff] px-3 py-2.5 dark:border-white/10 dark:bg-[#172a45] sm:px-4">
            <p className="flex items-center gap-2 text-sm font-bold">
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-white text-[10px] text-blue-800 dark:bg-[#2b4a74] dark:text-sky-100">AR</span>
              Ana Reyes
            </p>
            <motion.span
              variants={{ waiting: { opacity: 0 }, shown: { opacity: 1, transition: { delay: 1 } } }}
              className="rounded-sm bg-emerald-100 px-2 py-1 text-[11px] font-semibold text-emerald-900 dark:bg-emerald-400/15 dark:text-emerald-200"
            >
              Cotización enviada
            </motion.span>
          </div>

          <ol className="divide-y divide-[#dbe7f4] px-3 dark:divide-white/10 sm:px-4">
            {activity.map(({ Icon, title, detail }, index) => (
              <motion.li
                key={title}
                variants={{
                  waiting: { opacity: 0.35, x: 0 },
                  shown: { opacity: 1, x: [0, 3, 0], transition: { duration: 0.42, delay: index * 0.38 } },
                }}
                className="flex items-center gap-2.5 py-2"
              >
                <span className={`grid size-7 shrink-0 place-items-center rounded-sm ${index === activity.length - 1 ? "bg-blue-700 text-white" : "bg-[#e8f2ff] text-blue-800 dark:bg-[#284668] dark:text-sky-100"}`}>
                  <Icon aria-hidden="true" className="size-3.5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold sm:text-sm">{title}</p>
                  <p className="mt-0.5 text-[11px] leading-4 text-slate-600 dark:text-slate-300">{detail}</p>
                </div>
              </motion.li>
            ))}
          </ol>
          <p className="mx-3 mt-2 flex items-center gap-1.5 border-t border-[#d5e4f3] pt-2 text-[11px] font-semibold text-blue-800 dark:border-white/10 dark:text-sky-200 sm:mx-4">
            <CalendarDays aria-hidden="true" className="size-3.5 shrink-0" /> Próximo paso: retomar el viernes
          </p>
        </div>
        <div className="min-w-0 border-t border-[#d5e4f3] bg-[#edf5ff] px-3 pt-3 pb-2 dark:border-white/10 dark:bg-[#142a45] @sm:border-t-0 @sm:border-l sm:px-4">
          <p className="text-xs font-bold sm:text-sm">Resumen comercial</p>
          <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-300">Oportunidades por etapa</p>
          <dl className="mt-3.5 grid gap-2.5">
            {pipeline.map(({ label, count }, index) => (
              <div key={label}>
                <div className="flex justify-between gap-2 text-[11px] font-medium">
                  <dt>{label}</dt><dd className="font-mono font-semibold tabular-nums">{count}</dd>
                </div>
                <div aria-hidden="true" className="mt-1 h-1.5 overflow-hidden rounded-full bg-blue-200/70 dark:bg-white/10">
                  <motion.div
                    className="h-full origin-left rounded-full bg-blue-700 dark:bg-sky-300"
                    style={{ width: `${(count / maxCount) * 100}%` }}
                    variants={{ waiting: { scaleX: 0 }, shown: { scaleX: 1, transition: { duration: 0.48, delay: 0.48 + index * 0.14 } } }}
                  />
                </div>
              </div>
            ))}
          </dl>
          <p className="mt-3 border-t border-blue-200/70 pt-2 text-[11px] font-semibold text-blue-800 dark:border-white/10 dark:text-sky-200">3 tareas por atender</p>
        </div>
      </div>
    </motion.div>
  );
}

