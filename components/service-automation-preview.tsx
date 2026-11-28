"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Bell, Check, Package } from "lucide-react";

const events = [
  { Icon: Package, title: "Pedido recibido", detail: "Tienda en línea · Pedido #021", time: "10:42:01", opacity: 0.58 },
  { Icon: Check, title: "Pedido registrado", detail: "Se creó el registro de venta", time: "10:42:02", opacity: 0.76 },
  { Icon: Bell, title: "Equipo avisado", detail: "Notificación enviada a almacén", time: "10:42:03", opacity: 1 },
] as const;

export function ServiceAutomationPreview() {
  const reducedMotion = useReducedMotion() === true;

  return (
    <div className="mx-auto w-full max-w-[30rem] text-[#122541] dark:text-sky-50">
      <p className="mb-2 font-mono text-[11px] text-slate-700 dark:text-sky-100/85">Actividad del pedido #021</p>
      <motion.ol className="flex flex-col -space-y-1.5" initial={reducedMotion ? false : "hidden"} whileInView={reducedMotion ? undefined : "visible"} viewport={{ once: true, amount: 0.55 }}>
        {events.map(({ Icon, title, detail, time, opacity }, index) => (
          <motion.li
            key={title}
            className="relative flex items-center gap-2.5 rounded-sm border border-[#a7c5e5] bg-[#fbfdff] dark:border-sky-100/25 dark:bg-[#0c1b32] px-2.5 py-2 sm:px-3"
            style={{ opacity, zIndex: index + 1, marginLeft: `${(events.length - 1 - index) * 8}px` }}
            variants={{
              hidden: { opacity: 0, y: 8 },
              visible: {
                opacity: [0, 1, 1, opacity],
                y: [8, 0, 0, 0],
                transition: { duration: 1.14, delay: index * 0.75, times: [0, 0.24, 0.66, 1], ease: "easeOut" },
              },
            }}
          >
            <Icon aria-hidden="true" className="size-4 shrink-0 text-blue-700 dark:text-sky-200" />
            <div className="min-w-0">
              <p className="text-xs font-semibold">{title}</p>
              <p className="mt-0.5 text-[11px] text-slate-700 dark:text-sky-100/80">{detail}</p>
            </div>
            <span className="ml-auto shrink-0 font-mono text-[10px] text-slate-600 dark:text-sky-100/75">{time}</span>
          </motion.li>
        ))}
      </motion.ol>
    </div>
  );
}

