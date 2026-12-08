---
name: accessibility-review
description: Barrierefreiheits-Prüfung des Prototyps nach WCAG 2.2 AA mit automatischem Scan und Handprüfung. Verwenden bei „Barrierefreiheit prüfen“, „a11y“, „ist das zugänglich?“, bei Fragen zu Kontrast, Tastaturbedienung, Zielgrößen oder Screenreader-Verhalten und als Teil von critique.
argument-hint: "[Screen-IDs]"
---

# Barrierefreiheit prüfen

Angepasste Fassung von `accessibility-review` aus `anthropics/knowledge-work-plugins` (Apache-2.0, siehe `LICENSE`). Geändert: auf Deutsch, an die Werkzeuge dieses Projekts angebunden, Connector-Abschnitte entfernt, WCAG 2.2 ergänzt.

Zu prüfen: $ARGUMENTS (ohne Angabe alle Screens)

Warum es hier zählt: Der Veranstalter heißt „Fokus Mensch“. Seit dem 28. Juni 2025 verpflichtet das Barrierefreiheitsstärkungsgesetz (BFSG) viele Anbieter digitaler Produkte und Dienste für Verbraucher:innen in Deutschland zur Barrierefreiheit. Das ist für mittelständische Unternehmen ein konkretes Thema und ein guter Punkt in der Ergebnisrunde.

## Vorgehen

1. **Automatischer Scan** (findet etwa ein Drittel der Probleme): in `prototype/` `pnpm shot --a11y` ausführen, mit `--dark`, falls der Dunkelmodus gezeigt wird. Jeden Befund beheben oder begründet stehen lassen.
2. **Kontrast** der Token-Paare in `src/theme.css` prüfen, vor allem `muted-foreground` auf `background`, `primary-foreground` auf `primary`, Text auf farbigen Flächen, Platzhaltertext, deaktivierte Elemente.
3. **Tastatur**: Reihenfolge logisch, Fokus immer sichtbar, Overlays fangen den Fokus und geben ihn zurück, Escape schließt. Radix-Komponenten bringen das mit; eigene klickbare `div`s nicht. Deshalb `button` und `a` verwenden.
4. **Zielgrößen** auf dem Handy: mindestens 44 × 44 px, genug Abstand zwischen Zielen.
5. **Struktur**: eine `h1` pro Screen, Überschriften in Reihenfolge, Landmarken (`header`, `main`, `nav`, `footer`), Listen als Listen, Tabellen mit `th`.
6. **Zoom und Textgröße**: bei 200 % bricht nichts, Text läuft nicht aus Containern.

## Kurzreferenz WCAG 2.2 AA

**Wahrnehmbar**
- 1.1.1 Nicht-Text-Inhalte haben eine Textalternative; Dekoratives ist `aria-hidden`.
- 1.3.1 Information und Struktur sind semantisch ausgezeichnet.
- 1.4.1 Information nie nur über Farbe (Status zusätzlich mit Icon oder Text).
- 1.4.3 Kontrast Text mindestens 4,5:1, große Schrift (ab 24 px oder 18,66 px fett) 3:1.
- 1.4.10 Inhalt bricht bei 320 px Breite um, kein Querscrollen.
- 1.4.11 Bedienelemente und Grafiken mindestens 3:1.

**Bedienbar**
- 2.1.1 Alles per Tastatur erreichbar. 2.1.2 Keine Tastaturfalle.
- 2.4.3 Logische Fokus-Reihenfolge. 2.4.7 Fokus sichtbar. 2.4.11 Fokus nicht verdeckt (neu in 2.2).
- 2.5.7 Ziehbewegungen haben eine Alternative per Klick (neu in 2.2).
- 2.5.8 Zielgröße mindestens 24 × 24 px (neu in 2.2); angestrebt werden 44 × 44 px.

**Verständlich**
- 3.1.1 Sprache der Seite ist gesetzt (`lang="de"`, vorhanden).
- 3.2.1 Fokus löst keine überraschende Änderung aus.
- 3.3.1 Fehler werden benannt. 3.3.2 Felder haben Label oder Anleitung. 3.3.3 Fehlermeldung nennt den Ausweg.
- 3.3.7 Bereits Eingegebenes nicht erneut abfragen (neu in 2.2).

**Robust**
- 4.1.2 Name, Rolle, Wert für alle Bedienelemente. 4.1.3 Statusmeldungen werden angesagt (`aria-live`, bei `sonner` eingebaut).

## Häufige Fehler in schnell gebauten Prototypen

1. Grauer Text zu hell (`muted-foreground` unter 4,5:1).
2. Icon-Knöpfe ohne `aria-label`.
3. Klickbare `div`s statt `button` oder `a`.
4. Platzhalter als Ersatz für das Label.
5. Status nur über Farbe (roter Punkt ohne Text).
6. Ziele unter 44 px auf dem Handy, besonders Icons im Kopf.
7. Fokusring entfernt (`outline-none` ohne Ersatz).
8. Fehlermeldung ohne Bezug zum Feld (`aria-describedby`, `aria-invalid`).

## Ausgabe

Kurz, nach Schwere sortiert:

```
Befunde: X (kritisch X · wichtig X · gering X)
kritisch · Screen · Element · WCAG-Kriterium · Korrektur
…
Kontrast: Paar · Verhältnis · gefordert · besteht?
Von Hand geprüft: Tastatur ✓/✗ · Fokus ✓/✗ · Zielgrößen ✓/✗ · Struktur ✓/✗
Nicht prüfbar im Prototyp: echter Screenreader-Test (NVDA, VoiceOver) steht aus
```

Standard ist beheben, nicht nur berichten. Muster zum Beheben (Tastaturbedienung eigener Elemente, Formulare, Fehlermeldungen, Live-Regionen, Sprache von Textteilen) stehen im Skill `accessibility`. Kritisch heißt: Eine Person kommt nicht durch den Kernablauf. Das Ergebnis in zwei bis drei Punkten nach `konzept.ts` (`barrierefreiheit`) übernehmen, nur was wirklich getan und geprüft wurde.
