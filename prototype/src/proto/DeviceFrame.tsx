/* Geräte-Rahmen für Bühne und Variantenvergleich: Handy (hoch), Tablet (quer), Desktop (Fenster).
   Der Inhalt läuft als iframe in echter Gerätegröße und wird als Ganzes skaliert.
   Infrastruktur, nicht pro Challenge anfassen. */
import type * as React from "react"
import { BatteryFull, Signal, Wifi } from "lucide-react"
import type { Device } from "./types"

export const FRAMES = {
  mobile: { w: 390, h: 844, bezel: 11, label: "Handy" },
  tablet: { w: 1180, h: 820, bezel: 15, label: "Tablet" },
  desktop: { w: 1440, h: 900, bezel: 0, label: "Desktop" },
} as const satisfies Record<Device, { w: number; h: number; bezel: number; label: string }>

/** Außenmaß des Rahmens in Pixeln bei Maßstab 1 */
export function frameSize(kind: Device) {
  const F = FRAMES[kind]
  return { w: F.w + F.bezel * 2, h: F.h + F.bezel * 2 }
}

const SHELL: Record<Device, string> = {
  mobile: "rounded-[3.4rem] bg-zinc-900 shadow-[0_30px_80px_-20px_rgb(0_0_0/0.45)] ring-1 ring-black/10 dark:ring-white/15",
  tablet: "rounded-[2.1rem] bg-zinc-900 shadow-[0_30px_80px_-20px_rgb(0_0_0/0.45)] ring-1 ring-black/10 dark:ring-white/15",
  desktop: "rounded-xl shadow-[0_20px_60px_-20px_rgb(0_0_0/0.35)] ring-1 ring-black/15 dark:ring-white/20",
}
const SCREEN: Record<Device, string> = {
  mobile: "rounded-[2.75rem]",
  tablet: "rounded-[1.2rem]",
  desktop: "rounded-xl",
}

export function DeviceFrame({
  kind,
  src,
  scale,
  title,
  ref,
}: {
  kind: Device
  src: string
  scale: number
  title: string
  ref?: React.Ref<HTMLIFrameElement>
}) {
  const F = FRAMES[kind]
  const { w, h } = frameSize(kind)
  return (
    <div style={{ width: w * scale, height: h * scale }} className="relative shrink-0">
      <div
        style={{ width: w, height: h, padding: F.bezel, transform: `scale(${scale})`, transformOrigin: "top left" }}
        className={`absolute top-0 left-0 ${SHELL[kind]}`}
      >
        <div className={`relative size-full overflow-hidden bg-white ${SCREEN[kind]}`}>
          <iframe ref={ref} src={src} title={title} className="block size-full border-0" />
          {kind === "mobile" ? (
            <>
              <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 flex h-[2.9rem] items-center justify-between px-8 pt-1.5 text-white mix-blend-difference">
                <span className="text-[15px] font-semibold tabular-nums">9:41</span>
                <span className="flex items-center gap-1.5">
                  <Signal className="size-4" />
                  <Wifi className="size-4" />
                  <BatteryFull className="size-[1.35rem]" />
                </span>
              </div>
              <div aria-hidden className="pointer-events-none absolute top-[0.7rem] left-1/2 h-[1.55rem] w-[5.6rem] -translate-x-1/2 rounded-full bg-black" />
              <div aria-hidden className="pointer-events-none absolute bottom-2 left-1/2 h-[5px] w-[8.5rem] -translate-x-1/2 rounded-full bg-white mix-blend-difference" />
            </>
          ) : kind === "tablet" ? (
            <>
              <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 flex h-6 items-center justify-between px-5 text-white mix-blend-difference">
                <span className="text-[12px] font-semibold tabular-nums">9:41</span>
                <span className="flex items-center gap-1.5">
                  <Wifi className="size-3.5" />
                  <BatteryFull className="size-[1.15rem]" />
                </span>
              </div>
              <div aria-hidden className="pointer-events-none absolute bottom-1.5 left-1/2 h-[5px] w-[11rem] -translate-x-1/2 rounded-full bg-white mix-blend-difference" />
            </>
          ) : null}
        </div>
      </div>
    </div>
  )
}
