/* Bausteine für Prototyp-Screens. Dürfen frei benutzt und pro Challenge erweitert werden. */
import * as React from "react"
import { cn } from "@/lib/utils"

/**
 * Grundgerüst für einen Handy-Screen: fester Kopf, scrollender Inhalt, fester Fuß (Tab-Leiste / Haupt-Aktion).
 * Berücksichtigt Statusleiste und Home-Indikator des Handy-Rahmens automatisch.
 */
export function MobileScreen({
  header,
  footer,
  children,
  className,
  contentClassName,
}: {
  header?: React.ReactNode
  footer?: React.ReactNode
  children: React.ReactNode
  className?: string
  contentClassName?: string
}) {
  return (
    <div className={cn("flex h-svh flex-col bg-background text-foreground", className)}>
      <header className="shrink-0 pt-[var(--safe-top,0px)]">{header}</header>
      <main className={cn("min-h-0 flex-1 overflow-y-auto overscroll-contain", contentClassName)}>{children}</main>
      <footer className="shrink-0 pb-[var(--safe-bottom,0px)]">{footer}</footer>
    </div>
  )
}

/**
 * Bild-Platzhalter mit Beschriftung — für Fotos/Illustrationen, die es im Prototyp (noch) nicht gibt.
 * Immer beschriften, WAS hier zu sehen wäre ("Foto: Werkstatt von außen").
 */
export function Placeholder({ label, className, children }: { label?: string; className?: string; children?: React.ReactNode }) {
  return (
    <div
      role="img"
      aria-label={label ?? "Bildplatzhalter"}
      className={cn("relative grid place-items-center overflow-hidden rounded-lg bg-muted text-muted-foreground", className)}
      style={{
        backgroundImage:
          "repeating-linear-gradient(135deg, transparent 0 11px, color-mix(in oklab, currentColor 9%, transparent) 11px 12px)",
      }}
    >
      {children ?? (label ? <span className="max-w-[85%] rounded bg-background/80 px-2 py-1 text-center text-xs">{label}</span> : null)}
    </div>
  )
}

/** Simuliert Laden: liefert `true`, bis `ms` vergangen sind. Für Skeleton-/Ladezustände im Prototyp. */
export function useFakeLoading(ms = 700, deps: React.DependencyList = []) {
  const [loading, setLoading] = React.useState(true)
  React.useEffect(() => {
    setLoading(true)
    const t = window.setTimeout(() => setLoading(false), ms)
    return () => window.clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
  return loading
}

/** Zustand, der einen Reload überlebt (z. B. Merkliste, Onboarding erledigt). */
export function usePersistentState<T>(key: string, initial: T) {
  const [value, setValue] = React.useState<T>(() => {
    try {
      const raw = localStorage.getItem(`proto:state:${key}`)
      return raw ? (JSON.parse(raw) as T) : initial
    } catch {
      return initial
    }
  })
  React.useEffect(() => {
    try {
      localStorage.setItem(`proto:state:${key}`, JSON.stringify(value))
    } catch {
      /* Speicher nicht verfügbar — egal für den Prototyp */
    }
  }, [key, value])
  return [value, setValue] as const
}
