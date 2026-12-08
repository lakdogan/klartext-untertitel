# Schriftkatalog (lokal installiert, offline lauffähig)

Alle Schriften liegen in `prototype/node_modules` – kein CDN, kein Nachladen. So wird eine Schrift benutzt:

1. In `prototype/src/fonts.ts` importieren (Spalte **Import**).
2. In `prototype/src/theme.css` den **Familiennamen exakt** eintragen: `--font-body`, `--font-display`, `--font-code`.

Nur importieren, was das Theme wirklich nutzt – jede Schrift landet im Single-File-Build.
Kursive: zusätzlich `<paket>/wght-italic.css` (variabel) bzw. `<paket>/400-italic.css` (statisch) importieren, wo die Spalte *Kursiv* ✓ zeigt.
Statische Schriften: Gewichte einzeln importieren, z. B. `import "@fontsource/ibm-plex-mono/500.css"`.

Auswahl-Regel: Die Schrift folgt aus dem Thema der Challenge (Branche, Zielgruppe, Tonalität) – nicht aus Gewohnheit.
Eine Familie reicht oft. Wenn zwei, dann klar verschieden (z. B. Serif-Überschrift + Grotesk-Text).

| Art | Familienname (für theme.css) | Import (für fonts.ts) | Gewichte | Kursiv | Charakter |
|---|---|---|---|---|---|
| Sans | `"Atkinson Hyperlegible Next Variable"` | `import "@fontsource-variable/atkinson-hyperlegible-next"` | 200–800 | ✓ | auf maximale Unterscheidbarkeit gestaltet – Barrierefreiheit, ältere Nutzer:innen, Sehschwäche |
| Sans | `"DM Sans Variable"` | `import "@fontsource-variable/dm-sans"` | 100–1000 | ✓ | geometrisch, kompakt – ruhig, sachlich |
| Sans | `"Familjen Grotesk Variable"` | `import "@fontsource-variable/familjen-grotesk"` | 400–700 | ✓ | skandinavisch, charaktervoll – zeitgenössisch |
| Sans | `"Figtree Variable"` | `import "@fontsource-variable/figtree"` | 300–900 | ✓ | freundlich, klar – gut lesbar, zugänglich |
| Sans | `"Geist Variable"` | `import "@fontsource-variable/geist"` | 100–900 | ✓ | technisch-präzise Grotesk – Entwickler-Tools, SaaS |
| Sans | `"Hanken Grotesk Variable"` | `import "@fontsource-variable/hanken-grotesk"` | 100–900 | ✓ | nüchtern – klar, zurückhaltend |
| Sans | `"IBM Plex Sans Variable"` | `import "@fontsource-variable/ibm-plex-sans"` | 100–700 | ✓ | technisch-industriell – Engineering, Unternehmen |
| Sans | `"Instrument Sans Variable"` | `import "@fontsource-variable/instrument-sans"` | 400–700 | ✓ | zeitgemäß, leicht schmal – markant und sauber |
| Sans | `"Inter Variable"` | `import "@fontsource-variable/inter"` | 100–900 | ✓ | neutrale UI-Grotesk – überall gesehen; nur wählen, wenn Neutralität die Absicht ist |
| Sans | `"Karla Variable"` | `import "@fontsource-variable/karla"` | 200–800 | ✓ | eigenwillig, sympathisch – kleine Marken, Indie |
| Sans | `"Lexend Variable"` | `import "@fontsource-variable/lexend"` | 100–900 | – | für Leseflüssigkeit entwickelt – Bildung, Barrierefreiheit |
| Sans | `"Libre Franklin Variable"` | `import "@fontsource-variable/libre-franklin"` | 100–900 | ✓ | amerikanische Grotesk – zeitlos, redaktionell |
| Sans | `"Manrope Variable"` | `import "@fontsource-variable/manrope"` | 200–800 | – | geometrisch, offen – moderne Produkte |
| Sans | `"Nunito Variable"` | `import "@fontsource-variable/nunito"` | 200–1000 | ✓ | rund – freundlich; Bildung, Familie, Gesundheit |
| Sans | `"Onest Variable"` | `import "@fontsource-variable/onest"` | 100–900 | – | humanistische Grotesk – neutral mit Wärme |
| Sans | `"Outfit Variable"` | `import "@fontsource-variable/outfit"` | 100–900 | – | geometrisch-rund – verspielt, markenhaft |
| Sans | `"Plus Jakarta Sans Variable"` | `import "@fontsource-variable/plus-jakarta-sans"` | 200–800 | ✓ | freundlich-geometrisch, hohe x-Höhe – Consumer-Apps |
| Sans | `"Public Sans Variable"` | `import "@fontsource-variable/public-sans"` | 100–900 | ✓ | Behörden-/Service-Schrift – sachlich, vertrauenswürdig |
| Sans | `"Rubik Variable"` | `import "@fontsource-variable/rubik"` | 300–900 | ✓ | leicht gerundet – freundlich, Apps |
| Sans | `"Schibsted Grotesk Variable"` | `import "@fontsource-variable/schibsted-grotesk"` | 400–900 | ✓ | redaktionelle Grotesk – Nachrichten, Medien |
| Sans | `"Sora Variable"` | `import "@fontsource-variable/sora"` | 100–800 | – | geometrisch, technisch – Fintech, Tech |
| Sans | `"Urbanist Variable"` | `import "@fontsource-variable/urbanist"` | 100–900 | ✓ | geometrisch, schlank – modern, leicht |
| Sans | `"Work Sans Variable"` | `import "@fontsource-variable/work-sans"` | 100–900 | ✓ | robuste Grotesk – Arbeitstier für dichte Oberflächen |
| Sans/Display | `"Archivo Variable"` | `import "@fontsource-variable/archivo"` | 100–900 | ✓ | kräftig, mit Breiten-Achse – plakativ; Sport, Industrie, Handwerk |
| Sans/Display | `"Space Grotesk Variable"` | `import "@fontsource-variable/space-grotesk"` | 300–700 | – | eigenwillige Grotesk mit Technik-Charakter – Überschriften |
| Display | `"Bricolage Grotesque Variable"` | `import "@fontsource-variable/bricolage-grotesque"` | 200–800 | – | ausdrucksstarke Grotesk mit optischen Größen – Überschriften mit Persönlichkeit |
| Display | `"Red Hat Display Variable"` | `import "@fontsource-variable/red-hat-display"` | 300–900 | ✓ | geometrisch mit Charakter – Überschriften |
| Display | `"Syne Variable"` | `import "@fontsource-variable/syne"` | 400–800 | – | experimentell, in Bold extrabreit – Kultur, Kunst, Events |
| Display | `"Unbounded Variable"` | `import "@fontsource-variable/unbounded"` | 200–900 | – | rund und breit – laut; sparsam einsetzen |
| Serif | `"Crimson Pro Variable"` | `import "@fontsource-variable/crimson-pro"` | 200–900 | ✓ | Buch-Serif – klassisch, Literatur |
| Serif | `"EB Garamond Variable"` | `import "@fontsource-variable/eb-garamond"` | 400–800 | ✓ | Garamond – klassisch-edel |
| Serif | `"Literata Variable"` | `import "@fontsource-variable/literata"` | 200–900 | ✓ | Lese-Serif – Langtext auf Bildschirm |
| Serif | `"Lora Variable"` | `import "@fontsource-variable/lora"` | 400–700 | ✓ | kalligrafisch – erzählerisch |
| Serif | `"Newsreader Variable"` | `import "@fontsource-variable/newsreader"` | 200–800 | ✓ | Lese-Serif – redaktionell, Langtext |
| Serif | `"Source Serif 4 Variable"` | `import "@fontsource-variable/source-serif-4"` | 200–900 | ✓ | klassische Lese-Serif – seriös |
| Serif/Display | `"DM Serif Display"` | `import "@fontsource/dm-serif-display"` | 400 | ✓ | kontrastreiche Display-Serif – große Überschriften (nur Regular + Kursiv) |
| Serif/Display | `"Fraunces Variable"` | `import "@fontsource-variable/fraunces"` | 100–900 | ✓ | weiche, charaktervolle Serif – warme Überschriften |
| Serif/Display | `"Instrument Serif"` | `import "@fontsource/instrument-serif"` | 400 | ✓ | schmale Display-Serif – elegante Überschriften (nur Regular + Kursiv) |
| Serif/Display | `"Playfair Display Variable"` | `import "@fontsource-variable/playfair-display"` | 400–900 | ✓ | kontrastreich – elegant, editorial |
| Sans/Mono | `"Recursive Variable"` | `import "@fontsource-variable/recursive"` | 300–1000 | – | variabel zwischen Sans und Mono, Casual-Achse – verspielt-technisch |
| Mono | `"Geist Mono Variable"` | `import "@fontsource-variable/geist-mono"` | 100–900 | ✓ | Mono passend zu Geist |
| Mono | `"IBM Plex Mono"` | `import "@fontsource/ibm-plex-mono"` | 100, 200, 300, 400, 500, 600, 700 | ✓ | Mono – technisch, mit Charakter |
| Mono | `"JetBrains Mono Variable"` | `import "@fontsource-variable/jetbrains-mono"` | 100–800 | ✓ | Mono – Code, Daten |

## Bewährte Paarungen (Ausgangspunkte, keine Vorgaben)

| Tonalität | Überschrift | Text |
|---|---|---|
| Warm, menschlich, vertrauensvoll | Fraunces Variable | Figtree Variable |
| Sachlich, öffentlich, seriös | Public Sans Variable | Public Sans Variable |
| Maximal zugänglich | Atkinson Hyperlegible Next Variable | Atkinson Hyperlegible Next Variable |
| Redaktionell, hochwertig | Instrument Serif | Instrument Sans Variable |
| Technisch, präzise | Geist Variable | Geist Variable + Geist Mono Variable |
| Handwerk, Industrie, kräftig | Archivo Variable | IBM Plex Sans Variable |
| Jung, verspielt | Bricolage Grotesque Variable | Onest Variable |
| Kultur, Event, laut | Syne Variable | Hanken Grotesk Variable |
| Ruhig, skandinavisch | Familjen Grotesk Variable | Familjen Grotesk Variable |
| Klassisch, literarisch | Newsreader Variable | Source Serif 4 Variable |
