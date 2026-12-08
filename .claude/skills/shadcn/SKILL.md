---
name: shadcn
description: Regeln für den richtigen Einsatz der shadcn/ui-Komponenten im Prototyp — Formulare, Overlays, Karten, Listen, Chat-Oberflächen, Icons, Styling mit Tokens. Verwenden beim Bauen oder Korrigieren von Screens in prototype/src, sobald eine Komponente aus src/components/ui benutzt wird, besonders bei Formularen, Dialogen, Chat- und Assistenten-Oberflächen.
user-invocable: false
---

# shadcn/ui im Prototyp

Angepasste Fassung des offiziellen Skills aus `shadcn-ui/ui` (MIT, siehe `LICENSE.md`). Geändert: Projektkontext fest eingetragen, CLI-Schritte entfernt. Die Dateien unter `rules/` und `customization.md` sind unverändert.

## Projektkontext (fest, keine CLI nötig)

| Feld | Wert |
|---|---|
| Framework | Vite + React 19, keine Server Components, `"use client"` ist bedeutungslos |
| Basis | `radix` → eigene Trigger mit `asChild` (nicht `render`) |
| Stil | `new-york` (v4), Tailwind 4 mit `@theme inline` |
| Tokens | `prototype/src/theme.css` (Werte) und `prototype/src/index.css` (Zuordnung) |
| Alias | `@/components/ui/<name>`, `@/lib/utils` (`cn`, `fmt`), `@/hooks/use-mobile` |
| Icons | `lucide-react` v1 |
| Toast | `toast()` aus `sonner`, `<Toaster />` ist bereits eingebunden |
| Vorhanden | alle 61 Komponenten in `prototype/src/components/ui/` |

**Die CLI (`shadcn add`, `docs`, `info`) wird nicht benutzt.** Alle Komponenten liegen als Quelltext vor. Vor der ersten Verwendung einer Komponente ihre Datei lesen: Exporte, Varianten und Props stehen dort und sind neuer als dein Trainingswissen.

Nicht vorhanden: `Trace` und `CodeBlock`, die in `rules/chat.md` vorkommen. Ersatz: Aktivität des Assistenten mit `Collapsible` und `Item`, Code mit `<pre>`.

Vorhanden sind die Utilities `shimmer`, `scroll-fade-*` und `no-scrollbar` sowie die Varianten `data-open:`, `data-closed:`, `data-checked:`, `data-active:`, `data-selected:` und `data-disabled:`. Sie stehen in `prototype/src/shadcn-tailwind.css` (unverändert aus dem shadcn-Repository, nicht bearbeiten) und treffen sowohl Radix (`data-state="open"`) als auch Base UI (`data-open`). Wartezustand des Assistenten: Text mit der Klasse `shimmer`, alternativ „denkt nach“ mit `Spinner` und Text.

Für `ToggleGroup`, `Select`, `Slider`, `Accordion` gilt die Radix-Schreibweise, siehe `rules/base-vs-radix.md`.

## Grundsätze

1. Vorhandene Komponente vor eigenem Markup. Einstellungen = Tabs + Card + Formularfelder. Dashboard = Sidebar + Card + Chart + Table.
2. Eingebaute Varianten vor eigenen Klassen (`variant="outline"`, `size="sm"`).
3. Semantische Farben (`bg-primary`, `text-muted-foreground`), nie Palettenwerte.
4. Der Look entsteht in `theme.css` und, wenn nötig, in den `cva`-Varianten der Komponente (siehe `customization.md`), nicht durch Überschreiben per `className` an jeder Verwendungsstelle.

## Kritische Regeln

**Styling** → `rules/styling.md`
- `className` für Layout, nicht für Farbe oder Typografie der Komponente.
- `gap-*` in `flex`/`grid` statt `space-x-*`/`space-y-*`.
- `size-*`, wenn Breite und Höhe gleich sind. `truncate` als Kurzform.
- Keine `dark:`-Farbüberschreibungen von Hand, kein eigener `z-index` an Overlays.
- `cn()` für bedingte Klassen.

**Formulare** → `rules/forms.md`
- Aufbau mit `FieldGroup` + `Field` + `FieldLabel`, Gruppen mit `FieldSet` + `FieldLegend`.
- `InputGroup` nur mit `InputGroupInput`/`InputGroupTextarea`, Knöpfe im Feld über `InputGroupAddon`.
- Zwei bis sieben Optionen: `ToggleGroup`, nicht Knöpfe mit eigenem Aktiv-Zustand.
- Validierung: `data-invalid` am `Field`, `aria-invalid` am Feld, Meldung in `FieldDescription` oder `FieldError`.

**Aufbau** → `rules/composition.md`
- Items immer in ihrer Gruppe (`SelectItem` in `SelectGroup`, `DropdownMenuItem` in `DropdownMenuGroup`, `CommandItem` in `CommandGroup`).
- `Dialog`, `Sheet`, `Drawer` brauchen immer einen Titel (`DialogTitle` …), notfalls `className="sr-only"`.
- `Card` vollständig aufbauen: `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`.
- `Button` hat kein `isLoading`: `Spinner` + `disabled` zusammensetzen.
- `TabsTrigger` in `TabsList`. `Avatar` immer mit `AvatarFallback`.
- Hinweise mit `Alert`, leere Zustände mit `Empty`, Trenner mit `Separator`, Ladeplatzhalter mit `Skeleton`, Marken mit `Badge`.

**Icons** → `rules/icons.md`
- Icons in `Button` mit `data-icon="inline-start"` oder `"inline-end"`, ohne Größenklassen.

**Chat und Assistent** → `rules/chat.md`
- Verlauf mit `MessageScroller`, Zeilen mit `Message`, Flächen mit `Bubble`, Anhänge mit `Attachment`, Systemhinweise und Trenner mit `Marker`. Kein selbst gebauter Scroll-Container.

## Welche Komponente wofür

| Bedarf | Komponente |
|---|---|
| Aktion | `Button` mit passender Variante |
| Eingabe | `Input`, `Textarea`, `Select`, `Combobox`, `NativeSelect`, `Switch`, `Checkbox`, `RadioGroup`, `Slider`, `InputOTP`, `Calendar` |
| Auswahl aus 2–5 | `ToggleGroup` |
| Daten zeigen | `Table`, `Card`, `Item`, `Badge`, `Avatar`, `Chart`, `Progress` |
| Navigation | `Tabs`, `Sidebar`, `Breadcrumb`, `NavigationMenu`, `Pagination` |
| Overlay | `Dialog` (modal), `Sheet` (Seitenleiste), `Drawer` (von unten, Handy), `AlertDialog` (Bestätigung), `Popover`, `Tooltip`, `HoverCard` |
| Rückmeldung | `toast` (sonner), `Alert`, `Progress`, `Skeleton`, `Spinner` |
| Befehlssuche | `Command` in `Dialog` |
| Leerer Zustand | `Empty` |
| Menü | `DropdownMenu`, `ContextMenu`, `Menubar` |
| Gespräch | `MessageScroller`, `Message`, `Bubble`, `Attachment`, `Marker` |

Auf dem Handy: Bestätigungen und Auswahlen als `Drawer`, nicht als zentrierter `Dialog`. Hauptaktion unten im Fuß von `MobileScreen`, 48 px hoch.

## Im Template geprüft (07.12.2026)

`prototype/src/proto/KitCheck.tsx` (Route `#/_kit`) verwendet Field, InputGroup, Select, ToggleGroup, Checkbox, Switch, Card, Progress, Item, Alert, Tabs, Table, Chart, Empty, Skeleton, Marker, Message, Bubble, Dialog und Badge fehlerfrei und ohne axe-Befunde. Die Datei ist die schnellste Vorlage für korrekte Verwendung. Dabei aufgefallen:

- `Item` innerhalb von `ItemGroup` braucht `role="listitem"`, sonst meldet axe einen kritischen Fehler.
- `Slider`: der Griff braucht einen zugänglichen Namen; `aria-label` an der Wurzel reicht nicht.
- Statusfarben als `Badge`: `className="bg-success text-success-foreground"` (ebenso `warning`, `info`).
- Diagrammfarben über `ChartConfig` mit `color: "var(--chart-1)"` und `fill="var(--color-<schlüssel>)"`.
