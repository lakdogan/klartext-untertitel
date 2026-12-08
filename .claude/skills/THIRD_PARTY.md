# Herkunft der Skills

Stand der Quellen: 07.12.2026. Jede übernommene Datei wurde vollständig gelesen; die shadcn-Regeldateien wurden zusätzlich auf Befehle und fremde Adressen durchsucht. Aus fremden Quellen stammen keine Skripte, die der Agent ausführt. Der einzige fremde Programmcode sind die shadcn-Komponenten und ihr Stylesheet (siehe unten).

## Übernommen

| Skill | Quelle | Stand | Lizenz | Änderung |
|---|---|---|---|---|
| `frontend-design` | github.com/anthropics/skills → `skills/frontend-design` | c82f95b | Apache-2.0 (`frontend-design/LICENSE.txt`) | unverändert |
| `shadcn` → `rules/*.md`, `customization.md` | github.com/shadcn-ui/ui → `skills/shadcn` | e4734c7 | MIT (`shadcn/LICENSE.md`) | unverändert |
| `shadcn` → `SKILL.md` | wie oben | e4734c7 | MIT | gekürzt und übersetzt, Projektkontext fest eingetragen, CLI-Aufrufe und automatische Befehlsausführung entfernt |
| `critique/reference/web-interface-guidelines.md` | github.com/vercel-labs/web-interface-guidelines → `command.md` | 434b7f9 | MIT (`…/web-interface-guidelines.LICENSE`) | unverändert |
| `accessibility-review` | github.com/anthropics/knowledge-work-plugins → `design/skills/accessibility-review` | 93a4bd1 | Apache-2.0 (`accessibility-review/LICENSE`) | übersetzt, an `pnpm shot --a11y` angebunden, WCAG 2.2 und BFSG ergänzt, Connector-Abschnitte entfernt |
| `ux-copy` | github.com/anthropics/knowledge-work-plugins → `design/skills/ux-copy` | 93a4bd1 | Apache-2.0 (`ux-copy/LICENSE`) | übersetzt, Regeln für deutsche Oberflächen ergänzt, Connector-Abschnitte entfernt |
| `accessibility` → `SKILL.md` | github.com/addyosmani/web-quality-skills → `skills/accessibility` | afa8da9 | MIT (`accessibility/LICENSE`) | Beschreibung und Einleitung auf Deutsch und auf dieses Projekt bezogen. Entfernt: Ablauf für ein Lighthouse-Audit über Chrome DevTools MCP, Befehle zur globalen Installation von Prüfwerkzeugen (ersetzt durch `pnpm shot --a11y`), Verweis auf einen nicht übernommenen Skill. Übriger Text unverändert (Englisch). Übernommen am 07.12.2026 während des Hackathons auf Wunsch des Nutzers |
| `accessibility` → `references/A11Y-PATTERNS.md`, `references/WCAG.md` | wie oben | afa8da9 | MIT | unverändert |

Die 61 Komponenten in `prototype/src/components/ui/` stammen aus `shadcn-ui/ui` → `apps/v4/registry/new-york-v4/ui` (Stand e4734c7, MIT). Geändert wurden nur Importpfade; `sonner.tsx` nutzt den Theme-Hook des Templates statt `next-themes`.

`prototype/src/shadcn-tailwind.css` stammt aus `shadcn-ui/ui` → `packages/shadcn/src/tailwind.css` (Stand e4734c7, MIT), unverändert bis auf einen Herkunftskommentar am Dateianfang. Die Datei liefert die Varianten (`data-open:`, `data-closed:`, `data-checked:` …) und Utilities (`shimmer`, `scroll-fade-*`, `no-scrollbar`), die diese Komponenten voraussetzen.

## Selbst geschrieben für diesen Hackathon

`challenge`, `variants`, `critique`, `pitch`, der Subagent `ux-critic`, `harness/ux-toolkit.md`. Der Varianten-Umschalter ist angeregt durch den Skill `prototype` von Emil Kowalski (github.com/emilkowalski/skill, MIT), der Aufbau der Kritik durch `design-review` aus github.com/julianoczkowski/designer-skills (Apache-2.0) und `design-critique` aus `anthropics/knowledge-work-plugins`. Es wurde kein Text daraus übernommen.

## Gesichtet und bewusst nicht übernommen

| Repository | Grund |
|---|---|
| pbakaus/impeccable | sehr umfangreich (über 50 Referenzdateien, eigene Programme, Browser-Skripte, Einrichtungsschritte). Für 60 Minuten zu schwer, und fremde Programme werden hier nicht ausgeführt. Für längere Projekte eine gute Wahl. |
| nextlevelbuilder/ui-ux-pro-max-skill | Datenbank mit Stilen und Paletten per Python-Suche. Führt eher zu Branchen-Standardoptik, widerspricht dem Ansatz von `frontend-design`. |
| Leonxlnx/taste-skill | überschneidet sich mit `frontend-design` und setzt teils andere Regeln, zwei Geschmacks-Skills würden sich widersprechen. |
| emilkowalski/skill | hochwertig, aber auf Animation und Feinschliff ausgerichtet (21 Skills). Nur die Idee des Varianten-Umschalters aufgegriffen. |
| julianoczkowski/designer-skills | guter Designprozess, aber auf Rückfragen-Runden und mehrere Sitzungen ausgelegt. |
| wondelai/skills | Buch-Zusammenfassungen (Refactoring UI, Design Sprint, UX-Heuristiken), je 15–20 KB. Das Nötige steht verdichtet in `harness/ux-toolkit.md`. |
| vercel-labs/agent-skills | `web-design-guidelines` lädt die Regeln zur Laufzeit aus dem Netz; hier liegt der Regeltext lokal. React-Performance-Regeln sind für einen Prototyp nicht entscheidend. |
| addyosmani/web-quality-skills (übrige Skills) | Performance, SEO, Core Web Vitals: für einen Prototyp nicht relevant. Der Skill `accessibility` daraus wurde nachträglich übernommen, siehe oben: `accessibility-review` beschreibt das Prüfen, `accessibility` liefert die Muster zum Bauen. |
| ibelick/ui-skills, mattpocock/skills, anthropics/claude-plugins-official | keine passenden oder nur doppelte Inhalte für diese Aufgabe. |
