# Pitch (≈ 90 Sekunden)

## Die Idee in einfachen Worten

Martina führt ein Kundengespräch auf Englisch. Es läuft auf dem Laptop, ihr Handy liegt daneben. Das Handy hört über sein Mikrofon mit, übersetzt live ins Deutsche und zeigt Untertitel.
Normale Untertitel schreiben jedes Wort gleich sicher hin, auch wenn die Übersetzung nur rät. Unsere markieren die Stelle, an der sie unsicher sind („15 oder 50?“), und liefern die englische Nachfrage fertig zum Vorlesen.

**In einem Satz:** Das Handy hört mit, übersetzt live und sagt ehrlich, wo es sich nicht sicher ist.

Im Prototyp wird nichts aufgenommen. Das Gespräch ist vorgespielt, der Handy-Rahmen zeigt nur, wie es auf Martinas Handy aussähe.

## Wahrscheinliche Rückfragen

| Frage | Antwort |
|---|---|
| Nimmt das Handy das Gespräch auf? | Es hört mit, um zu übersetzen. Speichern muss es dafür nichts. Im Prototyp ist das Gespräch vorgespielt. |
| Wer berichtigt die unsichere Stelle? | Der Kunde selbst, durch seine Antwort. Die App korrigiert nicht selbst. Sie zeigt Martina einen fertigen englischen Satz, Martina liest ihn vor, der Kunde antwortet, das Handy hört die Antwort und schreibt „50“ mit Häkchen. Die Frage ist so gebaut, dass die Antwort nicht wieder falsch verstanden wird: „One-five or five-zero?“ Im Prototyp wird die Antwort nach zwei Sekunden eingespielt. |
| Und wenn Martina es schon weiß? | Dann lässt sie die Stelle stehen („15 stimmt“ oder „So lassen“), ohne zu fragen. |
| Warum ein Handy und nicht direkt in Teams? | Es funktioniert mit jedem Meeting-Werkzeug und auch am Besprechungstisch. Ein Betrieb ohne IT-Abteilung muss nichts einrichten. Das ist eine Annahme, kein Testergebnis. |
| Und der Datenschutz? | Offen. Eine App, die ein Gespräch mithört, muss den Gesprächspartnern bekannt sein. Im Prototyp ist das nicht gelöst und gehört in den nächsten Schritt. |
| Woher weiß die App, dass sie unsicher ist? | Annahme: Die Spracherkennung liefert je Wort einen Sicherheitswert und eine zweite Lesart. Ob das brauchbar genau geht, ist ungeprüft. |
| Warum nicht einfach alles Unsichere markieren? | Dann blinkt es ständig. Markiert wird nach dem, was ein Fehler kostet: Zahlen, Termine und Entscheidungen melden sich, ein Fachwort mit gleicher Bedeutung bleibt leise. |
| Welcher Ansatz ist der beste? | Wissen wir nicht, deshalb der Testplan. Unsere Vermutung ist die Kombination aus Ansatz 1 und 3 (Taste `4`). |

**Vorher:** Browser auf http://127.0.0.1:5180, Vollbild (F11). Zu sehen ist die Seite „Vergleich und Testplan“.
Tasten: `v` alle Ansätze nebeneinander · `1` bis `4` ein Ansatz im Handy · `.` weiter · `,` zurück · `l` Look tauschen · `k` Konzeptseite · `h` Bedienelemente aus.
Beim Wechsel zwischen den Ansätzen beginnt das Gespräch jedes Mal neu im Moment der unsicheren Zahl. „Von vorn“ spielt den Ausschnitt ab der ersten Zeile.

## 1. Einstieg (10 s)

Martina Köhler leitet die Fertigung bei einem Zulieferer in Reutlingen. Jeden Dienstag spricht sie mit ihrem Kunden aus Eindhoven, auf Englisch. Ihr Handy liegt neben dem Laptop und zeigt deutsche Untertitel.

## 2. Problem (10 s)

Der Einkäufer sagt „fifty“. Im Untertitel steht „15“. Untertitel klingen immer gleich sicher, auch wenn sie raten. Martina sagt 15 Stück zu, gebraucht werden 50.

## 3. Demo (50 s)

1. **Taste `v`.** „Die Aufgabe war: Ansätze vergleichen. Hier ist derselbe Moment in drei Ansätzen und einer Kombination, alle laufen live.“
2. **Taste `1`, Markiert im Fluss.** „Die unsichere Zahl ist im Satz markiert.“ Auf die gelbe **15** tippen. „Das Blatt zeigt: so verstanden 15, könnte auch heißen 50, dazu der Grund.“ **Nachfragen** tippen. „Die Frage steht fertig auf Englisch da, ich muss sie nur vorlesen.“ Zwei Sekunden warten, bis „Bestätigt“ erscheint, dann **Zurück zum Untertitel**. „Im Untertitel steht jetzt 50 mit Häkchen.“
3. **Taste `2`, Zwei Spuren.** „Original und Übersetzung untereinander. Nichts ist versteckt, aber ich lese doppelt so viel.“
4. **Taste `3`, Wächter.** „Der Untertitel bleibt ruhig. Nur bei Zahlen und Entscheidungen meldet sich eine Karte. Unten steht mit, was vereinbart ist.“
5. **Taste `4`, Kombination.** „Aus den Bausteinen von 1 und 3 zusammengesetzt: Markierung am Wort, schmale Meldung, Liste.“ **Nachfragen** tippen. Nach etwa 13 Sekunden kommt die zweite Meldung („Bedeutung unsicher“), wieder **Nachfragen**. Am Ende steht unten: „50 Stück bis zum 14. sind bestätigt. Sie können zusagen.“
6. **Taste `.`** führt zurück zum Testplan. Nach unten rollen bis „So würden wir testen“. „Neun Personen, drei Gesprächsausschnitte mit eingebauten Übersetzungsfehlern. Wir messen, ob die falsche Zahl entdeckt wird und ob das Gespräch trotzdem verstanden wird. Eine falsche Stelle markieren wir absichtlich nicht. So sehen wir, ob die Anzeige sorglos macht.“

## 4. Entscheidung (10 s)

Wir zeigen keine Prozentwerte. „54 Prozent sicher“ hilft Martina nicht. „15 oder 50?“ sagt ihr genau, was sie klären muss. Und markiert wird nach dem, was ein Fehler kostet: Eine unsichere Zahl meldet sich, ein unsicheres Fachwort bleibt leise.

## 5. Erfahrung (10 s)

Drei Ansätze entstanden parallel in fünf Minuten. Die meiste Zeit ging danach ins Prüfen und Korrigieren. Von vier Fehlern hat die automatische Prüfung einen gefunden. Zwei sah man nur auf dem Bild, einen nur beim Lesen.

**Falls nur 30 Sekunden:** Schritt 1, Taste `v`, Schritt 5.

---

## Was wir über Vibe Design gelernt haben

**Zeitverteilung** (rund 36 Minuten, Uhrzeiten auf wenige Minuten genau):

| Phase | Dauer |
|---|---|
| Ideen und Rahmen (Person, Moment, gemeinsame Daten) | 9 min |
| Drei Ansätze parallel bauen | 5 min |
| Prüfen | 6 min |
| Korrigieren und kombinieren | 11 min |
| Pitch vorbereiten | 5 min |

Dazu kommen rund anderthalb Stunden Vorbereitung vor der Aufgabe (Template, Prüfschleife, Regeln, Vergleichsansicht). Ohne sie wären 36 Minuten nicht möglich gewesen.

**Was die KI gut konnte**

- Drei wirklich verschiedene Ansätze gleichzeitig bauen, jeder in zwei bis drei Minuten.
- Sich selbst prüfen: jeden Ansatz automatisch bis zum Erfolgsmoment durchklicken, Kontraste messen, Screenshots ansehen.
- Aus fertigen Bausteinen eine Kombination zusammensetzen, in wenigen Minuten und mit rund 100 Zeilen Code. Die Hälfte davon ist ein einziger neuer Baustein, der Rest ist Zusammenstecken.

**Wo menschliches Urteil nötig war**

- Welche Person, welcher Moment. Die KI hat vier Ideen vorgeschlagen und eine empfohlen. Entscheiden muss ein Mensch, der die Zielgruppe kennt.
- Ehrlichkeit der Worte. In der Liste stand „bestätigt“ auch bei Angaben, nach denen nie gefragt wurde. Jetzt steht dort „sicher verstanden“. Kein Prüfwerkzeug meldet so etwas.
- Was zu viel ist. In der Kombination weisen drei Stellen auf dieselbe offene Zahl hin. Ob das hilft oder stört, zeigt erst ein Test.

**Was schiefging**

- Eine Markierung war im Bild nicht zu sehen, obwohl sie als fertig gemeldet war.
- Eine lange markierte Stelle lief rechts aus dem Bildschirm. Typprüfung, Konsole und Kontrastprüfung waren alle ohne Befund.
- Die parallel gebauten Ansätze passten zunächst nur zu ihrem eigenen Look. Bernstein als Textfarbe wäre auf hellem Grund nicht lesbar gewesen.
- Die KI war schneller als das gemeinsame Verständnis. Der Prototyp stand, bevor der Mensch die Idee in eigenen Worten erklären konnte. Die Erklärung in einfachen Worten entstand erst auf Nachfrage, kurz vor der Ergebnisrunde.
- Ein Wunsch blieb liegen, weil die Aufgabe eintraf: Mehrsprachigkeit im Template.

**These für die Diskussion**

Bauen kostet fast nichts mehr, deshalb lohnt es sich, drei Ansätze zu bauen statt über einen zu streiten. Die Arbeit von UX-Designer:innen verschiebt sich an die beiden Enden: vorher die Frage scharf stellen (für wen, welcher Moment, was kostet ein Fehler) und nachher prüfen, ob das Gebaute stimmt. Dazwischen, beim Bauen, braucht es sie am wenigsten.

**Grenzen dieses Ergebnisses**

- Das Gespräch ist simuliert. Ob eine echte Spracherkennung brauchbare Sicherheitswerte je Wort liefert, ist offen.
- Mit Nutzer:innen wurde nichts getestet. Die Vermutungen im Vergleich sind Vermutungen.
- Die Barrierefreiheit ist automatisch geprüft (axe-core, ohne Befund), nicht mit einem Screenreader.
