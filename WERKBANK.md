# UX Vibe Design Hackathon — Werkbank

Vorbereitet für den **UX-Design Hackathon „Vibe Design gemeinsam ausprobieren“** am Montag, 07.12.2026, 15:30–17:00 Uhr (online, MS Teams). 60 Minuten Hackathon, danach 20 Minuten Ergebnisrunde.

## So startest du, wenn die Aufgabe da ist

1. Diesen Ordner in VS Code offen haben, Claude Code starten (eine neue Unterhaltung reicht, alles Nötige wird automatisch geladen).
2. Die Aufgabe hineingeben: Text einfügen, Skizze oder Foto anhängen, oder Dateien in `challenge/assets/` legen. Dazu ein Satz wie **„Hier ist die Challenge, wir haben 60 Minuten.“**
3. Browser öffnen: **http://127.0.0.1:5180** (Claude startet den Server, falls er nicht läuft).
4. Zuschauen, Einspruch erheben, auswählen. Nach etwa zehn Minuten ist der erste Screen zu sehen.

## Was du sagen kannst

| Du sagst | Es passiert |
|---|---|
| „Hier ist die Challenge …“ oder `/challenge` | Rahmung in fünf Minuten, dann wird gebaut |
| „Zeig mir drei Richtungen“ oder `/variants` | beliebig viele verschiedene Designs, parallel gebaut und nebeneinander vergleichbar (Taste `v`) |
| „Bau eine Kombination aus 1 und 3“ | eine neue Variante aus den Bausteinen mehrerer Richtungen |
| „Kritik“ oder `/critique` | Screenshots, Barrierefreiheits-Check, wichtigste Schwächen werden behoben |
| „Pitch vorbereiten“ oder `/pitch` | Konzeptseite, Sprechzettel, teilbare HTML-Datei |
| „Bau es für das Tablet“ (oder Handy, Desktop) | das Gerät wird festgelegt: Handy-Rahmen, Tablet-Rahmen quer oder volle Fläche |
| „Mach X größer / anders / weg“ | direkte Änderung |

## Tasten im Prototyp

| Taste | Wirkung |
|---|---|
| `.` und `,` | nächster und vorheriger Screen, danach die Varianten |
| `n` | Navigator mit allen Screens und Design-Notizen |
| `d` | Gerät wechseln: Handy, Tablet (quer), Desktop |
| `t` | Hell oder Dunkel |
| `k` | Konzeptseite mit Problem, Person, Entscheidungen, Prozess |
| `h` | Bedienelemente ausblenden |
| `v` | alle Design-Varianten nebeneinander, live bedienbar |
| `1`–`9` | eine Design-Variante im Geräte-Rahmen öffnen |
| `l` | das Layout der aktuellen Variante im Look einer anderen zeigen |

## Für die Ergebnisrunde

- Bildschirm teilen, Browser im Vollbild (F11). Die Tasten für die Demo vom 07.12.2026 stehen Schritt für Schritt im Sprechzettel.
- Sprechzettel mit der Idee in einfachen Worten und Antworten auf wahrscheinliche Rückfragen: `deliverables/PITCH.md`
- Teilbare Datei für den Teams-Chat: `deliverables/prototype/index.html` (läuft per Doppelklick, ohne Server)
- Stoff für den Erfahrungsaustausch: `deliverables/PROCESS-LOG.md`

## Aufbau

| Ordner | Inhalt |
|---|---|
| `CLAUDE.md` | Arbeitsanweisung für Claude: Zeitplan, Regeln, Konventionen |
| `.claude/skills/` | Abläufe und Fachwissen: `challenge`, `variants`, `critique`, `pitch`, `frontend-design`, `shadcn`, `accessibility`, `accessibility-review`, `ux-copy` |
| `.claude/agents/` | `ux-critic`: unabhängiger zweiter Blick |
| `challenge/` | die Aufgabe: `BRIEF.md` und `assets/` |
| `prototype/` | das fertig installierte Template (Vite, React, Tailwind, shadcn/ui) |
| `harness/` | Schriftkatalog und UX-Toolkit |
| `deliverables/` | Screenshots, Sprechzettel, Protokoll, teilbare Datei |

## Falls der Server nicht läuft

```
cd prototype
pnpm dev
```

## Stand nach dem Hackathon (07.12.2026, 16:45 Uhr)

**Ergebnis der Aufgabe „Meeting Support“: Klartext.** Live-Untertitel für ein englisches Kundengespräch, die zeigen, wo die Übersetzung unsicher ist, und die Nachfrage fertig mitliefern.

- **Im Prototyp:** Die Startseite zeigt Vergleich und Testplan. Taste `v` zeigt drei Ansätze und eine Kombination nebeneinander, `1` bis `4` öffnen sie einzeln.
- **Dateien:** Rahmung in `challenge/BRIEF.md`, Sprechzettel in `deliverables/PITCH.md`, Protokoll in `deliverables/PROCESS-LOG.md`, teilbare Datei `deliverables/prototype/index.html` (1,5 MB).
- **Geprüft:** Typprüfung ohne Fehler. axe-core auf allen fünf Ansichten ohne Befund. Alle vier Ansätze automatisch bis zum Erfolgsmoment durchgeklickt. Demo-Pfad mit den Tasten aus dem Sprechzettel durchgespielt. Ein-Datei-Version geöffnet und geklickt.
- **Nicht geprüft:** nichts mit Nutzer:innen, kein Screenreader. Das Gespräch ist simuliert.

**An der Werkbank kurz vor und während der Aufgabe ergänzt**

- Tablet-Rahmen (quer) neben Handy und Desktop.
- Varianten in eigenen Ordnern, automatisch gefunden, beliebig viele. Vergleichsansicht `#/varianten`, Look-Tausch, Kombination aus Bausteinen mehrerer Varianten. Beschrieben im Skill `variants`.
- Skill `accessibility` (Muster zum barrierefreien Bauen) aus `addyosmani/web-quality-skills` übernommen und angepasst.
- Das Screenshot-Werkzeug nimmt jetzt auch die Vergleichsansicht auf (`pnpm shot /varianten --desktop --name varianten`).

**Offen**

- Mehrsprachigkeit im Template (Sprachumschalter, Texte je Sprache) ist gewünscht, aber nicht gebaut.
- Die Aussagen unter „Stand der Vorbereitung“ beschreiben den Zustand vor der Aufgabe. Der Prototyp enthält inzwischen Klartext statt der Platzhalter.

## Stand der Vorbereitung (07.12.2026, etwa 15:00 Uhr)

### Skills von GitHub

16 Repositories gesichtet, wenig übernommen:

| Skill | Quelle | Wofür |
|---|---|---|
| `frontend-design` | [anthropics/skills](https://github.com/anthropics/skills) | eigenständige Richtung statt KI-Standardoptik |
| `shadcn` (Regeln) | [shadcn-ui/ui](https://github.com/shadcn-ui/ui) | korrekter Einsatz der Komponenten |
| Web Interface Guidelines | [vercel-labs/web-interface-guidelines](https://github.com/vercel-labs/web-interface-guidelines) | Prüfliste in der Kritik |
| `accessibility-review`, `ux-copy` | [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) | Barrierefreiheit prüfen, deutsche UI-Texte |
| `accessibility` (während des Hackathons ergänzt) | [addyosmani/web-quality-skills](https://github.com/addyosmani/web-quality-skills) | Muster zum barrierefreien Bauen nach WCAG 2.2 |

- **Selbst geschrieben:** `challenge`, `variants`, `critique`, `pitch` und der Subagent `ux-critic`.
- **Nicht übernommen:** unter anderem impeccable, ui-ux-pro-max und taste-skill. Sie sind für 60 Minuten zu schwer, bringen fremde Programme mit oder widersprechen `frontend-design`.
- **Begründung je Repository, Stände und Lizenzen:** [.claude/skills/THIRD_PARTY.md](.claude/skills/THIRD_PARTY.md)

### Geprüft

- Typecheck und Build laufen ohne Fehler.
- Screenshots der Platzhalter-Screens und der Theme-Probe (`#/_kit`): keine Konsolenfehler, keine axe-Befunde.
- Der Single-File-Build (1,35 MB) öffnet fehlerfrei direkt von der Platte.
- Vor der letzten Ergänzung des Stylesheets getestet und danach nicht wiederholt: Dunkelmodus, Varianten-Umschalter, Konzeptseite, Schriftwechsel, Desktop-Modus.

### Hinweise

- **shadcn-CLI:** `pnpm dlx shadcn init` wurde von der Berechtigungsprüfung von Claude Code abgelehnt. Das Template ist deshalb von Hand angelegt, die Komponenten-Quelltexte sind aus dem geklonten shadcn-Repository kopiert. Die CLI wird im Projekt nirgends gebraucht.
- **Kein Git:** Es gibt kein Repository und keine Commits. Gesichert wird mit `pnpm snap` (Kopie von `src/` nach `deliverables/snapshots/`).
- **Keine Befehlsfreigaben:** Für Claude sind keine Freigaben voreingestellt. Falls Rückfragen bremsen, hilft `/fewer-permission-prompts`.
- **Platzhalter:** Der Prototyp zeigt bis zur Aufgabe zwei Beispiel-Screens in einem neutralen Theme. Beides wird beim Start ersetzt.

### Quellen

- [Veranstaltungsseite des Mittelstand-Digital Zentrums Fokus Mensch](https://www.digitalzentrum-fokus-mensch.de/kos/WNetz?art=Appointment.show&id=2239)
- [Snyk: Top Claude Skills for UI/UX Engineers](https://snyk.io/articles/top-claude-skills-ui-ux-engineers)
- [Builder.io: Claude Skills for Designers](https://builder.io/blog/claude-skills-for-designers)
- [Composio: Top Design Skills](https://composio.dev/blog/top-design-skills)
- [dev.to: 7 Claude Code Design Skills That Follow a Real Design Process](https://dev.to/aiforwork/7-claude-code-design-skills-that-follow-a-real-design-process-4f63)
