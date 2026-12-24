import { useId, useEffect, useState, useRef } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, blank, example, type Field } from "./core/charge"
import type english from "./messages/en.json"
export type Messages = typeof english

const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const button = "h-auto min-h-10 max-w-full whitespace-normal"
const bar = "flex flex-wrap items-center justify-between gap-2"
const pair =
  "grid grid-cols-2 gap-3 [&>div]:row-span-3 [&>div]:grid-rows-subgrid"
const units = {
  capacity: "kWh",
  power: "kW",
  current: "%",
  target: "%",
  efficiency: "%",
  price: "",
}

export default function EVChargingTimeCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [input, setInput] = useState(() => example(lang))
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const first = useRef<HTMLInputElement>(null)
  const id = useId()
  const { errors, result } = calculate(input, lang)
  const empty = Object.values(input).every((s) => !s.trim())
  function field(k: Field) {
    const error = errors[k]
    return (
      <div className="grid min-w-0 content-start gap-1.5">
        <label htmlFor={id + k} className="text-sm font-medium">
          {m[k]}
        </label>
        <div className="flex min-w-0 items-center gap-1.5" dir="ltr">
          <Input
            id={id + k}
            ref={k === "capacity" ? first : undefined}
            inputMode="decimal"
            autoComplete="off"
            className="h-11 min-w-0 tabular-nums md:text-base"
            value={input[k]}
            onChange={(e) =>
              setInput({
                ...input,
                [k]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
              })
            }
            aria-invalid={!!error}
            aria-describedby={
              id + k + "unit" + (error ? " " + id + k + "err" : "")
            }
          />
          <span
            id={id + k + "unit"}
            className="shrink-0 text-sm whitespace-nowrap text-muted-foreground empty:hidden"
          >
            {units[k]}
          </span>
        </div>
        {error && (
          <p
            id={id + k + "err"}
            role="alert"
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
    for (const key of ["stored", "drawn", "loss"] as const)
      rows.push([m[key], result[key] + " kWh"])
    if (result.cost) rows.push([m.cost, result.cost])
  }
  const rtl = lang === "ar" || lang === "he"
  function isolate(value: string, direction: "ltr" | "rtl" = "ltr") {
    if (!rtl) return value
    return (direction === "rtl" ? "\u2067" : "\u2066") + value + "\u2069"
  }
  const range =
    isolate(input.current.trim() + "%") +
    " → " +
    isolate(input.target.trim() + "%")
  const copy = result
    ? [
        m.time + ": " + isolate(result.time, "rtl"),
        m.settings + ": " + isolate(range),
        ...rows.map(([label, value]) => label + ": " + isolate(value)),
      ].join("\n")
    : ""
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className={bar}>
          <h2 className="font-medium">{m.settings}</h2>
          <Button
            variant="outline"
            size="sm"
            className={button}
            onClick={() => {
              setInput(empty ? example(lang) : blank)
              first.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        {field("capacity")}
        <div className={pair}>
          {field("current")}
          {field("target")}
        </div>
        <div className={pair}>
          {field("power")}
          {field("efficiency")}
        </div>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        {field("price")}
      </fieldset>
      <section className={panel}>
        <div className={bar}>
          <h2 className="font-medium">{m.time}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!ready || !result || !!errors.price}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className={button}
          />
        </div>
        {result ? (
          <>
            <div className="grid justify-items-center gap-3 rounded-lg bg-muted/50 p-5 text-center tabular-nums">
              <output aria-label={m.time} className="text-3xl font-semibold">
                {result.time}
              </output>
              <div
                dir="ltr"
                aria-hidden="true"
                className="relative flex h-11 w-full max-w-64 rounded-lg border-2 border-muted-foreground/65 p-1 after:absolute after:top-3 after:-right-2 after:h-4 after:w-1 after:rounded-r after:bg-muted-foreground/65"
              >
                <div className="flex w-full overflow-hidden rounded-sm bg-muted-foreground/15">
                  <div
                    className="bg-teal-700 dark:bg-teal-500"
                    style={{ width: result.current + "%" }}
                  />
                  <div
                    className="bg-teal-400 dark:bg-teal-300"
                    style={{
                      width: result.target - result.current + "%",
                      backgroundImage:
                        "repeating-linear-gradient(-45deg,transparent 0 5px,#0002 5px 8px)",
                    }}
                  />
                </div>
              </div>
              <bdi className="font-medium" dir="ltr">
                {range}
              </bdi>
            </div>
            <dl className="grid divide-y">
              {rows.map(([label, value]) => (
                <div key={label} className={bar + " py-2"}>
                  <dt className="text-sm">{label}</dt>
                  <dd className="font-semibold tabular-nums">
                    <bdi dir="ltr">{value}</bdi>
                  </dd>
                </div>
              ))}
            </dl>
            {result.cost && (
              <p className="text-sm text-muted-foreground">{m.currency}</p>
            )}
          </>
        ) : Object.keys(errors).length === 0 ? (
          <p className="rounded-lg bg-muted p-4 text-sm">{m.empty}</p>
        ) : null}
      </section>
    </div>
  )
}
