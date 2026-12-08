import type { ProtoConfig } from "@/proto/types"
import { Testplan } from "./Testplan"

/* ════════════════════════════════════════════════════════════════════════════
   SCREEN-REGISTER — die Reihenfolge ist die Demo-Reihenfolge (Tasten . und ,).
   Jeder Screen bekommt eine `note`: WARUM ist er so? (erscheint neben dem Rahmen)

   Klartext: Die drei Ansätze liegen als Varianten in src/variants/<id>/ und werden automatisch gefunden.
   Vergleich: #/varianten (Taste v) · einzelner Ansatz: Tasten 1–3 · Look tauschen: Taste l
   ════════════════════════════════════════════════════════════════════════════ */
export const proto: ProtoConfig = {
  title: "Klartext · Untertitel, die sagen, wo sie unsicher sind",
  device: "mobile", // "mobile" = Handy-Rahmen · "tablet" = Tablet-Rahmen (quer) · "desktop" = volle Fläche
  screens: [
    {
      id: "testplan",
      path: "/",
      title: "Vergleich und Testplan",
      element: <Testplan />,
      device: "desktop",
      note: "Das Ergebnis, das die Aufgabe verlangt: drei Ansätze mit Stärke, Risiko und Vermutung, dazu ein Versuch mit eingebauten Fehlern, der entscheidet.",
    },
  ],
}
