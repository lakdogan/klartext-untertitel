/* Varianten: Einzelansicht mit frei wählbarem Look und Vergleichsansicht aller Richtungen.
   Infrastruktur, nicht pro Challenge anfassen. Die Varianten selbst liegen in src/variants/<id>/.

   #/varianten                       alle nebeneinander (Taste v)
   #/varianten/<id>                  eine Variante (Tasten 1–9)
   #/varianten/<id>/look/<andere>    Aufbau der einen mit Farben und Schrift der anderen (Taste l) */
import * as React from "react"
import { Link, Navigate, useParams } from "react-router"
import { cn } from "@/lib/utils"
import { proto } from "@/screens"
import { variants } from "@/variants"
import { DeviceFrame, frameSize } from "./DeviceFrame"
import type { Device, Variant } from "./types"

const SYSTEM_FONT = { fontFamily: 'system-ui, "Segoe UI", sans-serif' } as const

/** Pfad einer Variante. Mit `look`: Aufbau der einen im Look einer anderen. */
export function variantPath(id: string, look?: string | null) {
  return look && look !== id ? `/varianten/${id}/look/${look}` : `/varianten/${id}`
}

/* Die Tokens des Looks gelten für das ganze Dokument, damit auch Dialoge, Drawer und Toasts (Portale) dazu passen. */
function LookRoot({ className, children }: { className?: string; children: React.ReactNode }) {
  React.useLayoutEffect(() => {
    const classes = (className ?? "").split(/\s+/).filter(Boolean)
    if (!classes.length) return
    const root = document.documentElement
    root.classList.add(...classes)
    return () => root.classList.remove(...classes)
  }, [className])
  return <div className={cn("variant-root", className)}>{children}</div>
}

export function VariantRoute() {
  const { id, look } = useParams()
  const v = variants.find((x) => x.id === id)
  const l = look ? variants.find((x) => x.id === look) : v
  if (!v || !l) return <Navigate to="/varianten" replace />
  return <LookRoot className={l.className}>{v.element}</LookRoot>
}

/* ── Vergleich: alle Varianten nebeneinander, beliebig viele ──────────────────────────── */
const MIN_CARD: Record<Device, number> = { mobile: 230, tablet: 420, desktop: 460 }

export function Board() {
  // null = jede Variante in ihrem eigenen Look, sonst alle im Look der gewählten Variante
  const [look, setLook] = React.useState<string | null>(null)
  const base = window.location.href.split("#")[0]

  // Tasten, die in einem der Rahmen gedrückt werden, an die Bühne weiterreichen
  React.useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.data?.type === "proto:key" && typeof e.data.key === "string") {
        window.dispatchEvent(new CustomEvent("proto:key", { detail: e.data.key }))
      }
    }
    window.addEventListener("message", onMessage)
    return () => window.removeEventListener("message", onMessage)
  }, [])

  const pill = (active: boolean) =>
    `rounded-full px-3 py-1.5 outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-white ${
      active ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900" : "bg-black/5 hover:bg-black/10 dark:bg-white/10 dark:hover:bg-white/20"
    }`

  return (
    <div style={SYSTEM_FONT} className="min-h-svh bg-zinc-100 px-6 pt-5 pb-24 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <header className="mx-auto mb-6 flex max-w-[112rem] flex-wrap items-end justify-between gap-x-8 gap-y-3">
        <div>
          <h1 style={SYSTEM_FONT} className="text-xl font-semibold tracking-tight">
            Varianten im Vergleich
          </h1>
          <p className="mt-0.5 text-[13px] text-zinc-600 dark:text-zinc-400">
            {variants.length === 1 ? "1 Richtung" : `${variants.length} Richtungen`} · Titel anklicken oder Zifferntaste drücken, um eine einzeln zu öffnen
          </p>
        </div>
        {variants.length > 1 ? (
          <div role="group" aria-label="Look für alle Varianten" className="flex max-w-full flex-wrap items-center gap-1 text-[13px]">
            <span className="mr-1 text-zinc-600 dark:text-zinc-400">Look für alle</span>
            <button type="button" aria-pressed={look === null} onClick={() => setLook(null)} className={pill(look === null)}>
              jeweils eigener
            </button>
            {variants.map((v) => (
              <button key={v.id} type="button" aria-pressed={look === v.id} onClick={() => setLook(v.id)} className={pill(look === v.id)}>
                {v.name}
              </button>
            ))}
          </div>
        ) : null}
      </header>

      {variants.length === 0 ? (
        <p className="mx-auto max-w-xl py-24 text-center text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">
          Noch keine Varianten. Jeder Ordner <code className="rounded bg-black/5 px-1 dark:bg-white/10">src/variants/&lt;id&gt;/</code> mit einer{" "}
          <code className="rounded bg-black/5 px-1 dark:bg-white/10">index.tsx</code> erscheint hier automatisch.
        </p>
      ) : (
        <div
          className="mx-auto grid max-w-[112rem] gap-x-6 gap-y-10"
          style={{ gridTemplateColumns: `repeat(auto-fit, minmax(${MIN_CARD[proto.device]}px, 1fr))` }}
        >
          {variants.map((v, i) => (
            <BoardCard key={v.id} v={v} index={i} look={look} base={base} />
          ))}
        </div>
      )}
    </div>
  )
}

function BoardCard({ v, index, look, base }: { v: Variant; index: number; look: string | null; base: string }) {
  const kind: Device = v.device ?? proto.device
  const { w, h } = frameSize(kind)
  const cell = React.useRef<HTMLDivElement>(null)
  const [scale, setScale] = React.useState(0.3)

  React.useLayoutEffect(() => {
    const el = cell.current
    if (!el) return
    // so groß wie die Spalte erlaubt, aber eine Reihe soll ohne Scrollen ins Fenster passen
    const calc = () => setScale(Math.min(1, el.clientWidth / w, Math.max(300, window.innerHeight - 210) / h))
    calc()
    const ro = new ResizeObserver(calc)
    ro.observe(el)
    window.addEventListener("resize", calc)
    return () => {
      ro.disconnect()
      window.removeEventListener("resize", calc)
    }
  }, [w, h])

  const path = variantPath(v.id, look)
  const lookName = look && look !== v.id ? variants.find((x) => x.id === look)?.name : null

  return (
    <div ref={cell} className="flex min-w-0 flex-col items-center gap-3">
      <Link
        to={path}
        className="w-full max-w-md rounded-lg px-2 py-1 text-center outline-none hover:bg-black/5 focus-visible:ring-2 focus-visible:ring-zinc-900 dark:hover:bg-white/10 dark:focus-visible:ring-white"
      >
        <span className="flex flex-wrap items-center justify-center gap-x-2 text-[15px] font-semibold">
          <kbd className="grid h-5 min-w-5 place-items-center rounded-full bg-zinc-900 px-1 text-[11px] font-medium text-white dark:bg-white dark:text-zinc-900">
            {index + 1}
          </kbd>
          {v.name}
          {lookName ? <span className="font-normal text-zinc-600 dark:text-zinc-400">im Look „{lookName}“</span> : null}
        </span>
        <span className="mt-0.5 line-clamp-2 block text-[13px] leading-snug text-zinc-600 dark:text-zinc-400">{v.axis}</span>
      </Link>
      <DeviceFrame key={path} kind={kind} src={`${base}#${path}?embed=1`} scale={scale} title={`Variante ${v.name}`} />
    </div>
  )
}
