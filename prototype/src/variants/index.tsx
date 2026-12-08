import type { Variant } from "@/proto/types"
import "./variants.css"

/* Design-Varianten (Skill: /variants). Jede Variante ist ein eigener Ordner:

     src/variants/<id>/index.tsx   exportiert `variant` (Name, Achse, Screen)
     src/variants/<id>/theme.css   .variant-<id> { … }  nur die Tokens, die vom Theme abweichen
     src/variants/<id>/teile.tsx   benannte Bausteine, damit eine Kombination sie importieren kann

   Die Ordner werden automatisch gefunden. Diese Datei fasst niemand an. Deshalb können beliebig viele
   Agenten gleichzeitig je einen Ordner schreiben, ohne sich in die Quere zu kommen.
   Ordner mit führendem Unterstrich (z. B. _vorlage) zählen nicht mit.

     #/varianten                       alle nebeneinander (Taste v)
     #/varianten/<id>                  eine Variante (Tasten 1–9)
     #/varianten/<id>/look/<andere>    Aufbau der einen mit Farben und Schrift der anderen (Taste l)

   Nach der Entscheidung: Gewinner nach src/screens + src/theme.css übernehmen (siehe Skill). */
const found = import.meta.glob<{ variant?: Variant }>(["./*/index.tsx", "!./_*/index.tsx"], { eager: true })

export const variants: Variant[] = Object.entries(found)
  .flatMap(([file, mod]) => (mod.variant ? [{ file, v: mod.variant }] : []))
  .sort((a, b) => (a.v.order ?? 99) - (b.v.order ?? 99) || a.file.localeCompare(b.file))
  .map((x) => x.v)
