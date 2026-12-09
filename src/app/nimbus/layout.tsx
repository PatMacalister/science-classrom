import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ProgressProvider } from "@/shared/progress";
import { LanguageProvider } from "@/nimbus/lib/i18n";
import TopBar from "@/nimbus/components/TopBar";
import SiteFooter from "@/nimbus/components/SiteFooter";

export const metadata: Metadata = {
  title: "Nimbus Academy — Learn Meteorology by Reading the Sky",
  description:
    "An interactive course in weather and climate, from air pressure, humidity and clouds through wind, fronts and weather maps to thunderstorms, hurricanes, forecasting and the physics of climate change. Theory, simulations and quizzes in every lesson — plus a cloud atlas of nearly forty clouds and weather phenomena with a memory hook for each.",
};

export default function NimbusLayout({ children }: { children: ReactNode }) {
  return (
    <div className="theme-nimbus">
      <LanguageProvider>
        <ProgressProvider course="nimbus">
          <TopBar />
          <main>{children}</main>
          <SiteFooter />
        </ProgressProvider>
      </LanguageProvider>
    </div>
  );
}
