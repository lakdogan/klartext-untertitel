# UX-Toolkit für 60 Minuten

Nachschlagewerk für die Skills `challenge`, `critique` und `pitch`. Nur den Abschnitt lesen, der gerade gebraucht wird.

## 1. Aufgabentypen: was wird gebaut?

| Die Aufgabe klingt nach … | Gebaut wird | Schlüssel-Screen |
|---|---|---|
| „App für …“, „Tool, mit dem …“ | Kernablauf als Handy- oder Desktop-Prototyp | der Moment, in dem die Person ihr Ziel erreicht |
| „Website / Landingpage für …“ | eine Seite mit echtem Inhalt plus der wichtigste Folgeschritt (Anfrage, Buchung) | der erste Bildschirm ohne Scrollen |
| „Dashboard / Übersicht für …“ | eine Ansicht, die eine konkrete Entscheidung ermöglicht, plus Detail | die Übersicht mit der einen Frage, die sie beantwortet |
| „Verbessere / redesigne …“ | Vorher-Problem benennen, Nachher bauen | die Stelle, an der es heute scheitert |
| „Onboarding / Einstieg für …“ | drei bis vier Schritte bis zum ersten Erfolg | der erste Erfolgsmoment |
| „Assistent / Chat / KI-Funktion für …“ | Gespräch mit vorbereiteten Antworten und der Folgehandlung in der Oberfläche | die Antwort, die etwas auslöst |
| „Service / Prozess / Konzept für …“ | der Berührungspunkt, an dem die Person den Service erlebt (Buchung, Status, Rückmeldung) | der Status- oder Bestätigungs-Screen |
| „Sprachsteuerung / Gerät / Terminal / Kiosk“ | simulierte Oberfläche in passender Größe mit großen Zielen | die Hauptinteraktion |
| „Barrierefrei / inklusiv / für ältere Menschen“ | derselbe Ablauf, mit sichtbar anderen Entscheidungen (Größe, Sprache, Tempo, Fehlerverzeihen) | der Screen, an dem andere Produkte scheitern |
| völlig offen, „eigene Idee“ | ein Problem aus dem Alltag eines kleinen Unternehmens, siehe Abschnitt 10 | — |

Wenn die Aufgabe mehrere Dinge verlangt: eines ganz lösen, die anderen auf der Konzeptseite als nächste Schritte nennen.

## 2. Rahmen in fünf Minuten

- **Person:** ein Mensch mit Namen, Rolle und Lage. „Meryem, 46, leitet einen Malerbetrieb mit acht Leuten, sitzt abends am Küchentisch über den Angeboten.“ Aus der Lage folgen Gerät, Ton und Umfang.
- **Aufgabe der Person (Job to be done):** „Wenn [Situation], möchte ich [Motivation], damit [Ergebnis].“
- **Leitfrage:** „Wie können wir [Person] helfen, [Ziel] zu erreichen, obwohl [Hürde]?“ Eng genug, dass eine Lösung erkennbar ist. Weit genug, dass mehr als eine möglich ist.
- **Erfolg:** zwei bis drei Dinge, die man im Prototyp sehen kann. „Sieht in unter zehn Sekunden, welche Angebote heute raus müssen.“
- **Erfolgsmoment:** der eine Augenblick, in dem die Person merkt, dass es geklappt hat. Auf ihn läuft die Demo zu.

## 3. Kernablauf finden und kürzen

Auslöser → Orientierung → Handlung → Bestätigung. Drei bis fünf Screens.

Kürzen mit drei Fragen: Kann die Demo ohne diesen Screen den Erfolgsmoment zeigen? Dann weg. Ist es Verwaltung (Anmeldung, Einstellungen, Profil)? Dann weg, die Person ist schon angemeldet. Ist es ein zweiter Weg zum selben Ziel? Dann weg.

Anmeldung, Registrierung und Einstellungen werden nur gebaut, wenn die Aufgabe genau davon handelt.

## 4. Muster nach Aufgabe

**Liste und Detail.** Liste zeigt pro Eintrag nur, was zur Auswahl nötig ist. Status mit Wort und Farbe. Detail beginnt mit dem Wichtigsten und der Hauptaktion. Rückweg behält Position und Filter.

**Suche und Auswahl.** Sinnvolle Vorauswahl statt leerer Suche. Filter als sichtbare Chips, Anzahl der Treffer nennen. Kein Treffer: sagen warum und eine Lockerung anbieten.

**Buchung und Termin.** Verfügbarkeit zuerst zeigen, nicht nach Daten fragen und dann absagen. Ein Schritt pro Entscheidung, Zusammenfassung vor dem Abschluss, Bestätigung mit allen Angaben und dem nächsten Schritt (Kalender, Anfahrt).

**Formular und Antrag.** Nur fragen, was gebraucht wird. Ein Thema pro Abschnitt, Fortschritt sichtbar. Prüfung beim Verlassen des Feldes, Meldung am Feld. Eingaben bleiben beim Zurückgehen erhalten. Sinnvolle Vorbelegung.

**Dashboard.** Eine Frage pro Ansicht. Erst die Aussage („3 Aufträge brauchen dich heute“), dann die Zahl, dann das Diagramm. Jede Kennzahl führt zu einer Handlung. Vergleich gibt Bedeutung (zum Vormonat, zum Ziel). Diagramme mit dem Skill `dataviz`.

**Onboarding.** Erst Nutzen zeigen, dann Angaben verlangen. Höchstens drei Schritte, überspringbar, endet in einer echten ersten Handlung, nicht in einer Tour.

**Assistent und Chat.** Vorschläge statt leerem Eingabefeld. Antworten führen zu Handlungen in der Oberfläche (Knopf, Karte), nicht nur zu Text. Zeigen, was der Assistent weiß und woher. Korrektur und Abbruch jederzeit. Im Prototyp: zwei bis drei vorbereitete Gesprächsverläufe mit kurzer Verzögerung.

**Bezahlen und Abschluss.** Gesamtsumme immer sichtbar, keine Überraschungen am Ende, Vertrauenssignale am Knopf, Bestätigung mit Beleg.

**Status und Verfolgung.** Wo stehe ich, was passiert als Nächstes, wann, was kann ich tun. Zeitachse mit dem aktuellen Schritt hervorgehoben.

**Benachrichtigung und Aufgaben.** Nach Dringlichkeit ordnen, nicht nach Zeit. Jede Meldung hat eine Handlung. Erledigtes verschwindet sichtbar.

## 5. Zustände, die der Kernablauf braucht

Leer (erste Nutzung) · lädt · teilweise gefüllt · ideal · Fehler bei Eingabe · Fehler des Systems · Erfolg · deaktiviert mit Grund. Für die Demo zählen: ideal, ein Eingabefehler, der Erfolg. Leer nur, wenn der Ablauf dort beginnt.

## 6. Zehn Heuristiken (Nielsen), je eine Prüffrage

1. **Systemstatus:** Weiß die Person jederzeit, was gerade passiert und wo sie ist?
2. **Sprache der Nutzer:innen:** Stehen dort ihre Wörter oder die des Systems?
3. **Kontrolle und Freiheit:** Gibt es überall Zurück, Abbrechen, Rückgängig?
4. **Konsistenz:** Sieht Gleiches gleich aus und heißt gleich?
5. **Fehler vermeiden:** Verhindert die Gestaltung den Fehler, bevor eine Meldung nötig wird?
6. **Erkennen statt erinnern:** Muss sich die Person etwas von einem Screen zum nächsten merken?
7. **Flexibilität:** Gibt es einen kurzen Weg für Geübte?
8. **Reduktion:** Was auf dem Screen dient nicht dem aktuellen Schritt?
9. **Fehler beheben helfen:** Sagt die Meldung Ursache und Ausweg in Klartext?
10. **Hilfe:** Steht die Erklärung dort, wo die Frage entsteht?

## 7. Gesetze, die Entscheidungen begründen (für `note` und Konzeptseite)

- **Fitts:** große, nahe Ziele sind schneller. Hauptaktion groß und im Daumenbereich.
- **Hick:** mehr Auswahl kostet Zeit. Optionen gruppieren, eine empfehlen.
- **Jakob:** Menschen erwarten, dass es wie andere Produkte funktioniert. Bekannte Muster für Standardaufgaben.
- **Miller:** in Gruppen von wenigen Elementen gliedern.
- **Tesler:** Komplexität verschwindet nicht, jemand trägt sie. Das System soll sie tragen, nicht die Person.
- **Doherty:** Rückmeldung unter 400 ms hält den Fluss. Sonst Zwischenstand zeigen.
- **Peak-End:** erinnert werden Höhepunkt und Ende. Der Erfolgsmoment verdient Gestaltung.
- **Zeigarnik und Zielgradient:** Angefangenes will beendet werden. Fortschritt zeigen.
- **Von Restorff:** das Abweichende fällt auf. Genau eine Sache hervorheben.
- **Gestalt (Nähe, Ähnlichkeit, gemeinsame Region):** Abstand gliedert stärker als Linien.

## 8. Barrierefreiheit in Kürze

Kontrast 4,5:1 (Text), 3:1 (große Schrift, Bedienelemente) · Fokus sichtbar · Tastatur reicht · Ziele 44 px · Labels an Feldern · nie nur Farbe · Überschriften in Reihenfolge · Text bis 200 % vergrößerbar · verständliche Sprache · Bewegung abschaltbar. Rechtlicher Rahmen in Deutschland: BFSG seit 28.06.2025, technische Grundlage EN 301 549 und WCAG. Details im Skill `accessibility-review`.

Für ältere oder ungeübte Zielgruppen zusätzlich: 18 px Fließtext, ein Schritt pro Screen, Beschriftung zusätzlich zum Icon, großzügige Abstände, Fehler verzeihen (Rückgängig), keine Zeitlimits, keine Gesten ohne sichtbare Alternative.

## 9. Deutsche Texte

Siehe Skill `ux-copy`: Anrede festlegen, Satzschreibung, Knöpfe mit Verb und Gegenstand, Formate über `fmt`.

## 10. Kontext Mittelstand (Veranstalter: Mittelstand-Digital Zentrum Fokus Mensch)

Das Netzwerk unterstützt kleine und mittlere Unternehmen bei der Digitalisierung, mit dem Menschen im Mittelpunkt. Die Veranstaltung ist dem Thema „Nachhaltige Transformation“ zugeordnet. Wahrscheinliche Felder für Aufgaben und gute Quellen für plausible Inhalte:

- **Handwerk:** Angebot, Auftrag, Baustellen-Doku mit Fotos, Zeiterfassung, Materialbestellung, Terminabstimmung mit Kundschaft.
- **Handel und Gastronomie:** Bestellung, Reservierung, Lagerbestand, Kundenbindung, Schichtplan.
- **Produktion:** Maschinenstatus, Wartung, Qualitätsprüfung, Schichtübergabe, Einarbeitung an der Maschine.
- **Dienstleistung und Büro:** Terminbuchung, Anfrage, Rechnung, Wissensweitergabe, Einarbeitung neuer Kolleg:innen.
- **Menschzentriert:** Akzeptanz neuer Software, altersgemischte Teams, Fachkräftemangel, Mehrsprachigkeit, Arbeiten mit Handschuhen oder im Stehen, wenig Zeit für Schulung.
- **Nachhaltigkeit:** Energieverbrauch sichtbar machen, Material sparen, Reparatur statt Ersatz, Berichtspflichten vereinfachen.

Typische Rahmenbedingungen: kleines Budget, keine IT-Abteilung, Geräte gemischt, Nutzung nebenbei im Arbeitsalltag. Lösungen überzeugen, wenn sie in zwei Minuten verstanden sind und ohne Schulung funktionieren.

## 11. Fragen für den Erfahrungsaustausch

- Wie viel der Zeit ging in Rahmen, Auswahl und Kritik, wie viel ins Erzeugen?
- Welche Entscheidungen hat die KI vorgeschlagen, welche musste ein Mensch treffen oder korrigieren?
- Was war der Wert von Varianten: mehr Auswahl oder besseres Verständnis des Problems?
- Wo war das Ergebnis generisch, und was hat es eigenständig gemacht?
- Was ersetzt der Ablauf nicht: Gespräche mit echten Nutzer:innen, Tests, Verantwortung für die Entscheidung.
- Was ändert sich an der Rolle: weniger Pixel schieben, mehr rahmen, auswählen, begründen, prüfen.
