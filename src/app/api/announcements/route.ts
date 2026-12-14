import { NextRequest, NextResponse } from "next/server";
import type { Locale } from "@/lib/i18n";
import { listAnnouncements } from "@/lib/announcements-store";
import { filterPublishedAnnouncements } from "@/lib/announcementPublish";
import { CATEGORY_LABELS } from "@/types/announcement";

function formatDisplayDate(iso: string, locale: Locale): string {
  const [y, m, d] = iso.split("-");
  if (!y || !m || !d) return iso;
  if (locale === "en") {
    const months = [
      "Jan", "Feb", "Mar", "Apr", "May", "Jun",
      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
    ];
    const mi = parseInt(m, 10) - 1;
    if (mi < 0 || mi > 11) return iso;
    return `${months[mi]} ${parseInt(d, 10)}, ${y}`;
  }
  return `${y}.${m}.${d}`;
}

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const rawLimit = parseInt(searchParams.get("limit") ?? "50", 10);
  const limit = Number.isFinite(rawLimit)
    ? Math.min(Math.max(rawLimit, 1), 100)
    : 50;
  const lang = (searchParams.get("lang") === "en" ? "en" : "ko") as Locale;

  try {
    const announcements = await listAnnouncements();
    const published = filterPublishedAnnouncements(announcements);
    const sorted = [...published].sort((a, b) =>
      b.date.localeCompare(a.date)
    );
    const slice = sorted.slice(0, limit);

    const items = slice.map((a) => ({
      id: a.id,
      tag:
        lang === "en"
          ? CATEGORY_LABELS[a.category].en
          : CATEGORY_LABELS[a.category].ko,
      title: lang === "en" ? a.title.en : a.title.ko,
      excerpt: lang === "en" ? a.excerpt.en : a.excerpt.ko,
      body: lang === "en" ? a.body.en : a.body.ko,
      date: formatDisplayDate(a.date, lang),
    }));

    const latest = sorted[0]
      ? { id: sorted[0].id, date: sorted[0].date }
      : null;

    return NextResponse.json({ ok: true, latest, items, total: sorted.length });
  } catch (error) {
    console.error("GET /api/announcements:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to load announcements" },
      { status: 500 }
    );
  }
}
