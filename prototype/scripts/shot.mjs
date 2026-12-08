#!/usr/bin/env node
/* Screenshots + Konsolenfehler + automatischer Barrierefreiheits-Check für den Prototyp.
   Nutzt den installierten Edge/Chrome (kein Browser-Download). Der Dev-Server muss laufen (pnpm dev → Port 5180).

   pnpm shot                         alle registrierten Screens, nackt, im Standard-Gerät
   pnpm shot start detail            nur diese Screens (IDs aus src/screens/index.tsx — bevorzugt)
   pnpm shot /pfad /anderer/pfad     oder beliebige Routen
   pnpm shot v-<id>                  eine Design-Variante (Ordnername aus src/variants/)
   pnpm shot /varianten --desktop --name varianten     Vergleichsansicht aller Varianten
   pnpm shot --stage                 Bühne mit Geräte-Rahmen + Notiz (so sieht es das Publikum)
   pnpm shot --both                  mobil UND desktop        (--mobile / --tablet / --desktop erzwingen eines)
   pnpm shot --dark                  zusätzlich Dunkelmodus
   pnpm shot --full                  ganze Seite statt Viewport
   pnpm shot --height 1600           höherer Viewport (mehr vom Scrollbereich sichtbar)
   pnpm shot / --click "text=Buchen" --name buchen-offen     vorher klicken (mehrfach möglich), eigener Dateiname
   pnpm shot --a11y                  axe-core (WCAG 2.2 AA) pro Screen, Befunde in der Ausgabe
   pnpm shot --out <ordner>          Zielordner (Standard: ../deliverables/screenshots)
   pnpm shot --url http://127.0.0.1:4173   andere Basis-URL (z. B. vite preview)                                  */
import fs from "node:fs"
import path from "node:path"
import { chromium } from "playwright-core"

// Git Bash wandelt Argumente wie "/detail/1" in "C:/Program Files/Git/detail/1" um — rückgängig machen.
function unmangle(a) {
  const s = a.replaceAll("\\", "/")
  const m = s.match(/^[A-Za-z]:\/(?:.*?\/)?Git(\/.*)?$/)
  return m ? (m[1] ?? "/") : s
}

const argv = process.argv.slice(2)
const flags = new Set()
const opts = { click: [] }
const routes = []
for (let i = 0; i < argv.length; i++) {
  const a = argv[i]
  if (["--out", "--url", "--height", "--name", "--wait"].includes(a)) opts[a.slice(2)] = argv[++i]
  else if (a === "--click") opts.click.push(argv[++i])
  else if (a.startsWith("--")) flags.add(a.slice(2))
  else routes.push(unmangle(a))
}

const base = (opts.url ?? "http://127.0.0.1:5180").replace(/\/$/, "")
const outDir = path.resolve(opts.out ?? path.join(import.meta.dirname, "../../deliverables/screenshots"))
fs.mkdirSync(outDir, { recursive: true })

const VIEWPORTS = {
  mobile: { viewport: { width: 390, height: Number(opts.height ?? 844) }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
  tablet: { viewport: { width: 1180, height: Number(opts.height ?? 820) }, deviceScaleFactor: 1, isMobile: true, hasTouch: true },
  desktop: { viewport: { width: 1440, height: Number(opts.height ?? 900) }, deviceScaleFactor: 1 },
}

async function launch() {
  for (const channel of ["msedge", "chrome"]) {
    try {
      return await chromium.launch({ channel, headless: true })
    } catch {
      /* nächsten Kanal versuchen */
    }
  }
  throw new Error("Weder Edge noch Chrome gefunden.")
}

try {
  await fetch(base, { signal: AbortSignal.timeout(4000) })
} catch {
  console.error(`✗ ${base} nicht erreichbar. Dev-Server starten: pnpm dev (im Ordner prototype, im Hintergrund).`)
  process.exit(2)
}

const browser = await launch()
let failed = false
try {
  // Register aus der laufenden App lesen
  const probe = await browser.newPage()
  await probe.goto(`${base}/#/?embed=1`, { waitUntil: "load" })
  await probe.waitForFunction(() => window.__PROTO__, null, { timeout: 15000 })
  const proto = await probe.evaluate(() => window.__PROTO__)
  await probe.close()

  const stage = flags.has("stage")
  const targets = routes.length
    ? routes.map((r) => {
        // Auswahl per Screen-ID ("start") oder per Pfad ("/detail/1")
        const p = r.startsWith("/") ? r : `/${r}`
        return proto.entries.find((e) => e.key === r) ?? proto.entries.find((e) => e.path === p) ?? { key: p.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "") || "root", path: p, title: p }
      })
    : proto.entries
  const devicesFor = (t) => {
    if (stage) return ["desktop"]
    if (flags.has("both")) return ["mobile", "desktop"]
    if (flags.has("mobile")) return ["mobile"]
    if (flags.has("tablet")) return ["tablet"]
    if (flags.has("desktop")) return ["desktop"]
    return [t.device ?? proto.device]
  }
  const themes = flags.has("dark") ? ["light", "dark"] : ["light"]

  let AxeBuilder = null
  if (flags.has("a11y")) {
    const mod = await import("@axe-core/playwright")
    AxeBuilder = mod.AxeBuilder ?? mod.default?.AxeBuilder ?? mod.default
  }

  console.log(`${proto.title} — ${targets.length} Ziel(e) → ${outDir}\n`)
  let n = 0
  for (const t of targets) {
    n++
    for (const device of devicesFor(t)) {
      for (const theme of themes) {
        const context = await browser.newContext({ ...VIEWPORTS[device], locale: "de-DE", reducedMotion: "reduce" })
        await context.addInitScript((th) => localStorage.setItem("proto:theme", th), theme)
        const page = await context.newPage()
        const problems = []
        page.on("console", (m) => m.type() === "error" && problems.push(m.text()))
        page.on("pageerror", (e) => problems.push(String(e)))

        // Erst "load", dann kurz auf Netzwerkruhe warten. Die Vergleichsansicht (#/varianten) mit mehreren live laufenden
        // Rahmen meldet bei Playwright nie "networkidle", obwohl keine Anfrage mehr offen ist. Deshalb mit Obergrenze.
        await page.goto(stage ? `${base}/#${t.path}` : `${base}/#${t.path}?embed=1`, { waitUntil: "load" })
        await page.waitForLoadState("networkidle", { timeout: 4000 }).catch(() => {})
        const inner = page.frames().slice(1)
        for (const f of inner) await f.waitForLoadState("load", { timeout: 5000 }).catch(() => {})
        await page.evaluate(() => document.fonts.ready)
        if (stage || inner.length) await page.waitForTimeout(600)
        const scope = stage && page.frames().length > 1 ? page.frames()[1] : page
        for (const sel of opts.click) {
          await scope.locator(sel).first().click({ timeout: 5000 })
          await page.waitForTimeout(350)
        }
        await page.waitForTimeout(Number(opts.wait ?? 250))

        const name = opts.name ?? `${String(n).padStart(2, "0")}-${t.key.replace(/[^a-z0-9]+/gi, "-")}`
        const file = path.join(outDir, `${name}-${stage ? "stage" : device}${theme === "dark" ? "-dark" : ""}.png`)
        await page.screenshot({ path: file, fullPage: flags.has("full") })
        console.log(`✓ ${file}`)

        if (problems.length) {
          failed = true
          for (const p of [...new Set(problems)].slice(0, 8)) console.log(`   ✗ Konsole: ${p.slice(0, 400)}`)
        }

        if (AxeBuilder && !stage) {
          const res = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze()
          if (!res.violations.length) console.log("   a11y: keine automatisch erkennbaren Verstöße")
          for (const v of res.violations) {
            console.log(`   a11y [${v.impact}] ${v.id}: ${v.help} (${v.nodes.length}×)`)
            for (const node of v.nodes.slice(0, 3)) {
              console.log(`      → ${node.target.join(" ")}`)
              const why = (node.failureSummary ?? "").split("\n").slice(1, 2).join(" ").trim()
              if (why) console.log(`        ${why.slice(0, 260)}`)
            }
          }
        }
        await context.close()
      }
    }
  }
} finally {
  await browser.close()
}
process.exit(failed ? 1 : 0)
