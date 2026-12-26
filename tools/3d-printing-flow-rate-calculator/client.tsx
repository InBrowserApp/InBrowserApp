import { useEffect, useId, useState } from "react"
import { Decimal } from "decimal.js"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, max, type Inputs, type Shape } from "./core/flow"
import type english from "./messages/en.json"

export type Messages = typeof english
const blank = { width: "", height: "", speed: "", limit: "" }
const card =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"

export default function PrintingFlowRateCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const local = (value: number) =>
    value.toLocaleString(lang, { useGrouping: false })
  const example = {
    width: local(0.45),
    height: local(0.2),
    speed: local(100),
    limit: local(12),
  }
  const [input, setInput] = useState({ ...example, limit: "" })
  const [shape, setShape] = useState<Shape>("rectangle")
  const { errors, flow, area, maximum, limit, comparison } = calculate(
    input,
    shape,
    lang
  )
  const empty = !Object.values(input).some((value) => value.trim())

  function field(key: keyof Inputs, unit: string) {
    const error = errors[key]
    return (
      <div className="row-span-3 grid min-w-0 grid-rows-subgrid gap-1.5">
        <label className="self-end text-sm font-medium" htmlFor={id + key}>
          {m[key]}{" "}
          <bdi dir="ltr" className="font-normal text-muted-foreground">
            ({unit})
          </bdi>
        </label>
        <Input
          id={id + key}
          className="h-11 tabular-nums md:text-base"
          dir="ltr"
          inputMode="decimal"
          autoComplete="off"
          value={input[key]}
          onChange={(e) => setInput({ ...input, [key]: e.target.value })}
          aria-invalid={!!error}
          aria-describedby={error ? id + key + "error" : undefined}
        />
        {error && (
          <p
            role="alert"
            id={id + key + "error"}
            className="text-sm text-destructive"
          >
            {m[error].replace("{max}", local(max))}
          </p>
        )}
      </div>
    )
  }
  // Keep a speed copied back into the slicer at or below the exact limit.
  const ceiling =
    maximum &&
    (maximum.e < -6 || maximum.e > 8
      ? maximum.toSD(6, Decimal.ROUND_DOWN)
      : maximum.toDP(6, Decimal.ROUND_DOWN))
  const displayFlow = flow && flow.e >= -6 ? flow.toDP(6) : flow
  const prefix =
    comparison && limit && displayFlow?.eq(limit)
      ? { over: "> ", under: "< ", equal: "" }[comparison]
      : ""
  function amount(value: Decimal | undefined, unit: string, qualifier = "") {
    if (!value) return "—"
    const number = value.toNumber().toLocaleString(lang, {
      useGrouping: false,
      maximumFractionDigits: 6,
      notation: value.e < -6 || value.e > 8 ? "scientific" : "standard",
    })
    return (
      <bdi dir="ltr">
        {qualifier}
        {number} {unit}
      </bdi>
    )
  }
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2 [&_button]:h-auto [&_button]:min-h-11 [&_button]:whitespace-normal"
    >
      <div className={card}>
        <div className="grid grid-cols-2 gap-x-3 gap-y-2">
          {field("width", "mm")}
          {field("height", "mm")}
          {field("speed", "mm/s")}
          {field("limit", "mm³/s")}
        </div>
        <div
          className="grid min-w-0 gap-2"
          role="group"
          aria-labelledby={id + "shape"}
        >
          <span id={id + "shape"} className="text-sm font-medium">
            {m.shape}
          </span>
          <div className="flex rounded-lg bg-muted p-1">
            {(["rectangle", "rounded"] as const).map((key) => (
              <Button
                key={key}
                className="min-w-0 flex-1 flex-col justify-start gap-1.5 px-1 lg:flex-row lg:justify-center"
                variant={key === shape ? "outline" : "ghost"}
                aria-pressed={key === shape}
                onClick={() => setShape(key)}
              >
                <span
                  aria-hidden="true"
                  className={
                    "h-3 w-6 shrink-0 border-2 border-current " +
                    (key === "rounded" ? "rounded-full" : "")
                  }
                />
                {m[key]}
              </Button>
            ))}
          </div>
        </div>
        <Button
          variant="outline"
          onClick={() => {
            setInput(empty ? example : blank)
            setShape("rectangle")
          }}
        >
          {empty ? <BookOpen /> : <Eraser />}
          {empty ? m.example : m.clear}
        </Button>
      </div>
      <div className={card}>
        <div aria-live="polite" className="grid min-w-0 gap-4 tabular-nums">
          <div className="grid gap-1">
            <p className="text-sm font-medium">{m.flow}</p>
            <p className="text-3xl font-semibold">
              {amount(displayFlow, "mm³/s", prefix)}
            </p>
          </div>
          <div className="grid gap-1">
            <p className="text-sm font-medium">{m.maximum}</p>
            <p className="text-2xl font-semibold">{amount(ceiling, "mm/s")}</p>
          </div>
          {comparison && (
            <p
              className={
                "rounded-lg bg-muted p-3 text-sm font-medium " +
                (comparison === "over" ? "text-destructive" : "")
              }
            >
              {m[comparison]}
            </p>
          )}
          <p className="flex flex-wrap justify-between gap-2 border-t pt-4 text-sm">
            {m.area}
            <strong>{amount(area, "mm²")}</strong>
          </p>
        </div>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
      </div>
    </fieldset>
  )
}
