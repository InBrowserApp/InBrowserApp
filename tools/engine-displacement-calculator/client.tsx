import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Input } from "@workspace/ui/components/ui/input"
import { RotateCcw } from "@workspace/ui/icons"
import { calculate, display, example, type Unit } from "./core/engine"
import type english from "./messages/en.json"

export type Messages = typeof english
const panel =
  "grid min-w-0 grid-cols-1 gap-4 rounded-xl border bg-card p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"

export default function EngineDisplacementCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [input, setInput] = useState(example)
  const [selected, setSelected] = useState<Unit>("mm")
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const id = useId()
  const { invalid, result } = calculate(input, lang)
  const isolate = (text: string) =>
    lang === "ar" || lang === "he" ? "\u2066" + text + "\u2069" : text
  const copy = result
    ? [
        m.total,
        isolate([result.cc, result.liters, result.inches].join(" · ")),
        m.single + " · " + isolate(result.single),
      ].join("\n")
    : ""
  function field(key: "bore" | "stroke" | "cylinders") {
    const count = key === "cylinders"
    const errorId = id + key + "Error"
    return (
      <div
        className={
          count ? "grid gap-2" : "row-span-2 grid min-w-0 grid-rows-subgrid"
        }
      >
        <Label className="block self-end leading-snug" htmlFor={id + key}>
          {m[key]}{" "}
          {!count && (
            <bdi className="whitespace-nowrap" dir="ltr">
              ({selected})
            </bdi>
          )}
        </Label>
        <div className="grid min-w-0 content-start gap-2">
          <Input
            name={key}
            id={id + key}
            className="h-11 min-w-0 tabular-nums md:text-base"
            dir="ltr"
            inputMode={count ? "numeric" : "decimal"}
            autoComplete="off"
            value={
              count ? input.cylinders : display(input[key], selected, lang)
            }
            onChange={(e) => {
              const value = e.target.value.replace(/\p{Bidi_Control}/gu, "")
              setInput({
                ...input,
                [key]: count ? value : { value, unit: selected },
              })
            }}
            aria-invalid={invalid[key]}
            aria-describedby={invalid[key] ? errorId : undefined}
          />
          {!count && invalid[key] && (
            <p role="alert" id={errorId} className="text-sm text-destructive">
              {m.dimensionError}
            </p>
          )}
        </div>
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset className={panel} disabled={!ready}>
        <div className={bar}>
          <span className="text-sm font-medium">{m.unit}</span>
          <div
            role="group"
            aria-label={m.unit}
            dir="ltr"
            className="flex gap-1"
          >
            {(["mm", "in"] as const).map((unit) => (
              <Button
                key={unit}
                className="h-11 min-w-14"
                variant={unit === selected ? "default" : "outline"}
                aria-pressed={unit === selected}
                onClick={() => setSelected(unit)}
              >
                {unit}
              </Button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-x-3 gap-y-2">
          {field("bore")}
          {field("stroke")}
        </div>
        <div className="flex flex-wrap items-end gap-x-3 gap-y-2">
          <div className="min-w-32 flex-1">{field("cylinders")}</div>
          <Button
            variant="outline"
            className="h-auto min-h-11 max-w-full whitespace-normal"
            onClick={() => {
              setSelected("mm")
              setInput(example)
            }}
          >
            <RotateCcw />
            {m.reset}
          </Button>
          {invalid.cylinders && (
            <p
              role="alert"
              id={id + "cylindersError"}
              className="basis-full text-sm text-destructive"
            >
              {m.countError}
            </p>
          )}
        </div>
      </fieldset>
      <section className={panel} hidden={Object.values(invalid).some(Boolean)}>
        <div className={bar}>
          <h2 className="font-medium">{m.total}</h2>
          {result && (
            <ToolCopyButton
              key={copy}
              disabled={!ready}
              value={copy}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
            />
          )}
        </div>
        <div role="status" className="grid gap-4 tabular-nums">
          {result ? (
            <>
              <strong className="text-3xl font-semibold">
                <bdi dir="ltr">{result.cc}</bdi>
              </strong>
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-xl font-medium">
                <bdi dir="ltr">{result.liters}</bdi>
                <bdi dir="ltr">{result.inches}</bdi>
              </div>
              <div className={bar + " border-t pt-4"}>
                <span className="text-sm text-muted-foreground">
                  {m.single}
                </span>
                <bdi dir="ltr" className="font-medium">
                  {result.single}
                </bdi>
              </div>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )}
        </div>
      </section>
    </div>
  )
}
