import { StackTable } from "@/components/stack-table";

/** Slim band between Services and Process: the stack as a compact periodic table. */
export function StackSection() {
  return (
    <section
      id="tecnologias"
      aria-label="Tecnologías con las que trabajamos"
      className="relative scroll-mt-16 overflow-x-clip"
    >
      <StackTable />
    </section>
  );
}
