"use client";

import { LESSONS } from "@/zenith/lib/curriculum/registry";
import { useProgress } from "@/shared/progress";
import CourseTopBar from "@/shared/CourseTopBar";
import { useLang, useT } from "@/zenith/lib/i18n";

export default function TopBar() {
  const progress = useProgress();
  const { lang, setLang } = useLang();
  const t = useT();
  const done = LESSONS.filter((l) => progress.isComplete(l.slug)).length;
  const total = LESSONS.length;
  return (
    <CourseTopBar
      emoji="🏛️"
      name="Zenith"
      href="/zenith"
      links={[{ href: "/zenith/floorplan", label: t("refLink") }]}
      searchTitle={t("searchTitle")}
      lang={lang}
      setLang={setLang}
      progressText={progress.ready ? t("complete", { done, total }) : `${total} ${t("lessonsWord")}`}
      progressShort={progress.ready ? `${done}/${total}` : `–/${total}`}
    />
  );
}
