/* Bausteine der Richtung „Markiert im Fluss“, einzeln exportiert. Farben nur über Tokens. */
import { useEffect, useRef } from "react"
import { Check, CircleHelp, Loader2, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Drawer, DrawerContent, DrawerDescription, DrawerTitle } from "@/components/ui/drawer"
import { cn } from "@/lib/utils"
import { meeting, personen, unsicher, zeit, zeileZu, useMeeting, type Zeile } from "@/data/meeting"

export function Kopf() {
  const { zuEnde } = useMeeting()
  return (
    <div className="border-b border-border px-5 pt-4 pb-3">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-base font-semibold tracking-tight">{meeting.titel}</h1>
        <span className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
          <span aria-hidden className={cn("size-2 rounded-full", zuEnde ? "bg-muted-foreground" : "bg-success")} />
          {zuEnde ? "Beendet" : "Live"}
        </span>
      </div>
      <p className="mt-0.5 text-xs text-muted-foreground">
        {meeting.kunde} · {meeting.original} → {meeting.untertitel}
      </p>
    </div>
  )
}

const fokus = "cursor-pointer rounded-sm px-1 font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
/* Ein Wort: echter Knopf mit unsichtbar vergrößerter Tippfläche. */
const kurz = cn(fokus, "relative inline-flex items-center gap-0.5 align-baseline whitespace-nowrap after:absolute after:inset-x-0 after:-inset-y-3 after:content-['']")
/* Mehrere Wörter: muss wie Text umbrechen. Ein <button> kann das nicht, deshalb ein Textstück mit Knopf-Rolle. */
const lang = cn(fokus, "box-decoration-clone py-0.5")

function Marke({ text, label, className, onClick, children }: { text: string; label: string; className: string; onClick: () => void; children: React.ReactNode }) {
  if (!text.includes(" "))
    return (
      <button type="button" onClick={onClick} aria-label={label} className={cn(kurz, className)}>
        {children}
      </button>
    )
  return (
    <span
      role="button"
      tabIndex={0}
      aria-label={label}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault()
          onClick()
        }
      }}
      className={cn(lang, className)}
    >
      {children}
    </span>
  )
}

/** Eine markierte Stelle im Satz: antippbar, öffnet das Blatt mit den Details */
export function Stelle({ id, onOpen }: { id: string; onOpen: (id: string) => void }) {
  const { statusVon, textVon } = useMeeting()
  const u = unsicher[id]
  const st = statusVon(id)
  const hoch = u.risiko === "hoch"
  const open = () => onOpen(id)

  if (st === "bestaetigt") {
    return (
      <Marke text={textVon(id)} label={`Bestätigt: ${textVon(id)}. Details öffnen`} onClick={open} className="bg-success text-success-foreground">
        {textVon(id)}
        <Check aria-hidden className="ml-0.5 inline-block size-4 align-[-0.1em]" strokeWidth={3} />
      </Marke>
    )
  }
  if (st === "hingenommen") {
    return (
      <Marke text={u.text} label={`So gelassen: ${u.text}. Details öffnen`} onClick={open} className="px-0 underline decoration-muted-foreground decoration-1 underline-offset-4">
        {u.text}
        <span className="sr-only"> (so gelassen)</span>
      </Marke>
    )
  }
  return (
    <Marke
      text={u.text}
      label={`Unsichere Stelle: ${u.text}. Details öffnen`}
      onClick={open}
      className={cn("underline decoration-dotted underline-offset-4", hoch ? "bg-warning text-warning-foreground decoration-2" : "px-0 decoration-1 decoration-muted-foreground")}
    >
      {u.text}
      {st === "nachgefragt" ? (
        <Loader2 aria-hidden className="ml-0.5 inline-block size-4 align-[-0.1em] animate-spin" />
      ) : hoch ? (
        <CircleHelp aria-hidden className="ml-0.5 inline-block size-4 align-[-0.1em]" strokeWidth={2.5} />
      ) : null}
    </Marke>
  )
}

function ZeileView({ z, alt, onOpen }: { z: Zeile; alt: boolean; onOpen: (id: string) => void }) {
  const p = personen[z.sprecher]
  return (
    <div>
      <div className="flex items-baseline gap-2 text-xs text-muted-foreground">
        <span className="font-mono font-medium">{p.kuerzel}</span>
        <span>{p.name}</span>
        <span className="ml-auto font-mono">{zeit(z.sekunde)}</span>
      </div>
      {/* Ältere Zeilen treten über die Textfarbe zurück, nicht über Deckkraft: so bleibt der Kontrast in jedem Look über 4,5:1. */}
      <p className={cn("mt-1 text-[21px] leading-[1.6] transition-colors duration-200", alt && "text-muted-foreground")}>
        {z.de.map((t, i) => (typeof t === "string" ? <span key={i}>{t}</span> : <Stelle key={i} id={t.u} onOpen={onOpen} />))}
      </p>
    </div>
  )
}

export function Verlauf({ onOpen }: { onOpen: (id: string) => void }) {
  const { sichtbar } = useMeeting()
  const ende = useRef<HTMLDivElement>(null)
  useEffect(() => {
    ende.current?.scrollIntoView({ block: "end", behavior: "smooth" })
  }, [sichtbar.length])
  return (
    <div role="log" aria-live="polite" aria-label="Deutscher Untertitel" className="flex flex-col gap-6 px-5 py-5">
      {sichtbar.map((z, i) => (
        <ZeileView key={z.id} z={z} alt={i < sichtbar.length - 1} onOpen={onOpen} />
      ))}
      <div ref={ende} />
    </div>
  )
}

/** Inhalt des Blatts von unten */
export function Blatt({ id, onClose }: { id: string | null; onClose: () => void }) {
  const { statusVon, nachfragen, hinnehmen } = useMeeting()
  const u = id ? unsicher[id] : null
  const st = u ? statusVon(u.id) : "offen"
  const zeile = u ? zeileZu(u.id) : undefined
  const satz = u && zeile ? zeile.en : ""
  const teile = u && satz.toLowerCase().includes(u.original.toLowerCase().replace("let's ", "")) ? u.original.replace("let's ", "") : u?.original ?? ""
  const idx = satz.toLowerCase().indexOf(teile.toLowerCase())

  return (
    <Drawer open={!!u} onOpenChange={(o) => !o && onClose()}>
      <DrawerContent className="variant-fluss">
        {u && (
          <div className="overflow-y-auto px-5 pt-3 pb-8">
            <DrawerTitle className="text-sm font-medium text-muted-foreground">
              {st === "bestaetigt" ? "Bestätigt" : st === "nachgefragt" ? "Nachfrage läuft" : st === "hingenommen" ? "So gelassen" : `Unsichere Stelle · ${u.art}`}
            </DrawerTitle>
            <DrawerDescription className="sr-only">Details zur unsicheren Stelle im Untertitel</DrawerDescription>

            {(st === "offen" || st === "hingenommen") && (
              <>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <div className="rounded-lg bg-warning p-3 text-warning-foreground">
                    <p className="text-xs">So verstanden</p>
                    <p className="mt-1 text-3xl font-semibold leading-tight">{u.text}</p>
                  </div>
                  <div className="rounded-lg border border-border bg-card p-3">
                    <p className="text-xs text-muted-foreground">Könnte auch heißen</p>
                    <p className="mt-1 text-3xl font-semibold leading-tight">{u.alternative}</p>
                  </div>
                </div>
                <p lang="en" className="mt-4 text-base leading-relaxed">
                  {idx >= 0 ? (
                    <>
                      „{satz.slice(0, idx)}
                      <mark className="rounded-sm bg-warning px-0.5 font-semibold text-warning-foreground underline decoration-dotted underline-offset-4">{satz.slice(idx, idx + teile.length)}</mark>
                      {satz.slice(idx + teile.length)}“
                    </>
                  ) : (
                    <>„{satz}“</>
                  )}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">{u.grund}</p>
                <div className="mt-4 flex flex-col gap-2">
                  <Button size="lg" className="h-12 w-full" onClick={() => nachfragen(u.id)}>
                    Nachfragen
                  </Button>
                  {st === "offen" && (
                    <Button
                      size="lg"
                      variant="outline"
                      className="h-12 w-full"
                      onClick={() => {
                        hinnehmen(u.id)
                        onClose()
                      }}
                    >
                      So lassen
                    </Button>
                  )}
                </div>
              </>
            )}

            {(st === "nachgefragt" || st === "bestaetigt") && (
              <div className="mt-3">
                <p className="text-xs text-muted-foreground">Sagen Sie:</p>
                <p lang="en" className="mt-1 text-2xl font-semibold leading-snug">
                  {u.nachfrage.en}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">{u.nachfrage.de}</p>

                {st === "nachgefragt" ? (
                  <p role="status" className="mt-5 flex items-center gap-2 rounded-lg border border-border bg-card p-3 text-sm">
                    <Loader2 aria-hidden className="size-4 animate-spin" />
                    Warte auf Antwort …
                  </p>
                ) : (
                  <div role="status" className="mt-5 rounded-lg bg-success p-4 text-success-foreground">
                    <p className="flex items-center gap-2 text-sm font-semibold">
                      <Check aria-hidden className="size-5" strokeWidth={3} /> Bestätigt
                    </p>
                    <p lang="en" className="mt-2 text-lg font-semibold">
                      {u.antwort.en}
                    </p>
                    <p className="text-sm">{u.antwort.de}</p>
                    <p className="mt-2 text-sm">
                      Im Untertitel steht jetzt: <strong>{u.geklaert}</strong>
                    </p>
                  </div>
                )}
                {st === "bestaetigt" && (
                  <Button size="lg" className="mt-4 h-12 w-full" onClick={onClose}>
                    Zurück zum Untertitel
                  </Button>
                )}
              </div>
            )}
          </div>
        )}
      </DrawerContent>
    </Drawer>
  )
}

export function Fuss() {
  const { allesGeklaert, offenKritisch, neuStarten } = useMeeting()
  return (
    <div className="flex items-center gap-3 border-t border-border bg-background px-5 py-3">
      <div role="status" className="min-w-0 flex-1 text-sm">
        {allesGeklaert ? (
          <p className="flex items-start gap-2 font-medium">
            <Check aria-hidden className="mt-0.5 size-5 shrink-0 rounded-full bg-success p-0.5 text-success-foreground" strokeWidth={3} />
            <span>50 Stück bis zum 14. sind bestätigt. Sie können zusagen.</span>
          </p>
        ) : offenKritisch.length > 0 ? (
          <p className="flex items-center gap-2 font-medium">
            <CircleHelp aria-hidden className="size-5 shrink-0" />
            {offenKritisch.length} {offenKritisch.length === 1 ? "Stelle" : "Stellen"} offen
          </p>
        ) : (
          <p className="text-muted-foreground">Keine wichtige Stelle offen</p>
        )}
      </div>
      <Button variant="outline" className="h-11 shrink-0" onClick={neuStarten}>
        <RotateCcw aria-hidden /> Von vorn
      </Button>
    </div>
  )
}
