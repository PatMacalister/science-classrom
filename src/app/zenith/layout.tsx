import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ProgressProvider } from "@/shared/progress";
import { LanguageProvider } from "@/zenith/lib/i18n";
import TopBar from "@/zenith/components/TopBar";
import SiteFooter from "@/zenith/components/SiteFooter";

export const metadata: Metadata = {
  title: "Zenith Academy — An Unofficial Tour of the Exhibits of Griffith Observatory, in Simulations",
  description:
    "An independent, unofficial learning course that walks through the exhibits of Griffith Observatory and turns each into a working simulation: the Foucault pendulum, camera obscura, Tesla coil, seasons, Moon and tides, the solar telescope, spectra, the planetarium, meteorites, particle tracks, planets to scale and more. Theory, labs and quizzes in every lesson, plus a schematic floor plan. Not affiliated with or endorsed by Griffith Observatory.",
};

export default function ZenithLayout({ children }: { children: ReactNode }) {
  return (
    <div className="theme-zenith">
      <LanguageProvider>
        <ProgressProvider course="zenith">
          <TopBar />
          <main>{children}</main>
          <SiteFooter />
        </ProgressProvider>
      </LanguageProvider>
    </div>
  );
}
