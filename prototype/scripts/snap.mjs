#!/usr/bin/env node
/* Sicherungskopie von src/ nach ../deliverables/snapshots/<HHmmss>[-name]/ — vor riskanten Umbauten.
   pnpm snap            → Kopie mit Zeitstempel
   pnpm snap vor-umbau  → Kopie mit Zeitstempel und Namen
   Zurückholen: den Ordner (oder einzelne Dateien daraus) wieder nach prototype/src kopieren. */
import fs from "node:fs"
import path from "node:path"

const stamp = new Date().toTimeString().slice(0, 8).replaceAll(":", "")
const label = process.argv[2] ? `-${process.argv[2].replace(/[^a-z0-9-]+/gi, "-")}` : ""
const from = path.resolve(import.meta.dirname, "../src")
const to = path.resolve(import.meta.dirname, `../../deliverables/snapshots/${stamp}${label}`)
fs.cpSync(from, to, { recursive: true })
console.log(`✓ Sicherung: ${to}`)
