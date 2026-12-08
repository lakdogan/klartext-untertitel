/* Simuliertes Kundengespräch für alle Varianten: gleiche Inhalte, gleiche Logik, verschiedene Oberflächen.
   Importieren und benutzen, nicht kopieren und nicht ändern (drei Varianten hängen daran).

   Der Moment: Dienstag, Abstimmung auf Englisch. Der Einkäufer nennt schnell eine Stückzahl. Die Übersetzung
   schreibt „15“, gemeint war „50“. Die Oberfläche soll zeigen, dass sie hier unsicher ist, und das Nachfragen
   leicht machen. Ablauf je unsicherer Stelle: offen → nachgefragt → bestaetigt (oder hingenommen). */
import { useEffect } from "react"
import { create } from "zustand"

export type Risiko = "hoch" | "niedrig"
export type Status = "offen" | "nachgefragt" | "bestaetigt" | "hingenommen"

/** Eine Stelle, an der sich die Übersetzung nicht sicher ist */
export type Unsicher = {
  id: string
  art: "Zahl" | "Bedeutung" | "Fachwort"
  /** hoch = Zahl, Termin, Entscheidung (Nachfragen lohnt sich) · niedrig = gleiche Bedeutung, nur anderes Wort */
  risiko: Risiko
  /** so steht es zunächst im deutschen Untertitel */
  text: string
  /** die andere mögliche Lesart */
  alternative: string
  /** die Stelle im englischen Original */
  original: string
  /** warum die Übersetzung unsicher ist, in einfachen Worten */
  grund: string
  /** geschätzte Sicherheit der gezeigten Lesart, 0 bis 1 */
  sicherheit: number
  /** fertige Nachfrage: englischer Satz zum Vorlesen oder Senden, mit deutscher Bedeutung */
  nachfrage: { en: string; de: string }
  /** was der Sprecher darauf antwortet */
  antwort: { en: string; de: string }
  /** so steht es nach der Klärung im Untertitel */
  geklaert: string
}

/** Teil eines Untertitels: normaler Text oder Verweis auf eine unsichere Stelle (`unsicher[u]`) */
export type Teil = string | { u: string }

export type Zeile = {
  id: string
  sprecher: keyof typeof personen
  /** Sekunde im Ausschnitt, ab der die Zeile sichtbar ist */
  sekunde: number
  /** englisches Original */
  en: string
  /** deutscher Untertitel in Teilen */
  de: Teil[]
}

export const meeting = {
  titel: "Abstimmung Pumpengehäuse",
  kunde: "Dommel Pumpen B.V., Eindhoven",
  firma: "Echaz Präzisionsteile GmbH, Reutlingen",
  nutzerin: { name: "Martina Köhler", rolle: "Fertigungsleiterin", kuerzel: "MK" },
  original: "Englisch",
  untertitel: "Deutsch",
} as const

export const personen = {
  pieter: { name: "Pieter van Dijk", rolle: "Einkauf, Dommel Pumpen", kuerzel: "PD" },
  sarah: { name: "Sarah Whitfield", rolle: "Qualität, Dommel Pumpen", kuerzel: "SW" },
} as const

export const unsicher: Record<string, Unsicher> = {
  menge: {
    id: "menge",
    art: "Zahl",
    risiko: "hoch",
    text: "15",
    alternative: "50",
    original: "fifty",
    grund: "„Fifteen“ und „fifty“ klingen fast gleich, und die Verbindung war kurz gestört.",
    sicherheit: 0.54,
    nachfrage: { en: "Sorry, just to confirm: fifteen or fifty units? One-five or five-zero?", de: "Nur zur Sicherheit: 15 oder 50 Stück?" },
    antwort: { en: "Five-zero. Fifty units.", de: "Fünf-null. Fünfzig Stück." },
    geklaert: "50",
  },
  elox: {
    id: "elox",
    art: "Fachwort",
    risiko: "niedrig",
    text: "eloxiert",
    alternative: "anodisiert",
    original: "anodised",
    grund: "Beide Wörter meinen dasselbe Verfahren.",
    sicherheit: 0.78,
    nachfrage: { en: "By anodised you mean your standard anodising process, right?", de: "Mit „anodised“ meinen Sie Ihr übliches Eloxal-Verfahren, richtig?" },
    antwort: { en: "Yes, our standard process.", de: "Ja, unser übliches Verfahren." },
    geklaert: "eloxiert",
  },
  table: {
    id: "table",
    art: "Bedeutung",
    risiko: "hoch",
    text: "stellen wir vorerst zurück",
    alternative: "besprechen wir jetzt",
    original: "let's table",
    grund: "„To table“ heißt in den USA „vertagen“, in Großbritannien „jetzt auf den Tisch bringen“.",
    sicherheit: 0.61,
    nachfrage: { en: "Sorry, do you mean we discuss packaging now, or later?", de: "Meinen Sie: Verpackung jetzt besprechen oder später?" },
    antwort: { en: "Later. Next week is fine.", de: "Später. Nächste Woche reicht." },
    geklaert: "stellen wir bis nächste Woche zurück",
  },
}

export const zeilen: Zeile[] = [
  {
    id: "z1",
    sprecher: "pieter",
    sekunde: 0,
    en: "Thanks for joining, Martina. Let's start with the pump housing order.",
    de: ["Danke, dass Sie dabei sind, Martina. Fangen wir mit dem Auftrag für die Pumpengehäuse an."],
  },
  {
    id: "z2",
    sprecher: "pieter",
    sekunde: 4,
    en: "We need fifty units by the fourteenth, not thirty as planned.",
    de: ["Wir brauchen ", { u: "menge" }, " Stück bis zum 14., nicht 30 wie geplant."],
  },
  {
    id: "z3",
    sprecher: "sarah",
    sekunde: 10,
    en: "The bore tolerance stays at plus minus zero point zero five millimetres.",
    de: ["Die Toleranz der Bohrung bleibt bei ± 0,05 mm."],
  },
  {
    id: "z4",
    sprecher: "sarah",
    sekunde: 14,
    en: "The housings will be anodised afterwards, so the surface must be clean.",
    de: ["Die Gehäuse werden danach ", { u: "elox" }, ", die Oberfläche muss also sauber sein."],
  },
  {
    id: "z5",
    sprecher: "pieter",
    sekunde: 19,
    en: "And let's table the packaging question for now.",
    de: ["Und die Verpackungsfrage ", { u: "table" }, "."],
  },
  {
    id: "z6",
    sprecher: "pieter",
    sekunde: 24,
    en: "Can you confirm the fourteenth today, Martina?",
    de: ["Können Sie den 14. heute zusagen, Martina?"],
  },
]

/** Beim Öffnen sind die ersten zwei Zeilen schon da: der Moment mit der unsicheren Zahl. */
export const START = 6
export const ENDE = 24
/** So lange dauert es, bis nach einer Nachfrage die Antwort kommt. */
export const ANTWORT_NACH_MS = 2400

/** Uhrzeit im Gespräch zu einer Sekunde des Ausschnitts, z. B. „10:12:04“ */
export function zeit(sekunde: number) {
  const s = Math.floor(sekunde)
  return `10:12:${String(s).padStart(2, "0")}`
}

/** Die Zeile, in der eine unsichere Stelle vorkommt */
export function zeileZu(uId: string) {
  return zeilen.find((z) => z.de.some((t) => typeof t !== "string" && t.u === uId))
}

type MeetingState = {
  sekunde: number
  laeuft: boolean
  status: Record<string, Status>
  pause: () => void
  weiter: () => void
  /** Ausschnitt von vorn, alle Stellen wieder offen */
  neuStarten: () => void
  /** Nachfrage stellen: Status wird „nachgefragt“, nach kurzer Zeit kommt die Antwort und die Stelle ist „bestaetigt“ */
  nachfragen: (id: string) => void
  /** Stelle ohne Nachfrage so stehen lassen */
  hinnehmen: (id: string) => void
}

export const useMeetingStore = create<MeetingState>((set) => ({
  sekunde: START,
  laeuft: true,
  status: {},
  pause: () => set({ laeuft: false }),
  weiter: () => set({ laeuft: true }),
  neuStarten: () => set({ sekunde: 0, laeuft: true, status: {} }),
  nachfragen: (id) => {
    set((s) => ({ status: { ...s.status, [id]: "nachgefragt" } }))
    window.setTimeout(() => {
      set((s) => (s.status[id] === "nachgefragt" ? { status: { ...s.status, [id]: "bestaetigt" } } : s))
    }, ANTWORT_NACH_MS)
  },
  hinnehmen: (id) => set((s) => ({ status: { ...s.status, [id]: "hingenommen" } })),
}))

// Das Gespräch läuft im Halbsekundentakt weiter, bis der Ausschnitt zu Ende ist.
window.setInterval(() => {
  const s = useMeetingStore.getState()
  if (s.laeuft && s.sekunde < ENDE) useMeetingStore.setState({ sekunde: Math.min(ENDE, s.sekunde + 0.5) })
}, 500)

/** Einmal im Screen jeder Variante aufrufen: Beim Wechsel zwischen den Ansätzen (Tasten 1–9) beginnt das Gespräch
    wieder im Moment der unsicheren Zahl. Sonst sähe der nächste Ansatz den Endstand des vorigen. */
export function useFrischerStart() {
  useEffect(() => {
    useMeetingStore.setState({ sekunde: START, laeuft: true, status: {} })
  }, [])
}

/** Alles, was eine Variante braucht: sichtbare Zeilen, Zustand je Stelle, Aktionen. In jedem Baustein aufrufbar. */
export function useMeeting() {
  const s = useMeetingStore()
  const sichtbar = zeilen.filter((z) => z.sekunde <= s.sekunde)
  const statusVon = (id: string): Status => s.status[id] ?? "offen"
  /** Text der Stelle, wie er gerade im Untertitel stehen soll */
  const textVon = (id: string) => (statusVon(id) === "bestaetigt" ? unsicher[id].geklaert : unsicher[id].text)
  /** unsichere Stellen, die schon im Gespräch vorkamen, in Reihenfolge */
  const stellen = Object.values(unsicher).filter((u) => sichtbar.some((z) => z.de.some((t) => typeof t !== "string" && t.u === u.id)))
  /** wichtige Stellen, die noch nicht geklärt sind */
  const offenKritisch = stellen.filter((u) => u.risiko === "hoch" && (statusVon(u.id) === "offen" || statusVon(u.id) === "nachgefragt"))
  const zuEnde = s.sekunde >= ENDE
  /** Erfolgsmoment: Gespräch am Ende und alle wichtigen Stellen bestätigt */
  const allesGeklaert = zuEnde && Object.values(unsicher).every((u) => u.risiko !== "hoch" || statusVon(u.id) === "bestaetigt")
  return { ...s, sichtbar, stellen, offenKritisch, statusVon, textVon, zuEnde, allesGeklaert }
}
