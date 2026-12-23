import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Input } from "@workspace/ui/components/ui/input"
import { Button } from "@workspace/ui/components/ui/button"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  calculate,
  materials,
  profiles,
  units,
  type Shape,
  type Units,
  type Values,
  type Field,
} from "./core/metal"
import { Diagram } from "./diagram"
import type english from "./messages/en.json"

export type Messages = typeof english
const selectClass =
  "h-11 min-w-0 w-full rounded-md border border-input bg-background px-2 text-sm"
const symbols = {
  length: "",
  width: "W",
  height: "H",
  thickness: "t",
  diameter: "D",
  wall: "t",
}
const defaults: Units = {
  length: "m",
  width: "mm",
  height: "mm",
  diameter: "mm",
  wall: "mm",
  thickness: "mm",
}
const example: Values = {
  length: "2",
  width: "1000",
  height: "50",
  thickness: "3",
  diameter: "50",
  wall: "2",
  density: "",
  count: "4",
}
const empty: Values = {
  length: "",
  width: "",
  height: "",
  thickness: "",
  diameter: "",
  wall: "",
  density: "",
  count: "1",
}
type Material = keyof typeof materials | "custom"
const rows = ["total", "each", "linear"] as const
export default function MetalWeightCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [shape, setShape] = useState<Shape>("plate")
  const [material, setMaterial] = useState<Material>("steel")
  const [input, setInput] = useState(example)
  const [selected, setSelected] = useState(defaults)
  const dimensions = profiles[shape]
  const blank =
    dimensions.every((k) => !input[k].trim()) &&
    input.count.trim() === empty.count &&
    (material !== "custom" || !input.density.trim())
  const values = {
    ...input,
    density:
      material === "custom" ? input.density : String(materials[material]),
  }
  const { errors, result } = calculate(shape, values, selected, lang)
  const output = result
    ? rows.map((k) => ({
        label: m[k],
        values: result[k].map((value, i) => {
          const n = value.toSignificantDigits(6)
          const unit = (k === "linear" ? ["kg/m", "lb/ft"] : ["kg", "lb"])[i]
          return (
            n.toNumber().toLocaleString(lang, {
              maximumSignificantDigits: 6,
              notation: n.e < -5 || n.e >= 13 ? "scientific" : "standard",
            }) +
            " " +
            unit
          )
        }),
      }))
    : []
  const isolate = (text: string) =>
    lang === "ar" || lang === "he" ? "\u2066" + text + "\u2069" : text
  const copy = result
    ? [
        m[shape],
        m[material] + " — " + isolate(values.density + " kg/m³"),
        ...dimensions.map(
          (k) => m[k] + " — " + isolate(input[k] + " " + selected[k])
        ),
        m.count + " — " + input.count,
        ...output.map(
          (row) => row.label + " — " + isolate(row.values.join(" / "))
        ),
      ].join("\n")
    : ""
  function field(k: Field) {
    const error = errors[k]
    const dim = k !== "density" && k !== "count" ? k : null
    return (
      <div key={k} className="grid min-w-0 content-start gap-1.5">
        <label htmlFor={id + k} className="text-sm font-medium">
          {m[k]}
          {dim && symbols[dim] && (
            <bdi aria-hidden="true"> ({symbols[dim]})</bdi>
          )}
        </label>
        <div className="flex min-w-0 gap-2">
          <Input
            id={id + k}
            dir="ltr"
            autoComplete="off"
            className="h-11 min-w-0 tabular-nums md:text-base"
            inputMode={k === "count" ? "numeric" : "decimal"}
            value={values[k]}
            onChange={(e) =>
              setInput({
                ...input,
                [k]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
              })
            }
            aria-invalid={!!error}
            aria-describedby={error ? id + k + "error" : undefined}
          />
          {dim && (
            <select
              aria-label={m[k] + " — " + m.unit}
              dir="ltr"
              className={selectClass + " max-w-20 shrink-0"}
              value={selected[dim]}
              onChange={(e) =>
                setSelected({ ...selected, [dim]: e.target.value })
              }
            >
              {Object.keys(units).map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          )}
        </div>
        {error && (
          <p
            role="alert"
            id={id + k + "error"}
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
        className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label className="font-medium" htmlFor={id + "shape"}>
            {m.shape}
          </label>
          <Button
            variant="ghost"
            size="sm"
            className="h-auto min-h-9 max-w-full whitespace-normal"
            onClick={() => {
              setInput(blank ? example : empty)
              if (blank) {
                setSelected(defaults)
                setShape("plate")
                setMaterial("steel")
              }
            }}
          >
            {blank ? <BookOpen /> : <Eraser />}
            {blank ? m.example : m.clear}
          </Button>
        </div>
        <select
          id={id + "shape"}
          className={selectClass}
          value={shape}
          onChange={(e) => setShape(e.target.value as Shape)}
        >
          {(Object.keys(profiles) as Shape[]).map((k) => (
            <option key={k} value={k}>
              {m[k]}
            </option>
          ))}
        </select>
        <label htmlFor={id + "material"} className="text-sm font-medium">
          {m.material}
        </label>
        <select
          id={id + "material"}
          className={selectClass}
          value={material}
          onChange={(e) => setMaterial(e.target.value as Material)}
        >
          {(Object.keys(materials) as (keyof typeof materials)[]).map((k) => (
            <option key={k} value={k}>
              {m[k]} · {isolate(materials[k] + " kg/m³")}
            </option>
          ))}
          <option value="custom">{m.custom}</option>
        </select>
        {material === "custom" && field("density")}
        {dimensions.map(field)}
        {field("count")}
        <p className="text-sm text-muted-foreground">{m.hint}</p>
      </fieldset>
      <section className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.estimate}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!ready}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="h-auto min-h-9 max-w-full whitespace-normal"
          />
        </div>
        <Diagram shape={shape} />
        <div aria-live="polite">
          {result ? (
            <dl className="grid gap-3">
              {output.map(({ label, values }, i) => (
                <div
                  key={label}
                  className={
                    i === 0 ? "rounded-lg bg-muted p-4" : "border-t pt-3"
                  }
                >
                  <dt className="text-sm text-muted-foreground">{label}</dt>
                  <dd className="flex flex-wrap items-baseline justify-between gap-x-3 font-medium tabular-nums">
                    <bdi
                      dir="ltr"
                      className={i === 0 ? "text-xl font-semibold" : "text-lg"}
                    >
                      {values[0]}
                    </bdi>
                    <bdi dir="ltr">{values[1]}</bdi>
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="text-sm text-muted-foreground">{m.missing}</p>
          )}
        </div>
        <p className="text-sm text-muted-foreground">{m.note}</p>
      </section>
    </div>
  )
}
