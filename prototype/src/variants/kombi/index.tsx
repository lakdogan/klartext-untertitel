/* Kombination aus Ansatz 1 und 3, auf Code-Ebene aus deren Bausteinen zusammengesetzt:
   Markierung am Wort und Blatt mit Details aus „Markiert im Fluss“,
   Meldung nur für wichtige Stellen und Liste des Vereinbarten aus „Wächter“. */
import { useEffect, useRef, useState } from "react"
import type { Variant } from "@/proto/types"
import { MobileScreen } from "@/proto/kit"
import { useFrischerStart, useMeeting } from "@/data/meeting"
import "./theme.css"
import { Blatt, Fuss, Kopf, Verlauf } from "../fluss/teile"
import { Vereinbart } from "../waechter/teile"
import { Hinweis } from "./teile"

function Screen() {
  useFrischerStart()
  const [offen, setOffen] = useState<string | null>(null)
  const { offenKritisch, statusVon } = useMeeting()
  const unten = useRef<HTMLDivElement>(null)
  /* Die Meldung ändert ihre Höhe (erscheint, zeigt die Nachfrage, verschwindet).
     Der aktuelle Satz soll dabei sichtbar bleiben, also nach jeder Änderung ans Ende rollen. */
  const lage = offenKritisch.map((s) => `${s.id}:${statusVon(s.id)}`).join("|")
  useEffect(() => {
    unten.current?.scrollIntoView({ block: "end" })
  }, [lage])
  return (
    <MobileScreen
      header={<Kopf />}
      footer={
        <>
          <Hinweis onOpen={setOffen} />
          <Vereinbart />
          <Fuss />
        </>
      }
    >
      <Verlauf onOpen={setOffen} />
      <div ref={unten} />
      <Blatt id={offen} onClose={() => setOffen(null)} />
    </MobileScreen>
  )
}

export const variant: Variant = {
  id: "kombi",
  name: "Kombination 1 + 3",
  axis: "Markierung am Wort aus Ansatz 1, dazu die Meldung nur für wichtige Stellen und die Liste des Vereinbarten aus Ansatz 3.",
  order: 4,
  element: <Screen />,
  className: "variant-kombi",
}
