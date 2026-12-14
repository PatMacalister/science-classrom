import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ProgressProvider } from "@/shared/progress";
import { LanguageProvider } from "@/kernel/lib/i18n";
import TopBar from "@/kernel/components/TopBar";
import SiteFooter from "@/kernel/components/SiteFooter";

export const metadata: Metadata = {
  title: "Kernel Academy — Learn Computing Fundamentals by Stepping Through Real Algorithms",
  description:
    "An interactive course in computing fundamentals, from bits, text and compression through searching, sorting, a tiny machine you can program, the call stack and big-O to trees, graph search, dynamic programming, networks, cryptography, concurrency and the limits of computing. Theory, step-through labs and quizzes in every lesson — plus a toolbox of data structures, algorithms, machine parts and network terms with a memory hook for each.",
};

export default function KernelLayout({ children }: { children: ReactNode }) {
  return (
    <div className="theme-kernel">
      <LanguageProvider>
        <ProgressProvider course="kernel">
          <TopBar />
          <main>{children}</main>
          <SiteFooter />
        </ProgressProvider>
      </LanguageProvider>
    </div>
  );
}
