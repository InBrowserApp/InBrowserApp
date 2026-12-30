import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  blank,
  calculate,
  defaults,
  materials,
  minimum,
  mm,
  type Field,
  type Settings,
} from "./core/expansion"
import type english from "./messages/en.json"
export type Messages = typeof english

const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const outputs = ["change", "final", "difference"] as const
const coefficientUnit = "µm/(m·K)"
export default function LinearThermalExpansionCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const [input, setInput] = useState(blank)
  const [settings, setSettings] = useState(defaults)
  const { lengthUnit, temperature, material } = settings
  const { errors, result, range } = calculate(input, settings, lang)
  const empty =
    !Object.values(input).some(Boolean) &&
    material === defaults.material &&
    lengthUnit === defaults.lengthUnit &&
    temperature === defaults.temperature
  function select(k: keyof Settings, options: string[]) {
    return (
      <select
        className="h-11 min-w-0 rounded-md border border-input bg-background px-2 text-sm"
        aria-label={m[k]}
        value={settings[k]}
        dir={k === "material" ? undefined : "ltr"}
        onChange={(e) => setSettings({ ...settings, [k]: e.target.value })}
      >
        {options.map((v) => (
          <option key={v} value={v}>
            {k === "material" ? m[v as Settings["material"]] : v}
          </option>
        ))}
      </select>
    )
  }
  function field(k: Field) {
    const error = errors[k]
    return (
      <div
        className={
          k === "start" || k === "end"
            ? "row-span-3 grid min-w-0 grid-rows-subgrid gap-1.5"
            : "grid min-w-0 gap-1.5"
        }
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor={id + k} className="text-sm font-medium">
            {m[k]}
            {k === "coefficient" && (
              <>
                {" "}
                <bdi dir="ltr">({coefficientUnit})</bdi>
              </>
            )}
          </label>
          {k === "length" && (
            <Button
              variant="ghost"
              className="h-auto min-h-10 max-w-full whitespace-normal"
              onClick={() => {
                setSettings(defaults)
                setInput(
                  empty
                    ? { ...blank, length: "10", start: "20", end: "70" }
                    : blank
                )
                first.current?.focus()
              }}
            >
              {empty ? <BookOpen /> : <Eraser />}
              {empty ? m.example : m.clear}
            </Button>
          )}
        </div>
        <div className="flex gap-2">
          <Input
            id={id + k}
            dir="ltr"
            className="h-11 tabular-nums md:text-base"
            inputMode="decimal"
            ref={k === "length" ? first : undefined}
            autoComplete="off"
            aria-invalid={!!error}
            aria-describedby={error ? id + k + "error" : undefined}
            value={input[k]}
            onChange={(e) =>
              setInput({
                ...input,
                [k]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
              })
            }
          />
          {k === "length" && select("lengthUnit", Object.keys(mm))}
        </div>
        {error && (
          <p
            role="alert"
            className="text-sm text-destructive"
            id={id + k + "error"}
          >
            {m[error]}
            {error === "cold" && (
              <>
                {" "}
                <bdi dir="ltr">
                  {minimum[temperature].toLocaleString(lang)} {temperature}
                </bdi>
              </>
            )}
          </p>
        )}
      </div>
    )
  }
  const copy = result
    ? [
        [m.length, input.length + " " + lengthUnit],
        [m.start, input.start + " " + temperature],
        [m.end, input.end + " " + temperature],
        [m.material, m[material]],
        [
          m.coefficient,
          (material === "custom" ? input.coefficient : materials[material]) +
            " " +
            coefficientUnit,
        ],
        ...outputs.map((k) => [m[k], result[k]]),
      ]
        .map(
          ([label, value]) =>
            label +
            ": " +
            (lang === "he" || lang === "ar"
              ? "\u2068" + value + "\u2069"
              : value)
        )
        .join("\n")
    : ""
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset className={panel} disabled={!ready}>
        {field("length")}
        <label className="flex items-center justify-between gap-2 text-sm font-medium">
          {m.temperature}
          {select("temperature", Object.keys(minimum))}
        </label>
        <div className="grid grid-cols-2 gap-x-3">
          {field("start")}
          {field("end")}
        </div>
        <p className="text-sm text-muted-foreground">{m.units}</p>
        <label className="grid min-w-0 gap-1.5 text-sm font-medium">
          {m.material}
          {select("material", [...Object.keys(materials), "custom"])}
        </label>
        {material === "custom" ? (
          field("coefficient")
        ) : (
          <div className="flex flex-wrap justify-between gap-1 text-sm">
            <span>{m.coefficient}</span>
            <bdi dir="ltr">
              {materials[material]} {coefficientUnit}
            </bdi>
          </div>
        )}
        {material !== "custom" && (
          <p className="text-sm text-muted-foreground">{m.hint}</p>
        )}
      </fieldset>
      <section className={panel + " bg-muted/30"}>
        <h2 className="font-medium">{m.results}</h2>
        {outputs.map((k) => (
          <div
            key={k}
            className="grid min-w-0 gap-1 border-t pt-3"
            aria-live={k === "change" ? "polite" : undefined}
            aria-atomic={k === "change"}
          >
            <span className="text-sm text-muted-foreground">{m[k]}</span>
            <bdi
              dir="ltr"
              className={
                k === "change"
                  ? "text-xl font-semibold text-balance tabular-nums"
                  : "text-lg font-medium tabular-nums"
              }
            >
              {result?.[k] ?? "—"}
            </bdi>
          </div>
        ))}
        {range ? (
          <p role="alert" className="text-sm text-destructive">
            {m.range}
          </p>
        ) : (
          !result &&
          !Object.keys(errors).length && (
            <p className="text-sm text-muted-foreground">
              {material === "custom" && !input.coefficient.trim()
                ? m.coefficient + " (" + coefficientUnit + ")"
                : m.empty}
            </p>
          )
        )}
        <ToolCopyButton
          key={copy}
          value={copy}
          disabled={!ready}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
          className="h-auto min-h-11 max-w-full whitespace-normal"
        />
      </section>
    </div>
  )
}
