import { Link } from "react-router"
import { ArrowRight, Check, TriangleAlert } from "lucide-react"
import { Button } from "@/components/ui/button"

/* Vergleich der drei Ansätze und Testplan: das Ergebnis, das die Aufgabe verlangt
   („Vergleicht unterschiedliche Ansätze und überlegt, wie ihr diese testen würdet“). */

const ansaetze = [
  {
    id: "fluss",
    nr: 1,
    name: "Markiert im Fluss",
    idee: "Die unsichere Stelle ist im Satz markiert. Antippen zeigt Original, zweite Lesart und die fertige Nachfrage.",
    staerke: "Der Lesefluss bleibt. Die Markierung sitzt genau an dem Wort, um das es geht.",
    risiko: "Beim schnellen Mitlesen wird die Markierung übersehen. Die zweite Lesart steht erst nach dem Tippen da.",
    vermutung: "Wer die Markierung bemerkt, klärt am schnellsten. Ein Teil der Leute übersieht sie.",
  },
  {
    id: "spuren",
    nr: 2,
    name: "Zwei Spuren",
    idee: "Englisches Original und deutsche Übersetzung stehen untereinander. Beide Lesarten sind sofort zu sehen.",
    staerke: "Nichts ist versteckt. Wer etwas Englisch kann, prüft selbst und lernt dabei.",
    risiko: "Doppelte Lesemenge auf kleinem Bildschirm. Der Blick klebt am Handy statt am Gespräch.",
    vermutung: "Die meisten falschen Stellen werden entdeckt, aber das Gespräch selbst wird schlechter verstanden.",
  },
  {
    id: "waechter",
    nr: 3,
    name: "Wächter",
    idee: "Der Untertitel bleibt ruhig. Nur bei Zahlen, Terminen und Entscheidungen meldet sich eine Karte. Unten steht mit, was sicher vereinbart ist.",
    staerke: "Aufmerksamkeit nur dort, wo ein Fehler teuer wird. Die Liste ist das Gedächtnis für die Zusage.",
    risiko: "Was nicht gemeldet wird, gilt als sicher. Ein Fehler ohne Meldung fällt niemandem auf.",
    vermutung: "Gemeldete Fehler werden fast immer geklärt. Ein nicht gemeldeter Fehler bleibt unentdeckt.",
  },
] as const

const aufbau = [
  { titel: "Wer", text: "Neun Fach- und Führungskräfte aus Fertigung und Vertrieb, deren Englisch für Small Talk reicht, aber nicht für Zahlen unter Zeitdruck." },
  { titel: "Material", text: "Drei aufgezeichnete Gesprächsausschnitte von je drei Minuten mit Ton und Untertiteln. In jedem stecken vier markierte Stellen: zwei wichtige, davon eine wirklich falsch übersetzt, und zwei harmlose." },
  { titel: "Aufgabe", text: "„Sie sitzen im Gespräch und müssen am Ende zusagen: welche Stückzahl bis wann?“ Kein Hinweis darauf, dass Fehler eingebaut sind." },
  { titel: "Ablauf", text: "Jede Person nutzt alle drei Ansätze, jeden mit einem anderen Ausschnitt. Die Reihenfolge wechselt von Person zu Person, damit Übung und Ermüdung sich ausgleichen." },
  { titel: "Vergleich", text: "Ein vierter Durchgang mit gewöhnlichen Untertiteln ohne jede Markierung. Nur so sehen wir, ob die Markierung überhaupt hilft." },
]

const messen = [
  { was: "Entdeckt", wie: "Anteil der falsch übersetzten wichtigen Stellen, die bemerkt und geklärt werden", ziel: "mindestens 4 von 5" },
  { was: "Verstanden", wie: "Fünf Fragen zum Inhalt direkt nach dem Ausschnitt", ziel: "nicht schlechter als ohne Markierung" },
  { was: "Schnell genug", wie: "Sekunden vom Erscheinen der Stelle bis zur Nachfrage", ziel: "unter 8 Sekunden" },
  { was: "Anstrengung", wie: "„Wie anstrengend war das Mitlesen?“ auf einer Skala von 1 bis 7", ziel: "höchstens 3" },
  { was: "Blindes Vertrauen", wie: "Eine falsche Stelle ist absichtlich nicht markiert. Fällt sie trotzdem auf?", ziel: "zeigt, ob die Anzeige sorglos macht" },
]

export function Testplan() {
  return (
    <div className="min-h-svh bg-background text-foreground">
      <div className="mx-auto max-w-6xl px-8 py-10">
        <header className="max-w-3xl">
          <p className="text-sm font-medium text-muted-foreground">Klartext · Vergleich und Testplan</p>
          <h1 className="mt-2 text-4xl leading-tight font-bold tracking-tight text-balance">
            Drei Antworten auf eine Frage: Woran merkt Martina, dass die Übersetzung rät?
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Kundengespräch auf Englisch. Der Einkäufer sagt „fifty“, im Untertitel steht „15“. Gewöhnliche Untertitel klingen immer gleich sicher.
            Unsere drei Ansätze zeigen dieselbe Unsicherheit auf drei Arten.
          </p>
          <Button asChild size="lg" className="mt-6 h-12">
            <Link to="/varianten">
              Alle Ansätze nebeneinander ansehen
              <ArrowRight data-icon="inline-end" />
            </Link>
          </Button>
        </header>

        <section aria-labelledby="h-ansaetze" className="mt-12">
          <h2 id="h-ansaetze" className="text-2xl font-bold tracking-tight">
            Die Ansätze im Vergleich
          </h2>
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {ansaetze.map((a) => (
              <article key={a.id} className="flex flex-col rounded-xl border border-border bg-card p-6">
                <p className="font-mono text-sm text-muted-foreground">Ansatz {a.nr}</p>
                <h3 className="mt-1 text-xl font-bold">{a.name}</h3>
                <p className="mt-2 leading-relaxed">{a.idee}</p>
                <div className="mt-5 flex flex-col gap-4 text-[15px] leading-relaxed">
                  <div className="flex gap-3">
                    <Check className="mt-1 size-4 shrink-0 text-success" aria-hidden />
                    <div>
                      <p className="font-semibold">Stärke</p>
                      <p className="text-muted-foreground">{a.staerke}</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <TriangleAlert className="mt-1 size-4 shrink-0 text-warning-foreground" aria-hidden />
                    <div>
                      <p className="font-semibold">Risiko</p>
                      <p className="text-muted-foreground">{a.risiko}</p>
                    </div>
                  </div>
                </div>
                <div className="mt-5 rounded-lg bg-muted p-4 text-[15px] leading-relaxed">
                  <p className="font-semibold">Unsere Vermutung</p>
                  <p className="text-muted-foreground">{a.vermutung}</p>
                </div>
                <Button asChild variant="outline" className="mt-5 h-11 self-start">
                  <Link to={`/varianten/${a.id}`}>
                    „{a.name}“ öffnen
                    <ArrowRight data-icon="inline-end" />
                  </Link>
                </Button>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="h-test" className="mt-14">
          <h2 id="h-test" className="text-2xl font-bold tracking-tight">
            So würden wir testen
          </h2>
          <p className="mt-2 max-w-3xl leading-relaxed text-muted-foreground">
            Die Vermutungen oben widersprechen sich teilweise. Welche stimmt, entscheidet kein Geschmack, sondern ein Versuch mit eingebauten Fehlern.
          </p>
          <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
            <ol className="flex flex-col gap-5">
              {aufbau.map((s, i) => (
                <li key={s.titel} className="flex gap-4">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary font-mono text-sm text-primary-foreground" aria-hidden>
                    {i + 1}
                  </span>
                  <div className="leading-relaxed">
                    <h3 className="font-semibold">{s.titel}</h3>
                    <p className="text-muted-foreground">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="overflow-hidden rounded-xl border border-border bg-card">
              <table className="w-full text-left text-[15px] leading-relaxed">
                <caption className="border-b border-border px-5 py-3 text-left font-semibold">Was wir messen</caption>
                <thead className="text-sm text-muted-foreground">
                  <tr className="border-b border-border">
                    <th scope="col" className="px-5 py-2.5 font-medium">
                      Größe
                    </th>
                    <th scope="col" className="px-3 py-2.5 font-medium">
                      Wie
                    </th>
                    <th scope="col" className="px-5 py-2.5 font-medium">
                      Ziel
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {messen.map((m) => (
                    <tr key={m.was} className="border-b border-border align-top last:border-0">
                      <th scope="row" className="px-5 py-3 font-semibold whitespace-nowrap">
                        {m.was}
                      </th>
                      <td className="px-3 py-3 text-muted-foreground">{m.wie}</td>
                      <td className="px-5 py-3">{m.ziel}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section aria-labelledby="h-weiter" className="mt-14 grid gap-5 md:grid-cols-2">
          <h2 id="h-weiter" className="sr-only">
            Nächster Schritt und Erwartung
          </h2>
          <div className="rounded-xl border border-border bg-card p-6">
            <h3 className="text-lg font-bold">Morgen schon machbar</h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">
              Fünf Kolleginnen und Kollegen, dieser Prototyp, lautes Denken, 20 Minuten pro Person. Das reicht, um zu sehen, ob die Markierung
              überhaupt bemerkt wird, bevor jemand eine echte Spracherkennung anbindet.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-card p-6">
            <h3 className="text-lg font-bold">Was wir erwarten</h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">
              Eine Kombination gewinnt: die Markierung am Wort aus Ansatz 1, die Meldung nur für Zahlen und Termine aus Ansatz 3 und dessen Liste
              des Vereinbarten. Ansatz 2 bleibt als Ansicht zum Nachlesen nach dem Gespräch. Die Kombination ist schon gebaut und läuft im
              selben Versuch als vierter Ansatz mit.
            </p>
            <Button asChild variant="outline" className="mt-4 h-11">
              <Link to="/varianten/kombi">
                Kombination öffnen
                <ArrowRight data-icon="inline-end" />
              </Link>
            </Button>
          </div>
        </section>
      </div>
    </div>
  )
}
