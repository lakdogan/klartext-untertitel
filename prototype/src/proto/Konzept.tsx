/* Konzeptseite (#/konzept): die Design-Begründung im Prototyp selbst — ersetzt Folien in der Ergebnisrunde.
   Inhalt kommt aus src/konzept.ts. Leere Abschnitte werden ausgeblendet. */
import { Link } from "react-router"
import { ArrowRight } from "lucide-react"
import { konzept } from "@/konzept"
import { proto } from "@/screens"

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-4 border-t py-10 md:grid-cols-[13rem_1fr] md:gap-10">
      <h2 className="text-sm font-medium text-muted-foreground">{title}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  )
}

export function Konzept() {
  const k = konzept
  const first = proto.screens[0]
  const pathOf = (id?: string) => {
    const s = proto.screens.find((sc) => sc.id === id)
    return s ? (s.demoPath ?? s.path) : undefined
  }

  return (
    <div className="min-h-svh bg-background text-foreground">
      <main className="mx-auto max-w-5xl px-6 py-14 md:py-20">
        <p className="text-sm text-muted-foreground">{proto.title}</p>
        <h1 className="mt-3 max-w-3xl text-4xl leading-[1.1] font-semibold tracking-tight md:text-5xl">{k.loesung || "Konzept"}</h1>
        {k.challenge ? <p className="mt-6 max-w-2xl text-lg text-muted-foreground">{k.challenge}</p> : null}
        {first ? (
          <Link
            to={first.demoPath ?? first.path}
            className="mt-8 inline-flex h-11 items-center gap-2 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground outline-none hover:bg-primary/90 focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            Prototyp öffnen
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        ) : null}

        <div className="mt-14">
          {k.problem ? (
            <Section title="Problem">
              <p className="max-w-2xl text-lg leading-relaxed">{k.problem}</p>
            </Section>
          ) : null}

          {k.zielgruppe.name ? (
            <Section title="Für wen">
              <p className="text-lg font-medium">{k.zielgruppe.name}</p>
              {k.zielgruppe.kontext ? <p className="mt-1 max-w-2xl text-muted-foreground">{k.zielgruppe.kontext}</p> : null}
              <div className="mt-6 grid gap-8 sm:grid-cols-2">
                {k.zielgruppe.ziele.length ? (
                  <div>
                    <h3 className="text-sm font-medium">Will erreichen</h3>
                    <ul className="mt-2 flex list-disc flex-col gap-1.5 pl-5 text-muted-foreground">
                      {k.zielgruppe.ziele.map((z) => (
                        <li key={z}>{z}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                {k.zielgruppe.huerden.length ? (
                  <div>
                    <h3 className="text-sm font-medium">Scheitert heute an</h3>
                    <ul className="mt-2 flex list-disc flex-col gap-1.5 pl-5 text-muted-foreground">
                      {k.zielgruppe.huerden.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            </Section>
          ) : null}

          {k.hmw ? (
            <Section title="Leitfrage">
              <p className="max-w-3xl text-2xl leading-snug font-medium tracking-tight md:text-3xl">{k.hmw}</p>
            </Section>
          ) : null}

          {k.flow.length ? (
            <Section title="Der Weg durch den Prototyp">
              <ol className="flex flex-col gap-5">
                {k.flow.map((f, i) => {
                  const to = pathOf(f.screenId)
                  return (
                    <li key={f.titel} className="flex gap-4">
                      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary text-sm font-medium text-primary-foreground tabular-nums">
                        {i + 1}
                      </span>
                      <div className="min-w-0 pt-0.5">
                        <div className="font-medium">
                          {to ? (
                            <Link to={to} className="underline decoration-border underline-offset-4 outline-none hover:decoration-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50">
                              {f.titel}
                            </Link>
                          ) : (
                            f.titel
                          )}
                        </div>
                        <p className="mt-1 max-w-2xl text-muted-foreground">{f.text}</p>
                      </div>
                    </li>
                  )
                })}
              </ol>
            </Section>
          ) : null}

          {k.entscheidungen.length ? (
            <Section title="Design-Entscheidungen">
              <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
                {k.entscheidungen.map((e) => (
                  <div key={e.titel}>
                    <dt className="font-medium">{e.titel}</dt>
                    <dd className="mt-1 text-muted-foreground">{e.warum}</dd>
                  </div>
                ))}
              </dl>
            </Section>
          ) : null}

          {k.barrierefreiheit.length ? (
            <Section title="Barrierefreiheit">
              <ul className="flex max-w-2xl list-disc flex-col gap-1.5 pl-5 text-muted-foreground">
                {k.barrierefreiheit.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </Section>
          ) : null}

          {k.naechsteSchritte.length ? (
            <Section title="Nächste Schritte">
              <ul className="flex max-w-2xl list-disc flex-col gap-1.5 pl-5 text-muted-foreground">
                {k.naechsteSchritte.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </Section>
          ) : null}

          {k.prozess.length ? (
            <Section title="So ist es entstanden">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[32rem] text-left text-sm">
                  <thead className="text-muted-foreground">
                    <tr className="border-b">
                      <th scope="col" className="py-2 pr-4 font-medium">Phase</th>
                      <th scope="col" className="py-2 pr-4 font-medium">Dauer</th>
                      <th scope="col" className="py-2 font-medium">Was passiert ist</th>
                    </tr>
                  </thead>
                  <tbody>
                    {k.prozess.map((p) => (
                      <tr key={p.phase} className="border-b last:border-0">
                        <th scope="row" className="py-2.5 pr-4 align-top font-medium whitespace-nowrap">{p.phase}</th>
                        <td className="py-2.5 pr-4 align-top whitespace-nowrap text-muted-foreground tabular-nums">{p.dauer}</td>
                        <td className="py-2.5 align-top text-muted-foreground">{p.was}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Section>
          ) : null}
        </div>
      </main>
    </div>
  )
}
