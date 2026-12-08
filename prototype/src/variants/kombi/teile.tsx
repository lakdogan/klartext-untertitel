/* Eigener Baustein der Kombination: die Meldung des „Wächters“ in schmal.
   Alles andere kommt unverändert aus ../fluss/teile und ../waechter/teile. Farben nur über Tokens. */
import { Loader2, TriangleAlert } from "lucide-react"
import { Button } from "@/components/ui/button"
import { unsicher, useMeeting } from "@/data/meeting"

/** Meldet sich nur bei wichtigen Stellen (Zahl, Termin, Entscheidung). Details zeigt das Blatt aus „Markiert im Fluss“. */
export function Hinweis({ onOpen }: { onOpen: (id: string) => void }) {
  const { offenKritisch, statusVon, nachfragen } = useMeeting()
  const offen = offenKritisch[0]
  if (!offen) return null
  const u = unsicher[offen.id]
  const fragt = statusVon(u.id) === "nachgefragt"
  return (
    <div role="alert" className="border-t-2 border-warning bg-card px-5 pt-3 pb-4 text-card-foreground">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
        <h2 className="flex items-center gap-1.5 rounded-md bg-warning px-2 py-1 text-sm font-semibold text-warning-foreground">
          <TriangleAlert className="size-4" aria-hidden />
          {u.art} unsicher
        </h2>
        <p className="text-xl leading-snug font-semibold tracking-tight">
          {u.text} <span className="font-normal text-muted-foreground">oder</span> {u.alternative}?
        </p>
      </div>
      {fragt ? (
        <div role="status" className="mt-3">
          <p className="text-xs text-muted-foreground">Sagen Sie:</p>
          <p lang="en" className="mt-0.5 text-lg leading-snug font-semibold">
            {u.nachfrage.en}
          </p>
          <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
            <Loader2 className="size-4 animate-spin" aria-hidden /> Warte auf Antwort …
          </p>
        </div>
      ) : (
        <div className="mt-3 grid grid-cols-2 gap-2">
          <Button className="h-12 text-base" onClick={() => nachfragen(u.id)}>
            Nachfragen
          </Button>
          <Button variant="outline" className="h-12 text-base" onClick={() => onOpen(u.id)}>
            Stelle ansehen
          </Button>
        </div>
      )}
    </div>
  )
}
