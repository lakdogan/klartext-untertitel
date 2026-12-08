/* Bausteine „Zwei Spuren“: Original oben, Übersetzung darunter, links Zeitspalte mit Linie. */
import { useEffect, useRef } from "react"
import { ArrowRight, CircleCheck, CircleHelp, Clock, RotateCcw, TriangleAlert } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { meeting, personen, unsicher, zeileZu, zeit, useMeeting, type Unsicher, type Zeile } from "@/data/meeting"

export function Kopf() {
  return (
    <div className="border-b border-border bg-card px-4 pt-3 pb-3">
      <h1 className="text-lg leading-tight font-semibold">{meeting.titel}</h1>
      <p className="mt-0.5 flex items-center gap-1.5 font-mono text-xs text-muted-foreground tabular-nums">
        Englisch <ArrowRight className="size-3" aria-hidden /> Deutsch
        <span aria-hidden>·</span> {meeting.kunde.split(",")[0]}
      </p>
    </div>
  )
}

/** Zeichen einer Stelle: in beiden Spuren dasselbe */
export function Zeichen({ u }: { u: Unsicher }) {
  const { statusVon } = useMeeting()
  const s = statusVon(u.id)
  if (s === "bestaetigt") return <CircleCheck className="inline-block size-4 shrink-0 align-[-2px] text-success" style={{ display: "inline-block", verticalAlign: "-2px" }} aria-label="bestätigt" />
  if (s === "hingenommen") return <CircleHelp className="inline-block size-4 shrink-0 align-[-2px] text-muted-foreground" style={{ display: "inline-block", verticalAlign: "-2px" }} aria-label="so belassen" />
  if (u.risiko === "hoch") return <TriangleAlert className="inline-block size-4 shrink-0 align-[-2px]" style={{ display: "inline-block", verticalAlign: "-2px" }} aria-label="unsicher, wichtig" />
  return <CircleHelp className="inline-block size-4 shrink-0 align-[-2px] text-muted-foreground" style={{ display: "inline-block", verticalAlign: "-2px" }} aria-label="unsicher, harmlos" />
}

function markStil(u: Unsicher, s: string) {
  if (s === "bestaetigt") return "border-b-2 border-success"
  if (s === "hingenommen") return "border-b border-dotted border-muted-foreground"
  return u.risiko === "hoch"
    ? "border-b-2 border-dashed border-warning-foreground bg-warning text-warning-foreground px-0.5"
    : "border-b border-dotted border-foreground"
}

function Original({ zeile }: { zeile: Zeile }) {
  const { statusVon } = useMeeting()
  const u = zeile.de.map((t) => (typeof t === "string" ? null : unsicher[t.u])).find(Boolean) as Unsicher | undefined
  const markiert = (() => {
    if (!u) return <>{zeile.en}</>
    const i = zeile.en.toLowerCase().indexOf(u.original.toLowerCase())
    if (i < 0) return <>{zeile.en}</>
    return (
      <>
        {zeile.en.slice(0, i)}
        <span className={markStil(u, statusVon(u.id))}>{zeile.en.slice(i, i + u.original.length)}</span> <Zeichen u={u} />
        {zeile.en.slice(i + u.original.length)}
      </>
    )
  })()
  return (
    <p lang="en" className="font-mono text-xs leading-relaxed text-muted-foreground">
      {markiert}
    </p>
  )
}

function Uebersetzung({ zeile }: { zeile: Zeile }) {
  const { statusVon, textVon } = useMeeting()
  return (
    <p className="mt-1 text-[19px] leading-snug text-foreground">
      {zeile.de.map((t, i) => {
        if (typeof t === "string") return <span key={i}>{t}</span>
        const u = unsicher[t.u]
        const s = statusVon(u.id)
        const offen = s === "offen" || s === "nachgefragt"
        return (
          <span key={i}>
            <span className={`font-semibold ${markStil(u, s)}`}>{textVon(u.id)}</span> <Zeichen u={u} />
            {offen && (
              <span className="ml-1 font-mono text-base font-normal text-muted-foreground tabular-nums">
                {u.art === "Zahl" ? `oder ${u.alternative}?` : `oder „${u.alternative}“?`}
              </span>
            )}
          </span>
        )
      })}
    </p>
  )
}

/** Sicherheit in Worten, dazu Grund */
export function Sicherheit({ u }: { u: Unsicher }) {
  const { statusVon } = useMeeting()
  const s = statusVon(u.id)
  const wort = u.sicherheit < 0.7 ? "unsicher" : "eher sicher"
  if (s === "bestaetigt")
    return (
      <p className="mt-1.5 text-sm text-success">
        <span className="font-medium">Bestätigt:</span> {u.geklaert}
      </p>
    )
  if (s === "hingenommen") return <p className="mt-1.5 text-sm text-muted-foreground">So belassen, nicht nachgefragt.</p>
  return (
    <div className="mt-1.5 text-sm text-muted-foreground">
      <p className="tabular-nums">
        <span className="font-medium text-foreground">{wort}</span> ({Math.round(u.sicherheit * 100)} %) · Original: <span lang="en" className="font-mono">„{u.original}“</span>
      </p>
      {u.risiko === "hoch" && <p className="mt-0.5">{u.grund}</p>}
    </div>
  )
}

function Aktionen({ u }: { u: Unsicher }) {
  const { statusVon, nachfragen, hinnehmen } = useMeeting()
  const s = statusVon(u.id)
  if (s === "nachgefragt")
    return (
      <p className="mt-2 flex min-h-11 items-center gap-2 text-sm text-muted-foreground" role="status">
        <Clock className="size-4 animate-pulse" aria-hidden /> Warte auf Antwort …
      </p>
    )
  if (s !== "offen") return null
  if (u.risiko === "niedrig")
    return (
      <div className="mt-1 flex gap-1">
        <Button variant="ghost" className="h-11 px-2 text-sm underline underline-offset-4" onClick={() => hinnehmen(u.id)}>
          So lassen
        </Button>
        <Button variant="ghost" className="h-11 px-2 text-sm underline underline-offset-4" onClick={() => nachfragen(u.id)}>
          Nachfragen
        </Button>
      </div>
    )
  return (
    <div className="mt-2 flex gap-2">
      <Button className="h-11 flex-1" onClick={() => nachfragen(u.id)}>
        Nachfragen
      </Button>
      <Button variant="outline" className="h-11 flex-1" onClick={() => hinnehmen(u.id)}>
        So lassen
      </Button>
    </div>
  )
}

function Reihe({ kopf, zeit: z, children, linie = true }: { kopf: string; zeit: string; children: React.ReactNode; linie?: boolean }) {
  return (
    <div className="flex gap-3 px-4">
      <div className="w-14 shrink-0 pt-3 text-right font-mono text-[11px] leading-tight text-muted-foreground tabular-nums">
        <div className="font-semibold text-foreground">{kopf}</div>
        <div>{z.slice(3)}</div>
      </div>
      <div className={`min-w-0 flex-1 border-l ${linie ? "border-foreground" : "border-border"} py-3 pl-3`}>{children}</div>
    </div>
  )
}

export function Block({ zeile }: { zeile: Zeile }) {
  const { statusVon } = useMeeting()
  const p = personen[zeile.sprecher]
  const u = zeile.de.map((t) => (typeof t === "string" ? null : unsicher[t.u])).find(Boolean) as Unsicher | undefined
  const s = u ? statusVon(u.id) : null
  return (
    <>
      <Reihe kopf={p.kuerzel} zeit={zeit(zeile.sekunde)}>
        <span className="sr-only">{p.name}:</span>
        <Original zeile={zeile} />
        <Uebersetzung zeile={zeile} />
        {u && <Sicherheit u={u} />}
        {u && <Aktionen u={u} />}
      </Reihe>
      {u && (s === "nachgefragt" || s === "bestaetigt") && <Nachfrage u={u} />}
      {u && s === "bestaetigt" && <Antwort u={u} />}
    </>
  )
}

export function Nachfrage({ u }: { u: Unsicher }) {
  return (
    <Reihe kopf="Sie" zeit={zeit(zeileZu(u.id)!.sekunde)} linie={false}>
      <div className="rounded border border-primary bg-card p-3">
        <Badge variant="outline" className="mb-1.5">Ihre Nachfrage</Badge>
        <p lang="en" className="font-mono text-base leading-snug font-medium">{u.nachfrage.en}</p>
        <p className="mt-1 text-sm text-muted-foreground">{u.nachfrage.de}</p>
      </div>
    </Reihe>
  )
}

export function Antwort({ u }: { u: Unsicher }) {
  const z = zeileZu(u.id)!
  return (
    <Reihe kopf={personen[z.sprecher].kuerzel} zeit={zeit(z.sekunde + 3)}>
      <div className="rounded border border-success bg-card p-3">
        <Badge variant="outline" className="mb-1.5">Antwort</Badge>
        <p lang="en" className="font-mono text-sm text-muted-foreground">{u.antwort.en}</p>
        <p className="mt-1 text-[19px] leading-snug">
          {u.antwort.de} <CircleCheck className="inline-block size-4 align-[-2px] text-success" style={{ display: "inline-block", verticalAlign: "-2px" }} aria-label="bestätigt" />
        </p>
      </div>
    </Reihe>
  )
}

export function Verlauf() {
  const { sichtbar, status } = useMeeting()
  const ende = useRef<HTMLDivElement>(null)
  const anzahl = sichtbar.length + Object.values(status).filter((s) => s === "nachgefragt" || s === "bestaetigt").length * 1
  useEffect(() => {
    ende.current?.scrollIntoView({ block: "end", behavior: "smooth" })
  }, [anzahl, status])
  return (
    <div role="log" aria-live="polite" aria-label="Untertitel, Englisch und Deutsch" className="pt-2">
      {sichtbar.map((z) => (
        <Block key={z.id} zeile={z} />
      ))}
      <div ref={ende} className="h-2" />
    </div>
  )
}

export function Fuss() {
  const { stellen, statusVon, allesGeklaert, neuStarten } = useMeeting()
  const offen = stellen.filter((u) => statusVon(u.id) === "offen" || statusVon(u.id) === "nachgefragt").length
  return (
    <div className="flex items-center gap-3 border-t border-border bg-card px-4 py-2.5">
      <div className="min-w-0 flex-1 text-sm" role="status">
        {allesGeklaert ? (
          <p className="flex items-start gap-2 rounded bg-success px-2.5 py-2 text-success-foreground">
            <CircleCheck className="mt-0.5 size-4 shrink-0" aria-hidden />
            <span><b>50 Stück bis zum 14. sind bestätigt.</b> Sie können zusagen.</span>
          </p>
        ) : (
          <p className="font-mono tabular-nums">
            <b>{offen}</b> {offen === 1 ? "Stelle" : "Stellen"} offen
          </p>
        )}
      </div>
      <Button variant="outline" className="h-11 shrink-0" onClick={neuStarten}>
        <RotateCcw className="size-4" aria-hidden /> Von vorn
      </Button>
    </div>
  )
}
