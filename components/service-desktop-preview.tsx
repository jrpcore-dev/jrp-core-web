"use client";

import { motion, useReducedMotion } from "framer-motion";
import { BarChart3, Boxes, Check, LayoutDashboard, Minus, Monitor, ReceiptText, Square, Users, X } from "lucide-react";

const modules = [
  { Icon: LayoutDashboard, label: "Panel", active: false },
  { Icon: Boxes, label: "Inventario", active: true },
  { Icon: ReceiptText, label: "Compras", active: false },
  { Icon: Users, label: "Clientes", active: false },
  { Icon: BarChart3, label: "Reportes", active: false },
] as const;

const items = [
  { name: "Café molido", stock: "23 pzas", state: "Bajo", warn: true },
  { name: "Vasos 12 oz", stock: "180 pzas", state: "Disponible", warn: false },
  { name: "Etiquetas", stock: "340 pzas", state: "Disponible", warn: false },
] as const;

const ease = [0.22, 1, 0.36, 1] as const;

const fade = {
  hidden: { opacity: 0, y: 5 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3, ease } },
};

export function ServiceDesktopPreview() {
  const reducedMotion = useReducedMotion() === true;

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 16, scale: 0.99 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.5, ease }}
      className="mx-auto w-full max-w-[27rem]"
    >
      {/* Monitor */}
      <div className="rounded-[15px] bg-[#16233a] p-[7px] pb-[3px] ring-1 ring-black/25 ring-inset shadow-[0_28px_45px_-30px_rgba(15,23,42,0.6)] dark:bg-[#070d18] dark:ring-black/60">
        <div aria-hidden="true" className="mb-[4px] flex justify-center">
          <span className="h-[3px] w-[3px] rounded-full bg-white/25" />
        </div>

        {/* Screen */}
        <div className="relative overflow-hidden rounded-[7px] bg-card text-card-foreground">
          <motion.div
            initial={reducedMotion ? false : "hidden"}
            whileInView={reducedMotion ? undefined : "show"}
            viewport={{ once: true, amount: 0.35 }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.18 } } }}
          >
            <div className="flex items-center gap-2 border-b border-border bg-foreground/[0.03] px-2.5 py-1.5 dark:bg-white/[0.04]">
              <Monitor aria-hidden="true" className="size-3.5 text-brand-strong" />
              <p className="text-[11px] font-bold">Sistema de inventario</p>
              <div aria-hidden="true" className="ml-auto flex items-center gap-2 text-muted-foreground">
                <Minus className="size-3" /><Square className="size-2.5" /><X className="size-3" />
              </div>
            </div>
            <div className="grid grid-cols-[minmax(0,0.85fr)_minmax(0,1.85fr)]">
              <nav aria-hidden="true" className="border-r border-border bg-foreground/[0.02] px-1.5 py-2 dark:bg-white/[0.02]">
                {modules.map(({ Icon, label, active }) => (
                  <motion.p
                    key={label}
                    variants={fade}
                    className={`flex items-center gap-1.5 rounded-sm px-1.5 py-1 text-[10.5px] ${active ? "bg-brand/12 font-semibold text-brand-strong dark:bg-brand/20" : "text-muted-foreground"}`}
                  >
                    <Icon className="size-3 shrink-0" /> {label}
                  </motion.p>
                ))}
              </nav>
              <div className="min-w-0 p-2.5">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="text-[11px] font-semibold">Existencias</p>
                  <span className="font-mono text-[9.5px] text-muted-foreground">42 artículos</span>
                </div>
                <div className="mt-1.5 overflow-hidden rounded-sm border border-border">
                  <p className="grid grid-cols-[1.4fr_0.8fr_0.9fr] gap-2 border-b border-border bg-foreground/[0.03] px-2 py-1 font-mono text-[9px] text-muted-foreground uppercase dark:bg-white/[0.04]">
                    <span>Producto</span><span className="text-right">Stock</span><span className="text-right">Estado</span>
                  </p>
                  {items.map(({ name, stock, state, warn }) => (
                    <motion.p
                      key={name}
                      variants={fade}
                      className="grid grid-cols-[1.4fr_0.8fr_0.9fr] items-center gap-2 border-b border-border px-2 py-1 text-[10.5px] last:border-b-0"
                    >
                      <span className="truncate">{name}</span>
                      <span className="text-right font-mono tabular-nums text-muted-foreground">{stock}</span>
                      <span className={`text-right text-[9.5px] font-semibold ${warn ? "text-warning" : "text-success"}`}>{state}</span>
                    </motion.p>
                  ))}
                </div>
                <motion.p variants={fade} className="mt-1.5 font-mono text-[9.5px] text-muted-foreground">Módulos y campos definidos con tu equipo</motion.p>
              </div>
            </div>
            <motion.p variants={fade} className="flex items-center gap-1.5 border-t border-border px-2.5 py-1.5 text-[10px] text-muted-foreground">
              <Check aria-hidden="true" className="size-3 shrink-0 text-success" /> Datos sincronizados hace un momento
            </motion.p>
          </motion.div>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.16),transparent_42%)] dark:bg-[linear-gradient(115deg,rgba(255,255,255,0.05),transparent_42%)]"
          />
        </div>

        <p aria-hidden="true" className="pt-[5px] pb-[3px] text-center font-mono text-[6.5px] tracking-[0.34em] text-white/25">JRP CORE</p>
      </div>

      {/* Neck and base */}
      <div
        aria-hidden="true"
        className="mx-auto h-4 w-16 bg-[linear-gradient(180deg,#3d5576,#1b2b45)] [clip-path:polygon(28%_0,72%_0,88%_100%,12%_100%)] dark:bg-[linear-gradient(180deg,#26374f,#0a1220)]"
      />
      <div aria-hidden="true" className="mx-auto h-1.5 w-28 rounded-full bg-[linear-gradient(180deg,#c8d7e7,#8ea6c0)] shadow-[0_10px_14px_-10px_rgba(15,23,42,0.65)] dark:bg-[linear-gradient(180deg,#5b7192,#2c3f5b)]" />
      <div aria-hidden="true" className="mx-auto mt-1 h-1 w-20 rounded-full bg-black/10 blur-[2px] dark:bg-black/30" />
    </motion.div>
  );
}
