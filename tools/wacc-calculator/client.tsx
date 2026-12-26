import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, fields, type Values } from "./core/wacc"
import type english from "./messages/en.json"

export type Messages = typeof english
const example: Values = {
  equity: "60",
  debt: "40",
  re: "10",
  rd: "5",
  tax: "25",
}
const blank = { equity: "", debt: "", re: "", rd: "", tax: "" }
const weights = ["equityWeight", "debtWeight"] as const
const costs = ["afterTax", "weightedEquity", "weightedDebt"] as const
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
export default function WaccCalculator({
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
  const [input, set] = useState(example)
  const empty = fields.every((k) => !input[k].trim())
  const { errors, disabled, result } = calculate(input, lang)
  function line(label: string, value: string) {
    return (
      label +
      " · " +
      (lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value)
    )
  }
  const copy = result
    ? [
        line(m.annual, result.annual),
        ...fields.flatMap((k) =>
          disabled[k] ? [] : [line(m[k], input[k].trim())]
        ),
        ...[...weights, ...costs].flatMap((k) =>
          result[k] === null ? [] : [line(m[k], result[k])]
        ),
      ].join("\n")
    : ""
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset
        className={panel}
        disabled={!ready}
        aria-labelledby={id + "heading"}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id={id + "heading"} className="font-medium">
            {m.inputs}
          </h2>
          <Button
            className={action}
            size="sm"
            variant="ghost"
            type="button"
            onClick={() => {
              set(empty ? example : blank)
              first.current?.focus()
            }}
          >
            {empty ? (
              <BookOpen aria-hidden="true" />
            ) : (
              <Eraser aria-hidden="true" />
            )}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
        <div className="grid min-w-0 grid-cols-2 gap-x-3 gap-y-2">
          {fields.map((key) => {
            const error = errors[key]
            const amount = key === "equity" || key === "debt"
            return (
              <div
                key={key}
                className={
                  "row-span-3 grid min-w-0 grid-rows-subgrid " +
                  (key === "tax" ? "col-span-2" : "")
                }
              >
                <Label className="self-end leading-snug" htmlFor={id + key}>
                  {m[key]}
                </Label>
                <Input
                  id={id + key}
                  ref={key === "equity" ? first : undefined}
                  dir="ltr"
                  autoComplete="off"
                  inputMode="decimal"
                  className="h-11 tabular-nums md:text-base"
                  value={disabled[key] ? "" : input[key]}
                  disabled={disabled[key]}
                  aria-invalid={!!error}
                  aria-describedby={
                    [amount && id + "hint", error && id + key + "error"]
                      .filter(Boolean)
                      .join(" ") || undefined
                  }
                  onChange={(e) =>
                    set({
                      ...input,
                      [key]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
                    })
                  }
                />
                {error && (
                  <p
                    id={id + key + "error"}
                    role="alert"
                    className="text-sm text-destructive"
                  >
                    {m[error]}
                  </p>
                )}
              </div>
            )
          })}
        </div>
      </fieldset>
      <section className={panel + " bg-muted/30"}>
        <div role="status" className="grid min-w-0 gap-4 tabular-nums">
          <div className="grid gap-1">
            <h2 className="font-medium">{m.annual}</h2>
            {result ? (
              <bdi
                dir="ltr"
                className="justify-self-start text-3xl font-semibold"
              >
                {result.annual}
              </bdi>
            ) : (
              !Object.keys(errors).length && (
                <p className="text-sm text-muted-foreground">{m.prompt}</p>
              )
            )}
          </div>
          {result && (
            <>
              <div className="grid gap-2">
                <div
                  aria-hidden="true"
                  className="h-2 overflow-hidden rounded-full bg-amber-600 dark:bg-amber-400"
                >
                  <div
                    className="h-full bg-sky-700 dark:bg-sky-400"
                    style={{ width: result.share * 100 + "%" }}
                  />
                </div>
                <dl className="grid grid-cols-2 gap-3">
                  {weights.map((key) => (
                    <div
                      className="row-span-2 grid grid-rows-subgrid gap-1"
                      key={key}
                    >
                      <dt className="flex items-baseline gap-1.5 text-sm text-muted-foreground">
                        <span
                          aria-hidden="true"
                          className={
                            "size-2 shrink-0 rounded-full " +
                            (key === "equityWeight"
                              ? "bg-sky-700 dark:bg-sky-400"
                              : "bg-amber-600 dark:bg-amber-400")
                          }
                        />
                        {m[key]}
                      </dt>
                      <dd className="font-medium">
                        <bdi dir="ltr">{result[key]}</bdi>
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
              <dl className="divide-y text-sm">
                {costs.map(
                  (key) =>
                    result[key] !== null && (
                      <div
                        className="flex flex-wrap justify-between gap-x-2 gap-y-1 py-2"
                        key={key}
                      >
                        <dt>{m[key]}</dt>
                        <dd className="font-medium">
                          <bdi dir="ltr">{result[key]}</bdi>
                        </dd>
                      </div>
                    )
                )}
              </dl>
            </>
          )}
        </div>
        <ToolCopyButton
          key={copy}
          className={action + " justify-self-start"}
          value={copy}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
        />
      </section>
    </div>
  )
}
