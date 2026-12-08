/* Theme-Probe (#/_kit): zeigt Tokens, Schrift und die wichtigsten Komponenten im aktuellen Theme.
   Nach jeder Änderung an theme.css / fonts.ts einmal `pnpm shot /_kit --desktop --full` ansehen —
   so fallen schwacher Kontrast, falsche Schrift oder unpassender Radius auf, bevor Screens gebaut sind. */
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"
import { CalendarDays, Check, Inbox, Info, Search, TriangleAlert } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart"
import { Checkbox } from "@/components/ui/checkbox"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item"
import { Marker, MarkerContent } from "@/components/ui/marker"
import { Message, MessageContent } from "@/components/ui/message"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Skeleton } from "@/components/ui/skeleton"
import { Spinner } from "@/components/ui/spinner"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { fmt } from "@/lib/utils"

const tokens = [
  ["background", "foreground"],
  ["card", "card-foreground"],
  ["primary", "primary-foreground"],
  ["secondary", "secondary-foreground"],
  ["muted", "muted-foreground"],
  ["accent", "accent-foreground"],
  ["destructive", "destructive-foreground"],
  ["success", "success-foreground"],
  ["warning", "warning-foreground"],
  ["info", "info-foreground"],
] as const

const chartData = [
  { tag: "Mo", wert: 12 },
  { tag: "Di", wert: 19 },
  { tag: "Mi", wert: 9 },
  { tag: "Do", wert: 23 },
  { tag: "Fr", wert: 16 },
]
const chartConfig = { wert: { label: "Aufträge", color: "var(--chart-1)" } } satisfies ChartConfig

function Block({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={className}>
      <h2 className="mb-3 text-sm font-medium text-muted-foreground">{title}</h2>
      {children}
    </section>
  )
}

export function KitCheck() {
  return (
    <div className="min-h-svh bg-background text-foreground">
      <main className="mx-auto grid max-w-6xl gap-10 px-6 py-10 lg:grid-cols-2">
        <Block title="Schrift" className="lg:col-span-2">
          <h1 className="text-5xl leading-[1.05] font-semibold tracking-tight">Überschrift groß: Wärme für Größe 48</h1>
          <p className="mt-3 text-2xl font-medium tracking-tight" style={{ fontFamily: "var(--font-display)" }}>
            Zweite Ebene – Übersicht, Maße, Qualität, Jürgen Groß
          </p>
          <p className="mt-3 max-w-2xl text-base leading-relaxed">
            Fließtext in 16 Pixeln. Franz jagt im komplett verwahrlosten Taxi quer durch Bayern. Zahlen: {fmt.eur(1234.5)} · {fmt.date(new Date())} ·{" "}
            {fmt.pct(0.42)}.
          </p>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">Gedämpfter Text in 14 Pixeln – muss auf dem Grund noch gut lesbar sein (mindestens 4,5:1).</p>
          <p className="mt-2 font-mono text-sm">Mono: AUF-2026-0417 · 0O 1lI</p>
        </Block>

        <Block title="Farben (Fläche mit ihrer Textfarbe)" className="lg:col-span-2">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
            {tokens.map(([bg, fg]) => (
              <div key={bg} className="rounded-lg border p-3 text-sm" style={{ background: `var(--${bg})`, color: `var(--${fg})` }}>
                <div className="font-medium">{bg}</div>
                <div>Text Aa 123</div>
              </div>
            ))}
          </div>
          <div className="mt-2 flex gap-2">
            {[1, 2, 3, 4, 5].map((n) => (
              <div key={n} className="h-8 flex-1 rounded-md" style={{ background: `var(--chart-${n})` }} title={`chart-${n}`} />
            ))}
          </div>
        </Block>

        <Block title="Aktionen">
          <div className="flex flex-wrap items-center gap-2">
            <Button>Termin buchen</Button>
            <Button variant="secondary">Sekundär</Button>
            <Button variant="outline">Kontur</Button>
            <Button variant="ghost">Dezent</Button>
            <Button variant="destructive">Löschen</Button>
            <Button variant="link">Link</Button>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <Button size="sm">Klein</Button>
            <Button size="lg">
              <Check data-icon="inline-start" aria-hidden />
              Groß mit Icon
            </Button>
            <Button size="icon" variant="outline" aria-label="Suchen">
              <Search aria-hidden />
            </Button>
            <Button disabled>
              <Spinner data-icon="inline-start" />
              Wird gespeichert …
            </Button>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Badge>Neu</Badge>
            <Badge variant="secondary">Entwurf</Badge>
            <Badge variant="outline">Offen</Badge>
            <Badge variant="destructive">Überfällig</Badge>
            <Badge className="bg-success text-success-foreground">Erledigt</Badge>
            <Badge className="bg-warning text-warning-foreground">Wartet</Badge>
            <Badge className="bg-info text-info-foreground">Info</Badge>
          </div>
          <div className="mt-4">
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline">Dialog öffnen</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Auftrag abschließen?</DialogTitle>
                  <DialogDescription>Die Kundin bekommt danach die Rechnung per E-Mail.</DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <Button variant="outline">Noch nicht</Button>
                  <Button>Auftrag abschließen</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </Block>

        <Block title="Formular">
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="kit-name">Name</FieldLabel>
              <Input id="kit-name" defaultValue="Meryem Aydın" autoComplete="off" />
            </Field>
            <Field data-invalid>
              <FieldLabel htmlFor="kit-mail">E-Mail</FieldLabel>
              <Input id="kit-mail" defaultValue="meryem@" aria-invalid autoComplete="off" />
              <FieldError>Die Adresse ist unvollständig. Es fehlt der Teil nach dem @.</FieldError>
            </Field>
            <Field>
              <FieldLabel htmlFor="kit-suche">Suche</FieldLabel>
              <InputGroup>
                <InputGroupAddon>
                  <Search aria-hidden />
                </InputGroupAddon>
                <InputGroupInput id="kit-suche" placeholder="Auftrag oder Kundin suchen …" />
              </InputGroup>
              <FieldDescription>Hilfetext unter dem Feld.</FieldDescription>
            </Field>
            <Field>
              <FieldLabel htmlFor="kit-gewerk">Gewerk</FieldLabel>
              <Select defaultValue="maler">
                <SelectTrigger id="kit-gewerk" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="maler">Malerarbeiten</SelectItem>
                    <SelectItem value="boden">Bodenbeläge</SelectItem>
                    <SelectItem value="putz">Putz und Fassade</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>
            <ToggleGroup type="single" defaultValue="woche" variant="outline" aria-label="Zeitraum">
              <ToggleGroupItem value="tag">Tag</ToggleGroupItem>
              <ToggleGroupItem value="woche">Woche</ToggleGroupItem>
              <ToggleGroupItem value="monat">Monat</ToggleGroupItem>
            </ToggleGroup>
            <Field orientation="horizontal">
              <Checkbox id="kit-check" defaultChecked />
              <FieldLabel htmlFor="kit-check" className="font-normal">
                Bestätigung per E-Mail senden
              </FieldLabel>
            </Field>
            <Field orientation="horizontal">
              <Switch id="kit-switch" defaultChecked />
              <FieldLabel htmlFor="kit-switch" className="font-normal">
                Erinnerung am Vortag
              </FieldLabel>
            </Field>
          </FieldGroup>
        </Block>

        <Block title="Karte, Liste, Status">
          <Card>
            <CardHeader>
              <CardTitle>Wohnung Lindenstraße 12</CardTitle>
              <CardDescription>Malerarbeiten · 3 Räume · Beginn Montag</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              <div className="flex items-baseline justify-between">
                <span className="text-sm text-muted-foreground">Fortschritt</span>
                <span className="text-sm tabular-nums">60 %</span>
              </div>
              <Progress value={60} aria-label="Fortschritt" />
            </CardContent>
            <CardFooter className="gap-2">
              <Button size="sm">Öffnen</Button>
              <Button size="sm" variant="ghost">
                Später
              </Button>
            </CardFooter>
          </Card>
          <ItemGroup className="mt-4 gap-2">
            <Item variant="outline" role="listitem">
              <ItemMedia>
                <Avatar>
                  <AvatarFallback>JG</AvatarFallback>
                </Avatar>
              </ItemMedia>
              <ItemContent>
                <ItemTitle>Jürgen Groß</ItemTitle>
                <ItemDescription>Angebot wartet seit 3 Tagen auf Antwort</ItemDescription>
              </ItemContent>
              <ItemActions>
                <Button size="sm" variant="outline">
                  Nachfassen
                </Button>
              </ItemActions>
            </Item>
            <Item variant="muted" role="listitem">
              <ItemMedia variant="icon">
                <CalendarDays aria-hidden />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>Aufmaß bei Familie Öztürk</ItemTitle>
                <ItemDescription>Morgen, 08:30 Uhr · Hauptstraße 4</ItemDescription>
              </ItemContent>
            </Item>
          </ItemGroup>
          <div className="mt-4 flex flex-col gap-2">
            <Alert>
              <Info aria-hidden />
              <AlertTitle>Hinweis</AlertTitle>
              <AlertDescription>Zwei Angebote laufen diese Woche ab.</AlertDescription>
            </Alert>
            <Alert variant="destructive">
              <TriangleAlert aria-hidden />
              <AlertTitle>Speichern fehlgeschlagen</AlertTitle>
              <AlertDescription>Keine Verbindung. Die Eingaben bleiben erhalten, bitte erneut versuchen.</AlertDescription>
            </Alert>
          </div>
        </Block>

        <Block title="Tabs, Tabelle, Diagramm">
          <Tabs defaultValue="offen">
            <TabsList>
              <TabsTrigger value="offen">Offen</TabsTrigger>
              <TabsTrigger value="erledigt">Erledigt</TabsTrigger>
            </TabsList>
            <TabsContent value="offen">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Auftrag</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Summe</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">AUF-0417</TableCell>
                    <TableCell>
                      <Badge variant="secondary">In Arbeit</Badge>
                    </TableCell>
                    <TableCell className="text-right tabular-nums">{fmt.eur(2480)}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">AUF-0418</TableCell>
                    <TableCell>
                      <Badge variant="outline">Angebot</Badge>
                    </TableCell>
                    <TableCell className="text-right tabular-nums">{fmt.eur(915.5)}</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TabsContent>
            <TabsContent value="erledigt">
              <p className="text-sm text-muted-foreground">Erledigte Aufträge.</p>
            </TabsContent>
          </Tabs>
          <ChartContainer config={chartConfig} className="mt-4 h-40 w-full">
            <BarChart data={chartData} accessibilityLayer>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="tag" tickLine={false} axisLine={false} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="wert" fill="var(--color-wert)" radius={4} />
            </BarChart>
          </ChartContainer>
        </Block>

        <Block title="Leer, Laden, Gespräch">
          <Empty className="border">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <Inbox aria-hidden />
              </EmptyMedia>
              <EmptyTitle>Noch keine Aufträge</EmptyTitle>
              <EmptyDescription>Lege den ersten Auftrag an, dann erscheint er hier.</EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button size="sm">Auftrag anlegen</Button>
            </EmptyContent>
          </Empty>
          <div className="mt-4 flex items-center gap-3">
            <Skeleton className="size-10 rounded-full" />
            <div className="flex flex-1 flex-col gap-2">
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-4 w-1/3" />
            </div>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            <span className="shimmer">Assistent denkt nach …</span>
          </p>
          <div className="mt-4 flex flex-col gap-3">
            <Marker variant="separator">
              <MarkerContent>Heute</MarkerContent>
            </Marker>
            <Message align="start">
              <MessageContent>
                <Bubble variant="muted">
                  <BubbleContent>Passt Ihnen Donnerstag um 8 Uhr für das Aufmaß?</BubbleContent>
                </Bubble>
              </MessageContent>
            </Message>
            <Message align="end">
              <MessageContent>
                <Bubble align="end">
                  <BubbleContent>Ja, Donnerstag passt gut.</BubbleContent>
                </Bubble>
              </MessageContent>
            </Message>
          </div>
        </Block>
      </main>
    </div>
  )
}
