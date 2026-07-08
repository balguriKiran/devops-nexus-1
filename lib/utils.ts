import clsx, { type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

/**
 * Accepts an ISO/RFC date string (from RSS feeds) or a unix-seconds
 * number (from the jobs API) and returns a short relative label.
 */
export function timeAgo(dateInput: string | number | null): string {
  if (!dateInput) return "";
  const date =
    typeof dateInput === "number" ? new Date(dateInput * 1000) : new Date(dateInput);
  const ms = Date.now() - date.getTime();
  if (Number.isNaN(ms)) return "";
  const sec = Math.floor(ms / 1000);
  if (sec < 60) return "just now";
  const min = Math.floor(sec / 60);
  if (min < 60) return `${min}m ago`;
  const hr = Math.floor(min / 60);
  if (hr < 24) return `${hr}h ago`;
  const day = Math.floor(hr / 24);
  if (day < 30) return `${day}d ago`;
  const mo = Math.floor(day / 30);
  if (mo < 12) return `${mo}mo ago`;
  return `${Math.floor(mo / 12)}y ago`;
}
