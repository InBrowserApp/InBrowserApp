import { useState, useId, useEffect } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Eraser } from "@workspace/ui/icons"
import { road, mtb, blank, calculate, type Unit } from "./core/gears"
import type english from "./messages/en.json"

export type Messages = typeof english
const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"
const button = "h-auto min-h-11 max-w-full whitespace-normal"
export default function BikeGearCalculator({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const id = useId()
  const [input, set] = useState(road)
  const [unit, setUnit] = useState<Unit>("km/h")
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const { rows, errors, range } = calculate(input, lang, unit)
  const format = new Intl.NumberFormat(lang, {
    maximumFractionDigits: 2,
    useGrouping: false,
  })
  const speed = (v: number) =>
    v < 0.1
      ? v.toLocaleString(lang, { maximumSignificantDigits: 2 })
      : format.format(v)
  const headers = [
    m.pair,
    m.speed + " (" + unit + ")",
    m.ratio,
    m.rollout,
    m.inches,
  ]
  const table = rows?.map((row) => [
    format.format(row.f),
    format.format(row.r),
    speed(row.speed),
    format.format(row.ratio),
    format.format(row.rollout),
    format.format(row.inches),
  ])
  const pair = ([front, rear]: string[]) => front + " × " + rear
  const copy = table
    ? [[m.front, m.rear, ...headers.slice(1)], ...table]
        .map((line) => line.join("\t"))
        .join("\n")
    : ""
  function field(k: keyof typeof input) {
    const list = k === "front" || k === "rear"
    return (
      <div className="grid min-w-0 content-start gap-1.5">
        <label htmlFor={id + k} className="self-end text-sm font-medium">
          {m[k]}
        </label>
        <Input
          id={id + k}
          className="h-11 min-w-0 tabular-nums md:text-base"
          value={input[k]}
          dir="ltr"
          inputMode={list ? "text" : "numeric"}
          autoComplete="off"
          maxLength={list ? 120 : 12}
          onChange={(e) =>
            set({
              ...input,
              [k]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
            })
          }
          aria-invalid={!!errors[k]}
          aria-describedby={
            errors[k] ? id + k + "error" : list ? id + "hint" : undefined
          }
        />
        {errors[k] && (
          <p
            role="alert"
            className="text-sm text-destructive"
            id={id + k + "error"}
          >
            {m[`${k}Error`]}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      <fieldset disabled={!ready} className={panel}>
        <div className={bar}>
          <h2 className="font-semibold">{m.setup}</h2>
          <Button
            size="sm"
            variant="ghost"
            className={button}
            onClick={() => {
              set(blank)
              document.getElementById(id + "front")?.focus()
            }}
          >
            <Eraser />
            {m.clear}
          </Button>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            className={button}
            variant="outline"
            onClick={() => set(road)}
          >
            {m.road}
          </Button>
          <Button
            size="sm"
            className={button}
            variant="outline"
            onClick={() => set(mtb)}
          >
            {m.mtb}
          </Button>
        </div>
        {field("front")}
        {field("rear")}
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
        <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 [&>div]:row-span-3 [&>div]:grid-rows-subgrid">
          {field("wheel")}
          {field("cadence")}
        </div>
        <label className={bar + " text-sm font-medium"}>
          {m.speedUnit}
          <select
            className="h-11 rounded-lg border border-input bg-background px-3 dark:scheme-dark"
            dir="ltr"
            value={unit}
            onChange={(e) => setUnit(e.target.value as Unit)}
          >
            <option>km/h</option>
            <option>mph</option>
          </select>
        </label>
      </fieldset>
      <section className={panel}>
        <div className={bar}>
          <h2 id={id + "chart"} className="font-semibold">
            {m.chart}
          </h2>
          <ToolCopyButton
            disabled={!ready}
            value={copy}
            key={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className={button}
          />
        </div>
        {table ? (
          <>
            <div role="status" className="grid gap-2">
              {table.length > 1 && (
                <dl className="grid grid-cols-3 gap-2 rounded-lg bg-muted p-3 text-xs sm:text-sm">
                  {[
                    [m.low, pair(table[0]!)],
                    [m.high, pair(table.at(-1)!)],
                    [
                      m.range,
                      range!.toLocaleString(lang, {
                        style: "percent",
                        maximumFractionDigits: 1,
                      }),
                    ],
                  ].map(([label, value]) => (
                    <div
                      className="flex flex-col justify-between gap-1"
                      key={label}
                    >
                      <dt className="text-muted-foreground">{label}</dt>
                      <dd className="font-semibold tabular-nums sm:text-lg">
                        <bdi dir="ltr">{value}</bdi>
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
              <output
                className="text-center text-xl font-semibold tabular-nums"
                dir="ltr"
                aria-label={m.speed}
              >
                {table[0]![2]}
                {table.length > 1 && " – " + table.at(-1)![2]} {unit}
              </output>
            </div>
            <div
              role="region"
              aria-labelledby={id + "chart"}
              // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Allow keyboard scrolling across the gear chart.
              tabIndex={0}
              className="max-h-96 min-w-0 overflow-auto rounded-lg border focus-visible:ring-2 focus-visible:ring-ring"
            >
              <table
                aria-labelledby={id + "chart"}
                className="w-full text-center text-sm tabular-nums"
              >
                <thead className="sticky top-0 z-10 bg-muted">
                  <tr>
                    {headers.map((h) => (
                      <th
                        key={h}
                        scope="col"
                        className="min-w-16 bg-muted px-2 py-2 font-medium [overflow-wrap:normal] first:sticky first:start-0"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {table.map((row) => (
                    <tr key={pair(row)} className="hover:bg-muted/60">
                      <th
                        scope="row"
                        className="sticky start-0 bg-card px-2 py-2 font-medium whitespace-nowrap"
                      >
                        <bdi dir="ltr">{pair(row)}</bdi>
                      </th>
                      {row.slice(2).map((v, i) => (
                        <td
                          key={headers[i + 1]}
                          className="px-2 py-2 whitespace-nowrap first-of-type:font-semibold"
                        >
                          <bdi dir="ltr">{v}</bdi>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        ) : !Object.keys(errors).length ? (
          <p className="text-sm text-muted-foreground">{m.empty}</p>
        ) : null}
      </section>
    </div>
  )
}
