import { useId, useEffect, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, fields, type InputValues } from "./core/pack"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"
const action = "h-auto min-h-10 whitespace-normal"
const ratings = ["volts", "ah", "wh", "count"] as const
export default function BatteryPackCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const example: InputValues = {
    voltage: (3.6).toLocaleString(lang),
    capacity: "3000",
    series: "10",
    parallel: "3",
    unit: "mAh",
  }
  const [input, set] = useState(example)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const first = useRef<HTMLInputElement>(null)
  const empty = fields.every((k) => !input[k].trim())
  const { errors, result, otherCapacity } = calculate(input, lang)
  const copy = result
    ? [result.code, ...ratings.map((key) => m[key] + " · " + result[key])].join(
        "\n"
      )
    : ""
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className={bar}>
          <h2 className="font-semibold">{m.settings}</h2>
          <Button
            variant="outline"
            className={action}
            onClick={() => {
              set(
                empty
                  ? example
                  : {
                      unit: input.unit,
                      voltage: "",
                      capacity: "",
                      series: "",
                      parallel: "",
                    }
              )
              first.current?.focus()
              if (empty) queueMicrotask(() => first.current?.select())
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        {fields.map((key) => {
          const error = errors[key]
          const count = key === "series" || key === "parallel"
          return (
            <div key={key} className="grid min-w-0 gap-1.5">
              <label htmlFor={id + key} className="text-sm font-medium">
                {m[key]}
              </label>
              <div className="flex items-center gap-2" dir="ltr">
                <Input
                  id={id + key}
                  ref={key === "voltage" ? first : undefined}
                  className="h-11 min-w-0 tabular-nums md:text-base"
                  inputMode={count ? "numeric" : "decimal"}
                  autoComplete="off"
                  value={input[key]}
                  onFocus={(e) => e.currentTarget.select()}
                  onChange={(e) => set({ ...input, [key]: e.target.value })}
                  aria-invalid={!!error}
                  aria-describedby={
                    [!count && id + key + "unit", error && id + key + "err"]
                      .filter(Boolean)
                      .join(" ") || undefined
                  }
                />
                {key === "voltage" && (
                  <span
                    id={id + key + "unit"}
                    className="w-24 shrink-0 px-3 text-sm text-muted-foreground"
                  >
                    V
                  </span>
                )}
                {key === "capacity" && (
                  <>
                    <span id={id + key + "unit"} className="sr-only">
                      {input.unit}
                    </span>
                    <select
                      className="h-11 w-24 shrink-0 rounded-md border border-input bg-background px-2 text-base dark:scheme-dark"
                      aria-label={m.unit}
                      value={input.unit}
                      onChange={(e) =>
                        set({
                          ...input,
                          capacity:
                            e.target.value === input.unit
                              ? input.capacity
                              : otherCapacity,
                          unit: e.target.value as InputValues["unit"],
                        })
                      }
                    >
                      <option>mAh</option>
                      <option>Ah</option>
                    </select>
                  </>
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
            </div>
          )
        })}
      </fieldset>
      <section className={panel}>
        <div className={bar}>
          <h2 className="font-semibold">{m.pack}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!ready || !result}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className={action}
          />
        </div>
        {result ? (
          <>
            <output className="text-2xl font-semibold" dir="ltr">
              {result.code}
            </output>
            {result.columns <= 16 && result.rows <= 6 && (
              <div
                aria-hidden="true"
                dir="ltr"
                className="flex min-w-0 justify-center gap-1 rounded-lg bg-muted p-3"
              >
                {Array.from({ length: result.columns }, (_, i) => (
                  <div
                    key={i}
                    className="grid w-7 min-w-0 gap-1 rounded-md border border-primary/25 bg-background p-0.5 sm:p-1"
                  >
                    {Array.from({ length: result.rows }, (_, j) => (
                      <span
                        key={j}
                        className="aspect-square rounded-full border border-primary/60 bg-primary/15"
                      />
                    ))}
                  </div>
                ))}
              </div>
            )}
            <dl aria-live="polite" aria-atomic="true" className="divide-y">
              {ratings.map((key) => (
                <div key={key} className={bar + " py-2"}>
                  <dt className="text-sm text-muted-foreground">{m[key]}</dt>
                  <dd className="text-lg font-semibold tabular-nums" dir="ltr">
                    {result[key]}
                  </dd>
                </div>
              ))}
            </dl>
          </>
        ) : (
          <p className="text-sm text-muted-foreground">{m.empty}</p>
        )}
      </section>
    </div>
  )
}
