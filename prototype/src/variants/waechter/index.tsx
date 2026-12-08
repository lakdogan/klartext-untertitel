/* Richtung „Wächter“: ruhige Untertitel, Karte nur bei wichtiger Unsicherheit, unten das Vereinbarte. */
import type { Variant } from "@/proto/types"
import { MobileScreen } from "@/proto/kit"
import { useFrischerStart } from "@/data/meeting"
import "./theme.css"
import { AktuellerSatz, Kopf, Meldung, Vereinbart } from "./teile"

function Screen() {
  useFrischerStart()
  return (
    <MobileScreen header={<Kopf />} footer={<Vereinbart />}>
      <AktuellerSatz />
      <Meldung />
      <div className="h-4" />
    </MobileScreen>
  )
}

export const variant: Variant = {
  id: "waechter",
  name: "Wächter",
  axis: "Untertitel bleiben ruhig. Nur bei wichtigen Unsicherheiten meldet sich eine Karte, unten steht mit, was sicher vereinbart ist.",
  order: 3,
  element: <Screen />,
  className: "variant-waechter",
}
