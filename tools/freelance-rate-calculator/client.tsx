import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { RotateCcw } from "@workspace/ui/icons"
import { calculate, example, type Field } from "./core/rate"
import type english from "./messages/en.json"

export type Messages = typeof english
const panel = "grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
const outputs = [
  "rate",
  "quote",
  "capacity",
  "annual",
  "fees",
  "expenses",
  "reserve",
] as const
const pairs = "grid grid-cols-2 gap-3"
export default function FreelanceRateCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [input, setInput] = useState(example)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const id = useId()
  const { errors, result } = calculate(input, lang)
  const rows = outputs.flatMap((key) => {
    const value = result?.[key]
    return value ? [{ key, value }] : []
  })
  const copy = rows
    .map(({ key, value }) => {
      return (
        m[key] +
        " · " +
        (lang === "he" || lang === "ar" ? "\u2066" + value + "\u2069" : value)
      )
    })
    .join("\n")
  function field(key: Field) {
    const error = errors.get(key)
    const required = key === "target" || key === "hours" || key === "weeks"
    return (
      <div
        className={
          "grid min-w-0 gap-1.5 " +
          (key === "project"
            ? "flex-1 basis-40"
            : "row-span-3 grid-rows-subgrid")
        }
      >
        <Label className="self-end leading-snug" dir="auto" htmlFor={id + key}>
          {m[key]}
        </Label>
        <Input
          required={required}
          name={key}
          id={id + key}
          autoComplete="off"
          placeholder={required || key === "project" ? undefined : "0"}
          dir="ltr"
          className="h-11 tabular-nums md:text-base"
          inputMode="decimal"
          value={input[key]}
          onChange={(e) => setInput({ ...input, [key]: e.target.value })}
          aria-invalid={!!error}
          aria-describedby={error ? id + key + "Error" : undefined}
        />
        {error && (
          <p
            role="alert"
            className="text-sm text-destructive"
            id={id + key + "Error"}
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className={pairs}>
          {field("target")}
          {field("cost")}
          {field("tax")}
          {field("fee")}
        </div>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <div className={pairs + " border-t pt-4"}>
          {field("hours")}
          {field("weeks")}
        </div>
        <p className="text-sm text-muted-foreground">{m.billable}</p>
        <div className="flex flex-wrap items-end gap-3">
          {field("project")}
          <Button
            variant="outline"
            className="h-auto min-h-11 max-w-full whitespace-normal"
            onClick={() => setInput(example)}
          >
            <RotateCcw />
            {m.reset}
          </Button>
        </div>
      </fieldset>
      <section hidden={!result && errors.size > 0} className={panel}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.rate}</h2>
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
        <div role="status">
          {result ? (
            <>
              <strong className="text-3xl font-semibold tabular-nums">
                <bdi dir="ltr">{result.rate}</bdi>
              </strong>
              <dl className="mt-4 divide-y border-t">
                {rows.slice(1).map(({ key, value }) => (
                  <div
                    className="flex flex-wrap items-baseline justify-between gap-x-3 py-2.5"
                    key={key}
                  >
                    <dt className="text-sm text-muted-foreground">{m[key]}</dt>
                    <dd
                      dir="ltr"
                      className={
                        key === "quote"
                          ? "text-xl font-semibold tabular-nums"
                          : "font-medium tabular-nums"
                      }
                    >
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )}
        </div>
        {result && <p className="text-sm text-muted-foreground">{m.note}</p>}
      </section>
    </div>
  )
}
