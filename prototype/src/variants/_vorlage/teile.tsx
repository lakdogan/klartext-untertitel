/* Bausteine dieser Richtung, einzeln exportiert.
   So kann eine Kombination sie importieren: import { Kopf } from "../ruhig/teile"
   Farben nur über Tokens (bg-primary, text-muted-foreground …), damit der Aufbau in jedem Look funktioniert. */
import { Button } from "@/components/ui/button"

export function Kopf() {
  return (
    <div className="px-5 pt-4 pb-3">
      <h1 className="text-2xl font-semibold tracking-tight">Überschrift</h1>
      <p className="mt-1 text-sm text-muted-foreground">Unterzeile mit dem Wichtigsten</p>
    </div>
  )
}

export function Inhalt() {
  return <div className="px-5 py-4 text-sm">Inhalt</div>
}

export function Aktion() {
  return (
    <div className="border-t border-border bg-background px-5 py-3">
      <Button size="lg" className="h-12 w-full">
        Aktion ausführen
      </Button>
    </div>
  )
}
