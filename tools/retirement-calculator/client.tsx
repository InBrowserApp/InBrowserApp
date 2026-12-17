import { useEffect, useState, useId, useRef } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, fields, kind, type Inputs } from "./core/retirement"
import type english from "./messages/en.json"
export type Messages = typeof english
const example: Inputs = {
  years: "25",
  saved: "50000",
  deposit: "600",
  before: "4",
  retired: "25",
  after: "2",
  spending: "3000",
  income: "1200",
}
const blank: Inputs = {
  years: "",
  saved: "",
  deposit: "",
  before: "",
  retired: "",
  after: "",
  spending: "",
  income: "",
}
export default function RetirementCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [input, setInput] = useState(example)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const first = useRef<HTMLInputElement>(null)
  const id = useId()
  const empty = fields.every((k) => !input[k].trim())
  const { active, errors, result } = calculate(input, lang)
  const rows = result
    ? [
        [m.target, result.target],
        [m.balance, result.balance],
        [
          m[result.status],
          result.status === "matched" ? "" : result.difference,
        ],
        ...(result.required ? [[m.required, result.required]] : []),
        [m.withdrawal, result.withdrawal],
        [m.supported, result.supported],
      ]
    : []
  const copy = rows
    .map(([key, value]) => (value ? key + " — " + value : key))
    .join("\n")
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.plan}</h2>
          <Button
            variant="ghost"
            size="sm"
            className="h-auto min-h-9 whitespace-normal"
            onClick={() => {
              setInput(empty ? example : blank)
              first.current!.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <div className="grid min-w-0 grid-cols-2 gap-x-3 gap-y-2">
          {active.map((key) => {
            const error = errors[key]
            return (
              <div
                className="row-span-3 grid min-w-0 grid-rows-subgrid"
                key={key}
              >
                <label
                  className="self-end text-sm font-medium"
                  htmlFor={id + key}
                >
                  {m[key]}
                </label>
                <Input
                  id={id + key}
                  name={key}
                  value={input[key]}
                  dir="ltr"
                  className="h-11 tabular-nums md:text-base"
                  autoComplete="off"
                  inputMode={
                    kind(key) === "years"
                      ? "numeric"
                      : kind(key) === "rate"
                        ? "text"
                        : "decimal"
                  }
                  ref={key === "years" ? first : undefined}
                  aria-invalid={!!error}
                  aria-describedby={error ? id + key + "error" : undefined}
                  onChange={(e) =>
                    setInput({ ...input, [key]: e.target.value })
                  }
                />
                {error && (
                  <p
                    id={id + key + "error"}
                    className="text-sm text-destructive"
                    role="alert"
                  >
                    {m[error]}
                  </p>
                )}
              </div>
            )
          })}
        </div>
      </fieldset>
      <section className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.results}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!ready}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="min-h-9"
          />
        </div>
        <div aria-live="polite">
          {result ? (
            <dl className="divide-y">
              {rows.map(([label, value], i) => (
                <div
                  key={label}
                  className={
                    "flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3 " +
                    (i === 2 ? "rounded-lg bg-muted px-3" : "")
                  }
                >
                  <dt className="text-sm">{label}</dt>
                  <dd className="min-w-0 font-semibold tabular-nums" dir="ltr">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="text-sm text-muted-foreground">
              {Object.keys(errors).length ? "—" : m.empty}
            </p>
          )}
        </div>
        <p className="text-sm text-muted-foreground">{m.assumption}</p>
      </section>
    </div>
  )
}
