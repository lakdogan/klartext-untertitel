# Klartext

**Untertitel, die sagen, wo sie unsicher sind, und die Nachfrage gleich mitliefern.**

Ein klickbarer Prototyp zur Aufgabe „Meeting Support“ aus dem UX-Design Hackathon „Vibe Design gemeinsam ausprobieren“ (Mittelstand-Digital Zentrum Fokus Mensch, 07.12.2026). „Klartext“ ist ein Arbeitstitel.

![Derselbe Moment in vier Ansätzen nebeneinander: Markiert im Fluss, Zwei Spuren, Wächter und die Kombination aus 1 und 3](deliverables/screenshots/varianten-desktop.png)

## Das Problem

Martina Köhler leitet die Fertigung bei einem Zulieferer in Reutlingen. Jeden Dienstag spricht sie mit ihrem Kunden aus Eindhoven, auf Englisch. Ihr Englisch reicht für Small Talk, aber nicht für Stückzahlen und Termine in schnellem Tempo. Deshalb liegt ihr Handy neben dem Laptop und zeigt deutsche Untertitel.

Der Einkäufer sagt „fifty“. Im Untertitel steht „15“. Automatische Untertitel klingen immer gleich sicher, auch wenn sie raten. Martina sagt 15 Stück zu, gebraucht werden 50.

## Die Idee

Das Handy hört mit, übersetzt live und sagt ehrlich, wo es sich nicht sicher ist.

| 1. Markiert | 2. Erklärt | 3. Gefragt | 4. Bestätigt |
|:---:|:---:|:---:|:---:|
| <img src="deliverables/screenshots/readme-1-unsicher-mobile.png" width="170" alt="Untertitel auf dem Handy. Im Satz „Wir brauchen 15 Stück bis zum 14.“ ist die 15 gelb markiert und trägt ein Fragezeichen."> | <img src="deliverables/screenshots/readme-2-stelle-mobile.png" width="170" alt="Ein Blatt von unten zeigt: so verstanden 15, könnte auch heißen 50. Darunter der englische Satz mit markiertem „fifty“, der Grund und die Knöpfe „Nachfragen“ und „So lassen“."> | <img src="deliverables/screenshots/readme-3-nachfrage-mobile.png" width="170" alt="Das Blatt zeigt den Satz zum Vorlesen: „Sorry, just to confirm: fifteen or fifty units? One-five or five-zero?“ Darunter steht die deutsche Bedeutung und „Warte auf Antwort“."> | <img src="deliverables/screenshots/readme-5-bestaetigt-mobile.png" width="170" alt="Untertitel nach der Antwort. Im Satz steht jetzt 50 mit Häkchen, grün hinterlegt."> |

1. **Markiert.** Die unsichere Zahl ist im Untertitel gekennzeichnet.
2. **Erklärt.** Antippen zeigt, was verstanden wurde, was es auch heißen könnte, und den Grund.
3. **Gefragt.** Die Nachfrage steht fertig auf Englisch da. Martina liest sie vor.
4. **Bestätigt.** Der Kunde antwortet, im Untertitel steht „50“ mit Häkchen. Martina kann zusagen.

Die App korrigiert also nicht selbst. Sie merkt, dass sie unsicher ist, und hilft Martina, den zu fragen, der es weiß.

Zwei Entscheidungen tragen die Idee:

- **Worte statt Prozentwerte.** „54 % sicher“ sagt Martina nichts. „15 oder 50?“ sagt ihr genau, was sie klären muss.
- **Markiert wird nach dem, was ein Fehler kostet.** Zahlen, Termine und Entscheidungen melden sich. Ein unsicheres Fachwort mit gleicher Bedeutung bleibt leise.

## Ausprobieren

**Ohne Installation:** die Datei [deliverables/prototype/index.html](deliverables/prototype/index.html) herunterladen (auf GitHub die Datei öffnen, dann „Download raw file“) und per Doppelklick im Browser öffnen.

**Mit dem Quelltext** (getestet mit Node.js 22 und pnpm):

```
cd prototype
pnpm install
pnpm dev
```

Danach läuft der Prototyp unter http://127.0.0.1:5180.

Zuerst erscheint die Seite „Vergleich und Testplan“. Von dort geht es mit diesen Tasten weiter:

| Taste | Wirkung |
|---|---|
| `v` | alle vier Ansätze nebeneinander, live bedienbar |
| `1` bis `4` | ein Ansatz im Handy-Rahmen |
| `.` und `,` | weiter und zurück |
| `k` | Konzeptseite mit Problem, Person und Entscheidungen |

Im ersten Ansatz auf die markierte **15** tippen, dann auf **Nachfragen**. In den anderen Ansätzen steht „Nachfragen“ gleich da. Im Prototyp spricht niemand: Das Gespräch ist vorgespielt, die Antwort des Kunden kommt nach etwa zwei Sekunden.

## Vier Ansätze für denselben Moment

Die Aufgabe verlangte, unterschiedliche Ansätze zu vergleichen. Alle vier zeigen dasselbe Gespräch und dieselbe unsichere Zahl.

| | Ansatz | Idee | Stärke | Risiko |
|---|---|---|---|---|
| 1 | **Markiert im Fluss** | Die unsichere Stelle ist im Satz markiert. Antippen zeigt Original, zweite Lesart und die fertige Nachfrage. | Der Lesefluss bleibt. Die Markierung sitzt genau an dem Wort, um das es geht. | Beim schnellen Mitlesen wird die Markierung übersehen. Die zweite Lesart steht erst nach dem Tippen da. |
| 2 | **Zwei Spuren** | Englisches Original und deutsche Übersetzung stehen untereinander. Beide Lesarten sind sofort zu sehen. | Nichts ist versteckt. Wer etwas Englisch kann, prüft selbst und lernt dabei. | Doppelte Lesemenge auf kleinem Bildschirm. Der Blick klebt am Handy statt am Gespräch. |
| 3 | **Wächter** | Der Untertitel bleibt ruhig. Nur bei Zahlen, Terminen und Entscheidungen meldet sich eine Karte. Unten steht mit, was sicher vereinbart ist. | Aufmerksamkeit nur dort, wo ein Fehler teuer wird. Die Liste ist das Gedächtnis für die Zusage. | Was nicht gemeldet wird, gilt als sicher. Ein Fehler ohne Meldung fällt niemandem auf. |
| 4 | **Kombination 1 + 3** | Die Markierung am Wort aus Ansatz 1, dazu die Meldung nur für wichtige Stellen und die Liste des Vereinbarten aus Ansatz 3. | Verbindet die genaue Markierung mit der Meldung dort, wo ein Fehler teuer wird. | Drei Stellen weisen auf dieselbe offene Zahl hin. Ob das hilft oder stört, ist offen. |

Welcher Ansatz der beste ist, wissen wir nicht. Unsere Vermutung ist die Kombination. Entscheiden soll ein Versuch.

## So würden wir testen

- **Wer:** neun Fach- und Führungskräfte aus Fertigung und Vertrieb, deren Englisch für Small Talk reicht, aber nicht für Zahlen unter Zeitdruck.
- **Material:** aufgezeichnete Gesprächsausschnitte von je drei Minuten mit Ton und Untertiteln. In jedem stecken vier markierte Stellen: zwei wichtige, davon eine wirklich falsch übersetzt, und zwei harmlose.
- **Aufgabe:** „Sie sitzen im Gespräch und müssen am Ende zusagen: welche Stückzahl bis wann?“ Kein Hinweis darauf, dass Fehler eingebaut sind.
- **Ablauf:** Jede Person nutzt jeden Ansatz mit einem anderen Ausschnitt. Die Reihenfolge wechselt von Person zu Person.
- **Vergleich:** ein Durchgang mit gewöhnlichen Untertiteln ohne jede Markierung. Nur so zeigt sich, ob die Markierung überhaupt hilft.

| Größe | Wie gemessen | Ziel |
|---|---|---|
| Entdeckt | Anteil der falsch übersetzten wichtigen Stellen, die bemerkt und geklärt werden | mindestens 4 von 5 |
| Verstanden | fünf Fragen zum Inhalt direkt nach dem Ausschnitt | nicht schlechter als ohne Markierung |
| Schnell genug | Sekunden vom Erscheinen der Stelle bis zur Nachfrage | unter 8 Sekunden |
| Anstrengung | „Wie anstrengend war das Mitlesen?“ auf einer Skala von 1 bis 7 | höchstens 3 |
| Blindes Vertrauen | Eine falsche Stelle ist absichtlich nicht markiert. Fällt sie trotzdem auf? | zeigt, ob die Anzeige sorglos macht |

Schon vorher machbar: fünf Kolleginnen und Kollegen, dieser Prototyp, lautes Denken, 20 Minuten pro Person. Das reicht, um zu sehen, ob die Markierung überhaupt bemerkt wird, bevor jemand eine echte Spracherkennung anbindet.

## Was offen ist

- **Nichts hört wirklich mit.** Der Prototyp nimmt nichts auf und erkennt keine Sprache. Das Gespräch ist vorgespielt.
- **Technik:** Die Idee setzt voraus, dass eine Spracherkennung je Wort einen Sicherheitswert und eine zweite Lesart liefert. Ob das genau genug geht, ist ungeprüft.
- **Nutzen:** Mit Nutzerinnen und Nutzern wurde nichts getestet. Die Vermutungen im Vergleich sind Vermutungen.
- **Datenschutz:** Eine App, die ein Gespräch mithört, muss den Gesprächspartnern bekannt sein. Das ist nicht gelöst.
- **Barrierefreiheit:** automatisch geprüft (axe-core, ohne Befund), nicht mit einem Screenreader.

## Was im Repository liegt

| Ort | Inhalt |
|---|---|
| [challenge/BRIEF.md](challenge/BRIEF.md) | Aufgabe im Wortlaut, Person, Moment, Leitfrage, gestalterische Richtung |
| [deliverables/PITCH.md](deliverables/PITCH.md) | Sprechzettel der Vorstellung mit Antworten auf Rückfragen |
| [deliverables/screenshots/](deliverables/screenshots/) | Bilder aller Ansätze und Zustände |
| [deliverables/prototype/index.html](deliverables/prototype/index.html) | der ganze Prototyp in einer Datei |
| [prototype/](prototype/) | Quelltext (Vite, React, TypeScript, Tailwind, shadcn/ui) |
| [WERKBANK.md](WERKBANK.md) und [deliverables/PROCESS-LOG.md](deliverables/PROCESS-LOG.md) | wie der Prototyp im Hackathon mit Claude Code entstanden ist |

Personen und Firmen im Beispiel sind erfunden. Herkunft und Lizenzen der übernommenen Bestandteile stehen in [.claude/skills/THIRD_PARTY.md](.claude/skills/THIRD_PARTY.md).
