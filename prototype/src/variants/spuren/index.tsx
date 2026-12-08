import type { Variant } from "@/proto/types"
import { MobileScreen } from "@/proto/kit"
import { useFrischerStart } from "@/data/meeting"
import "./theme.css"
import { Fuss, Kopf, Verlauf } from "./teile"

function Screen() {
  useFrischerStart()
  return (
    <MobileScreen header={<Kopf />} footer={<Fuss />}>
      <Verlauf />
    </MobileScreen>
  )
}

export const variant: Variant = {
  id: "spuren",
  name: "Zwei Spuren",
  axis: "Original und Übersetzung stehen untereinander. Beide Lesarten sind sofort sichtbar, ohne Tippen.",
  order: 2,
  element: <Screen />,
  className: "variant-spuren",
}
