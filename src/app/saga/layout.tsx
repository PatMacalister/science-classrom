import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ProgressProvider } from "@/shared/progress";
import { LanguageProvider } from "@/saga/lib/i18n";
import TopBar from "@/saga/components/TopBar";
import SiteFooter from "@/saga/components/SiteFooter";

export const metadata: Metadata = {
  title: "Saga Academy — Learn Storytelling and Novel Writing",
  description:
    "An interactive course from the smallest story that works to the first chapter of a novel: want and obstacle, causality, character, tension, structure, viewpoint, outlining, drafting and revision. Theory, interactive labs and quizzes in every lesson — plus the Story Toolbox with a memory hook for thirty narrative devices.",
  // The course is hidden for now (`hidden` in shared/courses.ts): keep it out of search engines too.
  robots: { index: false, follow: false },
};

export default function SagaLayout({ children }: { children: ReactNode }) {
  return (
    <div className="theme-saga">
      <LanguageProvider>
        <ProgressProvider course="saga">
          <TopBar />
          <main>{children}</main>
          <SiteFooter />
        </ProgressProvider>
      </LanguageProvider>
    </div>
  );
}
