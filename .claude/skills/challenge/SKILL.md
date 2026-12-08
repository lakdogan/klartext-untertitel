---
name: challenge
description: Start einer Design-Challenge im Hackathon. Verwenden, sobald der Nutzer eine Aufgabe beschreibt, eine Skizze, ein Foto oder einen Screenshot schickt, eine Datei in challenge/ ablegt oder „los“, „hier ist die Challenge“, „das ist die Aufgabe“ sagt. Rahmt die Aufgabe in fünf Minuten (Brief, Person, Kernablauf, visuelle Richtung) und beginnt sofort mit dem Bau des Prototyps.
argument-hint: "<Aufgabe als Text, optional Pfad zu Skizze oder Datei>"
---

# Challenge starten

Aufgabe: $ARGUMENTS

Ziel dieses Skills: in höchstens fünf Minuten von der rohen Aufgabe zu einem Plan, der gebaut werden kann, und dann ohne Pause weiterbauen. Die Phasen und Regeln stehen in `CLAUDE.md`.

## 1. Uhr starten (sofort)

`Get-Date -Format HH:mm` ausführen. Startzeit T0 und geplantes Ende (T0 + 60 min) als erste Zeile in `deliverables/PROCESS-LOG.md` schreiben. Wenn der Nutzer eine andere Restzeit nennt, gilt seine Angabe.

## 2. Alles Material lesen

- Den Text der Aufgabe im Wortlaut.
- Angehängte Bilder und alles in `challenge/assets/`. Skizzen genau ansehen: Welche Elemente sind gezeichnet, welche Reihenfolge, welche Beschriftung? Eine Skizze ist eine Vorgabe für Struktur und Inhalt, nicht für die Optik.
- Vorgaben des Veranstalters (Zielgruppe, Gerät, Pflichtbestandteile) haben Vorrang vor eigenen Ideen.

## 3. Rahmen schreiben: `challenge/BRIEF.md`

Die Vorlage in der Datei ausfüllen. Kurz. Jede Zeile muss eine Bauentscheidung tragen.

- **Aufgabe** im Wortlaut plus eine eigene Ein-Satz-Fassung.
- **Person und Situation:** eine konkrete Person mit Namen, Lage und Gerät in dem Moment, in dem sie das Produkt braucht. Keine Zielgruppen-Liste.
- **Problem heute:** was beobachtbar schiefgeht.
- **Leitfrage:** „Wie können wir …, damit …?“
- **Erfolg:** woran die Person merkt, dass es geklappt hat. Zwei bis drei prüfbare Punkte.
- **Kernablauf:** drei bis fünf Schritte vom Auslöser bis zum Erfolgsmoment. Das wird der Demo-Pfad.
- **Umfang:** Muss (Kernablauf), Kann (wenn bei T 38 Zeit ist), Nicht (bewusst weggelassen, mit Grund).
- **Annahmen:** alles, was die Aufgabe offenlässt und du entschieden hast.
- **Gerät:** Handy, Tablet oder Desktop (`device: "mobile" | "tablet" | "desktop"`), mit Begründung aus der Situation der Person. Tablet passt, wenn im Stehen oder am Ort der Arbeit bedient wird: Werkstatt, Lager, Pflege, Beratung am Tisch, Kiosk.

Bei unklarem Aufgabentyp hilft `harness/ux-toolkit.md` (Abschnitte „Aufgabentypen“ und „Muster“).

## 4. Visuelle Richtung festlegen

Den Skill `frontend-design` anwenden. Ergebnis als Abschnitt „Richtung“ in `BRIEF.md`:

- **Tonalität** in drei Wörtern, abgeleitet aus Thema, Branche und Person.
- **Farben:** vier bis sechs benannte Werte (Grund, Text, Primär, Akzent, Flächen), als OKLCH. Kontrast gleich mitdenken.
- **Schrift:** eine oder zwei Familien aus `harness/fonts.md` mit Rollen.
- **Layout-Idee** des Schlüssel-Screens in einem Satz plus kleiner ASCII-Skizze.
- **Der eine mutige Punkt:** das Element, das im Gedächtnis bleibt. Alles andere bleibt ruhig.

Danach die Prüfung aus `frontend-design`: Würde diese Richtung genauso bei jeder anderen Aufgabe herauskommen? Dann den generischen Teil ändern und in einem Satz festhalten, was geändert wurde.

Die Aufforderung in `frontend-design`, das Thema mit dem Kunden zu bestätigen, entfällt hier: entscheiden, als Annahme notieren, weiterbauen.

## 5. Dem Nutzer zeigen, was jetzt gebaut wird

Höchstens zwölf Zeilen: Ein-Satz-Fassung, Person, Kernablauf als nummerierte Screen-Liste, Richtung in zwei Zeilen, die zwei wichtigsten Annahmen. Schlusssatz: „Ich baue jetzt den Schlüssel-Screen. Einspruch jederzeit.“ Dann nicht warten.

Ausnahme: Eine Weiche, die alles ändert (zum Beispiel für wen gebaut wird, wenn die Aufgabe zwei gleich plausible Lesarten hat). Dann eine einzige Frage über `AskUserQuestion` mit empfohlener Antwort an erster Stelle. Währenddessen schon Theme und Schriften anlegen.

## 6. Bauen in dieser Reihenfolge

1. Dev-Server prüfen und bei Bedarf im Hintergrund starten (`pnpm dev` in `prototype/`).
2. `src/theme.css` und `src/fonts.ts` nach der Richtung setzen. Hell-Modus zuerst; Dunkel-Modus nur anpassen, wenn Zeit bleibt.
3. `src/screens/index.tsx`: Titel, Gerät, Screen-Liste mit `note`. `_Beispiel.tsx` löschen.
4. **Schlüssel-Screen** vollständig mit echten Inhalten. `pnpm shot <id>`, PNG ansehen, korrigieren. Dem Nutzer sagen, dass er jetzt zu sehen ist.
5. Übrige Screens des Kernablaufs in Demo-Reihenfolge, alle verbunden. Nach je zwei Screens `pnpm shot`.
6. Zustände ergänzen: leer, Fehler, Erfolg. Der Erfolgsmoment am Ende des Ablaufs bekommt eine eigene, deutliche Bestätigung.
7. `src/konzept.ts` schon jetzt mit Rahmen und Kernablauf füllen (kostet eine Minute, spart sie später).
8. Zeile in `PROCESS-LOG.md`.

Bei mehr als drei unabhängigen Screens und knapper Zeit dürfen Screens parallel von Subagenten gebaut werden. Voraussetzung: Theme, Register und Schlüssel-Screen stehen. Jeder Subagent bekommt Brief, Richtung, den Schlüssel-Screen als Stilvorlage und genau eine Datei, die er schreiben darf.

Weiter mit `critique` bei T 38, mit `pitch` bei T 46.
