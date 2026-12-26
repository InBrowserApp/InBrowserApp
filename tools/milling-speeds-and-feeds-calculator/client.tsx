import { useState, useEffect, useId } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { RotateCcw } from "@workspace/ui/icons"
import {
  calculate,
  example,
  format,
  type Field,
  type Unit,
} from "./core/milling"
import type english from "./messages/en.json"
export type Messages = typeof english

export default function MillingCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [inputs, setInputs] = useState(() => example(lang))
  const [unit, setUnit] = useState<Unit>("metric")
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const id = useId()
  const { errors, display, result, low } = calculate(inputs, unit, lang)
  const length = unit === "metric" ? "mm" : "in"
  const speedUnit = unit === "metric" ? "m/min" : "ft/min"
  const feedUnit = length + "/min"
  function field(key: Field, suffix: string) {
    const error = errors[key]
    return (
      <label className="row-span-3 grid min-w-0 grid-rows-subgrid gap-1.5">
        <span className="self-end">
          {m[key]}{" "}
          {suffix && (
            <bdi dir="ltr" className="font-normal text-muted-foreground">
              ({suffix})
            </bdi>
          )}
        </span>
        <Input
          className="h-11 font-normal md:text-base"
          dir="ltr"
          inputMode={
            key === "teeth" || key === "maxRpm" ? "numeric" : "decimal"
          }
          value={display[key]}
          onChange={(e) =>
            setInputs({ ...inputs, [key]: { text: e.target.value, unit } })
          }
          aria-invalid={!!error}
          aria-describedby={error ? id + key : undefined}
        />
        {error && (
          <span id={id + key} role="alert" className="text-destructive">
            {m[error]}
          </span>
        )}
      </label>
    )
  }
  const rows = result
    ? [
        [m.rpm, result.rpm.toFixed(), "RPM"],
        [m.feed, format(result.feed, lang), feedUnit],
        [m.actual, format(result.actual, lang, 6), speedUnit],
        [m.perRev, format(result.perRev, lang), length + "/rev"],
        ...(result.rpm.lt(result.unlimited)
          ? [[m.unlimited, result.unlimited.toFixed(), "RPM"]]
          : []),
      ]
    : []
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 grid-cols-1 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2 [&_button]:h-auto [&_button]:min-h-10 [&_button]:max-w-full [&_button]:whitespace-normal"
    >
      <section className="grid min-w-0 gap-4 rounded-xl border p-4 text-sm font-medium sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base">{m.settings}</h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setInputs(example(lang))
              setUnit("metric")
            }}
          >
            <RotateCcw />
            {m.reset}
          </Button>
        </div>
        <div
          className="flex rounded-lg bg-muted p-1"
          role="group"
          aria-label={m.units}
        >
          {(["metric", "inch"] as const).map((u) => (
            <Button
              size="sm"
              key={u}
              className="min-w-0 flex-1"
              variant={unit === u ? "outline" : "ghost"}
              aria-pressed={unit === u}
              onClick={() => setUnit(u)}
            >
              {m[u]}
            </Button>
          ))}
        </div>
        <div className="grid gap-3 min-[360px]:grid-cols-2">
          {field("diameter", length)}
          {field("teeth", "")}
          {field("speed", speedUnit)}
          {field("chip", length)}
        </div>
        <h3 className="border-t pt-4">{m.limits}</h3>
        <div className="grid gap-3 min-[360px]:grid-cols-2">
          {field("maxRpm", "RPM")}
          {field("maxFeed", feedUnit)}
        </div>
      </section>
      <section className="grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.result}</h2>
          <ToolCopyButton
            disabled={!result}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            value={() =>
              rows
                .map(
                  ([label, value, suffix]) =>
                    label + "\t" + value + " " + suffix
                )
                .join("\n")
            }
          />
        </div>
        <div role="status" className="grid gap-3 text-sm">
          {low && <p className="text-destructive">{m.low}</p>}
          {result && (
            <>
              <dl className="grid grid-cols-2 gap-3 tabular-nums">
                {rows.map(([label, value, suffix], i) => (
                  <div
                    key={label}
                    className={
                      i < 2
                        ? "col-span-2 rounded-lg bg-muted/60 p-3 sm:col-span-1"
                        : "col-span-2 flex flex-wrap justify-between gap-2 border-b pb-2"
                    }
                  >
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd className="font-medium">
                      <bdi dir="ltr">
                        <span className={i < 2 ? "text-2xl" : ""}>{value}</span>{" "}
                        {suffix}
                      </bdi>
                    </dd>
                  </div>
                ))}
              </dl>
              {result.rpmCap && <p className="font-medium">{m.rpmCap}</p>}
              {result.feedCap && <p className="font-medium">{m.feedCap}</p>}
              <p>{m.rounding}</p>
            </>
          )}
        </div>
        <p className="text-sm text-muted-foreground">{m.note}</p>
      </section>
    </fieldset>
  )
}
