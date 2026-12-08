/* Bausteine der Richtung „Wächter“. Farben nur über Tokens. */
import { AlertTriangle, Check, CircleHelp, Hourglass, RotateCcw, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { personen, unsicher, useMeeting, zeileZu, zeit, meeting, type Teil } from "@/data/meeting"

type Fakt = {
  id: string
  label: string
  /** Zeile, in der der Fakt vorkommt */
  zeile: string
  /** Stelle, von der der Fakt abhängt; ohne Stelle ist er sicher */
  stelle?: string
  sicher: string
  /** Text, solange die Stelle offen ist */
  offen?: string
  /** Text nach Klärung */
  geklaert?: string
}

export const fakten: Fakt[] = [
  { id: "menge", label: "Stückzahl", zeile: zeileZu("menge")!.id, stelle: "menge", sicher: "50", offen: "15?", geklaert: "50" },
  { id: "termin", label: "Termin", zeile: "z2", sicher: "bis zum 14." },
  { id: "toleranz", label: "Toleranz", zeile: "z3", sicher: "± 0,05 mm" },
  { id: "verpackung", label: "Verpackung", zeile: zeileZu("table")!.id, stelle: "table", sicher: "bis nächste Woche zurückgestellt", offen: "zurückgestellt?", geklaert: "bis nächste Woche zurückgestellt" },
]

export function Kopf() {
  const { neuStarten } = useMeeting()
  return (
    <div className="flex items-center justify-between gap-3 px-5 pt-4 pb-3">
      <div className="min-w-0">
        <p className="truncate text-xs text-muted-foreground">{meeting.kunde}</p>
        <h1 className="truncate text-sm font-semibold">{meeting.titel}</h1>
      </div>
      <Button variant="outline" className="h-11 shrink-0 gap-2 px-3" onClick={neuStarten}>
        <RotateCcw className="size-4" aria-hidden />
        Von vorn
      </Button>
    </div>
  )
}

function Ende({ text, icon, cls }: { text: string; icon: React.ReactNode; cls: string }) {
  const i = text.lastIndexOf(" ") + 1
  return (
    <>
      <span className={cls}>{text.slice(0, i)}</span>
      <span className="whitespace-nowrap">
        <span className={cls}>{text.slice(i)}</span>
        {icon}
      </span>
    </>
  )
}

function Stelle({ id }: { id: string }) {
  const { statusVon, textVon } = useMeeting()
  const u = unsicher[id]
  const st = statusVon(id)
  const text = textVon(id)
  /* Linie als Rahmen statt als Textdekoration: bleibt in jeder Schriftgröße und in jedem Look sichtbar.
     Die Linie hat die Textfarbe, damit die Kennzeichnung nie allein an einer Farbe hängt. */
  if (st === "bestaetigt")
    return (
      <span>
        <Ende cls="border-b-2 border-success" text={text} icon={<Check className="mb-1 ml-1 inline size-5 text-success" aria-label="bestätigt" />} />
      </span>
    )
  if (st === "hingenommen") return <span>{text}</span>
  if (u.risiko === "niedrig") return <span className="border-b border-dotted border-muted-foreground">{text}</span>
  return (
    <span>
      <Ende cls="border-b-2 border-dashed border-current" text={text} icon={<CircleHelp className="mb-1 ml-1 inline size-5" aria-label="unsicher" />} />
    </span>
  )
}

function Teile({ teile }: { teile: Teil[] }) {
  return (
    <>
      {teile.map((t, i) => (typeof t === "string" ? <span key={i}>{t}</span> : <Stelle key={i} id={t.u} />))}
    </>
  )
}

export function AktuellerSatz() {
  const { sichtbar } = useMeeting()
  const jetzt = sichtbar[sichtbar.length - 1]
  const davor = sichtbar[sichtbar.length - 2]
  if (!jetzt) return null
  const wer = (z: typeof jetzt) => personen[z.sprecher]
  return (
    <div role="log" aria-live="polite" aria-label="Untertitel" className="px-5 pt-3">
      {davor && (
        <div className="mb-5">
          <p className="text-xs text-muted-foreground">
            {wer(davor).name} · <span className="font-mono">{zeit(davor.sekunde)}</span>
          </p>
          <p className="mt-1 text-base leading-snug text-muted-foreground">
            <Teile teile={davor.de} />
          </p>
        </div>
      )}
      <div key={jetzt.id} className="animate-in fade-in duration-200">
        <p className="text-xs text-muted-foreground">
          {wer(jetzt).name} · <span className="font-mono">{zeit(jetzt.sekunde)}</span>
        </p>
        <p className="mt-1 font-medium tracking-tight" style={{ fontSize: 27, lineHeight: 1.3 }}>
          <Teile teile={jetzt.de} />
        </p>
      </div>
    </div>
  )
}

export function Meldung() {
  const { offenKritisch, statusVon, nachfragen, hinnehmen, stellen, allesGeklaert } = useMeeting()
  const offen = offenKritisch[0]

  if (offen) {
    const u = unsicher[offen.id]
    const st = statusVon(offen.id)
    return (
      <div role="alert" className="mx-5 mt-6 rounded-xl border-2 border-warning bg-card p-4 text-card-foreground">
        <div className="flex items-center justify-between gap-2">
          <h2 className="flex items-center gap-1.5 rounded-md bg-warning px-2 py-1 text-sm font-semibold text-warning-foreground">
            <AlertTriangle className="size-4" aria-hidden />
            {u.art} unsicher
          </h2>
          {offenKritisch.length > 1 && (
            <span className="text-xs text-muted-foreground">{offenKritisch.length} wichtige Stellen offen</span>
          )}
        </div>
        <p className="mt-2 text-4xl font-semibold tracking-tight">
          {u.text} <span className="text-muted-foreground">oder</span> {u.alternative}?
        </p>
        <p className="mt-2 text-sm text-muted-foreground">{u.grund}</p>
        {st === "nachgefragt" ? (
          <div className="mt-4 rounded-lg bg-secondary p-3" role="status">
            <p className="text-xs text-muted-foreground">Zum Vorlesen</p>
            <p lang="en" className="mt-1 text-xl leading-snug font-medium">{u.nachfrage.en}</p>
            <p className="mt-1 text-sm text-muted-foreground">{u.nachfrage.de}</p>
            <p className="mt-3 flex items-center gap-2 text-sm font-medium">
              <Hourglass className="size-4" aria-hidden /> Warte auf Antwort …
            </p>
          </div>
        ) : (
          <div className="mt-4 grid gap-2">
            <Button className="h-12 text-base" onClick={() => nachfragen(u.id)}>
              Nachfragen
            </Button>
            <Button variant="outline" className="h-12 text-base" onClick={() => hinnehmen(u.id)}>
              {u.text} stimmt
            </Button>
          </div>
        )}
      </div>
    )
  }

  if (allesGeklaert) {
    return (
      <div role="status" className="mx-5 mt-6 rounded-xl bg-success p-4 text-success-foreground">
        <h2 className="flex items-center gap-2 text-lg font-semibold">
          <ShieldCheck className="size-5" aria-hidden /> Alles bestätigt
        </h2>
        <p className="mt-1 text-base">50 Stück bis zum 14. sind bestätigt. Sie können zusagen.</p>
      </div>
    )
  }

  const letzte = [...stellen].reverse().find((s) => s.risiko === "hoch" && statusVon(s.id) === "bestaetigt")
  if (letzte) {
    return (
      <div role="status" className="mx-5 mt-6 rounded-xl border border-success bg-card p-4">
        <p lang="en" className="text-lg leading-snug font-medium">{letzte.antwort.en}</p>
        <p className="mt-1 text-sm text-muted-foreground">{letzte.antwort.de}</p>
        <p className="mt-3 flex items-center gap-2 text-sm font-semibold text-success">
          <Check className="size-4" aria-hidden /> Bestätigt: {letzte.geklaert}
        </p>
      </div>
    )
  }
  return null
}

export function Vereinbart() {
  const { sichtbar, statusVon } = useMeeting()
  const da = fakten.filter((f) => sichtbar.some((z) => z.id === f.zeile))
  return (
    <section aria-label="Vereinbart" className="border-t border-border bg-card px-5 pt-3 pb-4">
      <h2 className="mb-2 text-xs font-semibold tracking-wide text-muted-foreground">Vereinbart</h2>
      <ul className="grid gap-1.5">
        {da.map((f) => {
          const st = f.stelle ? statusVon(f.stelle) : "bestaetigt"
          const ok = st === "bestaetigt"
          const hin = st === "hingenommen"
          const wert = ok ? (f.geklaert ?? f.sicher) : f.offen ?? f.sicher
          return (
            <li key={f.id} className="flex items-baseline justify-between gap-3 text-sm">
              <span className="text-muted-foreground">{f.label}</span>
              <span className="flex items-baseline gap-2 text-right">
                <span className="font-medium">{hin && f.offen ? f.offen.replace("?", "") : wert}</span>
                {!f.stelle ? (
                  /* Nie nachgefragt: die Übersetzung war sich sicher. „Bestätigt“ steht nur dort, wo ein Mensch nachgefragt hat. */
                  <span className="text-xs text-muted-foreground">sicher verstanden</span>
                ) : ok ? (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-success">
                    <Check className="size-3.5" aria-hidden /> bestätigt
                  </span>
                ) : hin ? (
                  <span className="text-xs text-muted-foreground">hingenommen</span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded bg-warning px-1.5 py-0.5 text-xs font-semibold text-warning-foreground">
                    <CircleHelp className="size-3.5" aria-hidden /> offen
                  </span>
                )}
              </span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
