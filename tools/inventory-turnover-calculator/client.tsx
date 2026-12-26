import { useState, useEffect, useId } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Checkbox } from "@workspace/ui/components/ui/checkbox"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { calculate, initial, example } from "./turnover"
import type english from "./messages/en.json"

export type Messages = typeof english
const action = "h-auto min-h-11 max-w-full whitespace-normal"
const bar = "flex flex-wrap items-center justify-between gap-2"

export default function InventoryTurnoverCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [input, setInput] = useState(initial)
  const [known, setKnown] = useState(false)
  const filled =
    input.days !== initial.days ||
    input.cost ||
    input.start ||
    input.end ||
    input.average
  const { errors, result } = calculate(input, known, lang)
  const details = ["dio", "average", "cost", "days"] as const
  const copy = result
    ? (["turnover", ...details] as const)
        .map(
          (k) =>
            m[k] +
            " · " +
            (result[k] === null ? m.noCost : "\u2066" + result[k] + "\u2069")
        )
        .join("\n")
    : ""
  function field(key: keyof typeof initial) {
    const error = errors[key]
    return (
      <div className="grid min-w-0 gap-1.5">
        <Label className="leading-snug" htmlFor={id + key}>
          {m[key]}
        </Label>
        <Input
          dir="ltr"
          id={id + key}
          name={key}
          required
          autoComplete="off"
          inputMode={key === "days" ? "numeric" : "decimal"}
          className="h-11 tabular-nums md:text-base"
          value={input[key]}
          onChange={(e) => setInput({ ...input, [key]: e.target.value })}
          aria-invalid={!!error}
          aria-describedby={error ? id + key + "Error" : undefined}
        />
        {error && (
          <p
            id={id + key + "Error"}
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
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
      >
        <div className={bar}>
          <h2 className="font-medium">{m.period}</h2>
          <Button
            variant="outline"
            size="sm"
            className={action}
            onClick={() => {
              setInput(filled ? initial : example)
              document.getElementById(id + "cost")?.focus()
            }}
          >
            {filled ? m.clear : m.example}
          </Button>
        </div>
        <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-[3fr_2fr]">
          {field("cost")}
          {field("days")}
        </div>
        <Label className="min-h-9 cursor-pointer justify-self-start leading-snug">
          <Checkbox
            checked={known}
            onCheckedChange={(v) => setKnown(v === true)}
          />
          {m.known}
        </Label>
        {known ? (
          field("average")
        ) : (
          <div className="grid items-start gap-4 sm:grid-cols-2">
            {field("start")}
            {field("end")}
          </div>
        )}
        <p className="text-sm text-muted-foreground">{m.hint}</p>
      </fieldset>
      <section className="grid min-w-0 gap-3 rounded-xl border bg-muted/30 p-4 sm:p-5">
        <div className={bar}>
          <h2 className="font-medium">{m.turnover}</h2>
          <ToolCopyButton
            className={action}
            key={copy}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        <div role="status" className="tabular-nums">
          {result ? (
            <>
              <bdi dir="ltr" className="text-3xl font-semibold">
                {result.turnover}
              </bdi>
              <dl className="mt-4 divide-y border-t">
                {details.map((k) => (
                  <div
                    key={k}
                    className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 py-2.5"
                  >
                    <dt className="text-sm text-muted-foreground">{m[k]}</dt>
                    <dd
                      className={
                        k === "dio" ? "text-lg font-semibold" : "font-medium"
                      }
                    >
                      <bdi dir="ltr">{result[k] ?? "—"}</bdi>
                    </dd>
                  </div>
                ))}
              </dl>
              {result.dio === null && (
                <p className="text-sm text-muted-foreground">{m.noCost}</p>
              )}
            </>
          ) : (
            <p className="text-sm text-muted-foreground">
              {input.days.trim() ? m.empty : m.invalidDays}
            </p>
          )}
        </div>
      </section>
    </div>
  )
}
