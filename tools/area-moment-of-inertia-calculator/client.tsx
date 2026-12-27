import { useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  calculate,
  convert,
  example,
  fields,
  format,
  millimeters,
  type Field,
  type Shape,
  type Unit,
} from "./core/section"
import { Diagram } from "./diagram"
import type english from "./messages/en.json"

export type Messages = typeof english
const panel = "grid min-w-0 content-start gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-11 max-w-full whitespace-normal"
const select =
  "h-11 min-w-0 w-full rounded-lg border border-input bg-background px-2 dark:scheme-dark"
const symbols = {
  width: "b",
  height: "h",
  diameter: "D",
  wall: "t",
  web: "tw",
  flange: "tf",
}

export default function AreaMomentOfInertiaCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [shape, setShape] = useState<Shape>("rectangle")
  const [unit, setUnit] = useState<Unit>("mm")
  const [input, setInput] = useState(() => example("mm", lang))
  const result = calculate(shape, input, lang)
  const visible = fields[shape]
  const output =
    "d" in result &&
    ([
      [
        m.inertia,
        [
          ["Ix", format(result.ix, lang) + " " + unit + "⁴"],
          ["Iy", format(result.iy, lang) + " " + unit + "⁴"],
        ],
      ],
      [
        m.modulus,
        [
          ["Sx", format(result.sx, lang) + " " + unit + "³"],
          ["Sy", format(result.sy, lang) + " " + unit + "³"],
        ],
      ],
      [m.area, [[m.area, format(result.area, lang) + " " + unit + "²"]]],
    ] as const)
  const line = (label: string, value: string) =>
    label + " · \u2066" + value + "\u2069"
  const copy =
    output &&
    [
      m[shape],
      ...visible.map((k) => line(m[k], input[k].trim() + " " + unit)),
      ...output.flatMap(([, rows]) =>
        rows.map(([label, value]) => line(label, value))
      ),
    ].join("\n")

  function field(key: Field) {
    const bad = result.field === key
    return (
      <div key={key} className="grid min-w-0 content-start gap-1.5">
        <Label htmlFor={id + key} className="block leading-snug">
          {m[key]}{" "}
          <bdi dir="ltr">
            {symbols[key]} ({unit})
          </bdi>
        </Label>
        <Input
          id={id + key}
          dir="ltr"
          inputMode="decimal"
          autoComplete="off"
          className="h-11 min-w-0 md:text-base"
          value={input[key]}
          onChange={(e) =>
            setInput({
              ...input,
              [key]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
            })
          }
          aria-invalid={bad}
          aria-describedby={bad ? id + "error" : undefined}
        />
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <section className={panel}>
        <div className="grid items-end gap-3 min-[480px]:grid-cols-[1fr_auto]">
          <div className="grid min-w-0 gap-1.5">
            <Label htmlFor={id + "shape"}>{m.shape}</Label>
            <select
              id={id + "shape"}
              className={select}
              value={shape}
              onChange={(e) => setShape(e.target.value as Shape)}
            >
              {(Object.keys(fields) as Shape[]).map((k) => (
                <option key={k} value={k}>
                  {m[k]}
                </option>
              ))}
            </select>
          </div>
          <div className="grid gap-1.5 max-[480px]:grid-cols-[auto_1fr] max-[480px]:items-center">
            <Label htmlFor={id + "unit"}>{m.units}</Label>
            <select
              dir="ltr"
              id={id + "unit"}
              className={select}
              value={unit}
              onChange={(e) => {
                const next = e.target.value as Unit
                setInput(convert(input, unit, next, lang))
                setUnit(next)
              }}
            >
              {Object.keys(millimeters).map((k) => (
                <option key={k}>{k}</option>
              ))}
            </select>
          </div>
        </div>
        {visible.map(field)}
        {result.field && (
          <p
            role="alert"
            id={id + "error"}
            className="text-sm text-destructive"
          >
            {m[result.error]}
          </p>
        )}
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            className={action}
            onClick={() => setInput(example(unit, lang))}
          >
            <BookOpen data-icon="inline-start" />
            {m.example}
          </Button>
          <Button
            variant="ghost"
            className={action}
            onClick={() =>
              setInput({
                width: "",
                height: "",
                diameter: "",
                wall: "",
                web: "",
                flange: "",
              })
            }
          >
            <Eraser data-icon="inline-start" />
            {m.clear}
          </Button>
        </div>
      </section>
      <section className={panel + " bg-muted/20"}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold">{m.results}</h2>
          {copy && (
            <ToolCopyButton
              key={copy}
              value={copy}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.copyFailed}
            />
          )}
        </div>
        <div role="status" className="grid gap-3">
          {output && "d" in result ? (
            <>
              <Diagram shape={shape} d={result.d} b={result.b} h={result.h} />
              {output.map(([title, rows]) => (
                <div key={title} className="grid gap-1 border-t pt-2">
                  <h3 className="text-sm text-muted-foreground">{title}</h3>
                  {rows.map(([key, value]) => (
                    <div
                      dir="ltr"
                      key={key}
                      className="flex flex-wrap justify-between gap-x-3 font-medium tabular-nums"
                    >
                      {key !== title && <span>{key}</span>}
                      <span>{value}</span>
                    </div>
                  ))}
                </div>
              ))}
              <p className="text-sm leading-relaxed text-muted-foreground">
                {m.note}
              </p>
            </>
          ) : (
            <p className="text-muted-foreground">
              {result.error === "range"
                ? m.range
                : result.field
                  ? "—"
                  : m.empty}
            </p>
          )}
        </div>
      </section>
    </div>
  )
}
