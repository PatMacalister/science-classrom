import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ProgressProvider } from "@/shared/progress";
import { LanguageProvider } from "@/strata/lib/i18n";
import TopBar from "@/strata/components/TopBar";
import SiteFooter from "@/strata/components/SiteFooter";

export const metadata: Metadata = {
  title: "Strata Academy — Learn Geology by Reading the Rocks",
  description:
    "An interactive course from deep time and the layered Earth to minerals, the rock cycle, plate tectonics, dating, landscapes and geological maps. Theory, simulations and quizzes in every lesson — plus a cabinet of rocks and minerals with a memory hook for each.",
};

export default function StrataLayout({ children }: { children: ReactNode }) {
  return (
    <div className="theme-strata">
      <LanguageProvider>
        <ProgressProvider course="strata">
          <TopBar />
          <main>{children}</main>
          <SiteFooter />
        </ProgressProvider>
      </LanguageProvider>
    </div>
  );
}
