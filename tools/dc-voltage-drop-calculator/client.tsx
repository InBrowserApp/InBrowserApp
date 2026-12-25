import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, fields, gauges, type Values } from "./core/drop"
import type english from "./messages/en.json"

export type Messages = typeof english
const readings = ["load", "loss", "resistance"] as const
const panel = "grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
const select =
  "h-11 rounded-md border bg-background px-2 text-base dark:scheme-dark"
const action = "h-auto min-h-11 max-w-full whitespace-normal"

export default function DcVoltageDropCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const example: Values = {
    voltage: "12",
    current: "5",
    length: "10",
    size: (2.5).toLocaleString(lang),
    lengthUnit: "m",
    sizeUnit: "mm²",
    gauge: "14",
    material: "copper",
  }
  const [input, setInput] = useState(example)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const { result, invalid, excess } = calculate(input, lang)
  const awg = input.sizeUnit === "AWG"
  const rows = awg ? ([...readings, "area"] as const) : readings
  const units = {
    voltage: "V",
    current: "A",
    length: input.lengthUnit,
    size: input.sizeUnit,
  }
  const empty = fields.every((k) => !input[k].trim())
  const copy = result
    ? [
        m[input.material],
        ...fields.map(
          (k) =>
            m[k] +
            ": " +
            (k === "size" && awg ? input.gauge : input[k].trim()) +
            " " +
            units[k]
        ),
        ...(["drop", ...rows] as const).map((k) => m[k] + ": " + result[k]),
        m.scope,
      ].join("\n")
    : ""
  function choose(key: "lengthUnit" | "sizeUnit", options: string[]) {
    return (
      <select
        dir="ltr"
        className={select}
        aria-label={m[key]}
        value={input[key]}
        onChange={(e) => setInput({ ...input, [key]: e.target.value })}
      >
        {options.map((unit) => (
          <option key={unit}>{unit}</option>
        ))}
      </select>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        {fields.map((k) => {
          const fieldId = id + k
          const isInvalid = invalid.includes(k)
          return (
            <div key={k} className="grid min-w-0 gap-2">
              <div className="flex flex-wrap items-center justify-between gap-1">
                <Label htmlFor={fieldId}>{m[k]}</Label>
                {k === "voltage" && (
                  <Button
                    variant="ghost"
                    size="sm"
                    className={action}
                    onClick={() => {
                      setInput(
                        empty
                          ? example
                          : {
                              ...example,
                              voltage: "",
                              current: "",
                              length: "",
                              size: "",
                            }
                      )
                      document.getElementById(fieldId)?.focus()
                    }}
                  >
                    {empty ? <BookOpen /> : <Eraser />}
                    {empty ? m.example : m.clear}
                  </Button>
                )}
              </div>
              <div dir="ltr" className="flex min-w-0 items-center gap-2">
                {k === "size" && awg ? (
                  <select
                    id={fieldId}
                    className={select + " min-w-0 flex-1"}
                    aria-describedby={fieldId + "unit"}
                    value={input.gauge}
                    onChange={(e) =>
                      setInput({ ...input, gauge: e.target.value })
                    }
                  >
                    {gauges.map((g) => (
                      <option key={g}>{g}</option>
                    ))}
                  </select>
                ) : (
                  <Input
                    id={fieldId}
                    inputMode="decimal"
                    className="h-11 min-w-0 flex-1 tabular-nums md:text-base"
                    value={input[k]}
                    aria-invalid={isInvalid}
                    aria-describedby={
                      fieldId +
                      "unit" +
                      (isInvalid ? " " + fieldId + "error" : "")
                    }
                    onChange={(e) =>
                      setInput({
                        ...input,
                        [k]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
                      })
                    }
                  />
                )}
                <span
                  id={fieldId + "unit"}
                  className={
                    k === "length" || k === "size"
                      ? "sr-only"
                      : "w-8 text-sm text-muted-foreground"
                  }
                >
                  {units[k]}
                </span>
                {k === "length" && choose("lengthUnit", ["m", "ft"])}
                {k === "size" && choose("sizeUnit", ["mm²", "AWG"])}
              </div>
              {isInvalid && (
                <p
                  id={fieldId + "error"}
                  role="alert"
                  className="text-sm text-destructive"
                >
                  {k === "current" ? m.invalidCurrent : m.invalid}
                </p>
              )}
            </div>
          )
        })}
        <fieldset className="flex min-w-0 flex-wrap gap-x-5">
          <legend className="text-sm font-medium">{m.material}</legend>
          {(["copper", "aluminum"] as const).map((material) => (
            <label
              key={material}
              className="flex min-h-11 cursor-pointer items-center gap-2 text-sm"
            >
              <input
                type="radio"
                name={id}
                checked={input.material === material}
                className="size-4 accent-primary dark:scheme-dark"
                onChange={() => setInput({ ...input, material })}
              />
              {m[material]}
            </label>
          ))}
        </fieldset>
        <p className="text-sm text-muted-foreground">{m.scope}</p>
      </fieldset>
      <section className={panel}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.drop}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!ready}
            className={action}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        <output
          aria-label={m.drop}
          dir="ltr"
          className="text-xl font-semibold text-balance tabular-nums sm:text-3xl"
        >
          {result?.drop ?? "—"}
        </output>
        {excess && (
          <p role="alert" className="text-sm text-destructive">
            {m.excess}
          </p>
        )}
        <dl className="grid gap-4 border-t pt-4">
          {rows.map((k) => (
            <div key={k} className="flex flex-wrap justify-between gap-2">
              <dt className="text-muted-foreground">{m[k]}</dt>
              <dd dir="ltr" className="font-medium tabular-nums">
                {result?.[k] ?? "—"}
              </dd>
            </div>
          ))}
        </dl>
        <p className="text-sm text-muted-foreground">{m.note}</p>
      </section>
    </div>
  )
}
