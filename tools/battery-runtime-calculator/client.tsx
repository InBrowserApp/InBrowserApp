import { useId, useEffect, useState, useRef } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  calculate,
  loadUnits,
  capacityUnits,
  example,
  type Field,
} from "./core/runtime"
import type english from "./messages/en.json"
export type Messages = typeof english

const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const button = "h-auto min-h-11 max-w-full whitespace-normal"
const bar = "flex flex-wrap items-center justify-between gap-2"

export default function BatteryRuntimeCalculator({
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
  const { errors, needsVoltage, current, result } = calculate(input, lang)
  const empty =
    !input.capacity.trim() &&
    !input.load.trim() &&
    !input.share.trim() &&
    !(needsVoltage && input.voltage.trim())
  function field(key: Field) {
    const error = errors[key]
    const selector =
      key === "capacity" ? "capacityUnit" : key === "load" ? "loadUnit" : null
    const unit = selector ? input[selector] : "V"
    const description = [
      key !== "share" && id + key + "unit",
      !selector && id + key + "hint",
      error && id + key + "err",
    ]
      .filter(Boolean)
      .join(" ")
    return (
      <div className="grid min-w-0 content-start gap-1.5">
        <label htmlFor={id + key} className="text-sm font-medium">
          {m[key]}
        </label>
        <div className="flex min-w-0 items-center gap-2" dir="ltr">
          <Input
            id={id + key}
            ref={key === "capacity" ? first : undefined}
            inputMode="decimal"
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
            aria-describedby={description}
          />
          {key !== "share" && (
            <span
              id={id + key + "unit"}
              className={selector ? "sr-only" : "text-sm text-muted-foreground"}
            >
              {unit}
            </span>
          )}
          {selector && (
            <select
              className="h-11 w-24 shrink-0 rounded-md border border-input bg-background px-2 text-base dark:scheme-dark"
              aria-label={m[selector]}
              value={unit}
              onChange={(e) => set({ ...input, [selector]: e.target.value })}
            >
              {(selector === "capacityUnit" ? capacityUnits : loadUnits).map(
                (u) => (
                  <option key={u}>{u}</option>
                )
              )}
            </select>
          )}
        </div>
        {error && (
          <p
            role="alert"
            id={id + key + "err"}
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  const rows: [string, string][] = []
  if (result) {
    rows.push([m.hours, result.hours], [m.available, result.available])
    if (result.runtime !== result.ideal) rows.push([m.ideal, result.ideal])
  }
  const copy = result
    ? [
        [m.runtime, result.runtime],
        ...rows,
        [m.capacity, input.capacity.trim() + " " + input.capacityUnit],
        [m.load, input.load.trim() + " " + input.loadUnit],
        ...(needsVoltage ? [[m.voltage, input.voltage.trim() + " V"]] : []),
        [m.share, input.share.trim()],
      ]
        .map(
          ([key, value]) =>
            key +
            " · " +
            (lang === "ar" || lang === "he"
              ? "\u2068" + value + "\u2069"
              : value)
        )
        .join("\n")
    : ""
  return (
    <div className="grid min-w-0 grid-cols-1 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className={bar}>
          <h2 className="font-semibold">{m.settings}</h2>
          <Button
            variant="outline"
            className={button}
            onClick={() => {
              set(
                empty
                  ? example
                  : { ...input, capacity: "", load: "", voltage: "", share: "" }
              )
              first.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        {field("capacity")}
        {field("load")}
        {needsVoltage && (
          <>
            {field("voltage")}
            <p
              id={id + "voltagehint"}
              className="text-sm text-muted-foreground"
            >
              {m.voltageHint}
            </p>
          </>
        )}
        {field("share")}
        <p id={id + "sharehint"} className="text-sm text-muted-foreground">
          {current ? m.currentHint : m.powerHint}
        </p>
      </fieldset>
      <section className={panel}>
        <div className={bar}>
          <h2 className="font-semibold">{m.runtime}</h2>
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
              aria-label={m.runtime}
            >
              {result.runtime}
            </output>
            <dl className="grid divide-y">
              {rows.map(([key, value]) => (
                <div key={key} className={bar + " py-3"}>
                  <dt className="text-sm">{key}</dt>
                  <dd className="font-medium tabular-nums">
                    <bdi dir={key === m.ideal ? undefined : "ltr"}>{value}</bdi>
                  </dd>
                </div>
              ))}
            </dl>
          </>
        ) : Object.keys(errors).length === 0 ? (
          <p className="rounded-lg bg-muted p-4 text-sm">{m.empty}</p>
        ) : null}
      </section>
    </div>
  )
}
