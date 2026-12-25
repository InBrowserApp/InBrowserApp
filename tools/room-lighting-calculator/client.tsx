import { useId, useEffect, useState, useRef } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, example, type Field } from "./core/lighting"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const button = "h-auto min-h-11 max-w-full whitespace-normal"
const bar = "flex flex-wrap items-center justify-between gap-2"
const select =
  "h-11 min-w-0 rounded-md border border-input bg-background px-2 text-base dark:scheme-dark"
export default function RoomLightingCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [input, set] = useState(example)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const first = useRef<HTMLInputElement>(null)
  const id = useId()
  const { errors, result } = calculate(input, lang)
  const sizing = input.mode === "size"
  const fields: Field[] = [
    "area",
    sizing ? "target" : "count",
    "lumens",
    "factor",
  ]
  const units = {
    area: input.areaUnit,
    target: input.targetUnit,
    count: "",
    lumens: "lm",
    factor: "%",
  }
  const empty = fields.every((key) => !input[key].trim())
  function field(key: Field) {
    const error = errors[key]
    const selector =
      key === "area" ? "areaUnit" : key === "target" ? "targetUnit" : null
    const description = [
      units[key] && id + key + "unit",
      key === "factor" && id + "hint",
      error && id + key + "err",
    ]
      .filter(Boolean)
      .join(" ")
    return (
      <div key={key} className="grid min-w-0 content-start gap-1.5">
        <label htmlFor={id + key} className="text-sm font-medium">
          {m[key]}
        </label>
        <div className="flex min-w-0 items-center gap-2" dir="ltr">
          <Input
            id={id + key}
            ref={key === "area" ? first : undefined}
            inputMode={key === "count" ? "numeric" : "decimal"}
            autoComplete="off"
            className="h-11 min-w-0 tabular-nums md:text-base"
            value={input[key]}
            onChange={(e) =>
              set({
                ...input,
                [key]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
              })
            }
            aria-invalid={!!error}
            aria-describedby={description || undefined}
          />
          {units[key] && (
            <span
              id={id + key + "unit"}
              className={
                selector
                  ? "sr-only"
                  : "w-10 shrink-0 text-sm text-muted-foreground"
              }
            >
              {units[key]}
            </span>
          )}
          {selector && (
            <select
              aria-label={m[selector]}
              className={select + " w-20 shrink-0"}
              value={input[selector]}
              onChange={(e) => set({ ...input, [selector]: e.target.value })}
            >
              {(key === "area" ? ["m²", "ft²"] : ["lx", "fc"]).map((unit) => (
                <option key={unit}>{unit}</option>
              ))}
            </select>
          )}
        </div>
        {error && (
          <p
            id={id + key + "err"}
            role="alert"
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
        {key === "factor" && (
          <p id={id + "hint"} className="text-sm text-muted-foreground">
            {m.hint}
          </p>
        )}
      </div>
    )
  }
  const title = sizing ? m.needed : m.check
  const primary = result && (sizing ? result.count : result.lux)
  const rows: [string, string][] = []
  if (result) {
    if (result.required) rows.push([m.required, result.required])
    rows.push([m.installed, result.installed], [m.useful, result.useful])
    if (sizing) rows.push([m.lux, result.lux])
    rows.push([m.fc, result.fc])
  }
  const copy = primary
    ? [
        [title, primary],
        ...rows,
        ...fields.map((key) => [
          m[key],
          (input[key].trim() + " " + units[key]).trim(),
        ]),
      ]
        .map(
          ([label, value]) =>
            label +
            " · " +
            (lang === "ar" || lang === "he"
              ? "\u2066" + value + "\u2069"
              : value)
        )
        .join("\n")
    : ""
  return (
    <div className="grid min-w-0 grid-cols-1 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className={bar}>
          <h2 id={id + "mode"} className="font-semibold">
            {m.mode}
          </h2>
          <Button
            variant="outline"
            className={button}
            onClick={() => {
              set(
                empty
                  ? { ...example, mode: input.mode }
                  : {
                      ...input,
                      area: "",
                      target: "",
                      count: "",
                      lumens: "",
                      factor: "",
                    }
              )
              first.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <div
          role="group"
          aria-labelledby={id + "mode"}
          className="flex flex-wrap gap-1 rounded-lg bg-muted p-1"
        >
          {(["size", "check"] as const).map((mode) => (
            <Button
              key={mode}
              type="button"
              variant={input.mode === mode ? "default" : "ghost"}
              aria-pressed={input.mode === mode}
              className={button + " min-w-0 flex-auto px-2 py-2"}
              onClick={() => {
                if (mode !== input.mode)
                  set({
                    ...input,
                    mode,
                    count:
                      mode === "check"
                        ? (result?.countInput ?? "")
                        : input.count,
                  })
              }}
            >
              {m[mode]}
            </Button>
          ))}
        </div>
        {fields.map(field)}
      </fieldset>
      <section className={panel}>
        <div className={bar}>
          <h2 className="font-semibold">{title}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!ready || !result}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className={button}
          />
        </div>
        {result ? (
          <>
            <output
              className="rounded-lg bg-muted p-5 text-center text-3xl font-semibold tabular-nums"
              aria-label={title}
              dir="ltr"
            >
              {primary}
            </output>
            <dl className="grid divide-y">
              {rows.map(([label, value]) => (
                <div key={label} className={bar + " py-3"}>
                  <dt className="text-sm">{label}</dt>
                  <dd className="font-medium tabular-nums">
                    <bdi dir="ltr">{value}</bdi>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="text-sm text-muted-foreground">{m.note}</p>
          </>
        ) : Object.keys(errors).length === 0 ? (
          <p className="rounded-lg bg-muted p-4 text-sm">{m.empty}</p>
        ) : null}
      </section>
    </div>
  )
}
