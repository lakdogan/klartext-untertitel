# Brief

## Aufgabe

**Im Wortlaut:** „Aufgaben Vorschlag: Meeting Support. Wählt einen konkreten Moment in einem Meeting und eine Person, der ihr dabei helfen wollt. Beispiele: Notizen & To-dos (Beschlüsse erfassen, Zuständigkeiten und Fristen bestätigen) · Multi-Übersetzung (Untertitel anzeigen; unklare Übersetzungen erkennbar machen) · Live-Annotation (Bestandsdaten) (eine Folie oder einen Gesprächsmoment markieren und kommentieren). Euer Ergebnis: Vergleicht unterschiedliche Ansätze und überlegt, wie ihr diese testen würdet.“

**In einem Satz:** Live-Untertitel für ein englisches Kundengespräch, die ehrlich zeigen, wo die Übersetzung unsicher ist, und das Nachfragen leicht machen.

**Vorgaben des Veranstalters:** ein konkreter Moment, eine Person. Ergebnis ist ein Vergleich mehrerer Ansätze und eine Idee, wie man sie testet.

## Person und Situation

**Wer:** Martina Köhler, 52, Fertigungsleiterin bei der Echaz Präzisionsteile GmbH in Reutlingen (85 Beschäftigte). Jeden Dienstag 30 Minuten Abstimmung mit dem Kunden Dommel Pumpen B.V. aus Eindhoven, auf Englisch.

**Wo und womit:** Besprechungsraum, das Gespräch läuft auf dem Laptop. Ihr Handy liegt daneben und zeigt die Untertitel. Sie muss im Gespräch zusagen oder widersprechen, nicht erst danach.

## Problem heute

Ihr Englisch reicht für Small Talk, nicht für Stückzahlen und Termine in schnellem Tempo. Automatische Untertitel klingen immer gleich sicher, auch wenn sie raten. Aus „fifty“ wird „15“, niemand merkt es, und die Zusage ist falsch.

## Leitfrage

Wie können wir Martina zeigen, wo die Übersetzung unsicher ist, damit sie an den entscheidenden Stellen nachfragt statt zu raten, ohne das Gespräch aus den Augen zu verlieren?

## Erfolg

Die Person merkt, dass es geklappt hat, weil:

1. Sie erkennt die unsichere Zahl, bevor sie zusagt.
2. Sie klärt sie mit einem Tipp (fertige englische Nachfrage) und sieht danach die bestätigte Fassung.
3. Harmlose Unsicherheiten (anderes Wort, gleiche Bedeutung) lenken sie nicht ab.

## Kernablauf (wird der Demo-Pfad)

| # | Schritt aus Sicht der Person | Screen (id) |
|---|---|---|
| 1 | Untertitel laufen mit, der Einkäufer nennt eine Stückzahl | alle drei Ansätze |
| 2 | Die Zahl ist als unsicher erkennbar: „15“ oder „50“? | alle drei Ansätze |
| 3 | Stelle ansehen: Original, andere Lesart, Grund | alle drei Ansätze |
| 4 | Mit fertigem englischem Satz nachfragen | alle drei Ansätze |
| 5 | Antwort kommt, die Stelle ist bestätigt („50“), sie kann zusagen | alle drei Ansätze |

Schlüssel-Screen (trägt die Idee, wird zuerst gebaut): der Untertitel-Screen im Moment der unsicheren Zahl, in drei Ansätzen nebeneinander (`#/varianten`).

## Die drei Ansätze

| id | Name | Antwort auf die Leitfrage |
|---|---|---|
| `fluss` | Markiert im Fluss | Unsicherheit steht direkt im Untertitel. Markiertes Wort antippen, Details im Blatt von unten. |
| `spuren` | Zwei Spuren | Original und Übersetzung stehen untereinander. Beide Lesarten sind sofort sichtbar, ohne Tippen. |
| `waechter` | Wächter | Untertitel bleiben ruhig. Nur bei wichtigen Unsicherheiten meldet sich eine Karte, unten steht mit, was sicher vereinbart ist. |

## Umfang

- **Muss:** drei Ansätze desselben Moments mit vollständigem Ablauf, Vergleichsansicht, Testplan.
- **Kann** (wenn Zeit ist): Kombination aus zwei Ansätzen.
- **Nicht** (bewusst weggelassen, mit Grund): echte Spracherkennung (simuliert, die Frage ist die Darstellung), Sprachauswahl, Anmeldung, Protokoll nach dem Meeting.

## Annahmen

- Begleit-App auf dem Handy statt Plug-in: funktioniert mit jedem Meeting-Werkzeug und auch am Besprechungstisch.
- Die Übersetzung liefert je Stelle eine geschätzte Sicherheit und eine zweite Lesart.
- Das Gespräch ist simuliert, die Zeilen erscheinen im Takt (`prototype/src/data/meeting.ts`).

## Richtung

- **Gerät:** Handy, weil es neben dem Laptop liegt und unabhängig vom Meeting-Werkzeug funktioniert.
- **Tonalität** (drei Wörter): ruhig, deutlich, ehrlich.
- **Farben** (OKLCH): Grund `0.975 0.008 85` (warmes Papier) · Text `0.2 0.02 255` (Tinte) · Primär `0.36 0.09 240` (Tintenblau) · Akzent `0.78 0.15 75` (Bernstein, nur für Unsicherheit) · Bestätigt `0.47 0.13 150`.
- **Schrift:** Atkinson Hyperlegible Next für alles (gestaltet, damit ähnliche Zeichen unterscheidbar bleiben), IBM Plex Mono für das englische Original.
- **Layout-Idee:** Der Untertitel ist der Screen. Kein Chat, keine Karten-Stapel, große Zeilen.
- **Der eine mutige Punkt:** die unsichere Stelle selbst, gezeichnet wie ein Korrekturzeichen (gepunktete Linie plus Fragezeichen). Alles andere bleibt still.
- **Geprüft gegen Standard-Optik, geändert wurde:** keine Sprechblasen, keine Verläufe, keine Prozentbalken als Hauptanzeige. Unsicherheit in Worten und Zeichen statt als Zahl.
