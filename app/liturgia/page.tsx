import type { Metadata } from "next";
import { LiturgyCalendar } from "@/components/liturgy/calendar";
import { getContentIndex } from "@/lib/content-metadata";
import { getLiturgicalDate } from "@/lib/liturgical-date";
import { getLiturgicalCycles, getLiturgicalSeasonByDate } from "@/lib/liturgical-season";
import { buildPageMetadata } from "@/lib/seo";

export const revalidate = 300;

export function generateMetadata(): Metadata {
  const today = getLiturgicalDate();
  const season = getLiturgicalSeasonByDate(today.iso);
  const { sundayCycle } = getLiturgicalCycles(today.iso);
  const entry = getContentIndex("liturgia-content").find((item) => item.date === today.iso);
  const celebration = entry?.title ? entry.title.replace(/\s*\|\s*/g, ", ") : "";
  const withCelebration = `Hoje, ${today.formatted}, a Igreja está no ${season} (${sundayCycle})${celebration ? `: ${celebration}` : ""}. Veja o calendário litúrgico e abra as leituras do dia.`;
  const description = withCelebration.length <= 170
    ? withCelebration
    : `Hoje, ${today.formatted}, a Igreja está no ${season} (${sundayCycle}). Veja o calendário litúrgico, a celebração do dia e abra as leituras de cada data.`;
  return buildPageMetadata({
    title: `Calendário litúrgico de hoje: ${season}`,
    description,
    path: "/liturgia",
  });
}

export default function Page() {
  const today = getLiturgicalDate();
  return <LiturgyCalendar year={today.year} month={today.month} today={today.iso} entries={getContentIndex("liturgia-content")} isIndex />;
}
