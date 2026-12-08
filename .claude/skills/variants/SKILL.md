---
name: variants
description: Baut beliebig viele wirklich verschiedene Design-Richtungen desselben Schlüssel-Screens parallel (je Richtung ein Subagent im eigenen Ordner), zeigt sie nebeneinander in der Vergleichsansicht (#/varianten, Taste v), tauscht Looks zwischen Layouts (Taste l) und setzt aus den Bausteinen mehrerer Richtungen eine Kombination zusammen. Verwenden, wenn der Nutzer „Varianten“, „Richtungen“, „Alternativen“, „Ansätze vergleichen“, „zeig mir Optionen“, „mehrere Designs“, „parallel entwickeln“ oder „Kombination aus …“ sagt.
argument-hint: "[Anzahl] [welcher Screen]"
---

# Design-Varianten

Auftrag: $ARGUMENTS

Der Wert liegt im Unterschied. Drei Farbtöne derselben Idee sind eine Richtung. Jede Variante muss für sich vertretbar sein und eine andere Antwort auf denselben Brief geben. Die Anzahl ist frei: Jede Richtung liegt in einem eigenen Ordner und wird automatisch gefunden. Drei parallel gebaute Richtungen kosten etwa fünf Minuten Bauzeit und noch einmal so viel fürs Prüfen.

## Aufbau

```
prototype/src/variants/
  index.tsx        findet alle Ordner automatisch (nicht anfassen)
  variants.css     nur der gemeinsame Rahmen .variant-root (nicht anfassen)
  _vorlage/        Vorlage zum Kopieren. Ordner mit führendem Unterstrich werden ignoriert
  <id>/
    index.tsx      export const variant: Variant = { id, name, axis, order, element, className: "variant-<id>" }
    teile.tsx      die Bausteine der Richtung, einzeln exportiert (Voraussetzung für Kombinationen)
    theme.css      .variant-<id> { … } mit den Tokens, die vom Theme abweichen
```

`id` ist der Ordnername. `order` bestimmt Reihenfolge und Zifferntaste. Schriften, die nur eine Richtung braucht, importiert sie in ihrer eigenen `index.tsx`. Es gibt keine gemeinsame Datei, in die mehrere Richtungen schreiben.

## Ansichten und Tasten

| Adresse | Taste | Zeigt |
|---|---|---|
| `#/varianten` | `v` | alle Richtungen nebeneinander, live bedienbar, oben „Look für alle“ |
| `#/varianten/<id>` | `1`–`9` | eine Richtung im Geräte-Rahmen mit Name und Achse |
| `#/varianten/<id>/look/<andere>` | `l` | Layout der einen Richtung im Look der anderen |

`.` und `,` gehen durch Screens und Varianten. Nach der letzten Variante kommt wieder der erste Screen.

## Ablauf

1. **Gegenstand:** ein Screen oder ein kurzer Ablauf, der Schlüssel-Moment aus `challenge/BRIEF.md`. Gleicher Inhalt, gleiche Funktion in allen Varianten.
2. **Gemeinsame Daten zuerst.** Inhalte und Logik, die alle Richtungen teilen, kommen in eine Datei unter `prototype/src/data/` mit einem Hook, den jeder Baustein selbst aufruft (Beispiel: `useMeeting` in `src/data/meeting.ts`). Nur so sind die Richtungen vergleichbar, und nur so lassen sich Bausteine später frei kombinieren. Bausteine bekommen ihre Daten nicht per Prop vom eigenen Screen. Läuft im Screen etwas ab (Zeit, Schritte, Zustand), setzt ein Hook beim Öffnen einer Richtung auf den Anfang zurück (Beispiel: `useFrischerStart`), sonst zeigt die nächste Richtung den Endstand der vorigen.
3. **Richtungen benennen**, bevor Code entsteht. Jede bekommt einen sprechenden Namen (nie „Option A“) und eine Achse, auf der sie sich unterscheidet:
   - Layout und Informationsarchitektur (Liste, Karte, Zeitachse, ein Schritt pro Screen)
   - Dichte (ruhig und großzügig gegen kompakt und überblicksstark)
   - Persönlichkeit (sachlich, warm, verspielt, redaktionell)
   - Interaktionsmodell (Formular, Dialog, direkte Manipulation, Assistent)
   Keine zwei Varianten auf derselben Position. Mindestens eine weicht im Layout ab, nicht nur in Farbe und Schrift.
4. **Parallel bauen:** je Richtung ein Subagent, alle in einer Nachricht gestartet. Jeder schreibt ausschließlich in `prototype/src/variants/<id>/`. Der Auftrag an jeden Agenten enthält:
   - den Brief (`challenge/BRIEF.md`) und seine Richtung: Name, Achse, was sie von den anderen unterscheiden muss
   - die gemeinsame Datendatei mit dem Hinweis: benutzen, nicht ändern, nicht kopieren
   - die Vorlage `_vorlage/` und die Konventionen aus `CLAUDE.md` (Tokens, echte Inhalte, Zielgrößen, `MobileScreen`)
   - die Pflicht, Bausteine in `teile.tsx` einzeln zu exportieren
   - die Regeln aus dem Abschnitt „Damit Looks und Bausteine zusammenpassen“
   - die Prüfung: `pnpm shot v-<id> --a11y`, PNG ansehen, den Ablauf bis zum Erfolgsmoment durchklicken, Befunde beheben
   - das Verbot, irgendetwas außerhalb des eigenen Ordners zu ändern
5. **Selbst prüfen.** Der Bericht eines Agenten ist kein Nachweis. Für jede Richtung:
   - `pnpm shot --a11y` (nimmt alle Varianten mit auf) und jedes PNG ansehen
   - den Ablauf bis zum Erfolgsmoment automatisch durchklicken und die Zustände dazwischen aufnehmen
   - den längsten echten Inhalt ansehen: Bricht er um, oder läuft er aus dem Bildschirm?
   - `pnpm shot /varianten --desktop --name varianten` für die Vergleichsansicht
   - mindestens einen Look-Tausch ansehen (`#/varianten/<id>/look/<andere>`)
   Sind zwei Varianten beim Bauen zusammengelaufen, eine streichen und das sagen.
6. **Übergeben.** Die Wahl gehört dem Nutzer:

   | Taste | Richtung | Unterschied | Richtig, wenn | Preis |
   |---|---|---|---|---|

   Dazu: http://127.0.0.1:5180/#/varianten. Keinen Favoriten vorab nennen. Fragt der Nutzer nach einer Empfehlung, mit Bezug auf Person und Situation aus dem Brief antworten. Verlangt die Aufgabe selbst einen Vergleich, kommen Stärke, Risiko und Vermutung je Richtung auf einen eigenen Screen, zusammen mit dem Plan, wie man sie testet.
7. **Nach der Wahl** entweder übernehmen (Tokens der Gewinnerin nach `src/theme.css`, Bausteine nach `src/screens/`, Register anpassen, übrige Ordner mit führendem Unterstrich stilllegen) oder kombinieren. In `PROCESS-LOG.md` notieren, welche Richtung gewählt wurde und warum.

## Kombination aus mehreren Richtungen

Zwei Wege, je nachdem, was kombiniert werden soll:

- **Layout der einen, Look der anderen:** ohne Code, mit Taste `l` oder `#/varianten/<id>/look/<andere>`. Gefällt die Mischung, den Token-Block der Look-Richtung in die `theme.css` der Layout-Richtung kopieren.
- **Bausteine aus mehreren Richtungen:** ein neuer Ordner, zum Beispiel `kombi/`. Seine `index.tsx` importiert Bausteine aus `../<a>/teile` und `../<b>/teile` und setzt sie zusammen. Was fehlt oder nicht passt, kommt als eigener Baustein in `kombi/teile.tsx`. Fremde `teile.tsx` werden dabei nicht verändert. Beispiel: `prototype/src/variants/kombi/`.

Bei jeder Kombination prüfen: Sagt jetzt mehr als eine Stelle dasselbe? Ändert ein Baustein seine Höhe und verdeckt dabei den Inhalt? Stimmt der Ablauf noch bis zum Erfolgsmoment?

## Damit Looks und Bausteine zusammenpassen

Diese Regeln stammen aus Fehlern, die beim parallelen Bauen wirklich aufgetreten sind.

- **Farben nur als Token-Paar:** `bg-warning` mit `text-warning-foreground`, `bg-success` mit `text-success-foreground`. Eine Signalfarbe nie als Textfarbe auf dem Grund (`text-warning` auf `bg-background`): Im dunklen Look ist das lesbar, im hellen nicht.
- **Kennzeichnungen nicht allein über eine Signalfarbe:** Linien und Zeichen in der Textfarbe (`border-current`), die Farbe kommt dazu.
- **Linien als Rahmen** (`border-b-2 border-dashed`), nicht als Textdekoration mit großem Abstand. Die war im Bild nicht zu sehen.
- **Zurücktreten über die Textfarbe** (`text-muted-foreground`), nicht über Deckkraft. Deckkraft senkt den Kontrast unter 4,5:1.
- **Antippbare Textstellen, die umbrechen können,** sind kein `button` (der bricht nicht um), sondern ein Textstück mit `role="button"`, `tabIndex={0}` und Tastenbehandlung. Muster im Skill `accessibility`.
- **Ehrliche Zustandswörter:** „bestätigt“ nur, wo wirklich bestätigt wurde. Kein Werkzeug prüft das.

## Wenn etwas klemmt

- **Klassen eines neuen Ordners fehlen im laufenden Dev-Server** (Abstände oder Rahmen fehlen, obwohl sie im Code stehen): `prototype/src/index.css` neu speichern (`touch`), dann erzeugt Tailwind das Stylesheet neu. Der Build ist davon nicht betroffen.
- **Git Bash wandelt Pfade um, die mit `/` beginnen.** `shot.mjs` fängt das ab. Einzelne Varianten trotzdem per ID ansprechen: `pnpm shot v-<id>`.
- **Vergleichsansicht ist leer:** Es gibt keinen Ordner ohne führenden Unterstrich, oder eine `index.tsx` exportiert kein `variant`.

Die Idee des Varianten-Umschalters stammt aus Emil Kowalskis Skill `prototype` (github.com/emilkowalski/skill, MIT).
