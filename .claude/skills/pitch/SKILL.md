---
name: pitch
description: Macht das Ergebnis präsentierfertig für die Ergebnisrunde im Hackathon. Füllt die Konzeptseite, schreibt den Sprechzettel für die Demo, fasst den Vibe-Design-Ablauf für den Erfahrungsaustausch zusammen und baut die teilbare Single-File-Version. Verwenden bei „Pitch“, „Präsentation vorbereiten“, „wir müssen gleich vorstellen“, „fertig machen“ und spätestens bei T 46.
argument-hint: "[verfügbare Redezeit, z. B. 2min]"
---

# Präsentierfertig machen

Auftrag: $ARGUMENTS

Die Ergebnisrunde dauert 20 Minuten für alle Teilnehmenden. Pro Beitrag ist mit ein bis drei Minuten zu rechnen. Ohne Angabe mit 90 Sekunden planen. Zeitrahmen für diesen Skill: acht Minuten.

## 1. Konzeptseite füllen: `prototype/src/konzept.ts`

Quelle ist `challenge/BRIEF.md`, abgeglichen mit dem, was wirklich gebaut wurde. Nichts behaupten, was der Prototyp nicht zeigt.

- `loesung`: eine starke Aussage, wird zur Überschrift. Nutzen für die Person, nicht Funktionsliste.
- `challenge`, `problem`, `zielgruppe`, `hmw`: aus dem Brief, gekürzt.
- `flow`: die Schritte des Demo-Pfads mit `screenId`.
- `entscheidungen`: drei bis fünf Entscheidungen, die nicht selbstverständlich sind, jeweils mit Grund aus Sicht der Person. Auch eine bewusste Auslassung zählt.
- `barrierefreiheit`: was konkret getan und geprüft wurde.
- `naechsteSchritte`: was als Nächstes mit echten Nutzer:innen zu testen wäre.
- `prozess`: Phasen mit Dauer aus `deliverables/PROCESS-LOG.md`.

Prüfen: `pnpm shot /konzept --desktop --full` und das PNG ansehen.

## 2. Sprechzettel: `deliverables/PITCH.md`

Für den Nutzer geschrieben, zum Ablesen neben dem geteilten Bildschirm. Ganze Sätze in gesprochener Sprache, keine Folien-Stichworte.

```
# Pitch (≈ 90 Sekunden)

Vorher: Browser auf http://127.0.0.1:5180, Vollbild (F11), Taste k für die Konzeptseite.

1. Einstieg (10 s)      – Person und Situation in einem Satz. Kein „Wir haben …“.
2. Problem (10 s)       – was heute schiefgeht.
3. Demo (50 s)          – Schritt für Schritt: „Taste . → Screen X: sagen, was man sieht und warum es so ist.“
4. Entscheidung (10 s)  – die eine Design-Entscheidung, auf die du stolz bist.
5. Erfahrung (10 s)     – ein ehrlicher Satz zum Vibe-Design-Ablauf.

Falls nur 30 Sekunden: Schritt 1, der Schlüssel-Screen, Schritt 5.
```

Den Demo-Teil mit den echten Tasten und Screens ausformulieren. Den Erfolgsmoment am Ende zeigen.

## 3. Erfahrungsaustausch: Abschnitt „Was wir über Vibe Design gelernt haben“ in `PITCH.md`

Aus `PROCESS-LOG.md` verdichten, ehrlich, mit Zahlen wo vorhanden:

- Zeitverteilung der Phasen (Rahmen, Richtung, Bauen, Kritik).
- Was die KI gut konnte.
- Wo menschliches Urteil nötig war: Rahmung, Auswahl, Geschmack, Korrekturen.
- Was schiefging oder zweimal gemacht werden musste.
- Eine These zur Rolle von UX-Designer:innen in diesem Ablauf.

Das ist der Beitrag zur Diskussion. Schönfärben macht ihn wertlos.

## 4. Technisch abschließen (in `prototype/`)

```
pnpm typecheck
pnpm shot --stage          # Belegbilder nach deliverables/screenshots/
pnpm build:single          # deliverables/prototype/index.html
```

Die Single-File-Version einmal mit `node scripts/shot.mjs --url` gegen `pnpm preview` oder durch Öffnen prüfen, wenn Zeit ist. Sie läuft ohne Server per Doppelklick und lässt sich im Teams-Chat teilen.

## 5. Generalprobe

Den Demo-Pfad mit `.` einmal vollständig durchgehen (per `pnpm shot --stage` aller Screens oder im Browser des Nutzers). Jeder Schritt des Sprechzettels muss zu dem passen, was zu sehen ist. Danach nichts mehr umbauen.

## 6. Übergabe an den Nutzer

Kurz: Pfad zu `PITCH.md`, Adresse des Prototyps, die Tasten (`.` weiter, `,` zurück, `k` Konzept, `h` Bedienelemente aus), Pfad zur Single-File-Version. Offene Schwächen in einem Satz nennen, damit er auf Rückfragen vorbereitet ist.

Soll ein Link statt einer Datei geteilt werden, kann die Single-File-Version als Artefakt veröffentlicht werden (vorher `guide` des Artefakt-Servers lesen). Die Freigabe für andere muss der Nutzer selbst in claude.ai einstellen.
