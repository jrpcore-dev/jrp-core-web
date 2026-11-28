import type { Metadata } from "next";
import { ProductBarber } from "@/components/product-barber";
import { SiteNavbar } from "@/components/site-navbar";

export const metadata: Metadata = {
  title: "Barbería | Gestión de citas y comisiones | JRP Core",
  description:
    "Sistema en desarrollo para organizar citas por estación y llevar las comisiones de tu barbería.",
};

export default function BarberiaPage() {
  return (
    <>
      <SiteNavbar />
      <main className="home-canvas">
        <ProductBarber />
      </main>
    </>
  );
}
