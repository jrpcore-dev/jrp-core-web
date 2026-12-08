import { ScrollReveal } from "@/components/product-page-shared";

const mockup = "rounded-xl border border-[#ded6c6] dark:border-[#39362e] bg-[#f3f1ea] dark:bg-[#171715] p-3 text-[#24251f] dark:text-[#f3f0e8] filum-mockup motion-reduce:opacity-100! motion-reduce:transform-none!";

const metrics = [
  { label: "Cortes", value: "3", bar: "bg-[#b69770] dark:bg-[#aa9474]" },
  { label: "Ingresos", value: "$360", bar: "bg-[#4e6621] dark:bg-[#d6ea8d]" },
];

const payouts = [
  { barber: "Diego", commission: "$120", status: "Pendiente" },
  { barber: "Alex", commission: "$60", status: "Pagado" },
];

export function FilumReportsMotion() {
  return (
    <ScrollReveal yOffset={12} className={mockup}>
      <div className="flex items-center justify-between gap-2">
        <p className="filum-title font-bold">Reportes</p>
        <span className="rounded-md bg-[#e9ecde] dark:bg-[#303329] px-1.5 py-0.5 text-[10px] text-[#4e6621] dark:text-[#d6ea8d]">Semana</span>
      </div>
      <div className="mt-2 grid grid-cols-2 gap-2">
        {metrics.map(({ label, value, bar }, index) => (
          <div key={label} className="min-w-0 rounded-lg bg-[#f8f6ef] dark:bg-[#22221d] p-2">
            <p className="text-[11px] text-[#5d5c51] dark:text-[#cbc6ba]">{label}</p>
            <p className="text-sm font-bold tabular-nums">{value}</p>
            <div aria-hidden="true" className="relative mt-1.5 grid h-9 items-end border-y border-dashed border-[#ded6c6] dark:border-[#514c40]">
              <div className="absolute inset-x-0 top-1/2 border-t border-dashed border-[#ded6c6] dark:border-[#514c40]" />
              <ScrollReveal
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                delay={0.18 + index * 0.14}
                className={`relative ml-[58%] h-7 w-[13%] origin-bottom rounded-t-sm motion-reduce:transform-none! ${bar}`}
              >
                {null}
              </ScrollReveal>
            </div>
            <p className="mt-1 flex justify-between text-[9px] text-[#5d5c51] dark:text-[#cbc6ba]"><span>Mar</span><span>Sáb</span><span>Lun</span></p>
          </div>
        ))}
      </div>
      <div className="mt-2 flex items-center justify-between gap-2 rounded-lg bg-[#f8f6ef] dark:bg-[#22221d] px-2 py-1.5 text-[10px]">
        <span className="text-[#5d5c51] dark:text-[#cbc6ba]">Servicio más vendido</span>
        <span className="font-semibold">Corte clásico</span>
      </div>
    </ScrollReveal>
  );
}

export function FilumPayoutsMotion() {
  return (
    <ScrollReveal yOffset={12} delay={0.08} className={mockup}>
      <p className="filum-title font-bold">Pagos y comisiones</p>
      <div className="mt-2 grid grid-cols-2 gap-2">
        <div className="rounded-lg bg-[#e9ecde] dark:bg-[#292a22] p-2">
          <p className="text-[10px] text-[#5d5c51] dark:text-[#cbc6ba]">Pendiente por pagar</p>
          <p className="text-sm font-bold text-[#4e6621] dark:text-[#d6ea8d]">$120</p>
        </div>
        <div className="rounded-lg bg-[#e9ecde] dark:bg-[#292a22] p-2">
          <p className="text-[10px] text-[#5d5c51] dark:text-[#cbc6ba]">Pagado esta semana</p>
          <p className="text-sm font-bold">$60</p>
        </div>
      </div>
      <div className="mt-2 rounded-lg border border-[#ded6c6] dark:border-[#39362e] bg-[#fffdf8] dark:bg-[#1d1d1a]">
        <p className="border-b border-[#ded6c6] dark:border-[#39362e] px-2 py-1.5 text-[11px] font-semibold">Liquidación por barbero</p>
        {payouts.map(({ barber, commission, status }, index) => (
          <ScrollReveal
            key={barber}
            xOffset={8}
            yOffset={0}
            delay={0.24 + index * 0.13}
            className="grid grid-cols-[1fr_auto_auto] items-center gap-2 px-2 py-1.5 text-[10px] motion-reduce:opacity-100! motion-reduce:transform-none!"
          >
            <span>{barber}</span>
            <span className="font-semibold tabular-nums">{commission}</span>
            <span className="rounded-full bg-[#e9ecde] dark:bg-[#303329] px-1.5 py-0.5 text-[#4e6621] dark:text-[#d6ea8d]">{status}</span>
          </ScrollReveal>
        ))}
      </div>
    </ScrollReveal>
  );
}
