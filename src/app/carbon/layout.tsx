import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ProgressProvider } from "@/shared/progress";
import { LanguageProvider } from "@/carbon/lib/i18n";
import TopBar from "@/carbon/components/TopBar";
import SiteFooter from "@/carbon/components/SiteFooter";

export const metadata: Metadata = {
  title: "Carbon Academy — Learn Organic Chemistry by Building the Molecules",
  description:
    "An interactive course in organic chemistry, from carbon's four bonds, structural formulas and hydrocarbons through naming, isomers and benzene, the functional groups and the reactions between them to chirality, structure analysis, mechanisms, polymers, fuels, sugars, fats, proteins and medicines. Theory, labs and quizzes in every lesson — plus a table of functional groups, reactions, concepts and molecules with a structure and a memory hook for each.",
};

export default function CarbonLayout({ children }: { children: ReactNode }) {
  return (
    <div className="theme-carbon">
      <LanguageProvider>
        <ProgressProvider course="carbon">
          <TopBar />
          <main>{children}</main>
          <SiteFooter />
        </ProgressProvider>
      </LanguageProvider>
    </div>
  );
}
