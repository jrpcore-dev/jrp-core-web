"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Banknote } from "lucide-react";
import { useState } from "react";

const currency = new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN" });
const inputClass = "mt-1 block min-h-11 w-full rounded-lg border border-blue-200 dark:border-[#365276] bg-white dark:bg-[#152842] px-3 text-sm text-[#0b1730] dark:text-slate-100 focus-visible:outline-2 focus-visible:outline-blue-700 dark:focus-visible:outline-sky-300";

type Category = { kind: string; title: string; rate: number };

export function RecargasCalculator({ categories }: { categories: readonly Category[] }) {
  const reducedMotion = useReducedMotion() === true;
  const [selected, setSelected] = useState(categories[0].kind);
  const [dailyAmount, setDailyAmount] = useState("1000");
  const [sellingDays, setSellingDays] = useState("30");
  const category = categories.find(({ kind }) => kind === selected) ?? categories[0];
  const amount = Number(dailyAmount);
  const days = Number(sellingDays);
  const valid = dailyAmount !== "" && sellingDays !== "" && Number.isFinite(amount) && amount >= 0 && Number.isInteger(days) && days >= 1 && days <= 31;
  const daily = amount * (category.rate / 100);
  const monthly = daily * days;

  return (
    <div className="mt-5 w-full">
      <fieldset className="min-w-0">
        <legend className="text-xs font-semibold text-[#183461] dark:text-sky-100">Qué vendes</legend>
        <div className="mt-2 grid grid-cols-3 gap-1.5 sm:gap-2">
          {categories.map(({ kind, title, rate }) => (
            <label key={kind} className="relative min-w-0 cursor-pointer">
              <input
                type="radio"
                name="recargas-category"
                value={kind}
                checked={selected === kind}
                onChange={() => setSelected(kind)}
                className="peer sr-only"
              />
              <span className="flex h-full flex-col justify-between gap-2 rounded-xl border border-blue-200 dark:border-[#365276] bg-white dark:bg-[#152842] px-2 py-2.5 text-[#183461] dark:text-sky-100 transition-colors hover:border-blue-400 hover:bg-blue-50 dark:hover:bg-[#213f65] peer-checked:border-[#183461] dark:peer-checked:border-sky-400 peer-checked:bg-[#183461] dark:peer-checked:bg-[#24578f] peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-blue-700 dark:peer-focus-visible:outline-sky-300 sm:px-3">
                <span className="text-[11px] leading-tight font-semibold sm:text-xs">{title}</span>
                <span className="flex flex-wrap items-baseline gap-x-1">
                  {kind === "recargas" && <span className="text-[10px]">Hasta</span>}
                  <span className="text-lg leading-none font-bold tabular-nums">{rate}%</span>
                </span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <label className="text-xs font-semibold text-[#183461] dark:text-sky-100">
          Monto diario (MXN)
          <input type="number" inputMode="decimal" min="0" step="0.01" value={dailyAmount} onChange={(event) => setDailyAmount(event.target.value)} className={inputClass} />
        </label>
        <label className="text-xs font-semibold text-[#183461] dark:text-sky-100">
          Días de venta al mes
          <input type="number" inputMode="numeric" min="1" max="31" step="1" value={sellingDays} onChange={(event) => setSellingDays(event.target.value)} className={inputClass} />
        </label>
      </div>
      <dl aria-live="polite" className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-[#0b1730] bg-[radial-gradient(ellipse_at_95%_0%,#204d88,transparent_78%)] p-4 text-white">
        <div className="min-w-0">
          <dt className="flex min-h-6 items-center text-xs text-blue-100">Estimado diario</dt>
          <dd className="mt-1 break-words font-semibold tabular-nums">{valid ? currency.format(daily) : "—"}</dd>
        </div>
        <div className="min-w-0 border-l border-white/15 pl-3">
          <dt className="flex min-h-6 items-center gap-2 text-xs text-blue-100">
            Estimado al mes
            {valid && (
              <span aria-hidden="true" className="relative inline-flex h-5 w-7 shrink-0 items-center">
                <span className="absolute top-1 left-1 h-3.5 w-5.5 rotate-12 rounded-sm border border-sky-200/35 bg-[#183461]" />
                <motion.span
                  key={monthly}
                  initial={reducedMotion ? false : { y: 4, rotate: -11, scale: 0.9 }}
                  animate={{ y: 0, rotate: -6, scale: 1 }}
                  transition={{ duration: reducedMotion ? 0 : 0.32 }}
                  className="relative inline-flex rounded-sm border border-sky-200/60 bg-[#1d4578] px-1 text-sky-100"
                >
                  <Banknote className="size-3.5" />
                </motion.span>
              </span>
            )}
          </dt>
          <dd className="mt-1 break-words text-xl font-bold text-sky-200 tabular-nums">{valid ? currency.format(monthly) : "—"}</dd>
        </div>
      </dl>
      <p className="mt-2 text-xs leading-5 text-slate-600 dark:text-slate-300">
        {valid ? "Estimación bruta con el porcentaje de referencia. Confirma la comisión aplicable y los cargos con JRP Core." : "Ingresa un monto válido y entre 1 y 31 días de venta."}
      </p>
    </div>
  );
}

