---
name: critique
description: Design-Kritik am gebauten Prototyp mit Screenshots, automatischem Barrierefreiheits-Check und anschließender Korrektur der wichtigsten Befunde. Verwenden bei „Kritik“, „Review“, „prüf das“, „polish“, „was ist noch schlecht“, vor der Präsentation und spätestens bei T 38.
argument-hint: "[nur-bericht] [Screen-IDs]"
---

# Kritik und Korrektur

Auftrag: $ARGUMENTS

Zeitrahmen acht Minuten: zwei für Sehen, zwei für Urteilen, vier für Beheben. Standard ist beheben. Nur wenn `nur-bericht` verlangt ist, bleibt es beim Bericht.

## 1. Sehen

Im Ordner `prototype/`:

```
pnpm shot --a11y          # alle Screens nackt + Konsole + axe-core
pnpm shot --stage         # so sieht es das Publikum
```

Jedes PNG mit `Read` ansehen. Zustände, die nur nach Klick sichtbar sind (Dialog, Drawer, Fehler, Erfolg), mit `--click "text=…" --name <name>` festhalten. Code lesen ersetzt das Ansehen nicht.

Für einen unvoreingenommenen Blick kann parallel der Subagent `ux-critic` laufen. Er bekommt nur den Brief und die Screenshots, nicht deine Begründungen.

## 2. Urteilen, in dieser Reihenfolge

**a) Löst es die Aufgabe?** `challenge/BRIEF.md` daneben legen. Kommt die Person vom Auslöser bis zum Erfolgsmoment, ohne zu raten? Ist jeder Erfolgspunkt aus dem Brief im Prototyp zu sehen? Das ist der wichtigste Befund, alles andere kommt danach.

**b) Erster Blick, zwei Sekunden pro Screen.** Was sieht man zuerst? Ist das das Wichtigste? Gibt es genau eine Hauptaktion? Ist klar, wo man ist und wie es weitergeht?

**c) Zehn Heuristiken, kurz** (Details in `harness/ux-toolkit.md`): Systemstatus sichtbar, Sprache der Nutzer:innen, Kontrolle und Rückweg, Konsistenz, Fehlervermeidung, Erkennen statt Erinnern, Abkürzungen, nichts Überflüssiges, Fehlermeldungen mit Ausweg, Hilfe im Kontext.

**d) Handwerk.**
- Hierarchie: höchstens drei Textgrößen pro Screen, klare Gewichte, Abstände aus einer Skala.
- Ausrichtung: gemeinsame Kanten, nichts fast bündig.
- Dichte: genug Luft, aber keine Leerfläche ohne Zweck. Auf dem Handy nichts unter 14 px, Fließtext 16 px.
- Lange Inhalte: lange Namen, zweizeilige Titel, leere Listen. Nichts läuft über.
- Zustände: Hover, Fokus, gedrückt, deaktiviert, lädt, leer, Fehler, Erfolg.

**e) Barrierefreiheit.** Befunde aus axe abarbeiten. Dazu von Hand: Fokus sichtbar, Reihenfolge logisch, Ziele mindestens 44 px, Information nie nur über Farbe, Labels an Feldern, `aria-label` an Icon-Knöpfen. Skill `accessibility-review` für die Tiefe.

**f) Texte.** Knöpfe sagen, was passiert. Gleiche Dinge heißen überall gleich. Fehler nennen Ursache und Ausweg. Durchgehend du oder Sie. Skill `ux-copy`.

**g) Eigenständigkeit.** Die Liste typischer KI-Muster im Skill `frontend-design` durchgehen. Trifft eines zu, ohne dass der Brief es verlangt: ändern. Ist der eine mutige Punkt aus dem Brief wirklich zu sehen?

**h) Technik-Regeln.** `reference/web-interface-guidelines.md` (Vercel) für Formulare, Fokus, Animation, lange Inhalte. Hinweis: Die Regel „Title Case“ dort gilt für Englisch. Deutsche Oberflächen nutzen Satzschreibung.

## 3. Bericht, kurz

```
Löst die Aufgabe: ja / teilweise / nein, weil …
Muss (höchstens 5):   Screen · Befund · Korrektur
Sollte (höchstens 5): Screen · Befund · Korrektur
Bleibt so (2–3):      was trägt und nicht angefasst wird
```

Jeder Befund nennt Screen, Ort und die konkrete Korrektur. Kein Befund ohne Ort.

## 4. Beheben und nachweisen

Alle Muss-Punkte beheben, dann Sollte-Punkte, solange der Zeitrahmen reicht. Danach `pnpm shot` für die betroffenen Screens und die PNGs erneut ansehen. Erst dann als behoben melden. `pnpm typecheck` zum Schluss. Eine Zeile in `deliverables/PROCESS-LOG.md`: was die Kritik gefunden hat, was die KI selbst erkannt hat und was erst der Mensch gesehen hat.
