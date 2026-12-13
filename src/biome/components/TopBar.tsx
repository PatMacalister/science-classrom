"use client";

import { LESSONS } from "@/biome/lib/curriculum/registry";
import { useProgress } from "@/shared/progress";
import CourseTopBar from "@/shared/CourseTopBar";
import { useLang, useT } from "@/biome/lib/i18n";

export default function TopBar() {
  const progress = useProgress();
  const { lang, setLang } = useLang();
  const t = useT();
  const done = LESSONS.filter((l) => progress.isComplete(l.slug)).length;
  const total = LESSONS.length;
  return (
    <CourseTopBar
      emoji="🌿"
      name="Biome"
      href="/biome"
      links={[{ href: "/biome/field-guide", label: t("guideLink") }]}
      searchTitle={t("searchTitle")}
      lang={lang}
      setLang={setLang}
      progressText={progress.ready ? t("complete", { done, total }) : `${total} ${t("lessonsWord")}`}
      progressShort={progress.ready ? `${done}/${total}` : `–/${total}`}
    />
  );
}
