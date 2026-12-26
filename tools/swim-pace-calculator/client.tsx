import { useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import {
  clock,
  planSwim,
  readDistance,
  readTime,
  timeFields,
  type Fields,
  type Pool,
  type Source,
} from "./core/pace"
import type english from "./messages/en.json"

export type Messages = typeof english
const empty = { hours: "", minutes: "", seconds: "" }

export default function SwimPaceCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [pool, setPool] = useState<Pool>(25)
  const [distance, setDistance] = useState("400")
  const [input, setInput] = useState<{ source: Source; fields: Fields }>({
    source: "time",
    fields: { hours: "", minutes: "8", seconds: "00" },
  })
  const unit = pool === "yards" ? m.yd : m.m
  const format = new Intl.NumberFormat(lang, {
    minimumIntegerDigits: 2,
    maximumFractionDigits: 2,
    numberingSystem: "latn",
  })
  const number = new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumFractionDigits: 2,
  })
  const size = readDistance(distance, lang)
  const seconds = readTime(input.fields, lang)
  const plan =
    size && seconds ? planSwim(size, pool, seconds, input.source) : null
  const distanceError = distance.trim() && !size
  const timeError =
    !seconds && Object.values(input.fields).some((value) => value.trim())
  const [before, after] = m.pace.split("{distance}")
  const pace = (symbol: string) => (
    <>
      {before}
      <bdi className="whitespace-nowrap" dir="ltr">
        100 {symbol}
      </bdi>
      {after}
    </>
  )
  const rows =
    plan?.splits.map(({ mark, ticks }) => {
      const finish = mark === size
      const prefix = finish
        ? (Number.isInteger(plan.lengths) ? m.finish : m.partial) + " · "
        : ""
      return {
        prefix,
        label: number.format(mark) + " " + unit,
        ticks,
      }
    }) ?? []
  const copy = () =>
    [
      [m.distance, m.elapsed],
      ...rows.map(({ prefix, label, ticks }) => [
        prefix + label,
        clock(ticks, format, "copy"),
      ]),
    ]
      .map((row) => row.join("\t"))
      .join("\n")

  function duration(source: Source) {
    const isPace = source === "pace"
    const editing = source === input.source
    const fields = editing
      ? input.fields
      : plan
        ? timeFields(plan[source], isPace, format)
        : empty
    const invalid = editing && timeError
    const parts: (keyof Fields)[] = isPace
      ? ["minutes", "seconds"]
      : ["hours", "minutes", "seconds"]
    return (
      <fieldset className="min-w-0">
        <legend className="mb-2 font-medium">
          {isPace ? pace(unit) : m.time}
        </legend>
        <div className="grid auto-cols-fr grid-flow-col gap-2">
          {parts.map((part) => (
            <div
              className="grid min-w-0 grid-rows-[1fr_auto] gap-1.5"
              key={part}
            >
              <Label
                className="text-sm leading-snug text-muted-foreground"
                htmlFor={id + source + part}
              >
                {m[part]}
              </Label>
              <Input
                className="h-11 tabular-nums"
                dir="ltr"
                id={id + source + part}
                inputMode={part === "seconds" ? "decimal" : "numeric"}
                placeholder="0"
                value={fields[part]}
                aria-invalid={invalid || undefined}
                aria-describedby={invalid ? id + "error" : id + "hint"}
                onInput={(e) =>
                  setInput({
                    source,
                    fields: { ...fields, [part]: e.currentTarget.value },
                  })
                }
              />
            </div>
          ))}
        </div>
        {invalid && (
          <p id={id + "error"} className="mt-2 text-sm text-destructive">
            {m.timeError}
          </p>
        )}
      </fieldset>
    )
  }

  const metrics = [
    input.source === "pace"
      ? [m.time, plan && clock(plan.time, format)]
      : [pace(unit), plan && clock(plan.pace, format, "pace")],
    pool === "yards"
      ? [pace(m.m), plan && clock(plan.m, format, "pace")]
      : [pace(m.yd), plan && clock(plan.yd, format, "pace")],
    [m.perLength, plan && clock(plan.perLength, format)],
    [m.lengths, plan && number.format(plan.lengths)],
  ] as const
  return (
    <div
      data-tool="swim-pace-calculator"
      className="grid min-w-0 items-start gap-4 wrap-anywhere md:grid-cols-2"
    >
      <div className="grid min-w-0 gap-5 rounded-xl border bg-card p-4 sm:p-5">
        <fieldset className="min-w-0">
          <legend className="mb-2 font-medium">{m.pool}</legend>
          <div className="grid grid-cols-3 gap-2">
            {([25, 50, "yards"] as const).map((value) => (
              <Button
                type="button"
                className="min-h-11 px-1"
                variant={pool === value ? "default" : "outline"}
                dir="ltr"
                aria-pressed={pool === value}
                key={value}
                onClick={() => setPool(value)}
              >
                {value === "yards" ? "25 " + m.yd : value + " " + m.m}
              </Button>
            ))}
          </div>
        </fieldset>
        <div className="grid gap-2">
          <Label htmlFor={id + "distance"} className="text-base">
            {m.distance} ({unit})
          </Label>
          <Input
            id={id + "distance"}
            className="h-11 tabular-nums"
            dir="ltr"
            inputMode="numeric"
            value={distance}
            aria-invalid={distanceError || undefined}
            aria-describedby={distanceError ? id + "distance-error" : undefined}
            onChange={(e) => setDistance(e.currentTarget.value)}
          />
          {distanceError && (
            <p id={id + "distance-error"} className="text-sm text-destructive">
              {m.distanceError}
            </p>
          )}
          <div className="grid grid-cols-5 gap-1.5">
            {(pool === "yards"
              ? [100, 200, 500, 1000, 1650]
              : [100, 200, 400, 800, 1500]
            ).map((n) => (
              <Button
                type="button"
                key={n}
                size="sm"
                className="min-h-10 px-1"
                variant={size === n ? "default" : "outline"}
                aria-pressed={size === n}
                onClick={() => setDistance(String(n))}
              >
                {n}
              </Button>
            ))}
          </div>
        </div>
        {duration("time")}
        {duration("pace")}
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
      </div>
      <section className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <dl aria-live="polite" className="grid grid-cols-2 gap-3">
          {metrics.map(([label, value], index) => (
            <div
              key={index}
              className="flex flex-col justify-between gap-1 rounded-lg bg-muted/60 px-3 py-2.5"
            >
              <dt className="text-sm text-muted-foreground">{label}</dt>
              <dd className="text-xl font-semibold tabular-nums sm:text-2xl">
                <bdi dir="ltr">{value ?? "—"}</bdi>
              </dd>
            </div>
          ))}
        </dl>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold" id={id + "splits"}>
            {m.splits}
          </h2>
          <ToolCopyButton
            key={pool + "-" + size + "-" + plan?.time}
            disabled={!plan}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.copyFailed}
            className="min-h-9"
          />
        </div>
        {rows.length ? (
          <div
            className="max-h-72 overflow-auto rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            role="region"
            aria-labelledby={id + "splits"}
            // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Keep long split tables keyboard-scrollable.
            tabIndex={0}
          >
            <table className="w-full text-sm tabular-nums">
              <thead className="sticky top-0 bg-card text-muted-foreground">
                <tr className="border-b">
                  <th scope="col" className="pb-2 text-start font-medium">
                    {m.distance}
                  </th>
                  <th scope="col" className="pb-2 text-end font-medium">
                    {m.elapsed}
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map(({ prefix, label, ticks }, index) => (
                  <tr
                    key={index}
                    className="border-b last:border-0 last:font-semibold"
                  >
                    <td className="py-2">
                      {prefix}
                      <bdi dir="ltr">{label}</bdi>
                    </td>
                    <td className="py-2 text-end">
                      <bdi dir="ltr">{clock(ticks, format)}</bdi>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            {size && seconds ? m.rangeError : m.empty}
          </p>
        )}
      </section>
    </div>
  )
}
