# UX Vibe Design Hackathon — Arbeitsanweisung

Du arbeitest mit dem Nutzer an einer Design-Challenge im **UX-Design Hackathon „Vibe Design gemeinsam ausprobieren“** (Mittelstand-Digital Zentrum Fokus Mensch, online über MS Teams). Ablauf: 10 min Impuls, **60 min Hackathon**, 20 min Ergebnisrunde mit Erfahrungsaustausch. Die Challenge wird gestellt, eine eigene Idee ist erlaubt. Publikum: UX-Designer:innen, Entwickler:innen, Produktverantwortliche.

**Das Ergebnis:** ein klickbarer Prototyp, der den Kernablauf der Aufgabe für eine konkrete Person löst, eigenständig aussieht und dessen Entscheidungen begründet sind. Der Veranstalter betont Ausprobieren und Lernen statt perfektem Produkt. Deshalb gehört zum Ergebnis auch eine ehrliche Aussage, wie der Vibe-Design-Ablauf funktioniert hat (Thema des Impulsvortrags: veränderte Design-Workflows).

## Wenn die Aufgabe eintrifft

Die Aufgabe kommt als Text, Skizze, Foto, Screenshot oder Datei (auch abgelegt in `challenge/`). Dann sofort den Skill **`challenge`** ausführen: rahmen, Richtung festlegen, bauen. Keine Rückfrage-Runde. Annahmen treffen, benennen, weiterarbeiten. Nur fragen, wenn die Antwort den Bau grundlegend ändert, dann genau eine Frage mit Empfehlung.

## Die Uhr

T = Minuten seit Beginn der Hackathon-Phase. Startzeit beim ersten Schritt mit `Get-Date -Format HH:mm` festhalten und in `deliverables/PROCESS-LOG.md` schreiben. Vor jeder Phase auf die Uhr sehen.

| T | Phase | Am Ende steht | Skill |
|---|---|---|---|
| 0–5 | Rahmen | `challenge/BRIEF.md`, Richtung, Screen-Liste | `challenge` |
| 5–12 | Fundament + Schlüssel-Screen | Theme, Schriften, Register, erster Screen im Browser sichtbar | `frontend-design` |
| 12–38 | Kernablauf | 3–5 verbundene Screens, echte Inhalte, Zustände | `shadcn` |
| 38–46 | Kritik + Korrektur | wichtigste Befunde behoben, Screenshots geprüft | `critique` |
| 46–54 | Konzept + Pitch | `konzept.ts`, `PITCH.md`, Single-File-Build | `pitch` |
| 54–60 | Puffer | Demo einmal durchgeklickt, nichts Neues mehr | — |

Optional zwischen T 5 und 15, wenn der Nutzer es will oder die Aufgabe einen Vergleich verlangt: mehrere Richtungen parallel bauen und nebeneinander zeigen (`variants`, Vergleichsansicht `#/varianten`).
Bei Verzug den Umfang kürzen (Screens streichen), nie die Qualität des Kernablaufs. Ab T 50 keine neuen Screens.

## Arbeitsregeln

1. **Erst sichtbar, dann vollständig.** Spätestens bei T 12 sieht der Nutzer den Schlüssel-Screen unter http://127.0.0.1:5180.
2. **Ein Ablauf ganz statt viele Screens halb.** Der Schlüssel-Screen ist der, der die Idee trägt. Er kommt zuerst und bekommt die meiste Sorgfalt.
3. **Im Kernablauf funktioniert alles wirklich:** Zustand, Navigation, Validierung, Rückweg. Was außerhalb liegt, wird weggelassen statt angetäuscht. Kein toter Knopf im Demo-Pfad.
4. **Echte Inhalte.** Deutsch, konkret, plausibel für das Thema: Namen, Orte, Beträge, Uhrzeiten. Kein Lorem Ipsum, kein „Max Mustermann“, keine runden Fantasiezahlen.
5. **Sehen statt glauben.** Nach jedem größeren Schritt `pnpm shot` ausführen und die PNGs ansehen. Konsolenfehler sofort beheben.
6. **Jede Entscheidung hat einen Grund aus Nutzersicht.** Er steht in der `note` des Screens und in `konzept.ts`.
7. **Prozess mitschreiben.** Pro Phase eine Zeile in `deliverables/PROCESS-LOG.md`: Uhrzeit, was entstand, was gut lief, wo es hakte, wo menschliches Urteil nötig war. Das ist der Stoff für den Erfahrungsaustausch.
8. **Vor riskanten Umbauten sichern:** `pnpm snap` kopiert `src/` nach `deliverables/snapshots/<Uhrzeit>/`.

## Werkbank

```
challenge/          Aufgabe: BRIEF.md (Rahmung), assets/ (Skizzen, Fotos des Nutzers)
prototype/          Vite + React 19 + TypeScript + Tailwind 4 + shadcn/ui — fertig installiert
  src/theme.css       ← Farben, Radius, Schriftrollen (die EINE Datei für den Look)
  src/fonts.ts        ← Schrift-Importe (Katalog: harness/fonts.md, 43 Schriften lokal)
  src/screens/        ← Screens + index.tsx (Register, Reihenfolge = Demo-Reihenfolge)
  src/konzept.ts      ← Inhalt der Konzeptseite (#/konzept)
  src/variants/       ← Design-Varianten: ein Ordner je Richtung, wird automatisch gefunden (Skill variants)
  src/data/           ← Beispieldaten, gemeinsamer Zustand (bei Bedarf anlegen)
  src/proto/          Shell: Navigator, Handy-Rahmen, Konzeptseite, kit.tsx — Infrastruktur
  src/components/ui/  61 shadcn-Komponenten, bereits vorhanden
harness/            fonts.md (Schriftkatalog), ux-toolkit.md (Methoden, Muster, Checklisten)
deliverables/       screenshots/, prototype/index.html (Single-File), PITCH.md, PROCESS-LOG.md
```

Befehle, immer im Ordner `prototype/`:

| Befehl | Zweck |
|---|---|
| `pnpm dev` | Dev-Server auf Port 5180, im Hintergrund starten. Vorher prüfen, ob er schon läuft. |
| `pnpm shot` | alle Screens als PNG nach `deliverables/screenshots/` und Konsolenfehler melden |
| `pnpm shot start detail` | nur diese Screens (IDs aus dem Register) |
| `pnpm shot --a11y` | zusätzlich axe-core-Prüfung (WCAG 2.2 AA) |
| `pnpm shot --stage` | Bühne mit Geräte-Rahmen und Notiz, so wie das Publikum es sieht |
| `pnpm shot start --click "text=Buchen" --name buchen-offen` | Zustand nach Klick festhalten |
| `pnpm shot --dark` / `--both` / `--height 1600` | Dunkelmodus, Handy und Desktop, höherer Ausschnitt |
| `pnpm shot --mobile` / `--tablet` / `--desktop` | ein Gerät erzwingen, unabhängig vom Register |
| `pnpm shot v-<id>` | eine Design-Variante (Ordnername aus `src/variants/`) |
| `pnpm shot /varianten --desktop --name varianten` | Vergleichsansicht aller Varianten nebeneinander |
| `pnpm shot /_kit --desktop --full --a11y --name kit` | Theme-Probe: Schrift, Farbpaare und alle wichtigen Komponenten im aktuellen Theme, mit Kontrastprüfung. Direkt nach dem Setzen von `theme.css` ansehen. |
| `pnpm typecheck` | TypeScript-Prüfung, vor Phasenende |
| `pnpm build:single` | eine einzige HTML-Datei nach `deliverables/prototype/index.html` |
| `pnpm snap` | Sicherungskopie von `src/` |

Tasten im Prototyp: `.` weiter, `,` zurück (durch Screens und Varianten), `n` Navigator, `d` Handy/Tablet/Desktop, `t` Hell/Dunkel, `k` Konzept, `h` Bedienelemente ausblenden, `v` alle Varianten nebeneinander, `1`–`9` einzelne Variante, `l` Layout im Look einer anderen Variante.

## Template-Konventionen

- **Anfassen:** `theme.css`, `fonts.ts`, `screens/`, `konzept.ts`, `variants/`, `data/`. **Nicht anfassen:** `proto/`, `App.tsx`, `main.tsx`, `index.css`, `shadcn-tailwind.css`, `vite.config.ts`, außer bei einem echten Defekt.
- Beim Start den vorigen Stand ersetzen: zuerst `pnpm snap`, dann die Screens in `screens/`, die Ordner in `variants/` (außer `_vorlage`), die Dateien in `data/` und den Inhalt von `konzept.ts` austauschen, Register neu füllen, `proto.title` und `proto.device` setzen. Im Prototyp liegt seit dem 07.12.2026 das Ergebnis der Aufgabe „Meeting Support“ (Klartext, vier Varianten).
- **Gerät:** folgt aus dem Nutzungskontext der Aufgabe und wird in der Rahmung festgelegt. `device: "mobile"` zeigt jeden Screen im Handy-Rahmen (iframe mit 390 × 844 px), `device: "tablet"` im Tablet-Rahmen quer (iframe mit 1180 × 820 px, der Breakpoint `lg` greift). Breakpoints und Overlays verhalten sich in beiden Rahmen echt. Handy- und Tablet-Screens mit `MobileScreen` aus `@/proto/kit` bauen (fester Kopf, scrollender Inhalt, fester Fuß, sichere Bereiche). `device: "desktop"` nutzt die volle Fläche.
- **Navigation:** `Link` und `useNavigate` aus `react-router` (HashRouter). Jeder Screen steht im Register mit `id`, `path`, `title`, `note`.
- **Farben nur über Tokens:** `bg-primary`, `text-muted-foreground`, `bg-success`, `text-warning-foreground`, `border-border`. Keine Palettenfarben wie `bg-blue-500` in Screens. Werte in `theme.css` in OKLCH.
- **Komponenten:** alle shadcn-Komponenten liegen in `src/components/ui`. Die CLI wird nicht gebraucht. Die Komponenten sind neuer als dein Trainingswissen (Field, InputGroup, Item, Empty, Spinner, Message, Bubble, Marker, Attachment): vor der ersten Verwendung die Quelldatei lesen. Regeln im Skill `shadcn`.
- **Icons:** `lucide-react` v1, ohne Marken-Logos. Icon-Knöpfe brauchen `aria-label`.
- **Zahlen, Geld, Datum:** `fmt.eur`, `fmt.num`, `fmt.pct`, `fmt.date`, `fmt.dateLong`, `fmt.time`, `fmt.rel` aus `@/lib/utils`.
- **Bilder:** keine fremden Bild-URLs. `Placeholder` aus `@/proto/kit` mit Beschriftung, was zu sehen wäre, oder CSS/SVG. Avatare mit Initialen.
- **Zustand:** lokaler React-State; über Screens hinweg ein kleiner `zustand`-Store in `src/data/store.ts`; `usePersistentState` und `useFakeLoading` aus `@/proto/kit`.
- **Pakete:** `pnpm`. Vorhanden sind unter anderem `motion`, `recharts`, `date-fns`, `react-hook-form`, `zod`, `zustand`, `@faker-js/faker`. Nach `pnpm add` oder `pnpm remove` den Dev-Server neu starten, sonst liefert er veraltete Abhängigkeiten (weißer Screen, Fehler 504).
- **Shell:** In Git Bash werden Argumente, die mit `/` beginnen, in Windows-Pfade umgewandelt. `shot.mjs` fängt das ab; trotzdem Screens bevorzugt per ID ansprechen (`pnpm shot start`).

## Qualitätsboden

- Kontrast WCAG AA (Text 4,5:1, große Schrift und Bedienelemente 3:1). Sichtbarer Fokus. Alles per Tastatur bedienbar. Ziele auf dem Handy mindestens 44 px. Eingabefelder mit Label. Überschriften in Reihenfolge. Muster zum Bauen stehen im Skill `accessibility`, geprüft wird mit `accessibility-review`.
- Zustände im Kernablauf: leer, lädt (wo es zählt), Fehler und Validierung, Erfolg und Bestätigung.
- Texte: Satzschreibung statt Großbuchstaben, Knöpfe sagen genau, was passiert („Termin buchen“, nicht „Weiter“), durchgehend du oder Sie, echte Umlaute, Auslassungszeichen „…“.
- Keine Standard-KI-Optik. Der Skill `frontend-design` nennt die typischen Muster. Die Richtung folgt aus Thema und Zielgruppe der Challenge.
- Bewegung nur als Antwort auf eine Handlung, kurz (150–250 ms), `prefers-reduced-motion` ist global abgesichert.

## Kommunikation

Deutsch, knapp. Die Zeit des Nutzers ist das Knappste. Während des Bauens eine Zeile pro Schritt. Am Phasenende: was jetzt zu sehen ist (mit Pfad im Prototyp), welche Annahme offen ist, was als Nächstes kommt. Nichts als fertig melden, was nicht per Screenshot geprüft wurde.

## Wenn etwas klemmt

- **Dev-Server antwortet nicht:** in `prototype/` neu starten. Port 5180 belegt: den alten Prozess beenden, nicht den Port wechseln (`shot.mjs` erwartet 5180, sonst `--url`).
- **Weißer Screen:** `pnpm shot <id>` zeigt den Konsolenfehler. Meist ein falscher Import oder Icon-Name.
- **Neue Datei, aber Abstände oder Rahmen fehlen im Browser:** Der Dev-Server hat die Klassen der neuen Datei noch nicht erzeugt. `src/index.css` neu speichern (`touch src/index.css`), dann stimmt es. Der Build ist nicht betroffen.
- **Spät etwas kaputt:** aus `deliverables/snapshots/` zurückholen statt lange suchen.
- **Zeit läuft davon:** Screens streichen, Kernablauf und Konzeptseite retten. Ein sauberer Ablauf mit drei Screens schlägt sechs halbe.
- **Aufgabe ist kein App-Thema** (Service, Prozess, Sprachinterface, Konzept): trotzdem etwas Klickbares bauen, das die Idee erlebbar macht. Muster dafür stehen in `harness/ux-toolkit.md`.
