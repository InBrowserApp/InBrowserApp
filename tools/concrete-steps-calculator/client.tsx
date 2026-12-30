import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input as TextInput } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  calculate,
  example,
  blank,
  lengths,
  yields,
  volumes,
  type Field,
} from "./core/steps"
import type english from "./messages/en.json"
export type Messages = typeof english

export default function ConcreteStepsCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [input, setInput] = useState(blank)
  const { errors, result } = calculate(input, lang)
  const empty =
    !input.count &&
    !input.width &&
    !input.rise &&
    !input.tread &&
    !input.top &&
    !input.yield &&
    input.extra === "0"
  const dimensions = result
    ? ([
        [m.height, result.height],
        [m.run, result.run],
      ] as const)
    : []
  function measurement(n: string, unit: string) {
    const value = n + " " + unit
    return lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value
  }
  const lines = dimensions.map(
    ([label, v]) => label + ": " + measurement(v, "m")
  )
  for (const { unit, net, order } of result?.rows ?? [])
    lines.push(
      m.net +
        ": " +
        measurement(net, unit) +
        " · " +
        m.order +
        ": " +
        measurement(order, unit)
    )
  if (result?.bags) lines.push(m.bags + ": " + result.bags, m.rounding)
  const copy = lines.join("\n")
  function field(key: Field) {
    const error = errors[key]
    const hint = key === "top" ? m.same : key === "yield" ? m.hint : null
    const unit = key === "count" || key === "extra" ? null : input.units[key]
    return (
      <div className="grid min-w-0 gap-1.5">
        <Label htmlFor={id + key} className="leading-snug">
          {m[key]}
        </Label>
        <div className="flex min-w-0 gap-2">
          <TextInput
            id={id + key}
            className="h-11 min-w-0 md:text-base"
            dir="ltr"
            autoComplete="off"
            inputMode={key === "count" ? "numeric" : "decimal"}
            value={input[key]}
            aria-invalid={!!error}
            aria-describedby={
              [hint && id + key + "hint", error && id + key + "error"]
                .filter(Boolean)
                .join(" ") || undefined
            }
            onChange={(e) =>
              setInput({
                ...input,
                [key]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
              })
            }
          />
          {unit && (
            <select
              className="h-11 w-20 shrink-0 rounded-md border border-input bg-background px-2"
              dir="ltr"
              aria-label={m[key] + " · " + m.unit}
              value={unit}
              onChange={(e) =>
                setInput({
                  ...input,
                  units: { ...input.units, [key]: e.target.value },
                })
              }
            >
              {Object.keys(key === "yield" ? yields : lengths).map((u) => (
                <option key={u}>{u}</option>
              ))}
            </select>
          )}
        </div>
        {hint && (
          <p id={id + key + "hint"} className="text-sm text-muted-foreground">
            {hint}
          </p>
        )}
        {error && (
          <p
            id={id + key + "error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-medium">{m.inputs}</span>
          <Button
            variant="ghost"
            size="sm"
            className="h-auto min-h-10 whitespace-normal"
            onClick={() => {
              setInput(empty ? example : { ...blank, units: input.units })
              document.getElementById(id + "count")?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-x-3 gap-y-2 [&>div]:row-span-3 [&>div]:grid-rows-subgrid">
          {field("count")}
          {field("extra")}
        </div>
        {field("rise")}
        {field("tread")}
        {field("width")}
        {field("top")}
        {field("yield")}
      </fieldset>
      <div className="grid min-w-0 gap-5 rounded-xl border bg-card p-4 sm:p-5">
        {result && (
          <figure className="grid gap-3">
            <figcaption className="font-medium">{m.side}</figcaption>
            <svg
              aria-hidden="true"
              className="h-36 w-full overflow-visible"
              viewBox={`0 0 ${result.fullRun} ${result.fullHeight}`}
            >
              <path
                className="fill-primary/15 stroke-primary"
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
                d={`M0 ${result.fullHeight} ${("v-" + result.rise + " h" + result.step + " ").repeat(result.count - 1)}V0 H${result.fullRun} V${result.fullHeight} Z`}
              />
              <path
                strokeWidth="4"
                vectorEffect="non-scaling-stroke"
                className="stroke-primary"
                d={`M${result.fullRun} 0 h-${result.top}`}
              />
            </svg>
            <dl className="grid gap-1 text-sm">
              {dimensions.map(([label, value]) => (
                <div
                  key={label}
                  className="flex flex-wrap justify-between gap-1"
                >
                  <dt>{label}</dt>
                  <dd>
                    <bdi dir="ltr">{value} m</bdi>
                  </dd>
                </div>
              ))}
            </dl>
          </figure>
        )}
        <div aria-live="polite" className="grid gap-4">
          <table className="w-full table-fixed text-start tabular-nums">
            <thead>
              <tr>
                <th scope="col" className="w-12 sm:w-16">
                  <span className="sr-only">{m.unit}</span>
                </th>
                {[m.net, m.order].map((label) => (
                  <th
                    key={label}
                    scope="col"
                    className="ps-2 pb-3 text-start text-xs font-medium sm:text-sm"
                  >
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {Object.keys(volumes).map((unit, i) => (
                <tr key={unit} className="border-t">
                  <th scope="row" className="py-3 text-start font-medium">
                    <bdi dir="ltr">{unit}</bdi>
                  </th>
                  <td className="ps-2">
                    <bdi dir="ltr">{result?.rows[i]?.net ?? "—"}</bdi>
                  </td>
                  <td className="ps-2 text-lg font-semibold">
                    <bdi dir="ltr">{result?.rows[i]?.order ?? "—"}</bdi>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {input.yield.trim() && (
            <div className="flex flex-wrap items-center justify-between gap-2 border-t pt-4">
              <span>{m.bags}</span>
              <strong className="text-2xl tabular-nums">
                {result?.bags ?? "—"}
              </strong>
              {result && (
                <p className="basis-full text-sm text-muted-foreground">
                  {m.rounding}
                </p>
              )}
            </div>
          )}
        </div>
        <ToolCopyButton
          key={copy}
          value={copy}
          disabled={!ready}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
          className="h-auto min-h-10 max-w-full justify-self-start whitespace-normal"
        />
      </div>
    </div>
  )
}
