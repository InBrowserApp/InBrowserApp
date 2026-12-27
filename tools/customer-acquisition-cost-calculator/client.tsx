import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, example, type Field } from "./cac"
import type english from "./messages/en.json"
export type Messages = typeof english
const blank = { spend: "", customers: "", mrr: "", margin: "" }
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
export default function AcquisitionCostCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [input, setInput] = useState(example)
  const filled = Object.values(input).some(Boolean)
  const { errors, cac, profit, months } = calculate(input, lang)
  const details = profit
    ? ([
        [m.profit, profit],
        [m.months, months ?? m.none],
      ] as const)
    : []
  const copy = [[m.cac, cac], ...details]
    .map(([name, value]) => name + " · " + value)
    .join("\n")
  function field(key: Field) {
    const error = errors[key]
    return (
      <div className="grid min-w-0 gap-1.5">
        <label className="text-sm font-medium" htmlFor={id + key}>
          {m[key]}
        </label>
        <Input
          className="h-11 tabular-nums md:text-base"
          id={id + key}
          dir="ltr"
          autoComplete="off"
          inputMode={key === "customers" ? "numeric" : "decimal"}
          required={key === "spend" || key === "customers"}
          value={input[key]}
          onChange={(e) =>
            setInput({
              ...input,
              [key]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
            })
          }
          aria-invalid={!!error}
          aria-describedby={error ? id + key + "error" : undefined}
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
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        {field("spend")}
        {field("customers")}
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <h2 className="border-t pt-4 font-semibold">{m.optional}</h2>
        {field("mrr")}
        {field("margin")}
        <Button
          variant="outline"
          className="h-auto min-h-11 max-w-full justify-self-start whitespace-normal"
          onClick={() => {
            setInput(filled ? blank : example)
            document.getElementById(id + "spend")?.focus()
          }}
        >
          {filled ? (
            <>
              <Eraser />
              {m.clear}
            </>
          ) : (
            <>
              <BookOpen />
              {m.example}
            </>
          )}
        </Button>
      </fieldset>
      <section className={panel + " bg-muted/30"}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.cac}</h2>
          {cac && (
            <ToolCopyButton
              key={copy}
              disabled={!ready}
              value={copy}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
              className="h-auto min-h-10 max-w-full whitespace-normal"
            />
          )}
        </div>
        <div role="status" className="grid min-w-0 gap-4 tabular-nums">
          {cac ? (
            <>
              <strong className="text-3xl font-semibold">
                <bdi dir="ltr">{cac}</bdi>
              </strong>
              {profit ? (
                <dl className="divide-y border-t">
                  {details.map(([label, value]) => (
                    <div
                      key={label}
                      className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 py-3 last:pb-0"
                    >
                      <dt className="text-sm text-muted-foreground">{label}</dt>
                      <dd className="font-medium">
                        <bdi>{value}</bdi>
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <p className="text-sm text-muted-foreground">{m.more}</p>
              )}
            </>
          ) : (
            <p className="text-sm text-muted-foreground">{m.prompt}</p>
          )}
        </div>
      </section>
    </div>
  )
}
