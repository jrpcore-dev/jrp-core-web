import { Plus, ReceiptText, Search } from "lucide-react";

const restaurantMenu = [
  { name: "Bistec", detail: "Cilantro y cebolla", price: "30.00" },
  { name: "Campechano", detail: "Bistec y chorizo", price: "32.00" },
  { name: "Pastor", detail: "Piña, cilantro y cebolla", price: "25.00" },
  { name: "Suadero", detail: "Cilantro y cebolla", price: "28.00" },
  { name: "Quesadilla", detail: "Tortilla y queso", price: "45.00" },
  { name: "Horchata", detail: "Vaso de 500 ml", price: "35.00" },
];

export function RestaurantTabletPreview() {
  return (
    <div className="@container relative mx-auto w-full rounded-[1.15rem] border border-slate-600 bg-slate-950 p-2 shadow-lg sm:rounded-[1.4rem] sm:p-2.5">
      <span aria-hidden="true" className="absolute top-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-slate-600 sm:top-1" />
      <div className="overflow-hidden rounded-xl bg-[#f6f3ef] dark:bg-[#171614] p-[2.4cqw] text-[2.4cqw] leading-snug text-[#24211c] dark:text-[#f8f3ed]">
        <div className="mb-[2cqw] flex items-baseline gap-[1.2cqw]">
          <span className="text-[#756b60] dark:text-[#c2b6a9]">Órdenes ›</span>
          <p className="font-serif text-[4.4cqw] font-bold">Nueva orden</p>
        </div>
        <div className="grid grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] items-start gap-[2cqw]">
          <div className="min-w-0">
            <div className="flex items-center gap-[1cqw] rounded-[1.4cqw] border border-[#e1d4c5] dark:border-[#483a30] bg-white dark:bg-[#211e1b] px-[1.35cqw] py-[1cqw] text-[#756b60] dark:text-[#c2b6a9]">
              <Search aria-hidden="true" className="size-[2.6cqw]" /> Buscar productos
            </div>
            <div className="my-[1.25cqw] flex items-center justify-between gap-[0.6cqw] rounded-[1.4cqw] bg-[#eeeae5] dark:bg-[#2e2924] p-[0.65cqw] text-[2.1cqw] text-[#756b60] dark:text-[#c2b6a9]">
              <span className="rounded-[0.9cqw] bg-white dark:bg-[#211e1b] px-[1cqw] py-[0.65cqw] text-[#ad420b] dark:text-[#ff9a57]">Todo</span>
              <span>Tacos</span><span>Especialidades</span><span className="pr-[0.65cqw]">Bebidas</span>
            </div>
            <ul className="grid grid-cols-2 gap-[1.15cqw]">
              {restaurantMenu.map(({ name, detail, price }, index) => (
                <li key={name} className={`min-w-0 rounded-[1.5cqw] border bg-white dark:bg-[#211e1b] p-[1.25cqw] ${index === 0 ? "border-[#d17646] dark:border-[#bc6b38]" : "border-[#e1d4c5] dark:border-[#483a30]"}`}>
                  <p className="font-serif text-[3cqw] leading-tight font-bold">{name}</p>
                  <p className="mt-[0.4cqw] text-[2.1cqw] text-[#756b60] dark:text-[#c2b6a9]">{detail}</p>
                  <div className="mt-[1cqw] flex items-center justify-between font-semibold">
                    ${price}
                    <span className={`grid size-[3.8cqw] place-items-center rounded-[1cqw] ${index === 0 ? "bg-[#b8480d] text-white" : "bg-[#f6f3ef] dark:bg-[#171614] text-[#ad420b] dark:text-[#ff9a57]"}`}>
                      <Plus aria-hidden="true" className="size-[2.5cqw]" />
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="min-w-0 overflow-hidden rounded-[1.8cqw] border border-[#e1d4c5] dark:border-[#483a30] bg-white dark:bg-[#211e1b]">
            <p className="flex items-center gap-[0.8cqw] border-b border-[#e1d4c5] dark:border-[#483a30] p-[1.5cqw] font-serif text-[3.6cqw] font-bold">
              <ReceiptText aria-hidden="true" className="size-[3cqw] text-[#ad420b] dark:text-[#ff9a57]" /> Comanda
            </p>
            <div className="p-[1.5cqw]">
              <div className="grid grid-cols-2 rounded-[1.2cqw] bg-[#eeeae5] dark:bg-[#2e2924] p-[0.5cqw] text-center text-[2.1cqw]">
                <span className="rounded-[0.8cqw] bg-white dark:bg-[#211e1b] py-[0.7cqw] font-semibold text-[#ad420b] dark:text-[#ff9a57]">En mesa</span>
                <span className="py-[0.7cqw] text-[#756b60] dark:text-[#c2b6a9]">Para llevar</span>
              </div>
              <div className="mt-[1.2cqw] grid grid-cols-3 gap-[0.6cqw] text-center text-[2cqw]">
                {[1, 2, 3, 4, 5, 6].map((table) => <span key={table} className={`rounded-[0.7cqw] border py-[0.6cqw] ${table === 1 ? "border-[#d17646] dark:border-[#bc6b38] bg-[#fff1e6] dark:bg-[#3b291d] text-[#ad420b] dark:text-[#ff9a57]" : "border-[#e1d4c5] dark:border-[#483a30] bg-[#f6f3ef] dark:bg-[#171614]"}`}>Mesa {table}</span>)}
              </div>
              <div className="mt-[2cqw] flex items-center justify-between gap-1">
                <span><b className="block">Bistec</b><small className="text-[#756b60] dark:text-[#c2b6a9]">$30.00</small></span>
                <span className="rounded-[0.8cqw] bg-[#f6f3ef] dark:bg-[#171614] px-[0.75cqw] py-[0.5cqw]">− 1 +</span>
              </div>
              <p className="mt-[1.5cqw] text-[2.15cqw] text-[#ad420b] dark:text-[#ff9a57]">Agregar datos o nota</p>
            </div>
            <div className="border-t border-[#e1d4c5] dark:border-[#483a30] p-[1.5cqw]">
              <p className="flex items-baseline justify-between"><span>Total</span><strong className="text-[3.65cqw]">$30.00</strong></p>
              <p className="mt-[1.2cqw] rounded-[1cqw] bg-[#b8480d] py-[0.9cqw] text-center text-[2.2cqw] font-semibold text-white">Guardar orden</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
