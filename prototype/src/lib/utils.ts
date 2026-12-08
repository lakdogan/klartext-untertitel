import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Deutsche Formatierung — immer diese Helfer statt hartcodierter Formate. */
export const fmt = {
  eur: (n: number, digits = 2) =>
    new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR", minimumFractionDigits: digits, maximumFractionDigits: digits }).format(n),
  num: (n: number, digits = 0) => new Intl.NumberFormat("de-DE", { maximumFractionDigits: digits }).format(n),
  pct: (n: number, digits = 0) => new Intl.NumberFormat("de-DE", { style: "percent", maximumFractionDigits: digits }).format(n),
  date: (d: Date | string | number, opts: Intl.DateTimeFormatOptions = { day: "2-digit", month: "2-digit", year: "numeric" }) =>
    new Intl.DateTimeFormat("de-DE", opts).format(new Date(d)),
  dateLong: (d: Date | string | number) =>
    new Intl.DateTimeFormat("de-DE", { weekday: "long", day: "numeric", month: "long" }).format(new Date(d)),
  time: (d: Date | string | number) => new Intl.DateTimeFormat("de-DE", { hour: "2-digit", minute: "2-digit" }).format(new Date(d)),
  rel: (d: Date | string | number) => {
    const diff = (new Date(d).getTime() - Date.now()) / 1000
    const rtf = new Intl.RelativeTimeFormat("de-DE", { numeric: "auto" })
    const abs = Math.abs(diff)
    if (abs < 60) return rtf.format(Math.round(diff), "second")
    if (abs < 3600) return rtf.format(Math.round(diff / 60), "minute")
    if (abs < 86400) return rtf.format(Math.round(diff / 3600), "hour")
    return rtf.format(Math.round(diff / 86400), "day")
  },
}
