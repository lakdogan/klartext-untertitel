import { useState } from "react"
import type { Variant } from "@/proto/types"
import { MobileScreen } from "@/proto/kit"
import { useFrischerStart } from "@/data/meeting"
import "./theme.css"
import { Blatt, Fuss, Kopf, Verlauf } from "./teile"

function Screen() {
  useFrischerStart()
  const [offen, setOffen] = useState<string | null>(null)
  return (
    <MobileScreen header={<Kopf />} footer={<Fuss />}>
      <Verlauf onOpen={setOffen} />
      <Blatt id={offen} onClose={() => setOffen(null)} />
    </MobileScreen>
  )
}

export const variant: Variant = {
  id: "fluss",
  name: "Markiert im Fluss",
  axis: "Unsicherheit steht direkt im Untertitel. Markiertes Wort antippen, Details im Blatt von unten.",
  order: 1,
  element: <Screen />,
  className: "variant-fluss",
}
