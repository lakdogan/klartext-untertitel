/* Vorlage für eine Design-Richtung. Ordner kopieren, umbenennen (ohne Unterstrich), "vorlage" überall ersetzen.
   Schriften nur dieser Richtung hier importieren (Katalog: harness/fonts.md), z. B.:
   import "@fontsource-variable/fraunces" */
import type { Variant } from "@/proto/types"
import { MobileScreen } from "@/proto/kit"
import "./theme.css"
import { Aktion, Inhalt, Kopf } from "./teile"

function Screen() {
  return (
    <MobileScreen header={<Kopf />} footer={<Aktion />}>
      <Inhalt />
    </MobileScreen>
  )
}

export const variant: Variant = {
  id: "vorlage", // gleich dem Ordnernamen
  name: "Sprechender Name", // nie „Option A“
  axis: "Worin unterscheidet sich diese Richtung von den anderen?",
  order: 1,
  element: <Screen />,
  className: "variant-vorlage",
}
