import { Check, ReceiptText } from "lucide-react";
import { ScrollReveal } from "@/components/product-page-shared";

const surface = "@container overflow-hidden rounded-2xl border border-[#e1d4c5] bg-[#f6f3ef] p-3 text-[#24211c] dark:border-[#483a30] dark:bg-[#171614] dark:text-[#f8f3ed]";
const reducedMotion = "motion-reduce:opacity-100! motion-reduce:transform-none!";

const tables = [
  { number: 2, seats: 2, left: "14%", top: "22%", amount: "$177.00", round: true },
  { number: 1, seats: 4, left: "28%", top: "64%", round: true },
  { number: 3, seats: 6, left: "53%", top: "39%" },
  { number: 6, seats: 8, left: "82%", top: "17%" },
  { number: 4, seats: 4, left: "85%", top: "66%", amount: "$107.00", round: true },
];

export function RestaurantTablesMockup() {
  return (
    <div className={surface}>
      <div className="flex items-center justify-between gap-2">
        <div>
          <p className="font-serif text-[clamp(1rem,5cqw,1.6rem)] font-bold">Salón</p>
          <p className="text-[clamp(0.6rem,2.4cqw,0.8rem)] text-[#756b60] dark:text-[#c2b6a9]">2 de 5 mesas ocupadas</p>
        </div>
        <span className="rounded-md bg-[#f5ead6] px-2 py-1 text-[clamp(0.6rem,2.35cqw,0.8rem)] text-[#80521e] dark:bg-[#392b20] dark:text-[#f0bf85]">2 por cobrar</span>
      </div>
      <div className="mt-2 flex gap-2 text-[clamp(0.6rem,2.3cqw,0.8rem)]">
        <span className="rounded-md bg-white px-2 py-1 text-[#ad420b] dark:bg-[#2e2924] dark:text-[#ff9a57]">Salón</span>
        <span className="px-1 py-1">Terraza</span>
      </div>
      <div className="relative mt-2 aspect-[1.65] overflow-hidden rounded-xl border border-[#e1d4c5] bg-[#fcfaf7] bg-[linear-gradient(to_right,#e1d4c56b_1px,transparent_1px),linear-gradient(to_bottom,#e1d4c56b_1px,transparent_1px)] bg-size-[7%_14%] dark:border-[#483a30] dark:bg-[#1c1a18] dark:bg-[linear-gradient(to_right,#483a306b_1px,transparent_1px),linear-gradient(to_bottom,#483a306b_1px,transparent_1px)]">
        {tables.map(({ number, seats, left, top, amount, round }, index) => (
          <div key={number} className="absolute w-[22%] -translate-x-1/2 -translate-y-1/2 text-center" style={{ left, top }}>
            <ScrollReveal yOffset={8} delay={index * 0.09} className={reducedMotion}>
              <div className={`relative mx-auto grid place-content-center border p-[0.9cqw] shadow-sm before:absolute before:top-1/2 before:-left-[1.35cqw] before:h-[28%] before:w-[0.8cqw] before:-translate-y-1/2 before:rounded-full before:bg-[#e4dbcf] after:absolute after:top-1/2 after:-right-[1.35cqw] after:h-[28%] after:w-[0.8cqw] after:-translate-y-1/2 after:rounded-full after:bg-[#e4dbcf] dark:before:bg-[#59473a] dark:after:bg-[#59473a] ${round ? "aspect-square w-[74%] rounded-full" : "aspect-[1.85] w-full rounded-[2cqw]"} ${amount ? "border-[#d9b891] bg-[#fbf3e7] dark:border-[#79543b] dark:bg-[#34271e]" : "border-[#bbc8ad] bg-[#f1f5ee] dark:border-[#4f6346] dark:bg-[#242d23]"}`}>
                <p className="font-serif text-[2.8cqw] leading-none font-bold">Mesa {number}</p>
                <p className="mt-0.5 text-[1.9cqw]">{seats} personas</p>
                {amount && <p className="mt-0.5 text-[2.3cqw] font-semibold">{amount}</p>}
              </div>
              <p className={`mt-[0.8cqw] inline-block rounded-full px-[1cqw] py-[0.3cqw] text-[1.9cqw] font-semibold ${amount ? "bg-[#f5ead6] text-[#80521e] dark:bg-[#3d2d21] dark:text-[#f0bf85]" : "bg-[#e2eee1] text-[#345b3e] dark:bg-[#293b2c] dark:text-[#bfdfbd]"}`}>
                {amount ? "Por cobrar" : "Disponible"}
              </p>
            </ScrollReveal>
          </div>
        ))}
        <span className="absolute inset-x-0 bottom-[2%] text-center text-[2cqw] text-[#756b60] dark:text-[#c2b6a9]">Entrada</span>
      </div>
    </div>
  );
}

const orders = [
  { id: 2, title: "Mesa 4", total: 4, dishes: ["3 Pastor", "1 Campechano"], active: true },
  { id: 4, title: "Mesa 2", total: 5, dishes: ["2 Pastor", "2 Campechano", "1 Horchata"], note: "Todo bien dorado." },
  { id: 3, title: "Para llevar", total: 3, dishes: ["2 Suadero", "1 Refresco"] },
];

export function RestaurantKitchenMockup() {
  return (
    <div className={surface}>
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="font-serif text-[clamp(1rem,5cqw,1.6rem)] font-bold">Cocina</p>
          <p className="text-[clamp(0.6rem,2.4cqw,0.8rem)] text-[#756b60] dark:text-[#c2b6a9]">3 comandas en preparación</p>
        </div>
        <div className="flex items-center gap-1 rounded-lg bg-[#eeeae5] p-1 text-[clamp(0.55rem,2cqw,0.75rem)] whitespace-nowrap dark:bg-[#2e2924]">
          <span className="rounded-md bg-white px-1.5 py-1 text-[#ad420b] dark:bg-[#211e1b] dark:text-[#ff9a57]">Por preparar 3</span>
          <span className="px-1">Listas 1</span>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-3 items-start gap-[1.6cqw]">
        {orders.map(({ id, title, total, dishes, note, active }, index) => (
          <ScrollReveal key={id} yOffset={10} delay={index * 0.13} className={`min-w-0 overflow-hidden rounded-[2cqw] border border-[#eaded2] bg-white shadow-sm dark:border-[#483a30] dark:bg-[#211e1b] ${reducedMotion}`}>
            <div className="border-b border-dashed border-[#e1d4c5] bg-[#faede2] p-[1.5cqw] dark:border-[#483a30] dark:bg-[#30231a]">
              <p className="flex items-center gap-[0.6cqw] text-[2.1cqw] text-[#756b60] dark:text-[#c2b6a9]"><ReceiptText aria-hidden="true" className="size-[2.3cqw]" /> Comanda #{id}</p>
              <p className="mt-0.5 font-serif text-[3.65cqw] leading-tight font-bold">{title}</p>
              <p className="mt-0.5 text-[2.1cqw] text-[#756b60] dark:text-[#c2b6a9]">{total} artículos</p>
            </div>
            <ul className="divide-y divide-[#eaded2] p-[1.5cqw] text-[2.45cqw] font-medium dark:divide-[#483a30]">
              {dishes.map((dish) => <li key={dish} className="py-[0.8cqw]">{dish}</li>)}
            </ul>
            {note && <p className="mx-[1.5cqw] mb-[1.35cqw] border-l-2 border-[#bb4c11] bg-[#fae7d6] px-[1cqw] py-[0.8cqw] text-[2.1cqw] dark:border-[#ff9a57] dark:bg-[#38271b]">{note}</p>}
            <div className="border-t border-dashed border-[#e1d4c5] p-[1.5cqw] dark:border-[#483a30]">
              <p className={`flex items-center justify-center gap-[0.6cqw] rounded-[1cqw] py-[1.1cqw] text-[2.45cqw] font-semibold ${active ? "bg-[#b8480d] text-white dark:bg-[#ff9a57] dark:text-[#211e1b]" : "bg-[#f2e7d5] text-[#80521e] dark:bg-[#352a20] dark:text-[#f0bf85]"}`}><Check aria-hidden="true" className="size-[2.6cqw]" /> Listo</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  );
}
