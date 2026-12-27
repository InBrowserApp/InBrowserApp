import { useState, useId, useRef, useEffect } from "react"
import { Input } from "@workspace/ui/components/ui/input"
import { Button } from "@workspace/ui/components/ui/button"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { example, blank, type Field, calculate, display } from "./core/cash"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
const fields = Object.keys(blank) as Field[]
export default function CashReturnCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [values, setValues] = useState(example)
  const empty = fields.every((k) => !values[k].trim())
  const { errors, result } = calculate(values, lang)
  const target = result ? display(result.target, lang, true) : ""
  const rounded = result ? display(result.rate, lang, true) : "—"
  const rate =
    result && rounded === target && result.rate.lt(result.target)
      ? "< " + target
      : rounded
  const rows = result
    ? [
        [m.invested, display(result.invested, lang)],
        [m.monthly, display(result.monthly, lang)],
        [m.annual, display(result.annual, lang)],
        [
          m.required + " (" + target + ")",
          result.required === null
            ? m.unreachable
            : display(result.required, lang),
        ],
      ]
    : []
  const copy = result
    ? [[m.rate, rate], ...rows].map((r) => r.join(" — ")).join("\n")
    : ""
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className={bar}>
          <h2 className="font-semibold">{m.inputs}</h2>
          <Button
            className={action}
            variant="ghost"
            size="sm"
            onClick={() => {
              setValues(empty ? example : blank)
              first.current?.focus()
              if (empty) queueMicrotask(() => first.current?.select())
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-x-3 gap-y-2">
          {fields.map((k) => {
            const error = errors[k]
            return (
              <div
                className="row-span-3 grid min-w-0 grid-rows-subgrid"
                key={k}
              >
                <label
                  htmlFor={id + k}
                  className="self-end text-sm font-medium"
                >
                  {m[k]}
                </label>
                <Input
                  id={id + k}
                  ref={k === "cash" ? first : undefined}
                  dir="ltr"
                  autoComplete="off"
                  required={k === "cash" || k === "rent"}
                  inputMode="decimal"
                  className="h-11 tabular-nums md:text-base"
                  value={values[k]}
                  placeholder={
                    k === "cash" || k === "rent"
                      ? undefined
                      : (0).toLocaleString(lang)
                  }
                  onFocus={(e) => e.target.select()}
                  onChange={(e) =>
                    setValues({ ...values, [k]: e.target.value })
                  }
                  aria-invalid={!!error}
                  aria-describedby={
                    error
                      ? id + k + "err"
                      : k === "target"
                        ? id + "hint"
                        : undefined
                  }
                />
                {error && (
                  <p
                    className="text-sm text-destructive"
                    role="alert"
                    id={id + k + "err"}
                  >
                    {m[error]}
                  </p>
                )}
              </div>
            )
          })}
        </div>
        <p className="text-sm text-muted-foreground" id={id + "hint"}>
          {m.hint}
        </p>
      </fieldset>
      <section className={panel}>
        <div className={bar}>
          <h2 className="font-semibold">{m.rate}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className={action}
          />
        </div>
        <div aria-live="polite" className="grid min-w-0 gap-4 tabular-nums">
          <bdi dir="ltr" className="text-4xl font-semibold">
            {rate}
          </bdi>
          {result ? (
            <dl className="grid gap-3">
              {rows.map(([key, value]) => (
                <div className={bar + " border-t pt-3"} key={key}>
                  <dt>{key}</dt>
                  <dd className="font-semibold">
                    <bdi>{value}</bdi>
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            !Object.keys(errors).length && <p>{m.missing}</p>
          )}
        </div>
        <p className="rounded-lg bg-muted p-3 text-sm">{m.note}</p>
      </section>
    </div>
  )
}
