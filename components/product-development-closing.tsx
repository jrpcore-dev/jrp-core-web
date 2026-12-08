import type { ReactNode } from "react";
import { ScrollReveal } from "@/components/product-page-shared";

export function ProductDevelopmentClosing({ id, title, description, icon }: { id: string; title: string; description: string; icon: ReactNode }) {
  return (
    <section aria-labelledby={id} className="relative isolate px-5 pb-20 pt-12 text-center sm:px-8 sm:pb-28 sm:pt-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 -z-10 w-full max-w-5xl -translate-x-1/2 bg-[radial-gradient(ellipse_closest-side_at_50%_46%,#cce2fd_0%,#d4e8ff80_45%,transparent_100%)] dark:bg-[radial-gradient(ellipse_closest-side_at_50%_46%,#16375c_0%,#16375c70_46%,transparent_100%)]"
      />
      <ScrollReveal yOffset={18} className="mx-auto max-w-5xl">
        <div aria-hidden="true" className="relative mx-auto mb-7 h-14 w-28">
          <span className="absolute bottom-0 left-3 h-9 w-1.5 -rotate-12 rounded-full bg-[#6b97c7] dark:bg-[#4776a5]" />
          <span className="absolute bottom-0 right-3 h-9 w-1.5 rotate-12 rounded-full bg-[#6b97c7] dark:bg-[#4776a5]" />
          <span className="barber-construction-stripes absolute inset-x-0 top-2 grid h-8 place-items-center rounded-md shadow-[0_6px_14px_-8px_#174581]">
            <span className="grid size-6 place-items-center rounded-full bg-[#f2f8ff] text-[#1757a5]">{icon}</span>
          </span>
        </div>
        <h2 id={id} className="inline-block bg-linear-to-br from-[#0754ce] to-[#086c9f] bg-clip-text px-[0.06em] pb-[0.08em] text-[clamp(2.25rem,7.8vw,5.25rem)] font-bold leading-[1.07] tracking-[-0.055em] text-transparent dark:from-[#91c9ff] dark:to-[#5bdaf6]">
          {title}
        </h2>
        <p className="mx-auto mt-3 max-w-md text-pretty text-[15px] leading-7 text-muted-foreground">
          {description}
        </p>
      </ScrollReveal>
    </section>
  );
}
