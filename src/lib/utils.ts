import type { Lang } from "./types";

export function cn(
  ...classes: Array<string | false | null | undefined>
): string {
  return classes.filter(Boolean).join(" ");
}

export function formatPrice(value: number, lang: Lang): string {
  const fixed = value.toFixed(2);
  const [integer, decimals] = fixed.split(".");
  const separator = lang === "pt" ? "." : ",";
  const grouped = integer.replace(/\B(?=(\d{3})+(?!\d))/g, separator);
  const decimalMark = lang === "pt" ? "," : ".";
  return `Kz ${grouped}${decimalMark}${decimals}`;
}

export function todayISO(): string {
  const now = new Date();
  const offset = now.getTimezoneOffset();
  const local = new Date(now.getTime() - offset * 60 * 1000);
  return local.toISOString().slice(0, 10);
}

export function formatISODate(iso: string, lang: Lang): string {
  if (!iso) return "";
  const [year, month, day] = iso.split("-").map(Number);
  if (!year || !month || !day) return iso;
  const months =
    lang === "pt"
      ? ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"]
      : ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${day} ${months[month - 1]} ${year}`;
}

export function addDaysISO(iso: string, days: number): string {
  const [year, month, day] = iso.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day + days));
  return date.toISOString().slice(0, 10);
}
