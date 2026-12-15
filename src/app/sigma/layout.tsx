import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ProgressProvider } from "@/shared/progress";
import { LanguageProvider } from "@/sigma/lib/i18n";
import TopBar from "@/sigma/components/TopBar";
import SiteFooter from "@/sigma/components/SiteFooter";

export const metadata: Metadata = {
  title: "Sigma Academy — Learn Statistics and Probability by Running the Simulation",
  description:
    "An interactive course in statistics and probability, from dot plots, centre and spread through chance, conditional probability, the normal distribution, sampling and the central limit theorem to correlation, regression, confidence intervals, hypothesis tests, power, experiments and Bayesian updating. Theory, seeded simulations and quizzes in every lesson — plus a formula sheet of summaries, probability rules, distributions and inference tools with a memory hook for each.",
};

export default function SigmaLayout({ children }: { children: ReactNode }) {
  return (
    <div className="theme-sigma">
      <LanguageProvider>
        <ProgressProvider course="sigma">
          <TopBar />
          <main>{children}</main>
          <SiteFooter />
        </ProgressProvider>
      </LanguageProvider>
    </div>
  );
}
