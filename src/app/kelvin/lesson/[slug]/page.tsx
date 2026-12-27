"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { getLesson } from "@/kelvin/lib/curriculum/registry";
import { useT } from "@/kelvin/lib/i18n";
import LessonView from "@/kelvin/components/LessonView";

export default function LessonPage() {
  const params = useParams<{ slug: string }>();
  const t = useT();
  const lesson = getLesson(params.slug);

  if (!lesson) {
    return (
      <div className="hero">
        <h1>{t("lessonNotFound")}</h1>
        <p className="lead">{t("lessonNotFoundBody")}</p>
        <Link className="btn" href="/kelvin">
          {t("backToCurriculum")}
        </Link>
      </div>
    );
  }
  return <LessonView key={lesson.slug} lesson={lesson} />;
}
