# Prozess-Protokoll

Eine Zeile pro Phase. Stoff für den Erfahrungsaustausch in der Ergebnisrunde: Wie hat der Vibe-Design-Ablauf funktioniert?

Start (T0): etwa 15:56 Uhr, als die Aufgabe „Meeting Support“ eintraf. Uhrzeiten sind auf wenige Minuten genau, nicht gestoppt.

| Uhrzeit | T | Phase | Was entstand | Lief gut | Hakte | Menschliches Urteil nötig bei |
|---|---|---|---|---|---|---|
| 15:56 | 0 | Ideen | Vier Ideen zur Aufgabe, Empfehlung für „Untertitel, die sagen, wo sie unsicher sind“ | Auswahl nach Nutzen, Machbarkeit in 40 Minuten und Passung zum geforderten Ergebnis (Ansätze vergleichen, Test überlegen) | Keine Rückmeldung zur Empfehlung abgewartet, sondern nach Ankündigung gebaut | Welche Idee, welche Person, welcher Moment. Die KI hat empfohlen, der Mensch hätte widersprechen müssen |
| 16:00 | 4 | Rahmen | `challenge/BRIEF.md` mit Person, Moment und drei Ansätzen. Gemeinsame Gesprächsdaten und Logik (`src/data/meeting.ts`). Theme und Schriften | Daten und Ablauf vor den Oberflächen festgelegt: Alle Ansätze zeigen dasselbe Gespräch, nur dadurch sind sie vergleichbar | – | Was ein Fehler kostet (Zahl gegen Fachwort) als Maßstab für die Anzeige |
| 16:05 | 9 | Drei Ansätze parallel | Drei Agenten bauen gleichzeitig je einen Ansatz im eigenen Ordner, je 2 bis 3 Minuten. Daneben entstehen Testplan und Konzeptseite | Echte Vielfalt: Blatt von unten, zwei Spuren, Meldekarte. Kein Agent hat den anderen gestört | Jeder Agent hat nur im eigenen Look geprüft. Bausteine mit Bernstein als Textfarbe wären im hellen Look nicht lesbar gewesen | Ob drei Ansätze wirklich drei Antworten sind und nicht dreimal dasselbe in anderer Farbe |
| 16:10 | 14 | Prüfung | Alle Ansätze automatisch bis zum Erfolgsmoment durchgeklickt (18 Sekunden), axe-core-Scan, Screenshots angesehen | Die Prüfschleife fand in Minuten, was beim Bauen niemand sah | Drei Kontrastbefunde. Eine Markierung war im Bild nicht zu sehen, obwohl der Agent sie als fertig gemeldet hatte. Das Screenshot-Werkzeug lief bei der Vergleichsansicht in einen Timeout | „Bestätigt“ stand auch bei Angaben, nach denen nie gefragt wurde. Kein Werkzeug meldet das, es ist eine Frage der Ehrlichkeit |
| 16:16 | 20 | Korrektur und Kombination | Befunde behoben. Kombination aus Ansatz 1 und 3 aus deren Bausteinen zusammengesetzt (wenige Minuten, rund 100 Zeilen, davon ein neuer Baustein mit 47 Zeilen) | Bausteine je Ansatz einzeln exportiert, dadurch ließ sich kombinieren statt neu bauen | Eine lange markierte Stelle lief rechts aus dem Bildschirm. Weder Typprüfung noch axe noch Konsole meldeten das, nur der Blick aufs Bild. Der Dev-Server lieferte die Klassen einer neuen Datei erst nach erneutem Speichern des Stylesheets | Was in die Kombination gehört und was doppelt ist (drei Hinweise auf dieselbe offene Stelle) |
| 16:27 | 31 | Pitch | Sprechzettel, Konzeptseite, Ein-Datei-Version | – | Zwei Wünsche des Nutzers (Mehrsprachigkeit im Template, weiterer Barrierefreiheits-Skill) blieben liegen, weil die Aufgabe eintraf | Was gezeigt wird und was nicht |
| 16:32 | 36 | Nach der Übergabe | Skill `accessibility` übernommen und angepasst, Doku zur Vergleichsansicht nachgezogen, Screenshot-Werkzeug für die Vergleichsansicht repariert, „Wächter“ und „Zwei Spuren“ nach den Korrekturen erneut bis zum Erfolgsmoment geprüft | Lief nebenher, ohne den laufenden Prototyp anzufassen | Kurz vor der Runde fragte der Nutzer, wofür die Idee gut ist und ob mit dem Handy aufgenommen wird. Der Prototyp war fertig, das gemeinsame Verständnis nicht. Die Erklärung in einfachen Worten kam erst auf Nachfrage in den Sprechzettel | Die Idee in einem Satz erklären können, bevor gebaut wird. Das kann die KI vorschlagen, prüfen muss es der Mensch, der präsentiert |

## Vorbereitung (vor dem Hackathon, 07.12.2026, etwa 14:20–15:00)

- Werkbank aufgebaut: Prototyp-Template vorinstalliert (Vite, React, Tailwind, 61 shadcn-Komponenten, 43 Schriften lokal), Shell mit Navigator, Handy-Rahmen, Konzeptseite und Varianten-Umschalter.
- Prüfschleife eingerichtet: Screenshots, Konsolenfehler und axe-core-Scan per `pnpm shot`, damit die KI ihre eigene Arbeit sehen kann.
- Ablauf festgelegt: Rahmen → Schlüssel-Screen → Kernablauf → Kritik → Pitch, mit festen Zeitfenstern.
- Skills von GitHub gesichtet (16 Repositories), geprüft und eine kleine Auswahl übernommen, siehe `.claude/skills/THIRD_PARTY.md`.

Beobachtung für die Diskussion: Ein großer Teil der Qualität entsteht vor der eigentlichen Aufgabe, in der Vorbereitung von Template, Regeln und Prüfschleife.
