import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { RotateCcw } from "@workspace/ui/icons"
import { calculate, example, type Field, type Unit } from "./core/bend"
import { Diagram } from "./diagram"
import type english from "./messages/en.json"

export type Messages = typeof english

export default function BendAllowanceCalculator({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const id = useId()
  const [inputs, setInputs] = useState(() => example(lang))
  const [unit, setUnit] = useState<Unit>("mm")
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const { errors, display, result } = calculate(inputs, unit, lang)

  function field(key: Field) {
    const error = errors[key]
    const suffix = key === "factor" ? "" : key === "angle" ? "°" : unit
    return (
      <div className="row-span-3 grid min-w-0 grid-rows-subgrid gap-1.5">
        <label className="self-end font-medium" htmlFor={id + key}>
          {m[key]}{" "}
          {suffix && (
            <bdi className="font-normal text-muted-foreground" dir="ltr">
              ({suffix})
            </bdi>
          )}
        </label>
        <Input
          id={id + key}
          dir="ltr"
          inputMode="decimal"
          className="h-11 px-2 md:text-base"
          value={display[key]}
          onChange={(e) =>
            setInputs({ ...inputs, [key]: { text: e.target.value, unit } })
          }
          aria-invalid={!!error}
          aria-describedby={error ? id + key + "err" : undefined}
        />
        {error && (
          <p className="text-destructive" role="alert" id={id + key + "err"}>
            {m[error]}
          </p>
        )}
      </div>
    )
  }

  function results() {
    if (!result) return null
    const options = { maximumSignificantDigits: 7, useGrouping: false }
    const fmt = new Intl.NumberFormat(lang, options)
    // The setback doubles as the shortest acceptable leg. A copied value
    // rounded down could otherwise fail the full-precision length check.
    const minimumOptions = { ...options, roundingMode: "ceil" } as const
    const minimum = new Intl.NumberFormat(lang, minimumOptions)
    const rows = (
      ["flat", "allowance", "deduction", "setback", "angle", "inside"] as const
    ).map((key) => {
      const value = result[key]
      const suffix = key === "angle" || key === "inside" ? "°" : " " + unit
      return {
        key,
        value:
          value === undefined
            ? ""
            : (key === "setback" ? minimum : fmt).format(value) + suffix,
      }
    })
    const text = rows
      .filter((row) => row.value)
      .map(({ key, value }) => m[key] + "\t" + value)
      .join("\n")
    return (
      <section className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.results}</h2>
          <ToolCopyButton
            key={text}
            value={text}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        <dl role="status" className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
          {rows.map(({ key, value }) => (
            <div
              key={key}
              className={
                key === "flat"
                  ? "col-span-2 flex flex-wrap items-center justify-between gap-2 rounded-lg bg-muted px-3 py-2"
                  : key === "angle" || key === "inside"
                    ? "grid content-between gap-1"
                    : "col-span-2 flex flex-wrap justify-between gap-2"
              }
            >
              <dt className="text-muted-foreground">
                {key === "angle" && (
                  <span className="me-2 inline-block size-2.5 rounded-full bg-blue-600 dark:bg-blue-400" />
                )}
                {key === "inside" && (
                  <span className="me-2 inline-block size-2.5 rounded-full bg-emerald-600 dark:bg-emerald-400" />
                )}
                {m[key]}
              </dt>
              <dd
                className={
                  key === "flat"
                    ? "text-xl font-semibold tabular-nums"
                    : "font-medium tabular-nums"
                }
              >
                <bdi dir="ltr">{value || "—"}</bdi>
              </dd>
            </div>
          ))}
        </dl>
        <Diagram angle={result.angle} label={m.diagram} />
      </section>
    )
  }

  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 grid-cols-1 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2 [&_button]:h-auto [&_button]:min-h-10 [&_button]:max-w-full [&_button]:whitespace-normal"
    >
      <div className="grid min-w-0 grid-cols-2 gap-x-3 gap-y-3 rounded-xl border bg-card p-4 text-sm sm:p-5">
        <div className="col-span-2 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-medium">{m.settings}</h2>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => {
              setInputs(example(lang))
              setUnit("mm")
            }}
          >
            <RotateCcw />
            {m.reset}
          </Button>
        </div>
        <div role="group" aria-label={m.unit} className="col-span-2 flex gap-2">
          {(["mm", "in"] as const).map((u) => (
            <Button
              key={u}
              variant={u === unit ? "default" : "outline"}
              className="flex-1"
              aria-pressed={u === unit}
              onClick={() => setUnit(u)}
            >
              {u}
            </Button>
          ))}
        </div>
        {field("thickness")}
        {field("radius")}
        {field("angle")}
        {field("factor")}
        <p className="col-span-2 text-muted-foreground">{m.fromFlat}</p>
        {field("a")}
        {field("b")}
        <p className="col-span-2 text-muted-foreground">{m.corner}</p>
      </div>
      {results()}
    </fieldset>
  )
}
