import type { ReactNode } from "react"

/** "mobile" = Handy-Rahmen 390 × 844 · "tablet" = Tablet-Rahmen quer 1180 × 820 · "desktop" = volle Fläche */
export type Device = "mobile" | "tablet" | "desktop"

export type Screen = {
  /** eindeutig, z. B. "start" */
  id: string
  /** Route, z. B. "/" oder "/termin/:id" */
  path: string
  /** Name im Navigator (kurz, nutzersprachlich) */
  title: string
  element: ReactNode
  /** konkreter Pfad für Navigator + Screenshots, falls `path` Parameter enthält */
  demoPath?: string
  /** Abschnitt im Navigator, z. B. "Onboarding" */
  group?: string
  /** Design-Notiz: WARUM ist der Screen so? Erscheint neben dem Handy-Rahmen und im Navigator. */
  note?: string
  /** überschreibt das Standard-Gerät für diesen Screen */
  device?: Device
}

/** Eine Design-Richtung. Liegt in src/variants/<id>/index.tsx und wird automatisch gefunden. */
export type Variant = {
  /** kurz, URL-tauglich, gleich dem Ordnernamen: "ruhig", "editorial" … */
  id: string
  /** Position in Vergleich und Umschalter (Tasten 1–9). Ohne Angabe alphabetisch nach Ordner. */
  order?: number
  /** sprechender Name der Richtung — nie "Option A" */
  name: string
  /** Worin unterscheidet sich diese Richtung? (Layout, Dichte, Persönlichkeit, Interaktionsmodell) */
  axis: string
  element: ReactNode
  /** CSS-Klasse, die Tokens für diese Variante überschreibt (siehe src/variants/variants.css) */
  className?: string
  device?: Device
}

export type ProtoConfig = {
  title: string
  /** Standard-Darstellung; im Navigator umschaltbar (Taste d) */
  device: Device
  /** Reihenfolge = Demo-Reihenfolge (Tasten . und ,) */
  screens: Screen[]
}

export type KonzeptData = {
  challenge: string
  problem: string
  zielgruppe: { name: string; kontext: string; ziele: string[]; huerden: string[] }
  hmw: string
  loesung: string
  flow: { titel: string; text: string; screenId?: string }[]
  entscheidungen: { titel: string; warum: string }[]
  barrierefreiheit: string[]
  naechsteSchritte: string[]
  prozess: { phase: string; dauer: string; was: string }[]
}
