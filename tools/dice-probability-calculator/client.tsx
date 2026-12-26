import { useEffect, useId, useMemo, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { distribution, odds, percentageFormatter } from "./dice"
import type english from "./messages/en.json"
export type Messages = typeof english

const events = ["exact", "atLeast", "atMost"] as const
const counts = Array.from({ length: 20 }, (_, i) => i + 1)
const sizes = [4, 6, 8, 10, 12, 20, 100]
const action = "h-auto min-h-11 whitespace-normal"
export default function DiceProbabilityCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [count, setCount] = useState(2)
  const [sides, setSides] = useState(6)
  const [input, setInput] = useState("7")
  const dice = useMemo(() => distribution(count, sides), [count, sides])
  const result = odds(dice, input, lang)
  const invalid = !!input.trim() && !result
  const num = useMemo(() => new Intl.NumberFormat(lang).format, [lang])
  const percent = useMemo(
    () => percentageFormatter(dice.total, lang),
    [dice, lang]
  )
  const notation = count + "d" + sides
  const rows = result
    ? events.map((key) => ({
        key,
        label: m[key] + " " + num(result.target),
        probability: percent(result[key]),
        fraction: num(result[key]) + " / " + num(dice.total),
      }))
    : []
  const copy = rows.length
    ? [
        notation,
        ...rows.map(
          (row) =>
            row.label + ": " + row.probability + " (" + row.fraction + ")"
        ),
      ].join("\n")
    : ""
  const table = useMemo(() => {
    const peak = Number(dice.ways[Math.floor(dice.ways.length / 2)])
    return dice.ways.map((ways, i) => ({
      sum: dice.minimum + i,
      label: num(dice.minimum + i),
      ways: num(ways),
      percent: percent(ways),
      width: (Number(ways) * 100) / peak,
    }))
  }, [dice, num, percent])
  function select(
    key: "count" | "sides",
    value: number,
    options: number[],
    update: (value: number) => void
  ) {
    return (
      <div className="grid min-w-0 gap-1.5">
        <Label htmlFor={id + key} className="leading-snug">
          {m[key]}
        </Label>
        <select
          id={id + key}
          className="h-11 min-w-0 rounded-md border border-input bg-background px-3 text-base text-foreground focus-visible:border-ring focus-visible:outline-2 focus-visible:outline-ring/50"
          value={value}
          onChange={(e) => update(Number(e.target.value))}
        >
          {options.map((n) => (
            <option key={n} value={n}>
              {num(n)}
            </option>
          ))}
        </select>
      </div>
    )
  }
  return (
    <div className="grid min-w-0 gap-5 [overflow-wrap:anywhere]">
      <div className="grid min-w-0 gap-4 md:grid-cols-2">
        <fieldset
          disabled={!ready}
          className="grid min-w-0 content-start gap-4 rounded-xl border p-4 sm:p-5"
        >
          <div className="grid grid-cols-2 items-end gap-3">
            {select("count", count, counts, setCount)}
            {select("sides", sides, sizes, setSides)}
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor={id + "target"}>{m.target}</Label>
            <Input
              id={id + "target"}
              value={input}
              inputMode="numeric"
              dir="ltr"
              className="h-11 md:text-base"
              autoComplete="off"
              aria-invalid={invalid}
              aria-describedby={id + "range"}
              onChange={(e) => setInput(e.target.value)}
            />
            <p
              id={id + "range"}
              className={
                invalid
                  ? "text-sm text-destructive"
                  : "text-sm text-muted-foreground"
              }
              aria-live="polite"
            >
              {invalid ? (
                m.invalid
              ) : (
                <>
                  {m.range}:{" "}
                  <bdi dir="ltr">
                    {num(count)}–{num(count * sides)}
                  </bdi>
                </>
              )}
            </p>
          </div>
          <Button
            variant="outline"
            className={action + " justify-self-start"}
            onClick={() => {
              setCount(2)
              setSides(6)
              setInput("7")
            }}
          >
            {m.reset}
          </Button>
        </fieldset>
        <div className="grid min-w-0 content-start gap-4 rounded-xl border bg-muted/30 p-4 sm:p-5">
          <h2 className="font-medium">
            <bdi>{notation}</bdi> · {m.probability}
          </h2>
          <dl
            aria-live="polite"
            aria-atomic="true"
            className="grid gap-3 tabular-nums"
          >
            {rows.map((row) => (
              <div
                key={row.key}
                className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1"
              >
                <dt>{row.label}</dt>
                <dd className="grid min-w-0 text-end">
                  <bdi dir="ltr" className="text-lg font-semibold">
                    {row.probability}
                  </bdi>
                  <bdi dir="ltr" className="text-xs text-muted-foreground">
                    {row.fraction}
                  </bdi>
                </dd>
              </div>
            ))}
          </dl>
          <ToolCopyButton
            key={copy}
            size="default"
            className={action}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
      </div>
      <section className="grid min-w-0 gap-3">
        <h2 className="font-medium" id={id + "dist"}>
          {m.distribution}
        </h2>
        <div
          className="max-h-96 overflow-auto rounded-xl border"
          role="region"
          aria-labelledby={id + "dist"}
          // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Allow keyboard scrolling through all possible sums.
          tabIndex={0}
          key={notation}
        >
          <table
            className="w-full table-fixed text-start text-sm tabular-nums"
            aria-labelledby={id + "dist"}
          >
            <thead className="sticky top-0 z-10 bg-muted text-start">
              <tr>
                <th className="w-1/4 px-1.5 py-2 text-start sm:px-3">
                  {m.sum}
                </th>
                <th className="px-1.5 py-2 text-end sm:px-3">{m.ways}</th>
                <th className="px-1.5 py-2 text-end sm:px-3">
                  <span className="sr-only sm:not-sr-only">
                    {m.probability}
                  </span>
                  <span aria-hidden="true" className="sm:hidden">
                    %
                  </span>
                </th>
              </tr>
            </thead>
            <tbody>
              {table.map((r) => (
                <tr
                  key={r.sum}
                  className={
                    r.sum === result?.target
                      ? "border-t bg-muted font-bold"
                      : "border-t"
                  }
                >
                  <th
                    scope="row"
                    className="px-1.5 py-2 text-start font-[inherit] sm:px-3"
                  >
                    {r.label}
                  </th>
                  <td className="px-1.5 py-2 text-end sm:px-3">{r.ways}</td>
                  <td className="relative px-1.5 py-2 text-end sm:px-3">
                    <span
                      aria-hidden="true"
                      className="absolute inset-y-1 start-0 rounded-sm bg-primary/15"
                      style={{ width: r.width + "%" }}
                    />
                    <bdi dir="ltr" className="relative">
                      {r.percent}
                    </bdi>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
