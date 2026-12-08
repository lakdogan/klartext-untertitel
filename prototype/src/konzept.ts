import type { KonzeptData } from "@/proto/types"

/* Inhalt der Konzeptseite (#/konzept, Taste k). Wird in Phase 1 (Rahmung) befüllt und am Ende geschärft.
   Kurz und konkret schreiben — das ist der Sprechzettel für die Ergebnisrunde. Leere Felder werden ausgeblendet. */
export const konzept: KonzeptData = {
  /** Die Aufgabe in einem Satz, so wie sie gestellt wurde. */
  challenge:
    "Meeting Support: einen konkreten Moment in einem Meeting und eine Person wählen, unterschiedliche Ansätze vergleichen und überlegen, wie man sie testet.",
  /** Was geht heute schief — beobachtbar, nicht abstrakt. */
  problem:
    "Automatische Untertitel klingen immer gleich sicher, auch wenn sie raten. Aus „fifty“ wird „15“, niemand merkt es, und die Zusage im Gespräch ist falsch.",
  zielgruppe: {
    name: "Martina Köhler, 52, Fertigungsleiterin",
    kontext:
      "Echaz Präzisionsteile GmbH, Reutlingen, 85 Beschäftigte. Dienstags Abstimmung mit dem Kunden aus Eindhoven auf Englisch. Das Gespräch läuft auf dem Laptop, ihr Handy liegt daneben und zeigt die Untertitel.",
    ziele: ["Im Gespräch zusagen oder widersprechen, nicht erst danach", "Stückzahlen und Termine sicher verstehen", "Nachfragen können, ohne sich bloßzustellen"],
    huerden: ["Englisch reicht für Small Talk, nicht für Zahlen unter Zeitdruck", "Sie weiß nicht, welchen Stellen der Übersetzung sie trauen kann", "Die Nachfrage auf Englisch zu formulieren kostet Überwindung"],
  },
  /** "Wie können wir … , damit … ?" */
  hmw: "Wie können wir Martina zeigen, wo die Übersetzung unsicher ist, damit sie an den entscheidenden Stellen nachfragt statt zu raten?",
  /** Die Lösungsidee als eine starke Aussage (wird zur Überschrift der Konzeptseite). */
  loesung: "Untertitel, die sagen, wo sie unsicher sind, und die Nachfrage gleich mitliefern.",
  /** Schritte des Kernablaufs; screenId verlinkt auf den Screen. */
  flow: [
    { titel: "Mitlesen", text: "Die Untertitel laufen auf Deutsch mit. Der Einkäufer nennt eine Stückzahl." },
    { titel: "Unsicherheit erkennen", text: "Die Zahl ist als unsicher gekennzeichnet: „15“ oder „50“?" },
    { titel: "Ansehen", text: "Original, zweite Lesart und der Grund in einem Satz." },
    { titel: "Nachfragen", text: "Ein fertiger englischer Satz zum Vorlesen, mit deutscher Bedeutung." },
    { titel: "Bestätigt", text: "Die Antwort kommt, im Untertitel steht „50“ mit Häkchen. Martina kann zusagen." },
    { titel: "Vergleichen und testen", text: "Drei Ansätze und ihre Kombination nebeneinander, dazu der Versuch, der zwischen ihnen entscheidet.", screenId: "testplan" },
  ],
  /** 3–5 Entscheidungen mit Begründung aus Nutzersicht — keine Selbstverständlichkeiten. */
  entscheidungen: [
    {
      titel: "Begleit-App auf dem Handy statt Plug-in",
      warum: "Sie funktioniert mit jedem Meeting-Werkzeug und auch am Besprechungstisch. Ein Mittelständler ohne IT-Abteilung muss nichts einrichten.",
    },
    {
      titel: "Risiko vor Sicherheit",
      warum: "Ein unsicheres Fachwort mit gleicher Bedeutung ist harmlos, eine unsichere Zahl nicht. Die Anzeige unterscheidet danach, was ein Fehler kosten würde.",
    },
    {
      titel: "Worte und Zeichen statt Prozentwerte",
      warum: "„54 % sicher“ sagt Martina nichts. „15 oder 50?“ sagt ihr genau, was sie klären muss.",
    },
    {
      titel: "Die Nachfrage ist schon formuliert",
      warum: "Die Hürde ist nicht das Erkennen, sondern das Fragen auf Englisch. Der fertige Satz nimmt die Peinlichkeit heraus.",
    },
    {
      titel: "Drei Ansätze statt eines Favoriten",
      warum: "Ob Markieren, Offenlegen oder Melden besser schützt, entscheidet kein Geschmack. Deshalb stehen alle drei bereit für denselben Versuch.",
    },
  ],
  barrierefreiheit: [
    "Schrift Atkinson Hyperlegible: gestaltet, damit ähnliche Zeichen unterscheidbar bleiben.",
    "Unsicherheit nie nur über Farbe: immer zusätzlich Linie, Zeichen oder Wort.",
    "Englisches Original ist als Englisch ausgezeichnet, Screenreader lesen es richtig vor.",
    "Knöpfe mindestens 44 Pixel hoch, alles per Tastatur erreichbar, auch die markierten Stellen im Satz.",
    "Automatische Prüfung mit axe-core auf allen fünf Ansichten ohne Befund. Drei Kontrastbefunde wurden vorher behoben.",
    "Untertitel helfen auch schwerhörigen Teilnehmenden.",
  ],
  naechsteSchritte: [
    "Versuch mit fünf Personen und eingebauten Übersetzungsfehlern (siehe Testplan).",
    "Die Kombination aus Ansatz 1 und 3 ist gebaut. Offen ist, ob Markierung, Meldung und Liste zusammen zu viel sind.",
    "Prüfen, welche Spracherkennung Sicherheitswerte je Wort liefert.",
  ],
  /** Der Vibe-Design-Ablauf für den Erfahrungsaustausch: Phase, Dauer, was passiert ist. */
  prozess: [
    { phase: "Vorbereitung", dauer: "vorab", was: "Werkbank mit Template, Prüfschleife und Skills. Kurz vor Beginn ergänzt: Tablet-Rahmen, Vergleichsansicht, Look-Tausch." },
    { phase: "Ideen und Rahmen", dauer: "9 min", was: "Vier Ideen, Empfehlung, Brief mit Person und Moment, gemeinsame Gesprächsdaten für alle Ansätze." },
    { phase: "Drei Ansätze parallel", dauer: "5 min", was: "Drei Agenten bauen gleichzeitig je einen Ansatz im eigenen Ordner. Daneben entstehen Vergleich und Testplan." },
    { phase: "Prüfung", dauer: "6 min", was: "Automatisch bis zum Erfolgsmoment durchgeklickt, axe-core-Scan, Screenshots angesehen. Vier Befunde, nur einen davon meldete ein Werkzeug." },
    { phase: "Korrektur und Kombination", dauer: "11 min", was: "Befunde behoben. Kombination aus Bausteinen von Ansatz 1 und 3 zusammengesetzt." },
    { phase: "Pitch", dauer: "5 min", was: "Sprechzettel, Konzeptseite, Ein-Datei-Version." },
  ],
}
