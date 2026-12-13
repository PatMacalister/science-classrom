import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ProgressProvider } from "@/shared/progress";
import { LanguageProvider } from "@/biome/lib/i18n";
import TopBar from "@/biome/components/TopBar";
import SiteFooter from "@/biome/components/SiteFooter";

export const metadata: Metadata = {
  title: "Biome Academy — Learn Ecology and Evolution by Steering Living Systems",
  description:
    "An interactive course in ecology and evolution, from food webs, population growth and nutrient cycles through natural selection and the evidence for common descent to genetic drift, speciation, island biogeography and conservation. Theory, simulations and quizzes in every lesson — plus a field guide of three dozen key terms and biomes with a memory hook for each.",
};

export default function BiomeLayout({ children }: { children: ReactNode }) {
  return (
    <div className="theme-biome">
      <LanguageProvider>
        <ProgressProvider course="biome">
          <TopBar />
          <main>{children}</main>
          <SiteFooter />
        </ProgressProvider>
      </LanguageProvider>
    </div>
  );
}
