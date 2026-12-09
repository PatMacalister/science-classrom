import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ProgressProvider } from "@/shared/progress";
import { LanguageProvider } from "@/orbit/lib/i18n";
import TopBar from "@/orbit/components/TopBar";
import SiteFooter from "@/orbit/components/SiteFooter";

export const metadata: Metadata = {
  title: "Orbit Academy — Learn Astronomy by Reading the Sky",
  description:
    "An interactive course from the turning sky and the phases of the Moon to orbits, starlight, the lives of stars, the expanding universe and planets around other suns. Theory, simulations and quizzes in every lesson — plus a sky atlas of forty objects with a memory hook for each.",
};

export default function OrbitLayout({ children }: { children: ReactNode }) {
  return (
    <div className="theme-orbit">
      <LanguageProvider>
        <ProgressProvider course="orbit">
          <TopBar />
          <main>{children}</main>
          <SiteFooter />
        </ProgressProvider>
      </LanguageProvider>
    </div>
  );
}
