import { ScrollReveal } from "@/components/product-page-shared";
import { filumBitter } from "@/lib/filum-font";

const appointments = [
  { time: "11:15", client: "Mateo R.", barber: "Diego", status: "Finalizada" },
  { time: "11:27", client: "Cliente sin cita", barber: "Alex", status: "Finalizada" },
  { time: "12:15", client: "Ángel M.", barber: "Diego", status: "Finalizada" },
  { time: "15:30", client: "Luis G.", barber: "Diego", status: "No asistió" },
];

const week = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];

function DesktopAgenda() {
  return (
    <div className="rounded-sm bg-[#f3f1ea] dark:bg-[#171715] p-[3%] text-[#24251f] dark:text-[#f3f0e8]">
      <div className="mb-[3%] flex items-center justify-between gap-1">
        <p className="filum-title text-[3.9cqw] leading-none font-bold">Gestión de citas</p>
        <span className="rounded-sm bg-[#4e6621] dark:bg-[#d6ea8d] px-[2%] py-[1%] text-[#fffdf8] dark:text-[#25291a]">+ Nueva cita</span>
      </div>
      <div className="rounded-md border border-[#ded6c6] dark:border-[#3a372e] bg-[#fffdf8] dark:bg-[#1d1d1a]">
        <p className="border-b border-[#ded6c6] dark:border-[#38362d] px-[3%] py-[2%] filum-title text-[2.9cqw] font-bold">Sábado, 5 de diciembre</p>
        <div className="flex justify-between border-b border-[#ded6c6] dark:border-[#38362d] px-[3%] py-[2%] text-[#5d5c51] dark:text-[#c8c4b9]">
          <span>4 citas en el día</span><span className="text-[#4e6621] dark:text-[#d6ea8d]">Lista</span>
        </div>
        <ul className="grid gap-[0.8cqw] p-[3%]">
          {appointments.map(({ time, client, barber, status }) => (
            <li key={time} className="grid grid-cols-[auto_1fr_auto] items-center gap-[2%] rounded-sm border border-[#ded6c6] dark:border-[#373a34] bg-[#f8f6ef] dark:bg-[#242523] px-[2%] py-[1%]">
              <span className="text-[#5d5c51] dark:text-[#c8c4b9] tabular-nums">{time}</span>
              <span>{client}<small className="block text-[#5d5c51] dark:text-[#c8c4b9]">Corte clásico · {barber}</small></span>
              <span className="rounded-full bg-[#e8eee4] dark:bg-[#303b32] px-1 text-[#446044] dark:text-[#c2e0ca]">{status}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function TabletAgenda() {
  return (
    <div className="rounded-sm bg-[#f3f1ea] dark:bg-[#191916] p-[4%] text-[#24251f] dark:text-[#f3f0e8]">
      <p className="filum-title text-[min(5cqw,2.25rem)] leading-none font-bold">Gestión de citas</p>
      <div className="mt-[4%] overflow-hidden rounded-md border border-[#ded6c6] dark:border-[#3c392f]">
        <p className="flex justify-between border-b border-[#ded6c6] dark:border-[#3c392f] px-[3%] py-[3%]"><span>Sábado, 5 de diciembre</span><span className="text-[#4e6621] dark:text-[#d6ea8d]">Día</span></p>
        <p className="bg-[#f8f6ef] dark:bg-[#22221e] px-[3%] py-[2%] text-[#4e6621] dark:text-[#d6ea8d]">Calendario</p>
        <div className="grid grid-cols-[15%_1fr_1fr]">
          <span className="border-b border-[#ded6c6] dark:border-[#3c392f] p-1">Hora</span>
          <span className="border-b border-l border-[#ded6c6] dark:border-[#3c392f] p-1">Diego</span>
          <span className="border-b border-l border-[#ded6c6] dark:border-[#3c392f] p-1">Alex</span>
          <span className="border-b border-[#ded6c6] dark:border-[#3c392f] p-1">11:00</span>
          <ScrollReveal yOffset={6} delay={0.3} className="m-0.5 rounded-sm border-l-2 border-[#91a482] dark:border-[#afc5ac] bg-[#e8eee4] dark:bg-[#303630] p-1 motion-reduce:opacity-100! motion-reduce:transform-none!">Mateo R.</ScrollReveal>
          <ScrollReveal yOffset={6} delay={0.48} className="m-0.5 rounded-sm border-l-2 border-[#91a482] dark:border-[#afc5ac] bg-[#e8eee4] dark:bg-[#303630] p-1 motion-reduce:opacity-100! motion-reduce:transform-none!">Sin cita</ScrollReveal>
          <span className="p-1">12:00</span>
          <ScrollReveal yOffset={6} delay={0.66} className="m-0.5 rounded-sm border-l-2 border-[#91a482] dark:border-[#afc5ac] bg-[#e8eee4] dark:bg-[#303630] p-1 motion-reduce:opacity-100! motion-reduce:transform-none!">Ángel M.</ScrollReveal>
          <span className="border-l border-[#ded6c6] dark:border-[#3c392f]" />
        </div>
      </div>
    </div>
  );
}

function PhoneAgenda() {
  return (
    <div className="rounded-[inherit] bg-[#f3f1ea] dark:bg-[#151513] p-[6%] text-[#24251f] dark:text-[#f3f0e8]">
      <p className="filum-title text-[9.5cqw] leading-none font-bold">Gestión de citas</p>
      <p className="mt-[9%] rounded-sm bg-[#4e6621] dark:bg-[#d6ea8d] p-[4%] text-center font-semibold text-[#fffdf8] dark:text-[#242919]">+ Nueva cita</p>
      <div className="mt-[9%] overflow-hidden rounded-md border border-[#ded6c6] dark:border-[#3a372e] bg-[#fffdf8] dark:bg-[#1e1e1a]">
        <p className="border-b border-[#ded6c6] dark:border-[#3a372e] p-[5%] font-semibold">7–13 de diciembre</p>
        <div className="grid grid-cols-7 px-[3%] py-[6%] text-center text-[4.1cqw]">
          {week.map((day, index) => (
            <span key={day} className={index === 0 ? "rounded-sm bg-[#4e6621] dark:bg-[#d6ea8d] py-0.5 text-[#fffdf8] dark:text-[#242919]" : "py-0.5"}>{day}<b className="block">{index + 7}</b></span>
          ))}
        </div>
        <p className="border-t border-[#ded6c6] dark:border-[#3a372e] p-[5%] filum-title font-bold">Lunes, 7 de diciembre</p>
        <div className="flex gap-[4%] px-[5%] pb-[5%]">
          <span className="rounded-sm bg-[#4e6621] dark:bg-[#d6ea8d] px-[6%] py-[3%] text-[#fffdf8] dark:text-[#242919]">Diego</span>
          <span className="rounded-sm border border-[#ded6c6] dark:border-[#3a372e] px-[6%] py-[3%]">Alex</span>
        </div>
        <div className="grid h-[30cqw] grid-cols-[23%_1fr] border-t border-[#ded6c6] dark:border-[#3a372e] text-[#5d5c51] dark:text-[#c9c5b9]">
          <span className="border-r border-[#ded6c6] dark:border-[#3a372e] p-[12%]">17:00</span>
          <span className="mt-[15%] border-t border-[#ded6c6] dark:border-[#3a372e]" />
        </div>
      </div>
      <p className="mt-[7%] text-center text-[#4e6621] dark:text-[#d6ea8d]">Agenda</p>
    </div>
  );
}

const bezel = "@container absolute rounded-[0.65rem] border border-slate-500/65 bg-[#0a0d12] p-[1%] leading-snug shadow-lg motion-reduce:opacity-100! motion-reduce:transform-none!";

export function FilumAppointmentsMotion() {
  return (
    <div
      role="img"
      aria-label="Mockup de Filum con la lista de citas en PC, el calendario en tablet y la agenda semanal en celular"
      className={`${filumBitter.variable} filum-mockup relative mx-auto aspect-[2/1] w-full max-w-[34rem]`}
    >
      <ScrollReveal
        aria-hidden="true"
        initial={{ opacity: 0, x: "12%", y: 10, scale: 0.92 }}
        whileInView={{ opacity: 1, x: ["12%", "12%", "0%"], y: 0, scale: [0.92, 1.06, 1] }}
        duration={1.55}
        className={`${bezel} top-0 left-0 z-0 w-[65%]`}
      >
        <div className="text-[2.3cqw]"><DesktopAgenda /></div>
      </ScrollReveal>
      <ScrollReveal
        aria-hidden="true"
        initial={{ opacity: 0, x: "10%", y: 15, scale: 0.9 }}
        whileInView={{ opacity: 1, x: ["10%", "10%", "0%"], y: 0, scale: [0.9, 1.08, 1] }}
        delay={0.7}
        duration={1.35}
        className={`${bezel} right-[16%] bottom-[4%] z-10 w-[44%]`}
      >
        <div className="text-[3.2cqw]"><TabletAgenda /></div>
      </ScrollReveal>
      <ScrollReveal
        aria-hidden="true"
        initial={{ opacity: 0, x: -12, y: 12, scale: 0.9 }}
        whileInView={{ opacity: 1, x: [-12, -12, 0], y: 0, scale: [0.9, 1.08, 1] }}
        delay={1.4}
        duration={1.15}
        className={`${bezel} right-0 bottom-0 z-20 w-[23%] rounded-[0.9rem]`}
      >
        <div className="overflow-hidden rounded-[inherit] text-[5.2cqw]"><PhoneAgenda /></div>
      </ScrollReveal>
    </div>
  );
}
