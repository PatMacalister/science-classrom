import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ProgressProvider } from "@/shared/progress";
import { LanguageProvider } from "@/kelvin/lib/i18n";
import TopBar from "@/kelvin/components/TopBar";
import SiteFooter from "@/kelvin/components/SiteFooter";

export const metadata: Metadata = {
  title: "Kelvin Academy — Learn Thermodynamics by Running the Engine",
  description:
    "An interactive course in thermodynamics, from temperature, heat and phase changes through conduction, convection and radiation, the gas laws and kinetic theory to the first and second law, heat engines, fridges, entropy, free energy, power plants, phase diagrams, the atmosphere, living cells and the heat death of the universe. Theory, simulations and quizzes in every lesson — plus a reference of quantities, laws, processes and machines with a memory hook for each.",
};

export default function KelvinLayout({ children }: { children: ReactNode }) {
  return (
    <div className="theme-kelvin">
      <LanguageProvider>
        <ProgressProvider course="kelvin">
          <TopBar />
          <main>{children}</main>
          <SiteFooter />
        </ProgressProvider>
      </LanguageProvider>
    </div>
  );
}
