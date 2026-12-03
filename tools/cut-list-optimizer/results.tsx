import type { ReactNode, Ref } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Card, CardContent } from "@workspace/ui/components/ui/card"
import {
  ArrowLeftRight,
  ChevronLeft,
  ChevronRight,
  Printer,
} from "@workspace/ui/icons"
import { CuttingDiagram } from "./diagram"
import type { PlanFormat } from "./messages"
import type { Placement, Plan, Sheet, Stock } from "./core/pack"
import { interpolate } from "./messages"
import type { Messages } from "./messages"

type ListedPart = Pick<Placement, "id" | "name" | "length" | "width"> & {
  quantity: number
}

function summarize(parts: Placement[]) {
  const groups = new Map<string, ListedPart>()
  for (const part of parts) {
    const key = `${part.id}:${part.length}:${part.width}`
    const entry = groups.get(key)
    if (entry) entry.quantity++
    else groups.set(key, { ...part, quantity: 1 })
  }
  return [...groups.values()].sort((a, b) =>
    a.id.localeCompare(b.id, "en", { numeric: true })
  )
}

function PartsTable({
  parts,
  messages: m,
  format,
}: {
  parts: ListedPart[]
  messages: Messages
  format: PlanFormat
}) {
  return (
    <table className="cut-list-table w-full text-sm">
      <thead className="bg-muted/65 text-xs text-muted-foreground">
        <tr>
          <th scope="col" className="px-2 py-2 text-start font-medium">
            {m.id}
          </th>
          <th scope="col" className="px-2 py-2 text-start font-medium">
            {m.name}
          </th>
          <th scope="col" className="px-2 py-2 text-start font-medium">
            {m.cutSize}
          </th>
          <th scope="col" className="px-2 py-2 text-end font-medium">
            {m.quantity}
          </th>
        </tr>
      </thead>
      <tbody>
        {parts.map((part) => (
          <tr
            key={`${part.id}:${part.length}:${part.width}`}
            className="border-b border-border"
          >
            <th
              scope="row"
              className="px-2 py-2 text-start font-mono text-xs font-semibold"
            >
              <bdi>{part.id}</bdi>
            </th>
            <td className="px-2 py-2 wrap-anywhere">
              <bdi>{part.name || "—"}</bdi>
            </td>
            <td className="px-2 py-2 tabular-nums">
              <bdi dir="ltr">{format.size(part.length, part.width)}</bdi>
            </td>
            <td className="px-2 py-2 text-end tabular-nums">
              {format.count(part.quantity)}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function Stat({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="min-w-0 rounded-lg border border-border bg-muted/40 p-2.5 sm:p-3">
      <dt className="text-xs wrap-anywhere text-muted-foreground">{label}</dt>
      <dd className="mt-0.5 text-lg font-semibold tabular-nums sm:text-2xl">
        {children}
      </dd>
    </div>
  )
}

function SheetDetails({
  sheet,
  stock,
  number,
  active,
  messages: m,
  format,
}: {
  sheet: Sheet
  stock: Stock
  number: number
  active: boolean
  messages: Messages
  format: PlanFormat
}) {
  const formattedNumber = format.count(number)
  return (
    <section className="cut-list-sheet min-w-0 space-y-3" data-active={active}>
      <header className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <h3 className="font-heading text-base font-semibold">
          {interpolate(m.sheet, "number", formattedNumber)}
        </h3>
        <bdi dir="ltr" className="text-sm text-muted-foreground tabular-nums">
          {format.size(stock.length, stock.width)}
        </bdi>
      </header>
      <figure className="space-y-2">
        <div className="rounded-lg bg-muted/40 p-2">
          <CuttingDiagram
            sheet={sheet}
            stock={stock}
            format={format}
            label={interpolate(m.diagram, "number", formattedNumber)}
          />
        </div>
        <figcaption className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <ArrowLeftRight
              aria-hidden="true"
              className={
                stock.grain === "widthwise" ? "size-3.5 rotate-90" : "size-3.5"
              }
            />
            {m.stockGrain} · {m[stock.grain]}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <i
              aria-hidden="true"
              className="cut-list-kerf-key size-2.5 rounded-xs"
            />
            {m.kerf} <bdi dir="ltr">{format.distance(stock.kerf)}</bdi>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <i
              aria-hidden="true"
              className="cut-list-offcut-key size-2.5 rounded-xs"
            />
            {m.offcut}
          </span>
        </figcaption>
      </figure>
      <PartsTable parts={summarize(sheet.parts)} messages={m} format={format} />
    </section>
  )
}

export function Results({
  plan,
  messages: m,
  title,
  format,
  sheet,
  setSheet,
  heading,
}: {
  plan: Plan | undefined
  messages: Messages
  title: string
  format: PlanFormat
  sheet: number
  setSheet: (sheet: number) => void
  heading: Ref<HTMLHeadingElement>
}) {
  return (
    <Card className="lg:sticky lg:top-4">
      <CardContent className="grid min-w-0 gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2
            ref={heading}
            tabIndex={-1}
            className="font-heading text-lg font-semibold"
          >
            {m.plan}
          </h2>
          {!!plan?.sheets.length && (
            <Button
              type="button"
              variant="outline"
              onClick={() => window.print()}
            >
              <Printer aria-hidden="true" />
              {m.print}
            </Button>
          )}
        </div>
        {plan ? (
          <div className="cut-list-print grid gap-4">
            <h2 className="cut-list-print-title font-heading text-xl font-semibold">
              {title}
            </h2>
            <dl className="grid grid-cols-3 gap-2">
              <Stat label={m.sheets}>{format.count(plan.sheets.length)}</Stat>
              <Stat label={m.placed}>
                <bdi dir="ltr">
                  {format.count(plan.placed)}/{format.count(plan.requested)}
                </bdi>
              </Stat>
              <Stat label={m.yield}>{format.percent(plan.materialYield)}</Stat>
            </dl>
            {plan.unplaced.length > 0 && (
              <section className="space-y-2 rounded-lg border border-border p-3">
                <h3 className="font-semibold">{m.unplaced}</h3>
                <p className="text-sm text-muted-foreground">
                  {m.unplacedHelp}
                </p>
                <PartsTable
                  parts={plan.unplaced}
                  messages={m}
                  format={format}
                />
              </section>
            )}
            {plan.sheets.length > 1 && (
              <div className="cut-list-navigation flex items-center justify-between gap-2">
                <Button
                  type="button"
                  size="icon"
                  variant="outline"
                  disabled={sheet === 0}
                  onClick={() => setSheet(sheet - 1)}
                  aria-label={m.previousSheet}
                >
                  <ChevronLeft className="rtl:rotate-180" aria-hidden="true" />
                </Button>
                <span
                  className="text-sm text-muted-foreground tabular-nums"
                  aria-live="polite"
                >
                  <bdi dir="ltr">
                    {format.count(sheet + 1)} /{" "}
                    {format.count(plan.sheets.length)}
                  </bdi>
                </span>
                <Button
                  type="button"
                  size="icon"
                  variant="outline"
                  disabled={sheet === plan.sheets.length - 1}
                  onClick={() => setSheet(sheet + 1)}
                  aria-label={m.nextSheet}
                >
                  <ChevronRight className="rtl:rotate-180" aria-hidden="true" />
                </Button>
              </div>
            )}
            {plan.sheets.map((data, index) => (
              <SheetDetails
                key={index}
                sheet={data}
                stock={plan.stock}
                number={index + 1}
                active={sheet === index}
                messages={m}
                format={format}
              />
            ))}
          </div>
        ) : (
          <p className="rounded-lg border border-dashed border-border p-4 text-sm text-muted-foreground">
            {m.pending}
          </p>
        )}
      </CardContent>
    </Card>
  )
}
