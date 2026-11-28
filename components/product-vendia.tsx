"use client";

import { AnimatePresence, animate, motion, useInView, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Check,
  ChevronDown,
  Eye,
  MoreHorizontal,
  Package,
  Pencil,
  Percent,
  Plus,
  Search,
  Smartphone,
  TriangleAlert,
  Zap,
} from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ScrollReveal } from "@/components/product-page-shared";
import { SectionTitleWords } from "@/components/section-title-words";
import { VendiaHardware } from "@/components/vendia-hardware";
import { VendiaTerminal } from "@/components/vendia-terminal";
import { VENDIA_FEATURES } from "@/lib/product-features";

/*
 * Vendia product page in the site's identity. No "text left / image right"
 * splits: centered hero with a wide app window, feature cards with small live
 * frames of the system, an exploded hardware view, how to start and FAQ.
 *
 * Real captures live in public/vendia/ (webp).
 */

/* ------------------------------------------------------------------ */
/* Building blocks                                                     */
/* ------------------------------------------------------------------ */

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="inline-flex items-center gap-3 font-mono text-[13px] font-medium text-brand">
      <span aria-hidden="true" className="h-px w-8 bg-brand/60" />
      {children}
    </p>
  );
}

const easeOut = [0.22, 1, 0.36, 1] as const;

function CountUp({ value, reducedMotion }: { value: number; reducedMotion: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [display, setDisplay] = useState(reducedMotion ? value : 0);

  useEffect(() => {
    if (reducedMotion || !inView) {
      setDisplay(value);
      return;
    }
    const controls = animate(0, value, {
      duration: 1.1,
      ease: easeOut,
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reducedMotion, value]);

  return <span ref={ref}>{display.toLocaleString("es-MX")}</span>;
}

const inventoryRows = [
  { name: "7 up 1.5 ml", brand: "PepsiCola", price: 30, stock: 4, tone: "low" },
  { name: "AGRIFEN", brand: "Pisa", price: 5, stock: 9, tone: "low" },
  { name: "ALGODON 3 G", brand: "Sin marca", price: 3, stock: 86, tone: "ok" },
  { name: "Abatelenguas Pz", brand: "Sin marca", price: 1, stock: 4, tone: "ok" },
  { name: "Abrazadera 1 Volteck", brand: "Volteck", price: 25, stock: 2, tone: "warn" },
] as const;

const stockTone = {
  low: "bg-gradient-to-r from-red-500 to-rose-600",
  warn: "bg-gradient-to-r from-amber-400 to-orange-500",
  ok: "bg-gradient-to-r from-slate-700 to-slate-900",
} as const;

function InventoryPreview() {
  const reducedMotion = useReducedMotion() === true;
  const kpis = [
    { label: "Total productos", value: 2559, icon: Package, card: "bg-[#eef3fb] dark:bg-[#213753]", accent: "text-[#94a3b8] dark:text-sky-300" },
    { label: "Stock bajo", value: 1389, icon: TriangleAlert, card: "bg-[#fdf0f0] dark:bg-[#48283c]", accent: "text-[#f0a3a3]" },
    { label: "En rebaja", value: 4, icon: Percent, card: "bg-[#fdf7e7] dark:bg-[#3e3423]", accent: "text-[#f0c674]" },
  ] as const;

  const rowVariants = {
    hidden: { opacity: 0, y: 8 },
    visible: { opacity: 1, y: 0 },
  } as const;

  return (
    <div className="overflow-hidden rounded-xl border border-[#dbe2ed] dark:border-[#314966] bg-[#f5f7fa] dark:bg-[#101f34] text-slate-950 dark:text-slate-100 shadow-[0_20px_40px_-24px_oklch(0.2_0.06_258/0.35)]">
      {/* KPIs */}
      <motion.div
        className="grid grid-cols-3 gap-2 p-3"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
        variants={{ visible: { transition: { staggerChildren: reducedMotion ? 0 : 0.08 } } }}
      >
        {kpis.map(({ label, value, icon: Icon, card, accent }) => (
          <motion.div
            key={label}
            variants={rowVariants}
            transition={{ duration: reducedMotion ? 0 : 0.4, ease: easeOut }}
            className={`relative overflow-hidden rounded-lg border border-black/5 dark:border-white/10 px-3 py-2.5 ${card}`}
          >
            <Icon aria-hidden="true" className={`absolute -right-2 top-1/2 size-10 -translate-y-1/2 opacity-30 ${accent}`} strokeWidth={1.5} />
            <p className="text-[11px] font-medium text-slate-600 dark:text-slate-300">{label}</p>
            <p className="mt-0.5 text-xl font-bold leading-none tracking-tight tabular-nums sm:text-2xl">
              <CountUp value={value} reducedMotion={reducedMotion} />
            </p>
          </motion.div>
        ))}
      </motion.div>

      {/* Filtros */}
      <motion.div
        className="grid grid-cols-3 gap-2 px-3 pb-3"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
        variants={{ visible: { transition: { staggerChildren: reducedMotion ? 0 : 0.06, delayChildren: 0.1 } } }}
      >
        <motion.label variants={rowVariants} transition={{ duration: reducedMotion ? 0 : 0.35 }} className="block min-w-0">
          <span className="block text-[10px] font-medium text-slate-600 dark:text-slate-300">Buscar productos</span>
          <span className="mt-1 flex items-center gap-1.5 rounded-lg border border-[#dbe2ed] dark:border-[#314966] bg-white dark:bg-[#152842] px-2 py-1.5 text-[11px] text-slate-400 dark:text-slate-300">
            <Search aria-hidden="true" className="size-3.5 shrink-0" />
            <span className="truncate">Nombre, marca o código</span>
          </span>
        </motion.label>
        <motion.div variants={rowVariants} transition={{ duration: reducedMotion ? 0 : 0.35 }} className="min-w-0">
          <p className="text-[10px] font-medium text-slate-600 dark:text-slate-300">Categoría</p>
          <div className="mt-1 flex items-center justify-between gap-1 rounded-lg border border-[#dbe2ed] dark:border-[#314966] bg-white dark:bg-[#152842] px-2 py-1.5 text-[11px]">
            <span className="truncate">Todas las categorías</span>
            <ChevronDown aria-hidden="true" className="size-3 shrink-0 text-slate-400 dark:text-slate-300" />
          </div>
        </motion.div>
        <motion.div variants={rowVariants} transition={{ duration: reducedMotion ? 0 : 0.35 }} className="min-w-0">
          <p className="text-[10px] font-medium text-slate-600 dark:text-slate-300">Proveedor</p>
          <div className="mt-1 flex items-center justify-between gap-1 rounded-lg border border-[#dbe2ed] dark:border-[#314966] bg-white dark:bg-[#152842] px-2 py-1.5 text-[11px]">
            <span className="truncate">Todos los proveedores</span>
            <ChevronDown aria-hidden="true" className="size-3 shrink-0 text-slate-400 dark:text-slate-300" />
          </div>
        </motion.div>
      </motion.div>

      {/* Tabla */}
      <div className="relative">
        <div className="grid grid-cols-[2fr_0.9fr_1.1fr_1.1fr_0.9fr] border-t border-[#dbe2ed] dark:border-[#314966] bg-[#eef2f8] dark:bg-[#213753] px-3 py-2 text-[10px] font-semibold text-slate-500 dark:text-slate-400">
          <span>Producto ↑</span>
          <span className="text-right">Precio</span>
          <span className="pl-3">Stock</span>
          <span>Estado</span>
          <span className="text-right">Acciones</span>
        </div>

        <motion.ul
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{ visible: { transition: { staggerChildren: reducedMotion ? 0 : 0.07, delayChildren: 0.25 } } }}
          className="divide-y divide-[#e6ebf2] dark:divide-[#293d57]"
        >
          {inventoryRows.map((row) => {
            const pct = Math.min(100, Math.max(6, (row.stock / 90) * 100));
            const low = row.tone === "low";
            const statusLabel = low ? "Stock bajo" : "En stock";
            return (
              <motion.li
                key={row.name}
                variants={rowVariants}
                transition={{ duration: reducedMotion ? 0 : 0.35, ease: easeOut }}
                className="grid grid-cols-[2fr_0.9fr_1.1fr_1.1fr_0.9fr] items-center bg-white dark:bg-[#152842] px-3 py-2.5"
              >
                <span className="flex min-w-0 items-center gap-2">
                  <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-lg bg-slate-100 dark:bg-[#213753] text-slate-400 dark:text-slate-300">
                    <Package className="size-3.5" strokeWidth={1.6} />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-[11px] font-semibold">{row.name}</span>
                    <span className="block truncate text-[10px] text-slate-500 dark:text-slate-400">{row.brand}</span>
                  </span>
                </span>

                <span className="text-right text-[11px] font-medium tabular-nums">${row.price.toFixed(2)}</span>

                <span className="pl-3">
                  <span className="block text-center text-[11px] font-semibold tabular-nums">{row.stock}</span>
                  <span className="mt-1 block h-1.5 overflow-hidden rounded-full bg-slate-200/80 dark:bg-[#344864]">
                    <motion.span
                      className={`block h-full origin-left rounded-full ${stockTone[row.tone]}`}
                      style={{ width: `${pct}%` }}
                      initial={reducedMotion ? false : { scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: reducedMotion ? 0 : 0.8, delay: reducedMotion ? 0 : 0.45, ease: easeOut }}
                    />
                  </span>
                </span>

                <span className="flex items-center gap-1.5 text-[10px] font-medium">
                  <span className={`size-1.5 shrink-0 rounded-full ${low ? "bg-amber-500" : "bg-emerald-500"}`} />
                  <span className={low ? "text-amber-600 dark:text-amber-300" : "text-emerald-600 dark:text-emerald-400"}>{statusLabel}</span>
                </span>

                <span className="flex items-center justify-end gap-2 text-slate-400 dark:text-slate-300">
                  <Eye aria-hidden="true" className="size-3.5" />
                  <Pencil aria-hidden="true" className="size-3.5" />
                  <Plus aria-hidden="true" className="size-3.5" />
                  <MoreHorizontal aria-hidden="true" className="size-3.5" />
                </span>
              </motion.li>
            );
          })}
        </motion.ul>

        {/* Desvanecido inferior: se funde con el fondo oscuro de la card */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0b1730] via-[#0b1730]/85 to-transparent"
        />
      </div>
    </div>
  );
}

function SalesPreview() {
  const reducedMotion = useReducedMotion() === true;
  const [activeSale, setActiveSale] = useState(1);
  const [saleCount, setSaleCount] = useState(1);
  const [quantities, setQuantities] = useState<Record<number, number>>({ 1: 1 });
  const [query, setQuery] = useState("");
  const quantity = quantities[activeSale] ?? 0;
  const total = quantity * 10;
  const matchesProduct = "nesquik".includes(query.trim().toLowerCase());
  const addToCart = () =>
    setQuantities((current) => ({ ...current, [activeSale]: (current[activeSale] ?? 0) + 1 }));

  return (
    <div className="overflow-hidden rounded-xl border border-[#dbe2ed] dark:border-[#314966] bg-[#f5f7fa] dark:bg-[#101f34] text-slate-950 dark:text-slate-100 shadow-[0_24px_48px_-24px_oklch(0.2_0.06_258/0.45)]">
      <div className="flex flex-wrap items-center gap-2 border-b border-[#dbe2ed] dark:border-[#314966] px-3 py-2.5">
        <span className="text-xs font-semibold tracking-wide text-slate-600 dark:text-slate-300">Ventas</span>
        {Array.from({ length: saleCount }, (_, index) => index + 1).map((sale) => (
          <button
            key={sale}
            type="button"
            aria-pressed={activeSale === sale}
            onClick={() => setActiveSale(sale)}
            className="relative rounded-lg px-2.5 py-2 text-sm font-semibold transition-colors hover:bg-[#edf2fa] aria-pressed:text-blue-800"
          >
            {activeSale === sale && (
              <motion.span
                layoutId="vendia-sale-tab"
                aria-hidden="true"
                className="absolute inset-0 rounded-lg border border-blue-300 dark:border-[#47709d] bg-white dark:bg-[#152842]"
                transition={reducedMotion ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 }}
              />
            )}
            <span className="relative z-10">Venta #{sale}</span>
          </button>
        ))}
        {saleCount < 2 && (
          <motion.button
            type="button"
            onClick={() => { setSaleCount(2); setActiveSale(2); }}
            whileTap={reducedMotion ? undefined : { scale: 0.95 }}
            className="ml-auto rounded-lg border border-dashed border-blue-400 bg-[#edf2fa] dark:bg-[#213753] px-2.5 py-2 text-sm font-semibold text-blue-800 dark:text-sky-200 hover:bg-blue-100"
          >
            + Nueva
          </motion.button>
        )}
      </div>
      <div className="grid sm:grid-cols-[1.6fr_1fr]">
        <div className="bg-white dark:bg-[#152842] p-3 sm:p-5">
          <label className="block text-xs font-medium text-slate-600 dark:text-slate-300">
            Buscar por nombre
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Nombre del producto"
              className="mt-1 w-full rounded-lg border border-blue-300 dark:border-[#47709d] px-3 py-2 text-sm text-slate-950 dark:text-slate-100 placeholder:text-slate-500 dark:placeholder:text-slate-300 focus-visible:outline-2 focus-visible:outline-blue-600"
            />
          </label>
          <p className="mt-3 text-xs font-medium text-slate-600 dark:text-slate-300">Productos rápidos <span className="ml-1 rounded-md bg-slate-100 dark:bg-[#213753] px-1.5 py-0.5 text-slate-800 dark:text-slate-200">Fijados 1</span></p>
          <AnimatePresence mode="wait" initial={false}>
            {matchesProduct ? (
              <motion.button
                key="product"
                type="button"
                onClick={addToCart}
                initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: reducedMotion ? 0 : 0.2 }}
                whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                className="mt-2 flex w-full items-center gap-2 rounded-xl border border-[#dbe2ed] dark:border-[#314966] p-2.5 text-left text-sm hover:border-blue-400"
              >
                <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#edf2fa] dark:bg-[#213753] font-semibold text-blue-700 dark:text-sky-300">N</span>
                <span><span className="block font-semibold">Nesquik</span><span className="text-xs text-slate-600 dark:text-slate-300">$10.00 c/u</span></span>
                <span className="ml-auto text-xs font-semibold text-blue-800 dark:text-sky-200">+ Agregar</span>
              </motion.button>
            ) : (
              <motion.p
                key="empty"
                initial={reducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={reducedMotion ? undefined : { opacity: 0 }}
                className="mt-3 text-sm text-slate-600 dark:text-slate-300"
              >
                Sin productos para esa búsqueda.
              </motion.p>
            )}
          </AnimatePresence>
        </div>
        <div className="flex flex-col border-t border-[#dbe2ed] dark:border-[#314966] bg-[#f5f7fa] dark:bg-[#101f34] p-3 sm:border-t-0 sm:border-l sm:p-5">
          <p className="flex items-center justify-between gap-2 text-sm font-semibold">
            Carrito{" "}
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={activeSale}
                initial={reducedMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: reducedMotion ? 0 : 0.18 }}
                className="rounded-full bg-[#e1e7f0] dark:bg-[#213753] px-2 text-xs"
              >
                Venta #{activeSale}
              </motion.span>
            </AnimatePresence>
          </p>
          <div aria-live="polite" className="mt-3 flex min-h-20 flex-1 flex-col text-sm">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={quantity}
                initial={reducedMotion ? false : { opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, x: -8 }}
                transition={{ duration: reducedMotion ? 0 : 0.22 }}
                className="text-slate-600 dark:text-slate-300"
              >
                {quantity ? `${quantity} × Nesquik` : "Carrito vacío"}
              </motion.p>
            </AnimatePresence>
            <div className="mt-auto flex items-baseline justify-between border-t border-[#dbe2ed] dark:border-[#314966] pt-2 font-semibold">
              <span>Total</span>
              <motion.span
                key={total}
                initial={reducedMotion ? false : { scale: 1.18, color: "#0063FD" }}
                animate={{ scale: 1, color: "#0f172a" }}
                transition={{ duration: reducedMotion ? 0 : 0.35, ease: easeOut }}
                className="text-xl tracking-tight tabular-nums"
              >
                ${total.toFixed(2)}
              </motion.span>
            </div>
          </div>
          <div aria-label="Métodos de pago de ejemplo" className="mt-2 grid grid-cols-3 rounded-lg bg-[#e1e7f0] dark:bg-[#213753] p-0.5 text-center text-[11px] font-medium text-slate-600 dark:text-slate-300">
            <span className="py-1">Efectivo</span>
            <span className="rounded-md bg-white dark:bg-[#152842] py-1 text-slate-950 dark:text-slate-100">Tarjeta</span>
            <span className="py-1">Transf.</span>
          </div>
          <p className="mt-2 rounded-lg bg-[#087853] px-2 py-1.5 text-center text-xs font-semibold text-white">Cobro de ejemplo</p>
        </div>
      </div>
    </div>
  );
}

const serviceCarriers = [
  { name: "Telcel", label: "telcel", tone: "#1a53a8", weight: "font-bold italic" },
  { name: "Movistar", label: "M", tone: "#019DF4", weight: "font-black" },
  { name: "Unefon", label: "UNE FON", tone: "#E9B900", weight: "font-black" },
  { name: "Virgin", label: "Virgin", tone: "#E60000", weight: "font-bold italic" },
  { name: "BAIT", label: "bait", tone: "#111827", weight: "font-black" },
  { name: "Weex", label: "weex", tone: "#22C55E", weight: "font-bold" },
  { name: "FreedomPop", label: "FreedomPop", tone: "#0EA5E9", weight: "font-bold italic" },
  { name: "AT&T", label: "AT&T", tone: "#009FDB", weight: "font-bold" },
  { name: "Axios Mobile", label: "Axios", tone: "#7C3AED", weight: "font-bold" },
  { name: "Beneleit", label: "Beneleit", tone: "#0F766E", weight: "font-bold" },
  { name: "Bienestar", label: "Bienestar", tone: "#7F1D1D", weight: "font-bold" },
  { name: "DaleFon", label: "dalefon", tone: "#7C3AED", weight: "font-bold italic" },
] as const;

const serviceAmounts = [10, 20, 30, 50] as const;

function ServicesPreview() {
  const reducedMotion = useReducedMotion() === true;
  const [selected, setSelected] = useState<string>("Movistar");
  const [amount, setAmount] = useState<number>(20);
  const active = serviceCarriers.find((carrier) => carrier.name === selected) ?? serviceCarriers[0];

  return (
    <div className="overflow-hidden rounded-xl border border-[#dbe2ed] dark:border-[#314966] bg-[#f5f7fa] dark:bg-[#101f34] text-slate-950 dark:text-slate-100 shadow-[0_24px_48px_-24px_oklch(0.2_0.06_258/0.45)]">
      {/* Tabs + balances */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[#dbe2ed] dark:border-[#314966] px-3 py-2">
        <div className="flex rounded-lg bg-[#e9eef6] dark:bg-[#213753] p-0.5 text-[11px] font-semibold">
          <span className="flex items-center gap-1 rounded-md bg-white dark:bg-[#152842] px-2 py-1 text-slate-950 dark:text-slate-100 shadow-sm">
            <Zap aria-hidden="true" className="size-3 text-slate-700 dark:text-slate-300" /> Cobrar
          </span>
          <span className="px-2 py-1 text-slate-500 dark:text-slate-400">Historial</span>
        </div>
        <span className="ml-auto flex items-center gap-1 rounded-md border border-[#dbe2ed] dark:border-[#314966] bg-white dark:bg-[#152842] px-2 py-1 text-[10px] font-medium">
          <span className="size-1.5 rounded-full bg-emerald-500" /> Tiempo aire <strong className="tabular-nums">$737.50</strong>
        </span>
        <span className="flex items-center gap-1 rounded-md border border-[#dbe2ed] dark:border-[#314966] bg-white dark:bg-[#152842] px-2 py-1 text-[10px] font-medium">
          <span className="size-1.5 rounded-full bg-amber-500" /> Servicios <strong className="tabular-nums">$0.00</strong>
        </span>
      </div>

      {/* Búsqueda + filtros */}
      <div className="px-3 pt-3">
        <div className="flex items-center gap-2 rounded-lg border border-[#dbe2ed] dark:border-[#314966] bg-white dark:bg-[#152842] px-2.5 py-2 text-[11px] text-slate-400 dark:text-slate-300">
          <Search aria-hidden="true" className="size-3.5 shrink-0" />
          <span className="truncate">Busca compañía, monto o paquete…</span>
        </div>
        <div className="mt-2 flex gap-1 text-[10px]">
          {["Recargas 35", "Paquetes 5", "Servicios 87", "Tarjetas 29"].map((chip, index) => (
            <span
              key={chip}
              className={`rounded-md px-2 py-1 font-medium ${
                index === 0 ? "bg-white dark:bg-[#152842] font-semibold text-slate-950 dark:text-slate-100 shadow-sm" : "text-slate-500 dark:text-slate-400"
              }`}
            >
              {chip}
            </span>
          ))}
        </div>
      </div>

      <div className="grid gap-2 p-3 sm:grid-cols-[1.45fr_1fr]">
        {/* Compañías */}
        <motion.div
          className="grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-1.5"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={{ visible: { transition: { staggerChildren: reducedMotion ? 0 : 0.05 } } }}
        >
          {serviceCarriers.map((carrier) => {
            const isSelected = carrier.name === selected;
            return (
              <motion.button
                key={carrier.name}
                type="button"
                onClick={() => setSelected(carrier.name)}
                variants={{ hidden: { opacity: 0, y: 8 }, visible: { opacity: 1, y: 0 } }}
                transition={{ duration: reducedMotion ? 0 : 0.3, ease: easeOut }}
                whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                aria-pressed={isSelected}
                className={`relative flex h-14 flex-col items-center justify-center gap-1 rounded-lg border bg-white dark:bg-[#152842] px-1 transition-colors ${
                  isSelected ? "border-blue-400 bg-blue-50/40 dark:bg-[#213f65]" : "border-[#dbe2ed] dark:border-[#314966] hover:border-blue-300"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="vendia-service-selected"
                    aria-hidden="true"
                    className="absolute inset-0 rounded-lg ring-2 ring-blue-400"
                    transition={reducedMotion ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <span
                  aria-hidden="true"
                  className={`relative z-10 text-[12px] leading-none tracking-tight ${carrier.weight}`}
                  style={{ color: carrier.tone }}
                >
                  {carrier.label}
                </span>
                <span className="relative z-10 block max-w-full truncate text-[8.5px] font-medium text-slate-600 dark:text-slate-300">
                  {carrier.name}
                </span>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Panel de cobro */}
        <div className="rounded-lg border border-[#dbe2ed] dark:border-[#314966] bg-white dark:bg-[#152842] p-2.5">
          <div className="flex items-center justify-between gap-2 border-b border-[#e6ebf2] dark:border-[#293d57] pb-2">
            <span className="flex items-center gap-1.5 text-[11px] font-semibold">
              <span aria-hidden="true" className="grid size-6 place-items-center rounded-md bg-blue-100 dark:bg-[#254774] text-[10px] font-bold text-blue-700 dark:text-sky-300">
                {active.label.slice(0, 1)}
              </span>
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={active.name}
                  initial={reducedMotion ? false : { opacity: 0, y: 3 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -3 }}
                  transition={{ duration: reducedMotion ? 0 : 0.18 }}
                >
                  {active.name}
                </motion.span>
              </AnimatePresence>
            </span>
            <span className="text-[9px] text-blue-600 dark:text-sky-300">Cambiar</span>
          </div>

          <p className="mt-2 flex items-center gap-1 text-[9px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            <span className="grid size-4 place-items-center rounded-full bg-slate-900 text-[8px] text-white">1</span>
            Número celular
          </p>
          <div className="mt-1 flex items-center gap-1.5 rounded-md border border-blue-300 dark:border-[#47709d] px-2 py-1.5 text-[10px] text-slate-400 dark:text-slate-300">
            <Smartphone aria-hidden="true" className="size-3" />
            <span>Número Celular</span>
            <span className="ml-auto text-[8px]">0/10</span>
          </div>
          <div className="mt-1 flex items-center gap-1.5 rounded-md border border-[#dbe2ed] dark:border-[#314966] px-2 py-1.5 text-[10px] text-slate-400 dark:text-slate-300">
            <Smartphone aria-hidden="true" className="size-3" />
            <span>Repite el número</span>
          </div>

          <p className="mt-2 flex items-center gap-1 text-[9px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            <span className="grid size-4 place-items-center rounded-full bg-slate-900 text-[8px] text-white">2</span>
            Monto
          </p>
          <div className="mt-1 grid grid-cols-4 gap-1">
            {serviceAmounts.map((value) => (
              <motion.button
                key={value}
                type="button"
                onClick={() => setAmount(value)}
                whileTap={reducedMotion ? undefined : { scale: 0.95 }}
                aria-pressed={amount === value}
                className={`relative rounded-md border px-1 py-1 text-center text-[10px] font-semibold transition-colors ${
                  amount === value ? "border-blue-400 text-blue-700 dark:text-sky-300" : "border-[#dbe2ed] dark:border-[#314966] text-slate-700 dark:text-slate-300"
                }`}
              >
                {amount === value && (
                  <motion.span
                    layoutId="vendia-service-amount"
                    aria-hidden="true"
                    className="absolute inset-0 rounded-md bg-blue-50 dark:bg-[#213f65]"
                    transition={reducedMotion ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative z-10 block tabular-nums">${value}</span>
                <span className="relative z-10 block text-[8px] font-normal text-slate-500 dark:text-slate-400">{value / 10} día{value === 10 ? "" : "s"}</span>
              </motion.button>
            ))}
          </div>

          <div className="mt-2 flex items-center justify-between rounded-md bg-slate-100 dark:bg-[#213753] px-2 py-1.5">
            <span className="text-[9px] font-semibold uppercase text-slate-500 dark:text-slate-400">Total a cobrar</span>
            <motion.span
              key={amount}
              initial={reducedMotion ? false : { scale: 1.15, color: "#0063FD" }}
              animate={{ scale: 1, color: "#0f172a" }}
              transition={{ duration: reducedMotion ? 0 : 0.3, ease: easeOut }}
              className="text-sm font-bold tabular-nums"
            >
              ${amount.toFixed(2)}
            </motion.span>
          </div>
          <div className="mt-1.5 grid grid-cols-3 rounded-md bg-[#e9eef6] dark:bg-[#213753] p-0.5 text-center text-[9px] font-medium text-slate-500 dark:text-slate-400">
            <span className="rounded bg-white dark:bg-[#152842] py-1 text-slate-900 dark:text-slate-100 shadow-sm">Efectivo</span>
            <span className="py-1">Tarjeta</span>
            <span className="py-1">Transf.</span>
          </div>
          <motion.div
            animate={reducedMotion ? undefined : { boxShadow: ["0 0 0 0 rgb(16 185 129 / 0)", "0 0 0 4px rgb(16 185 129 / 0.18)", "0 0 0 0 rgb(16 185 129 / 0)"] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            className="mt-1.5 flex items-center justify-center gap-1 rounded-md bg-emerald-500 py-1.5 text-[10px] font-semibold text-white"
          >
            <Zap aria-hidden="true" className="size-3" />
            Cobrar
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function ReportsPreview() {
  return (
    <div className="rounded-xl border border-[#dbe2ed] dark:border-[#314966] bg-[#f5f7fa] dark:bg-[#101f34] p-3 text-slate-950 dark:text-slate-100 sm:p-4">
      <div className="flex items-center justify-between gap-2 text-sm">
        <span className="font-semibold">Reportes</span>
        <span className="rounded-full bg-blue-100 dark:bg-[#254774] px-2.5 py-1 text-xs font-medium text-blue-800 dark:text-sky-200">Semanal</span>
      </div>
      <dl className="mt-3 grid grid-cols-2 gap-2">
        {[
          { label: "Ventas totales", value: "$155,971.50", tone: "bg-[#142c53] text-white" },
          { label: "Utilidad neta", value: "$11,238.90", tone: "bg-emerald-50 dark:bg-[#15382f] text-emerald-950 dark:text-emerald-200" },
          { label: "Ticket promedio", value: "$40.47", tone: "bg-sky-50 dark:bg-[#183752] text-sky-950 dark:text-sky-200" },
          { label: "Transacciones", value: "3,854", tone: "bg-slate-100 dark:bg-[#213753] text-slate-950 dark:text-slate-100" },
        ].map(({ label, value, tone }) => (
          <div key={label} className={`min-w-0 rounded-lg border border-black/5 dark:border-white/10 px-2.5 py-2 ${tone}`}>
            <dt className="text-[11px]">{label}</dt>
            <dd className="mt-0.5 text-sm font-bold tracking-tight tabular-nums sm:text-base">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-3 rounded-lg border border-blue-100 dark:border-[#2b466a] bg-white dark:bg-[#152842] p-2.5">
        <p className="text-xs font-semibold">Tendencia de ventas</p>
        <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-300">Vista ilustrativa · lunes a domingo</p>
        <div aria-hidden="true" className="mt-2 h-9 bg-[repeating-linear-gradient(to_bottom,transparent_0px,transparent_10px,#e2e8f0_10px,#e2e8f0_11px)]">
          <div className="h-full bg-gradient-to-b from-[#25477a] to-blue-100 dark:to-[#285482] [clip-path:polygon(0_10%,8%_31%,16%_45%,25%_32%,33%_27%,50%_27%,66%_31%,83%_20%,100%_15%,100%_100%,0_100%)]" />
        </div>
      </div>
    </div>
  );
}


const vendiaFeatureSurface =
  "glass-sheen relative isolate overflow-hidden rounded-3xl bg-[#0b1730]/95 bg-[radial-gradient(ellipse_at_top_right,#225da5_0%,#122d57_44%,transparent_78%)] text-white backdrop-blur-xl before:-z-10 before:opacity-30 dark:bg-[#0b1730]/95 dark:bg-[radial-gradient(ellipse_at_52%_110%,#245789,transparent_79%)] shadow-[0_16px_36px_-24px_#133965a6] dark:shadow-[0_16px_36px_-24px_#000b]";

function FeatureCard({ feature }: { feature: (typeof VENDIA_FEATURES)[number] }) {
  const isReport = feature.visual === "reports";

  return (
    <div
      className={`${vendiaFeatureSurface} flex h-full flex-col px-4 pt-5 sm:px-8 sm:pt-8`}
    >
      <h3 className="text-balance text-[clamp(1.5rem,2.6vw,2.1rem)] font-bold leading-[1.08] tracking-[-0.04em]">
        {feature.title}
      </h3>
      <p className="mt-3 max-w-md text-[15px] leading-6 text-blue-100">{feature.description}</p>
      <div className="mt-auto pt-5 sm:pt-8">
        <div className={`mb-1 ml-1 origin-bottom-right opacity-95 brightness-90 [mask-image:linear-gradient(to_bottom,black_0%,black_88%,transparent_100%)] sm:ml-4 dark:brightness-100 ${isReport ? "sm:rotate-[2deg]" : "sm:-rotate-[2deg]"}`}>
          {isReport ? <ReportsPreview /> : <InventoryPreview />}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

const businesses = [
  "Abarrotes",
  "Minisúper",
  "Tiendas de conveniencia",
  "Papelerías",
  "Refaccionarias",
];

const startSteps = [
  { title: "Te mostramos una demo", detail: "Vemos tu caja y cómo vendes hoy." },
  { title: "Instalamos y configuramos", detail: "Dejamos Vendia listo en tu computadora y equipo." },
  { title: "Capacitamos a tu equipo", detail: "Incluida: tus cajeros aprenden a usarlo.", promise: true },
  { title: "Te acompañamos", detail: "Soporte mientras uses el sistema.", promise: true },
];

/*
 * TODO (confirmar con JRP Core antes de agregar):
 * - ¿Funciona sin internet?
 * - ¿Emite facturas (CFDI)?
 * - Precio o forma de cobro (pago único / mensual).
 */
const faqs = [
  {
    q: "¿Incluye capacitación?",
    a: "Sí. Cuando instalamos Vendia, capacitamos a tu equipo para que pueda cobrar, dar de alta productos y hacer cortes desde el primer día.",
  },
  {
    q: "¿Qué pasa si tengo dudas después?",
    a: "Tienes soporte mientras uses el sistema con nosotros: te ayudamos con dudas, ajustes y cualquier problema del día a día.",
  },
  {
    q: "¿Funciona con mi lector, impresora o báscula?",
    a: "Vendia trabaja con lectores de código de barras, impresoras de tickets térmicos, cajones de dinero y básculas. Si ya tienes equipo, revisamos que sea compatible antes de instalar.",
  },
  {
    q: "¿Cuánto cuesta?",
    a: "Depende de cuántas cajas tengas y del equipo que necesites. Cuéntanos de tu negocio y te enviamos una cotización sin compromiso.",
  },
];

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export function ProductVendia() {
  const reducedMotion = useReducedMotion() === true;

  return (
    <>
      {/* Hero: centered copy, wide app window below */}
      <section aria-labelledby="vendia-title" className="relative isolate overflow-hidden px-5 pb-16 pt-14 sm:px-8 sm:pt-20 lg:px-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_65%_27rem_at_50%_9rem,#cfe4ff,transparent_75%)] dark:bg-[radial-gradient(ellipse_65%_27rem_at_50%_9rem,#153459,transparent_75%)]"
        />
        <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
          <h1 id="vendia-title" className="relative isolate font-heading text-[clamp(5rem,27vw,14rem)] font-bold leading-[0.98] tracking-[-0.065em]">
            <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 size-[2.45em] -translate-x-1/2 -translate-y-1/2 sm:size-[2.7em] bg-[url('/vendia/mark-transparent.svg')] bg-contain bg-center bg-no-repeat -z-10 opacity-[0.21] dark:opacity-[0.31]" />
            <span className="hero-title-word inline-block">
              <span className="hero-title-gradient product-wordmark inline-block">Vendia</span>
            </span>
          </h1>
          <p className="mt-2 max-w-2xl text-balance font-heading text-[clamp(1.95rem,6vw,3.25rem)] font-semibold leading-[1.1] tracking-[-0.04em] text-foreground">
            <SectionTitleWords
              text="Cobra rápido, controla tu inventario y"
              accent="cierra caja sin descuadres."
              accentClassName="font-accent text-[1.08em] font-normal italic tracking-[-0.02em]"
            />
          </p>
          <p className="mt-5 max-w-xl text-pretty text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            Punto de venta para comercios: caja, inventario, recargas y reportes en un solo sistema que se
            instala en tu computadora.
          </p>
          <div className="responsive-actions order-1 mt-5 flex flex-wrap justify-center gap-3 lg:order-none lg:mt-8">
            <a
              href="https://wa.me/529861133052?text=Hola%20JRP%20Core%2C%20quiero%20pedir%20una%20demo%20de%20Vendia."
              className="glass-cta glass-cta-primary inline-flex min-h-12 items-center justify-between gap-4 rounded-xl pl-4 pr-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring motion-safe:transition-colors"
            >
              Pedir una demo
              <span aria-hidden="true" className="glass-cta-icon grid size-8 shrink-0 place-items-center rounded-lg">
                <ArrowRight className="size-4" />
              </span>
            </a>
            <a
              href="#funciones"
              className="glass-cta inline-flex min-h-12 items-center justify-between gap-4 rounded-xl pl-4 pr-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring motion-safe:transition-colors"
            >
              Ver funciones
              <span aria-hidden="true" className="glass-cta-icon grid size-8 shrink-0 place-items-center rounded-lg">
                <ArrowDown className="size-4" />
              </span>
            </a>
          </div>
          <ul className="order-2 mt-5 flex flex-wrap justify-center gap-x-5 lg:order-none lg:mt-7 gap-y-2 text-[13px] font-medium text-foreground/80">
            {["Capacitación incluida", "Soporte mientras lo uses", "App instalable"].map((item) => (
              <li key={item} className="inline-flex items-center gap-1.5">
                <Check aria-hidden="true" className="size-4 text-emerald-600" strokeWidth={2.5} />
                {item}
              </li>
            ))}
          </ul>
          <ScrollReveal yOffset={32} delay={0.1} className="mx-auto mt-8 w-full min-w-0 lg:mt-14">
            {/* Animated recreation of the real Terminal de Venta (has its own window bar) */}
            <div className="overflow-hidden rounded-2xl border border-border bg-surface-raised shadow-[0_1px_2px_oklch(0.2_0.05_258/0.06),0_40px_80px_-48px_oklch(0.2_0.06_258/0.5)]">
              <VendiaTerminal />
            </div>
          </ScrollReveal>
        </div>

        <div className="mx-auto mt-8 flex max-w-5xl flex-col items-center gap-3 sm:mt-10">
          <p className="text-sm font-semibold text-muted-foreground">Para comercios como el tuyo</p>
          <ul className="flex flex-wrap justify-center gap-2">
            {businesses.map((label) => (
              <li
                key={label}
                className="rounded-lg bg-brand-soft/65 px-3 py-1.5 text-sm font-medium text-brand-strong dark:bg-sky-300/10"
              >
                {label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Features: cards with live mini frames of the system */}
      <section id="funciones" className="scroll-mt-20 bg-[radial-gradient(ellipse_at_50%_50%,#e9f3ff,transparent_74%)] px-4 py-12 sm:px-8 sm:py-24 lg:px-10 dark:bg-none">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-7 max-w-[18ch] text-balance text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.05] tracking-[-0.045em] text-foreground sm:mb-14">
            <SectionTitleWords text="Todo lo que pasa en tu caja, en un solo lugar." />
          </h2>

          <section aria-labelledby="vendia-ventas" className={`${vendiaFeatureSurface} mb-5 p-4 sm:mb-10 sm:p-9 lg:p-12`}>
            <div className="grid gap-5 sm:gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center lg:gap-12">
              <div>
                <h3 id="vendia-ventas" className="max-w-[22ch] text-balance text-3xl font-bold leading-[1.06] tracking-tight text-white sm:text-4xl">
                  Tu caja sigue vendiendo, cliente tras cliente
                </h3>
                <p className="mt-4 max-w-md text-[15px] leading-7 text-slate-300">
                  Atiende a varios clientes sin cerrar la venta anterior. Cada carrito se queda guardado y lo retomas cuando quieras.
                </p>
                <ul className="mt-7 space-y-4">
                  <li className="flex gap-3">
                    <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/5 font-mono text-[11px] font-semibold text-white">
                      01
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-white">Abre otra venta y retoma la anterior</span>
                      <span className="mt-1 block text-sm leading-6 text-slate-300">
                        Pulsa <strong className="font-semibold text-white">+ Nueva</strong> para atender al siguiente. Vuelve a <strong className="font-semibold text-white">Venta #1</strong> y su carrito sigue ahí.
                      </span>
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/5 font-mono text-[11px] font-semibold text-white">
                      02
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-white">Agrega productos al carrito</span>
                      <span className="mt-1 block text-sm leading-6 text-slate-300">
                        Busca por nombre o pulsa <strong className="font-semibold text-white">+ Agregar</strong> en Productos rápidos.
                      </span>
                    </span>
                  </li>
                </ul>
              </div>
              <div className="min-w-0 brightness-90 dark:brightness-100">
                <SalesPreview />
              </div>
            </div>
          </section>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12 lg:gap-6">
            <section aria-labelledby="vendia-recargas" className={`${vendiaFeatureSurface} p-4 sm:p-9 md:col-span-2 lg:col-span-12`}>
              <div className="grid gap-5 sm:gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-center">
                <div className="lg:order-2">
                  <h3 id="vendia-recargas" className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">Ofrece recargas y cobra servicios desde tu caja</h3>
                  <p className="mt-4 max-w-lg text-sm leading-6 text-blue-100 sm:text-base">
                    Agrega recargas de tiempo aire y cobro de servicios a tu negocio. JRP Core es tu proveedor de recargas y te ayuda a empezar.
                  </p>
                  <a
                    href="/recargas"
                    className="glass-cta mt-6 inline-flex min-h-12 items-center justify-between gap-4 rounded-xl pl-4 pr-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-safe:transition-colors"
                  >
                    Conoce el servicio de recargas
                    <span aria-hidden="true" className="glass-cta-icon grid size-8 shrink-0 place-items-center rounded-lg">
                      <ArrowRight className="size-4" />
                    </span>
                  </a>
                </div>
                <div className="min-w-0 brightness-90 lg:order-1 dark:brightness-100">
                  <ServicesPreview />
                </div>
              </div>
            </section>

            {VENDIA_FEATURES.map((feature, index) => (
              <ScrollReveal
                key={feature.title}
                delay={reducedMotion ? 0 : 0.05 + (index % 2) * 0.08}
                yOffset={24}
                viewportAmount={0.2}
                className="lg:col-span-6"
              >
                <FeatureCard feature={feature} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Compatible hardware: annotated photo + legend */}
      <section className="px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <SectionLabel>02 / equipo</SectionLabel>
            <h2 className="mt-5 text-balance text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.05] tracking-[-0.045em] text-foreground">
              <SectionTitleWords text="Funciona con el equipo de tu mostrador." />
            </h2>
          </div>

          <div className="mt-12">
            <VendiaHardware phoneScreen="/vendia/vendia-stock-inventario.webp" />
          </div>
        </div>
      </section>

      {/* How to start */}
      <section className="px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        <div className="mx-auto max-w-6xl rounded-[2rem] bg-canvas px-6 py-12 sm:px-10 sm:py-14 lg:px-14">
          <SectionLabel>03 / cómo empiezas</SectionLabel>
          <h2 className="mt-5 max-w-[20ch] text-balance text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.05] tracking-[-0.045em] text-foreground">
            <SectionTitleWords text="De la demo a tu primera venta, te acompañamos." />
          </h2>
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {startSteps.map(({ title, detail, promise }, index) => (
              <li key={title} className="rounded-2xl border border-border bg-surface-raised p-5">
                <span className="flex size-10 items-center justify-center rounded-full bg-[#0b1120] font-accent text-lg italic text-white">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="mt-4 text-[17px] font-bold tracking-[-0.02em] text-foreground">{title}</p>
                <p className={`mt-1.5 text-sm leading-6 ${promise ? "font-medium text-emerald-700" : "text-muted-foreground"}`}>
                  {detail}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ: centered heading, accordion below */}
      <section className="px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <SectionLabel>04 / preguntas</SectionLabel>
            <h2 className="mt-5 text-balance text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.05] tracking-[-0.045em] text-foreground">
              <SectionTitleWords text="Lo que más nos preguntan." />
            </h2>
          </div>
          <div className="mt-10 divide-y divide-border border-y border-border">
            {faqs.map(({ q, a }) => (
              <details key={q} className="group py-1">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-[17px] font-semibold text-foreground [&::-webkit-details-marker]:hidden">
                  {q}
                  <ChevronDown
                    aria-hidden="true"
                    className="size-5 shrink-0 text-muted-foreground transition-transform duration-300 group-open:rotate-180"
                  />
                </summary>
                <p className="pb-5 pr-8 text-[15px] leading-7 text-muted-foreground">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
