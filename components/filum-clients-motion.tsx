import { ChevronRight, Phone, Scissors, Search } from "lucide-react";
import { ScrollReveal } from "@/components/product-page-shared";

const clients = [
  { name: "Mateo Rivera", initials: "MR" },
  { name: "Ángel Morales", initials: "AM" },
];

const restingMotion = "motion-reduce:opacity-100! motion-reduce:transform-none!";

export function FilumClientsMotion() {
  return (
    <ScrollReveal yOffset={16} className={`filum-mockup ${restingMotion}`}>
      <div className="rounded-2xl border border-[#ded6c6] dark:border-[#39362e] bg-[#f3f1ea] dark:bg-[#151513] p-3 text-[#24251f] dark:text-[#f3f0e8] sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="filum-title text-xl leading-none font-bold sm:text-2xl">Clientes</p>
          <span className="rounded-md bg-[#4e6621] dark:bg-[#d6ea8d] px-2.5 py-1.5 text-[11px] font-semibold text-[#fffdf8] dark:text-[#25291a]">+ Nuevo cliente</span>
        </div>
        <div className="mt-3 rounded-xl border border-[#ded6c6] dark:border-[#39362e] bg-[#fffdf8] dark:bg-[#1d1d1a]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ded6c6] dark:border-[#39362e] p-2 text-[11px] sm:p-3">
            <span className="rounded-md bg-[#efede6] dark:bg-[#2b2b24] px-2 py-1 text-[#4e6621] dark:text-[#d6ea8d]">Todos 2</span>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-[#a9a08d] dark:border-[#5b574b] px-2 py-1 text-[#5d5c51] dark:text-[#cbc6ba]">
              <Search aria-hidden="true" className="size-3" /> Nombre, teléfono o correo
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2 p-2 sm:p-3">
            {clients.map(({ name, initials }, index) => (
              <ScrollReveal key={initials} yOffset={9} delay={0.2 + index * 0.16} className={`min-w-0 rounded-lg border border-[#ded6c6] dark:border-[#39362e] bg-[#f8f6ef] dark:bg-[#26251f] p-2 sm:p-3 ${restingMotion}`}>
                <div className="flex flex-wrap items-center gap-2">
                  <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-full bg-[#e8e1d5] dark:bg-[#37342a] text-[10px] font-semibold text-[#765528] dark:text-[#d4b98e]">{initials}</span>
                  <div>
                    <p className="text-xs font-semibold leading-tight">{name}</p>
                    <p className="text-[10px] text-[#5d5c51] dark:text-[#cbc6ba]">Sin correo</p>
                  </div>
                </div>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-1 border-t border-[#ded6c6] dark:border-[#39362e] pt-2 text-[10px]">
                  <span className="inline-flex items-center gap-1 text-[#5d5c51] dark:text-[#cbc6ba]"><Phone aria-hidden="true" className="size-2.5" /> Sin teléfono</span>
                  <span className="inline-flex items-center text-[#4e6621] dark:text-[#d6ea8d]">Ver ficha <ChevronRight aria-hidden="true" className="size-3" /></span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
}

export function FilumLoyaltyMotion() {
  return (
    <ScrollReveal yOffset={16} delay={0.08} className={`filum-mockup ${restingMotion}`}>
      <div className="mx-auto max-w-[23rem] overflow-hidden rounded-2xl border border-[#ded6c6] dark:border-[#3d392e] bg-[#fffdf8] dark:bg-[#1e1e1a] text-[#24251f] dark:text-[#f3f0e8]">
        <p className="border-b border-[#ded6c6] dark:border-[#39362e] bg-[#efede6] dark:bg-[#292721] px-4 py-3 filum-title text-lg font-bold">Ficha del cliente</p>
        <div className="p-3 sm:p-4">
          <div className="flex items-center gap-2.5 rounded-lg bg-[#e9ecde] dark:bg-[#292a22] p-2.5">
            <span aria-hidden="true" className="grid size-8 place-items-center rounded-full bg-[#e8e1d5] dark:bg-[#1c1d18] text-xs font-semibold text-[#765528] dark:text-[#d4b98e]">MR</span>
            <p className="filum-title font-bold">Mateo Rivera</p>
          </div>
          <div className="mt-3 rounded-xl border border-[#ded6c6] dark:border-[#4b4433] bg-[#efede6] dark:bg-[#292721] p-3.5">
            <p className="filum-title font-bold">Tarjeta de sellos</p>
            <p className="mt-1 text-xs text-[#5d5c51] dark:text-[#cbc6ba]"><strong className="text-lg text-[#4e6621] dark:text-[#d6ea8d]">3</strong> de 5 sellos</p>
            <div aria-hidden="true" className="my-3 grid grid-cols-5 gap-1.5 sm:gap-2">
              {[0, 1, 2, 3, 4].map((stamp) => (
                <div key={stamp} className="relative grid aspect-square place-items-center rounded-full border border-dashed border-[#a9a08d] dark:border-[#756750]">
                  {stamp < 3 && (
                    <ScrollReveal
                      initial={{ opacity: 0, scale: 0.65, rotate: -12 }}
                      whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                      delay={0.25 + stamp * 0.2}
                      duration={0.35}
                      className={`absolute inset-0 grid place-items-center rounded-full border border-[#859559] dark:border-[#a9bc67] bg-[#e9ecde] dark:bg-[#3a4227] text-[#4e6621] dark:text-[#d6ea8d] ${restingMotion}`}
                    >
                      <Scissors className="size-1/2" />
                    </ScrollReveal>
                  )}
                </div>
              ))}
            </div>
            <p className="border-t border-[#ded6c6] dark:border-[#4b4433] pt-2 text-xs text-[#5d5c51] dark:text-[#cbc6ba]"><strong className="text-[#24251f] dark:text-[#f3f0e8]">$100 de descuento</strong> al completar los 5 sellos.</p>
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
}
