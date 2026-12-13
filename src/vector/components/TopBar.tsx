"use client";

import { LESSONS } from "@/vector/lib/curriculum/registry";
import { useProgress } from "@/shared/progress";
import CourseTopBar from "@/shared/CourseTopBar";
import { useLang, useT } from "@/vector/lib/i18n";

export default function TopBar() {
  const progress = useProgress();
  const { lang, setLang } = useLang();
  const t = useT();
  const done = LESSONS.filter((l) => progress.isComplete(l.slug)).length;
  const total = LESSONS.length;
  return (
    <CourseTopBar
      emoji="🪐"
      name="Vector"
      href="/vector"
      links={[{ href: "/vector/units", label: t("siLink") }]}
      searchTitle={t("searchTitle")}
      lang={lang}
      setLang={setLang}
      progressText={progress.ready ? t("complete", { done, total }) : `${total} ${t("lessonsWord")}`}
      progressShort={progress.ready ? `${done}/${total}` : `–/${total}`}
    />
  );
}
