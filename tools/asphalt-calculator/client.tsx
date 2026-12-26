import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  calculate,
  empty,
  example,
  formatter,
  modes,
  units,
  type Field,
} from "./core/asphalt"
import type english from "./messages/en.json"

export type Messages = typeof english

const card =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const pair = "grid min-w-0 gap-3 [&>div]:row-span-3 [&>div]:grid-rows-subgrid"

export default function AsphaltCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [input, setInput] = useState(example)
  const { mode } = input
  const reverse = mode === "mass"
  const { invalid, result } = calculate(input, lang)
  const format = formatter(lang)
  const unit = (key: string) => (key === "ton" ? m.ton : key)

  const fields: Field[] =
    mode === "dimensions"
      ? ["length", "width"]
      : reverse
        ? ["mass", "strip"]
        : ["area"]
  const title = reverse ? m.coverage : m.required
  const imperial = ["in", "ft"].includes(input.units.depth)
  function values(metric: string, us: string) {
    return imperial ? [us, metric] : [metric, us]
  }
  const rows: [string, string[]][] = []
  if (result) {
    const weight = values(
      format(result.tonnes) + " t",
      format(result.tons) + " " + m.ton
    )
    const area = values(
      format(result.area) + " m²",
      format(result.squareFeet) + " ft²"
    )
    rows.push([title, reverse ? area : weight])
    if (result.distance && result.feet)
      rows.push([
        m.distance,
        values(format(result.distance) + " m", format(result.feet) + " ft"),
      ])
    rows.push(
      reverse ? [m.mass, weight] : [m.area, area],
      [
        m.volume,
        values(
          format(result.volume) + " m³",
          format(result.cubicYards) + " yd³"
        ),
      ],
      [
        m.rate,
        values(
          format(result.rate) + " kg/m²",
          format(result.poundsPerYard) + " lb/yd²"
        ),
      ]
    )
    if (result.cost) rows.push([m.cost, [format(result.cost, true)]])
  }

  const assumptions: Field[] = [...fields, "depth", "density", "price"]
  const blank = !assumptions.some((key) => input[key].trim())
  const copy =
    !result || invalid.size
      ? ""
      : [
          ...rows.map(([label, values]) => label + "\t" + values.join("\t")),
          ...assumptions
            .filter((k) => input[k].trim())
            .map(
              (k) =>
                m[k] +
                "\t" +
                input[k].trim() +
                (k === "price" ? " / " : " ") +
                unit(input.units[k])
            ),
        ].join("\n")

  function field(key: Field) {
    const error = invalid.has(key)
    return (
      <div key={key} className="grid min-w-0 gap-1.5">
        <Label htmlFor={id + key} className="leading-snug">
          {m[key]}
        </Label>
        <div className="flex min-w-0 gap-2">
          <Input
            id={id + key}
            dir="ltr"
            autoComplete="off"
            inputMode="decimal"
            className="h-11 min-w-0 flex-1 md:text-base"
            value={input[key]}
            aria-invalid={error}
            aria-describedby={
              error
                ? id + key + "error"
                : key === "density"
                  ? id + "hint"
                  : undefined
            }
            onChange={(e) =>
              setInput({
                ...input,
                [key]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
              })
            }
          />
          <select
            dir="auto"
            aria-label={m[key] + " · " + m.unit}
            value={input.units[key]}
            className="h-11 max-w-full shrink-0 rounded-md border border-input bg-background px-2"
            onChange={(e) =>
              setInput({
                ...input,
                units: { ...input.units, [key]: e.target.value },
              })
            }
          >
            {Object.keys(units[key]).map((u) => (
              <option key={u} value={u}>
                {unit(u)}
              </option>
            ))}
          </select>
        </div>
        {error && (
          <p
            id={id + key + "error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {m.invalid}
          </p>
        )}
      </div>
    )
  }

  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset disabled={!ready} className={card + " @container"}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.known}</h2>
          <Button
            variant="ghost"
            size="sm"
            className="h-auto min-h-10 whitespace-normal"
            onClick={() => {
              setInput(blank ? example : { ...input, ...empty })
              requestAnimationFrame(() =>
                document
                  .getElementById(id + (blank ? "length" : fields[0]))
                  ?.focus()
              )
            }}
          >
            {blank ? <BookOpen /> : <Eraser />}
            {blank ? m.example : m.clear}
          </Button>
        </div>
        <div role="group" aria-label={m.known} className="flex flex-wrap gap-2">
          {modes.map((k) => (
            <label
              key={k}
              className="flex min-h-11 flex-auto cursor-pointer items-center gap-2 rounded-lg border p-2 text-sm has-checked:border-primary has-checked:bg-muted"
            >
              <input
                type="radio"
                name={id}
                checked={mode === k}
                className="shrink-0 accent-primary"
                onChange={() => setInput({ ...input, mode: k })}
              />
              {m[k]}
            </label>
          ))}
        </div>
        <div
          className={
            mode === "area"
              ? undefined
              : pair +
                (reverse
                  ? " @min-[27rem]:grid-cols-2"
                  : " @min-[19rem]:grid-cols-2")
          }
        >
          {fields.map(field)}
        </div>
        <div className={pair + " @min-[22rem]:grid-cols-2"}>
          {field("depth")}
          {field("density")}
        </div>
        <p id={id + "hint"} className="-mt-2 text-sm text-muted-foreground">
          {m.hint}
        </p>
        {field("price")}
      </fieldset>
      <section className={card}>
        <div aria-live="polite">
          {result ? (
            <dl className="grid min-w-0 divide-y">
              {rows.map(([name, values], i) => (
                <div
                  key={name}
                  className={
                    i === 0
                      ? "grid gap-1 pb-4"
                      : "flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 py-3"
                  }
                >
                  <dt
                    className={
                      i === 0 ? "font-medium" : "text-sm text-muted-foreground"
                    }
                  >
                    {name}
                  </dt>
                  <dd
                    className={
                      "grid min-w-0 gap-0.5 tabular-nums " +
                      (i === 0
                        ? "justify-items-start"
                        : "ms-auto justify-items-end text-end")
                    }
                  >
                    <bdi
                      className={
                        i === 0 ? "text-3xl font-semibold" : "font-medium"
                      }
                    >
                      {values[0]}
                    </bdi>
                    {values[1] && (
                      <bdi className="text-sm text-muted-foreground">
                        {values[1]}
                      </bdi>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <>
              <h2 className="font-medium">{title}</h2>
              <p className="mt-4 text-sm text-muted-foreground">{m.empty}</p>
            </>
          )}
        </div>
        <ToolCopyButton
          value={copy}
          key={copy}
          disabled={!ready}
          variant="default"
          size="default"
          className="h-auto min-h-11 whitespace-normal"
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
        />
      </section>
    </div>
  )
}
