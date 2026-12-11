export type Category = "talk" | "gathering" | "milestone";

export type CampusEvent = {
  id: string;
  title: string;
  date: string; // "YYYY-MM-DD"
  endDate?: string; // "YYYY-MM-DD" for multi-day programmes
  time?: string; // "HH:MM" (24h). Leave out for all-day.
  location?: string;
  category: Category;
  description?: string;
};

/**
 * ADD YOUR REAL PROGRAMMES HERE. Example (remove the comment markers):
 *
 * {
 *   id: "guest-lecture-2026-12-15",
 *   title: "Guest Lecture",
 *   date: "2026-12-15",
 *   time: "10:00",
 *   location: "Pioneer International Campus, Kandy",
 *   category: "talk",
 *   description: "Short description of the programme.",
 * },
 */
export const events: CampusEvent[] = [];

export const CATEGORY: Record<Category, { label: string; badge: string }> = {
  talk: { label: "Talks & Workshops", badge: "bg-primary/10 text-pioneer-brand" },
  gathering: { label: "Student & Staff Gatherings", badge: "bg-success/15 text-green-text" },
  milestone: { label: "Annual Milestones", badge: "bg-pioneer-to/10 text-pioneer-to" },
};

/* ---------- date helpers ---------- */

const pad = (n: number) => String(n).padStart(2, "0");
export const toKey = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const fromKey = (key: string) => {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d);
};
export const endKey = (e: CampusEvent) => e.endDate ?? e.date;
export const occursOn = (e: CampusEvent, key: string) => key >= e.date && key <= endKey(e);

export const byStart = (a: CampusEvent, b: CampusEvent) =>
  `${a.date} ${a.time ?? "00:00"}`.localeCompare(`${b.date} ${b.time ?? "00:00"}`);

export function formatTime(time?: string) {
  if (!time) return "All day";
  const [h, m] = time.split(":").map(Number);
  return new Date(2000, 0, 1, h, m).toLocaleTimeString("en-GB", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

/* ---------- add to calendar (.ics) ---------- */

const icsEscape = (s: string) => s.replace(/([,;\\])/g, "\\$1").replace(/\n/g, "\\n");
const icsDate = (d: Date) => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
const icsDateTime = (d: Date) => `${icsDate(d)}T${pad(d.getHours())}${pad(d.getMinutes())}00`;

export function downloadICS(e: CampusEvent) {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Pioneer International//Events//EN",
    "BEGIN:VEVENT",
    `UID:${e.id}@pioneereducations.com`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").split(".")[0]}Z`,
  ];

  if (e.time) {
    const [h, m] = e.time.split(":").map(Number);
    const start = fromKey(e.date);
    start.setHours(h, m);
    const end = new Date(start.getTime() + 60 * 60 * 1000);
    lines.push(`DTSTART:${icsDateTime(start)}`, `DTEND:${icsDateTime(end)}`);
  } else {
    const end = fromKey(endKey(e));
    end.setDate(end.getDate() + 1);
    lines.push(`DTSTART;VALUE=DATE:${icsDate(fromKey(e.date))}`, `DTEND;VALUE=DATE:${icsDate(end)}`);
  }

  lines.push(`SUMMARY:${icsEscape(e.title)}`);
  if (e.location) lines.push(`LOCATION:${icsEscape(e.location)}`);
  if (e.description) lines.push(`DESCRIPTION:${icsEscape(e.description)}`);
  lines.push("END:VEVENT", "END:VCALENDAR");

  const blob = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${e.id}.ics`;
  a.click();
  URL.revokeObjectURL(url);
}