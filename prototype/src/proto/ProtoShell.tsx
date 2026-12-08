/* Prototyp-Shell: Infrastruktur, kein Design. Nicht pro Challenge anfassen.
   - Navigator (Taste n), nächster/vorheriger Screen (. und ,), Gerät (d), Hell/Dunkel (t), Konzept (k), Chrome aus (h)
   - Varianten: Vergleich aller Richtungen (v), einzelne Richtung (1–9), Look einer anderen Richtung (l)
   - Handy- und Tablet-Rahmen als iframe (DeviceFrame.tsx): Breakpoints, Dialoge, Drawer verhalten sich wie auf einem echten Gerät
   - ?embed=1 im Hash = nackter Screen (für den Rahmen und für Screenshots) */
import * as React from "react"
import { Link, Outlet, matchPath, useLocation, useNavigate, useSearchParams } from "react-router"
import { useTheme } from "@/proto/theme"
import { FileText, Layers, LayoutGrid, Monitor, Moon, Smartphone, Sun, Tablet, X } from "lucide-react"
import { proto } from "@/screens"
import { variants } from "@/variants"
import { DeviceFrame, FRAMES, frameSize } from "./DeviceFrame"
import { variantPath } from "./Variants"
import type { Device } from "./types"

export const EMBED = /[?&]embed=1/.test(window.location.hash)
const FRAMED = EMBED && window.self !== window.top
if (FRAMED) document.documentElement.classList.add("proto-framed")

const HOTKEYS = [".", ",", "n", "h", "d", "t", "k", "v", "l", "1", "2", "3", "4", "5", "6", "7", "8", "9"]
const SYSTEM_FONT = { fontFamily: 'system-ui, "Segoe UI", sans-serif' } as const
const DEVICES: Device[] = ["mobile", "tablet", "desktop"]
const DEVICE_LABEL: Record<Device, string> = { mobile: "Handy", tablet: "Tablet", desktop: "Desktop" }

type Entry = { key: string; title: string; path: string; group?: string; note?: string; device?: Device }

const entries: Entry[] = [
  ...proto.screens.map((s) => ({ key: s.id, title: s.title, path: s.demoPath ?? s.path, group: s.group, note: s.note, device: s.device })),
  ...variants.map((v, i) => ({ key: `v:${v.id}`, title: `${i + 1} · ${v.name}`, path: `/varianten/${v.id}`, group: "Varianten", note: v.axis, device: v.device })),
]

// Für scripts/shot.mjs: Register von außen lesbar
;(window as unknown as { __PROTO__: unknown }).__PROTO__ = { title: proto.title, device: proto.device, entries }

function currentEntry(pathname: string): Entry | undefined {
  const s = proto.screens.find((sc) => matchPath({ path: sc.path, end: true }, pathname))
  if (s) return entries.find((e) => e.key === s.id)
  const direct = entries.find((e) => e.path === pathname)
  if (direct) return direct
  // Kombination: Aufbau der einen Variante im Look einer anderen
  const mix = matchPath("/varianten/:id/look/:look", pathname)
  const a = mix ? variants.find((v) => v.id === mix.params.id) : undefined
  const b = mix ? variants.find((v) => v.id === mix.params.look) : undefined
  if (a && b) {
    return { key: `mix:${a.id}:${b.id}`, title: `${a.name} im Look „${b.name}“`, path: pathname, group: "Kombination", note: `Aufbau: ${a.axis} Look: ${b.axis}`, device: a.device }
  }
  return undefined
}

function isTyping(target: EventTarget | null) {
  const el = target as HTMLElement | null
  return !!el && (el.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName))
}

function useStored<T extends string>(key: string, initial: T) {
  const [value, setValue] = React.useState<T>(() => (localStorage.getItem(key) as T | null) ?? initial)
  const set = React.useCallback(
    (v: T) => {
      setValue(v)
      localStorage.setItem(key, v)
    },
    [key],
  )
  return [value, set] as const
}

export function ProtoShell() {
  return EMBED ? <Embedded /> : <Stage />
}

/* ── Innen: der nackte Screen (im iframe oder für Screenshots) ─────────────────────────── */
function Embedded() {
  const location = useLocation()
  const navigate = useNavigate()
  const [params] = useSearchParams()

  React.useEffect(() => {
    if (!params.has("embed")) {
      const p = new URLSearchParams(params)
      p.set("embed", "1")
      navigate({ pathname: location.pathname, search: `?${p.toString()}` }, { replace: true })
    }
  }, [location.pathname, params, navigate])

  React.useEffect(() => {
    if (FRAMED) window.parent.postMessage({ type: "proto:route", path: location.pathname }, "*")
  }, [location.pathname])

  React.useEffect(() => {
    if (!FRAMED) return
    const onMessage = (e: MessageEvent) => {
      if (e.source !== window.parent) return
      if (e.data?.type === "proto:navigate" && typeof e.data.path === "string") navigate(`${e.data.path}?embed=1`)
    }
    const onKey = (e: KeyboardEvent) => {
      if (isTyping(e.target) || e.ctrlKey || e.metaKey || e.altKey) return
      if (HOTKEYS.includes(e.key)) window.parent.postMessage({ type: "proto:key", key: e.key }, "*")
    }
    window.addEventListener("message", onMessage)
    window.addEventListener("keydown", onKey)
    return () => {
      window.removeEventListener("message", onMessage)
      window.removeEventListener("keydown", onKey)
    }
  }, [navigate])

  return <Outlet />
}

/* ── Außen: Bühne mit Navigator ───────────────────────────────────────────────────────── */
function Stage() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { resolvedTheme, setTheme } = useTheme()
  // Der Schlüssel hängt am Standard-Gerät: Ändert das Register das Gerät, gilt eine alte Umschaltung nicht weiter.
  const [stored, setDevice] = useStored<Device>(`proto:device:${proto.device}`, proto.device)
  const device: Device = DEVICES.includes(stored) ? stored : proto.device
  const [open, setOpen] = React.useState(false)
  const [chrome, setChrome] = React.useState(true)

  const entry = currentEntry(pathname)
  const idx = entry ? entries.indexOf(entry) : -1
  const onKonzept = pathname.startsWith("/konzept")
  const onBoard = pathname === "/varianten"
  const onVariant = pathname.startsWith("/varianten/")
  const isMeta = onKonzept || pathname.startsWith("/_kit") || onBoard
  const mixMatch = matchPath("/varianten/:id/look/:look", pathname)
  const oneMatch = matchPath("/varianten/:id", pathname)
  const curId = mixMatch?.params.id ?? oneMatch?.params.id
  const curLook = mixMatch?.params.look ?? curId
  const effDevice: Device = isMeta ? "desktop" : (entry?.device ?? device)

  const act = React.useCallback(
    (key: string) => {
      const step = (delta: number) => {
        if (!entries.length) return
        const next = idx < 0 ? 0 : (idx + delta + entries.length) % entries.length
        navigate(entries[next].path)
      }
      if (key === ".") step(1)
      else if (key === ",") step(-1)
      else if (key === "n") setOpen((o) => !o)
      else if (key === "h") setChrome((c) => !c)
      else if (key === "d") setDevice(DEVICES[(DEVICES.indexOf(device) + 1) % DEVICES.length])
      else if (key === "t") setTheme(resolvedTheme === "dark" ? "light" : "dark")
      else if (key === "k") navigate(onKonzept ? (entries[0]?.path ?? "/") : "/konzept")
      else if (key === "v") {
        if (variants.length) navigate(onBoard ? variantPath(variants[0].id) : "/varianten")
      } else if (key === "l") {
        // Look der nächsten Variante auf den aktuellen Aufbau legen
        if (onVariant && curId && variants.length > 1) {
          const i = variants.findIndex((v) => v.id === curLook)
          navigate(variantPath(curId, variants[(i + 1) % variants.length].id))
        }
      } else if ((onVariant || onBoard) && /^[1-9]$/.test(key) && variants[Number(key) - 1]) {
        // Aufbau wechseln, ein gewählter fremder Look bleibt erhalten
        navigate(variantPath(variants[Number(key) - 1].id, onVariant && curLook !== curId ? curLook : null))
      }
    },
    [idx, device, resolvedTheme, onKonzept, onBoard, onVariant, curId, curLook, navigate, setDevice, setTheme],
  )

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (isTyping(e.target) || e.ctrlKey || e.metaKey || e.altKey) return
      if (e.key === "Escape") setOpen(false)
      else act(e.key)
    }
    const onProtoKey = (e: Event) => act((e as CustomEvent<string>).detail)
    window.addEventListener("keydown", onKey)
    window.addEventListener("proto:key", onProtoKey)
    return () => {
      window.removeEventListener("keydown", onKey)
      window.removeEventListener("proto:key", onProtoKey)
    }
  }, [act])

  React.useEffect(() => {
    document.title = entry ? `${entry.title} · ${proto.title}` : proto.title
  }, [entry])

  const pill = (active: boolean) =>
    `flex shrink-0 items-center gap-2 rounded-full px-3 py-1.5 outline-none focus-visible:ring-2 focus-visible:ring-white ${active ? "bg-white text-zinc-900" : "hover:bg-white/10"}`
  const badge = (active: boolean) => `grid h-5 min-w-5 place-items-center rounded-full px-1 text-[11px] ${active ? "bg-zinc-900 text-white" : "bg-white/15"}`

  return (
    <>
      {effDevice === "desktop" ? <Outlet /> : <DeviceStage key={effDevice} kind={effDevice} path={pathname} entry={entry} index={idx} />}

      {chrome && (onVariant || onBoard) && variants.length > 0 ? (
        <div style={SYSTEM_FONT} className="fixed right-4 bottom-4 z-[9998] flex max-w-[calc(100vw-9rem)] flex-col items-end gap-1.5 text-[13px] text-zinc-300">
          {onVariant && curId && variants.length > 1 ? (
            <div className="flex max-w-full items-center gap-1 overflow-x-auto rounded-full bg-zinc-900/95 p-1 shadow-xl ring-1 ring-white/10">
              <span className="flex shrink-0 items-center gap-1.5 pr-1 pl-3 text-zinc-400">
                Look <kbd className={badge(false)}>l</kbd>
              </span>
              {variants.map((v) => {
                const active = v.id === curLook
                return (
                  <Link
                    key={v.id}
                    to={variantPath(curId, v.id)}
                    aria-current={active ? "true" : undefined}
                    title={`Farben und Schrift von „${v.name}“`}
                    className={pill(active)}
                  >
                    {v.name}
                  </Link>
                )
              })}
            </div>
          ) : null}
          <div className="flex max-w-full items-center gap-1 overflow-x-auto rounded-full bg-zinc-900/95 p-1 shadow-xl ring-1 ring-white/10">
            <Link to="/varianten" aria-current={onBoard ? "page" : undefined} title="Alle Varianten nebeneinander" className={pill(onBoard)}>
              <kbd className={badge(onBoard)}>v</kbd>
              Alle
            </Link>
            {variants.map((v, i) => {
              const active = onVariant && v.id === curId
              return (
                <Link
                  key={v.id}
                  to={variantPath(v.id, onVariant && curLook !== curId ? curLook : null)}
                  aria-current={active ? "page" : undefined}
                  title={v.axis}
                  className={pill(active)}
                >
                  <kbd className={badge(active)}>{i + 1}</kbd>
                  {v.name}
                </Link>
              )
            })}
          </div>
        </div>
      ) : null}

      {chrome ? (
        <div style={SYSTEM_FONT} className="text-[13px] leading-snug">
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Prototyp-Navigator öffnen (Taste n)"
            className="fixed bottom-4 left-4 z-[9998] flex items-center gap-2 rounded-full bg-zinc-900/90 px-3 py-2 text-zinc-100 opacity-40 shadow-lg ring-1 ring-white/10 transition-opacity outline-none hover:opacity-100 focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-white"
          >
            <LayoutGrid className="size-4" aria-hidden />
            {idx >= 0 ? `${idx + 1}/${entries.length}` : "Screens"}
          </button>

          {open ? (
            <>
              <div className="fixed inset-0 z-[9998] bg-black/30" onClick={() => setOpen(false)} aria-hidden />
              <aside
                aria-label="Prototyp-Navigator"
                className="fixed inset-y-0 left-0 z-[9999] flex w-[21rem] max-w-[90vw] flex-col bg-zinc-900 text-zinc-200 shadow-2xl"
              >
                <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold text-white">{proto.title}</div>
                    <div className="text-zinc-400">Navigator</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Navigator schließen"
                    className="grid size-8 place-items-center rounded-md outline-none hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <X className="size-4" aria-hidden />
                  </button>
                </div>

                <nav className="min-h-0 flex-1 overflow-y-auto px-2 py-2">
                  {entries.map((e, i) => {
                    const showGroup = e.group && e.group !== entries[i - 1]?.group
                    const active = i === idx
                    return (
                      <React.Fragment key={e.key}>
                        {showGroup ? <div className="px-2 pt-3 pb-1 text-[11px] font-medium tracking-wide text-zinc-500">{e.group}</div> : null}
                        <Link
                          to={e.path}
                          onClick={() => setOpen(false)}
                          aria-current={active ? "page" : undefined}
                          className={`flex gap-3 rounded-md px-2 py-2 outline-none focus-visible:ring-2 focus-visible:ring-white ${active ? "bg-white/15 text-white" : "hover:bg-white/10"}`}
                        >
                          <span className="w-5 shrink-0 text-right text-zinc-500 tabular-nums">{i + 1}</span>
                          <span className="min-w-0">
                            <span className="block font-medium">{e.title}</span>
                            {e.note ? <span className="mt-0.5 block text-zinc-400">{e.note}</span> : null}
                          </span>
                        </Link>
                      </React.Fragment>
                    )
                  })}
                  {variants.length > 0 ? (
                    <Link
                      to="/varianten"
                      onClick={() => setOpen(false)}
                      aria-current={onBoard ? "page" : undefined}
                      className={`mt-3 flex items-center gap-3 rounded-md px-2 py-2 outline-none focus-visible:ring-2 focus-visible:ring-white ${onBoard ? "bg-white/15 text-white" : "hover:bg-white/10"}`}
                    >
                      <Layers className="ml-1 size-4 shrink-0 text-zinc-400" aria-hidden />
                      <span className="font-medium">Varianten vergleichen</span>
                    </Link>
                  ) : null}
                  <Link
                    to="/konzept"
                    onClick={() => setOpen(false)}
                    aria-current={onKonzept ? "page" : undefined}
                    className={`${variants.length > 0 ? "" : "mt-3 "}flex items-center gap-3 rounded-md px-2 py-2 outline-none focus-visible:ring-2 focus-visible:ring-white ${onKonzept ? "bg-white/15 text-white" : "hover:bg-white/10"}`}
                  >
                    <FileText className="ml-1 size-4 shrink-0 text-zinc-400" aria-hidden />
                    <span className="font-medium">Konzept &amp; Entscheidungen</span>
                  </Link>
                </nav>

                <div className="flex flex-col gap-3 border-t border-white/10 px-4 py-3">
                  <div className="flex gap-2">
                    <div role="group" aria-label="Gerät" className="flex flex-1 rounded-md bg-white/10 p-0.5">
                      {DEVICES.map((d) => {
                        const Icon = d === "mobile" ? Smartphone : d === "tablet" ? Tablet : Monitor
                        return (
                          <button
                            key={d}
                            type="button"
                            onClick={() => setDevice(d)}
                            aria-pressed={device === d}
                            className={`flex flex-1 items-center justify-center gap-1 rounded px-1.5 py-1.5 outline-none focus-visible:ring-2 focus-visible:ring-white ${device === d ? "bg-white text-zinc-900" : "text-zinc-300 hover:text-white"}`}
                          >
                            <Icon className="size-3.5" aria-hidden />
                            {DEVICE_LABEL[d]}
                          </button>
                        )
                      })}
                    </div>
                    <button
                      type="button"
                      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
                      aria-label={resolvedTheme === "dark" ? "Zum hellen Modus wechseln" : "Zum dunklen Modus wechseln"}
                      className="grid w-9 place-items-center rounded-md bg-white/10 outline-none hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-white"
                    >
                      {resolvedTheme === "dark" ? <Sun className="size-4" aria-hidden /> : <Moon className="size-4" aria-hidden />}
                    </button>
                  </div>
                  <p className="text-[11.5px] text-zinc-500">
                    <Key k="." /> weiter <Key k="," /> zurück <Key k="n" /> Navigator <Key k="d" /> Gerät <Key k="t" /> Hell/Dunkel <Key k="k" /> Konzept{" "}
                    <Key k="h" /> alles ausblenden
                    {variants.length > 0 ? (
                      <>
                        {" "}
                        <Key k="v" /> Varianten <Key k="1" />–<Key k="9" /> Aufbau <Key k="l" /> Look
                      </>
                    ) : null}
                  </p>
                </div>
              </aside>
            </>
          ) : null}
        </div>
      ) : null}
    </>
  )
}

function Key({ k }: { k: string }) {
  return <kbd className="mx-0.5 inline-grid min-w-4 place-items-center rounded bg-white/10 px-1 font-mono text-[11px] text-zinc-300">{k}</kbd>
}

/* ── Bühne mit Geräte-Rahmen: Handy (Notiz daneben) und Tablet (Notiz darunter) ───────── */

/* Höhe, die die Notiz unter dem Tablet braucht (Titelzeile + zwei Zeilen Notiz + Abstand) */
const TABLET_CAPTION = 88

function DeviceStage({ kind, path, entry, index }: { kind: "mobile" | "tablet"; path: string; entry?: Entry; index: number }) {
  const phone = kind === "mobile"
  const frame = React.useRef<HTMLIFrameElement>(null)
  const navigate = useNavigate()
  const initialSrc = React.useRef(`${window.location.href.split("#")[0]}#${path}?embed=1`).current
  const innerPath = React.useRef(path)
  const outerPath = React.useRef(path)
  outerPath.current = path

  // innen → außen: der Screen im Rahmen hat navigiert
  React.useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.source !== frame.current?.contentWindow) return
      if (e.data?.type === "proto:route" && typeof e.data.path === "string") {
        innerPath.current = e.data.path
        if (e.data.path !== outerPath.current) navigate(e.data.path, { replace: true })
      } else if (e.data?.type === "proto:key") {
        window.dispatchEvent(new CustomEvent("proto:key", { detail: e.data.key }))
      }
    }
    window.addEventListener("message", onMessage)
    return () => window.removeEventListener("message", onMessage)
  }, [navigate])

  // außen → innen: Navigator oder Hotkey hat navigiert
  React.useEffect(() => {
    if (path !== innerPath.current) {
      innerPath.current = path
      frame.current?.contentWindow?.postMessage({ type: "proto:navigate", path }, "*")
    }
  }, [path])

  const { w: outerW, h: outerH } = frameSize(kind)
  // Handy: Notiz steht daneben. Tablet: Notiz steht darunter und braucht Höhe.
  const reserve = !phone && entry ? TABLET_CAPTION : 0
  const [scale, setScale] = React.useState(1)
  React.useLayoutEffect(() => {
    const calc = () => setScale(Math.min(1, (window.innerHeight - 40 - reserve) / outerH, (window.innerWidth - 32) / outerW))
    calc()
    window.addEventListener("resize", calc)
    return () => window.removeEventListener("resize", calc)
  }, [outerH, outerW, reserve])

  const counter = entry ? [index >= 0 ? `${index + 1} / ${entries.length}` : null, entry.group].filter(Boolean).join(" · ") : ""

  return (
    <div
      style={SYSTEM_FONT}
      className={`flex min-h-svh items-center justify-center overflow-hidden bg-zinc-100 px-4 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100 ${phone ? "gap-14" : "flex-col gap-4 py-4"}`}
    >
      <DeviceFrame ref={frame} kind={kind} src={initialSrc} scale={scale} title={`Prototyp in der ${FRAMES[kind].label}-Ansicht`} />

      {entry ? (
        phone ? (
          <div className="hidden max-w-xs lg:block">
            <div className="text-[13px] text-zinc-500 tabular-nums dark:text-zinc-400">{counter}</div>
            <div className="mt-1 text-2xl font-semibold tracking-tight">{entry.title}</div>
            {entry.note ? <p className="mt-3 text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">{entry.note}</p> : null}
          </div>
        ) : (
          <div className="max-w-3xl text-center">
            <div className="text-[15px] font-semibold tracking-tight">
              {counter ? <span className="font-normal text-zinc-500 tabular-nums dark:text-zinc-400">{counter} · </span> : null}
              {entry.title}
            </div>
            {entry.note ? <p className="mt-1 line-clamp-2 text-[13px] leading-snug text-zinc-600 dark:text-zinc-400">{entry.note}</p> : null}
          </div>
        )
      ) : null}
    </div>
  )
}
