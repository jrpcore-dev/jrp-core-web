"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { CalendarDays, Check, ChevronLeft, ChevronRight, Clock3, List, Plus, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const week = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];
const times = ["09:00", "14:00", "15:00", "16:00", "17:00", "18:00"];
const field = "mt-1 flex min-w-0 items-center rounded-[1cqw] border border-[#a9a08d] dark:border-[#6b685d] px-[1.2cqw] py-[0.9cqw] text-[#33352a] dark:text-[#e3dfd5]";
const lime = "bg-[#4e6621] dark:bg-[#d6ea8d] text-[#fffdf8] dark:text-[#222818]";

function NewAppointment({ filled, ready }: { filled: boolean; ready: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 z-10 grid place-items-center bg-[#302c21]/35 dark:bg-black/65"
    >
      <motion.div
        initial={{ opacity: 0, y: 12, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 8, scale: 0.98 }}
        transition={{ duration: 0.28 }}
        className="w-[68%] overflow-hidden rounded-[1.6cqw] border border-[#ded6c6] dark:border-[#454134] bg-[#fffdf8] dark:bg-[#1c1c19] shadow-xl"
      >
        <div className="flex items-center gap-[1cqw] border-b border-[#ded6c6] dark:border-[#39362d] px-[2.1cqw] py-[1.4cqw]">
          <CalendarDays className="size-[2.1cqw] text-[#4e6621] dark:text-[#d6ea8d]" />
          <p className="filum-title text-[2.55cqw] font-bold">Nueva cita</p>
          <X className="ml-auto size-[1.8cqw] text-[#5d5c51] dark:text-[#cbc6ba]" />
        </div>
        <div className="space-y-[1.35cqw] px-[2.1cqw] py-[1.5cqw]">
          <div className="grid grid-cols-2 gap-[1.6cqw]">
            <div>Cliente<span className={field}>{filled ? "Mateo Rivera" : "Nombre y apellido"}</span></div>
            <div>Barbero<span className={field}>{filled ? "Diego" : "Elige un barbero"}</span></div>
          </div>
          <div>
            <p>Servicio</p>
            <div className={`mt-1 flex w-1/2 items-center justify-between rounded-[1cqw] border px-[1.2cqw] py-[0.75cqw] ${filled ? "border-[#859559] dark:border-[#a4b46b] bg-[#e9ecde] dark:bg-[#2c3021]" : "border-[#ded6c6] dark:border-[#39362d] bg-[#f3f1ea] dark:bg-[#151513]"}`}>
              <span><b className="block">Corte clásico</b><small className="text-[#5d5c51] dark:text-[#cbc6ba]">45 min · $120.00</small></span>
              <span className={`grid size-[1.7cqw] place-items-center rounded-full border border-[#859559] dark:border-[#849052] ${filled ? lime : ""}`}>{filled && <Check className="size-[1.1cqw]" />}</span>
            </div>
          </div>
          <div className="border-t border-[#ded6c6] dark:border-[#39362d] pt-[1cqw]">
            <p className="filum-title mb-[0.7cqw] font-bold">Fecha y hora</p>
            <div className="rounded-[1.1cqw] border border-[#ded6c6] dark:border-[#39362d] bg-[#f3f1ea] dark:bg-[#151513] p-[0.8cqw]">
              <p className="mb-[0.65cqw] text-center font-semibold">7–13 de dic de 2026</p>
              <div className="grid grid-cols-7 gap-[0.55cqw] text-center">
                {week.map((day, index) => {
                  const selected = index === (filled ? 1 : 0);
                  return <span key={day} className={`rounded-[0.7cqw] border border-[#ded6c6] dark:border-[#39362d] py-[0.45cqw] ${selected ? lime : "bg-[#fffdf8] dark:bg-[#1d1d1a] text-[#5d5c51] dark:text-[#cbc6ba]"}`}>{day}<b className="block text-[1.75cqw]">{index + 7}</b></span>;
                })}
              </div>
            </div>
            <div className="mt-[0.8cqw] flex items-center gap-[0.65cqw]">
              <Clock3 className="size-[1.45cqw] text-[#765528] dark:text-[#baa279]" />
              <span>{filled ? "Horas disponibles" : "Elige un servicio y un barbero"}</span>
              {filled && <span className={`rounded-[0.6cqw] px-[0.8cqw] py-[0.35cqw] ${lime}`}>09:00</span>}
            </div>
          </div>
        </div>
        <div className="flex justify-end border-t border-[#ded6c6] dark:border-[#39362d] px-[2.1cqw] py-[1cqw]">
          <motion.span animate={ready ? { scale: [1, 0.93, 1] } : { scale: 1 }} className={`inline-flex items-center gap-[0.65cqw] rounded-[0.8cqw] px-[1.2cqw] py-[0.65cqw] font-semibold ${filled ? lime : "bg-[#8d9c68] dark:bg-[#747c50] text-[#202419]"}`}>
            <Check className="size-[1.35cqw]" /> Agendar cita
          </motion.span>
        </div>
      </motion.div>
    </motion.div>
  );
}

function Agenda({ booked, reduceMotion }: { booked: boolean; reduceMotion: boolean }) {
  return (
    <div className="flex h-full flex-col p-[2.3cqw]">
      <div className="mb-[1.5cqw] flex items-center justify-between">
        <p className="filum-title text-[3.4cqw] leading-none font-bold">Gestión de citas</p>
        <span className={`inline-flex items-center gap-[0.6cqw] rounded-[0.85cqw] px-[1.1cqw] py-[0.7cqw] font-semibold ${lime}`}><Plus className="size-[1.5cqw]" /> Nueva cita</span>
      </div>
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-[1.5cqw] border border-[#ded6c6] dark:border-[#3a372e] bg-[#fffdf8] dark:bg-[#1c1c19]">
        <div className="flex items-center gap-[1.5cqw] border-b border-[#ded6c6] dark:border-[#39362d] px-[1.7cqw] py-[1.4cqw]">
          <span className="rounded-[0.75cqw] border border-[#a9a08d] dark:border-[#656157] px-[0.8cqw] py-[0.35cqw]">Hoy</span>
          <ChevronLeft className="size-[1.45cqw]" /><ChevronRight className="size-[1.45cqw]" />
          <CalendarDays className="size-[1.7cqw] text-[#765528] dark:text-[#baa279]" />
          <span className="filum-title text-[2cqw] font-bold">{booked ? "Martes, 8 de diciembre de 2026" : "Lunes, 7 de diciembre de 2026"}</span>
          <span className="ml-auto rounded-[0.8cqw] bg-[#e9ecde] dark:bg-[#292a22] px-[0.8cqw] py-[0.35cqw] text-[#4e6621] dark:text-[#d6ea8d]">Día</span>
        </div>
        <div className="flex items-center gap-[1.2cqw] border-b border-[#ded6c6] dark:border-[#39362d] px-[1.7cqw] py-[1cqw]">
          <span>{booked ? "1 cita en el día" : "0 citas en el día"}</span>
          <span className="inline-flex items-center gap-[0.55cqw] rounded-[0.7cqw] bg-[#e9ecde] dark:bg-[#292a22] px-[0.8cqw] py-[0.4cqw] text-[#4e6621] dark:text-[#d6ea8d]">
            {booked ? <List className="size-[1.35cqw]" /> : <CalendarDays className="size-[1.35cqw]" />}{booked ? "Lista" : "Calendario"}
          </span>
          <span className="ml-auto text-[#5d5c51] dark:text-[#cbc6ba]">Todas {booked ? "1" : "0"} · Pendientes {booked ? "1" : "0"}</span>
        </div>
        {booked ? (
          <motion.div initial={reduceMotion ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="m-[2cqw] grid grid-cols-[auto_1fr_auto] items-center gap-[1.4cqw] rounded-[1.2cqw] border border-[#859559] dark:border-[#9ca960] px-[1.3cqw] py-[1.5cqw]">
            <span className="rounded-[0.8cqw] bg-[#f2e8d7] dark:bg-[#383225] px-[1cqw] py-[0.75cqw] font-semibold text-[#765528] dark:text-[#debe88]">09:00</span>
            <div><p className="filum-title text-[2.2cqw] font-bold">Mateo Rivera</p><p className="text-[#5d5c51] dark:text-[#cbc6ba]">Corte clásico · Diego · 45 min</p><span className="text-[#4e6621] dark:text-[#d6ea8d]">Recién agendada</span></div>
            <div className="text-right"><span className="rounded-full bg-[#fcf0d5] dark:bg-[#393123] px-[0.7cqw] text-[#8a5617] dark:text-[#e6ba75]">Pendiente</span><p className="mt-[0.6cqw] font-semibold">$120.00</p></div>
            <div className="col-span-3 flex justify-end gap-[1.8cqw] text-[#5d5c51] dark:text-[#cbc6ba]">
              <span className={`rounded-[0.7cqw] px-[0.9cqw] py-[0.45cqw] ${lime}`}>Iniciar</span>
              <span className="self-center">Reprogramar</span>
              <span className="self-center text-[#a24230] dark:text-[#e4a497]">Cancelar</span>
            </div>
          </motion.div>
        ) : (
          <div className="grid flex-1 grid-cols-[11%_1fr_1fr] grid-rows-[auto_repeat(6,minmax(0,1fr))]">
            {["Hora", "Diego", "Alex"].map((label) => <span key={label} className="border-r border-b border-[#ded6c6] dark:border-[#39362d] bg-[#efede6] dark:bg-[#272621] p-[0.9cqw] font-semibold">{label}</span>)}
            {times.map((time, index) => (
              <div key={time} className="contents">
                <span className="border-r border-b border-[#ded6c6] dark:border-[#39362d] p-[0.7cqw] text-[#5d5c51] dark:text-[#cbc6ba]">{time}</span>
                <span className="border-r border-b border-[#ded6c6] dark:border-[#39362d] p-[0.7cqw] text-[#5d5c51] dark:text-[#cbc6ba]">{index === 0 ? "Sin citas · Mostrar horas" : ""}</span>
                <span className="border-b border-[#ded6c6] dark:border-[#39362d]" />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function FilumHeroTablet() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const reduceMotion = useReducedMotion() === true;
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduceMotion) {
      const timer = window.setTimeout(() => setPhase(4), 0);
      return () => window.clearTimeout(timer);
    }
    const timers = [1100, 2350, 3900, 4500].map((delay, index) =>
      window.setTimeout(() => setPhase(index + 1), delay),
    );
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [inView, reduceMotion]);

  const booked = phase === 4;

  return (
    <div ref={ref} className="mx-auto mt-8 w-full max-w-4xl sm:mt-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        className="@container relative rounded-[1.2rem] border border-slate-500/70 bg-[#0a0d12] p-2.5 font-sans text-left shadow-[0_32px_78px_-32px_#0d234cb3] sm:rounded-[2rem] sm:p-4 motion-reduce:opacity-100! motion-reduce:transform-none!"
      >
        <span aria-hidden="true" className="absolute top-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-slate-500 sm:top-1.5" />
        <div role="img" aria-label="Demostración de Filum en tablet: una cita se agenda desde el calendario y aparece pendiente en la lista." className="relative aspect-[1.65] overflow-hidden rounded-[0.75rem] bg-[#f3f1ea] dark:bg-[#151513] text-[1.5cqw] leading-snug text-[#24251f] dark:text-[#f3f0e8] sm:rounded-[1.4rem]">
          <div aria-hidden="true" className="absolute inset-0">
            <Agenda booked={booked} reduceMotion={reduceMotion} />
            <AnimatePresence>
              {phase > 0 && !booked && !reduceMotion && <NewAppointment filled={phase >= 2} ready={phase === 3} />}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
