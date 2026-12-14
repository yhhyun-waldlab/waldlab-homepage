/** 공지·소식 게시일 기준 타임존 (날짜-only 필드 → 해당 일자 0시부터 공개) */
export const ANNOUNCEMENT_PUBLISH_TIMEZONE = "Asia/Seoul";

/** KST 기준 오늘 날짜 YYYY-MM-DD */
export function getPublishCalendarDateIso(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: ANNOUNCEMENT_PUBLISH_TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

/**
 * 공개 여부: `date`(YYYY-MM-DD) ≤ KST 오늘
 * 형식이 맞지 않으면 기존 동작 유지를 위해 공개로 간주합니다.
 */
export function isAnnouncementPublished(
  dateIso: string,
  now: Date = new Date()
): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateIso)) return true;
  const today = getPublishCalendarDateIso(now);
  return dateIso.localeCompare(today) <= 0;
}

export function filterPublishedAnnouncements<T extends { date: string }>(
  items: T[],
  now: Date = new Date()
): T[] {
  return items.filter((item) => isAnnouncementPublished(item.date, now));
}