import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { blank, example, calculate, fields, type Field } from "./core/coverage"
import type english from "./messages/en.json"

export type Messages = typeof english
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
const bar = "flex flex-wrap items-center justify-between gap-2"
export default function InterestCoverageCalculator({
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
  const empty = Object.values(input).every((v) => !v.trim())
  const { result, errors } = calculate(input, lang)
  const isolate = (s: string) =>
    lang === "ar" || lang === "he" ? "\u2066" + s + "\u2069" : s
  const metrics = ["ratio", "required", "surplus", "shortfall"] as const
  const copy =
    result && !errors.target
      ? [
          ...fields
            .filter((k) => input[k].trim())
            .map((k) => m[k] + " · " + isolate(input[k].trim())),
          ...metrics.flatMap((k) =>
            result[k] ? [m[k] + " · " + isolate(result[k])] : []
          ),
          ...(result.met ? [m.met] : []),
        ].join("\n")
      : ""
  function field(key: Field) {
    const error = errors[key]
    return (
      <div key={key} className="grid min-w-0 gap-1.5">
        <Label htmlFor={id + key} className="self-end leading-snug">
          {m[key]}
        </Label>
        <Input
          id={id + key}
          required={key !== "target"}
          dir="ltr"
          inputMode={key !== "ebit" ? "decimal" : "text"}
          autoComplete="off"
          className="h-11 tabular-nums md:text-base"
          value={input[key]}
          onChange={(e) =>
            setInput({
              ...input,
              [key]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
            })
          }
          aria-invalid={!!error}
          aria-describedby={error ? id + key + "error" : id + "hint"}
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
        <div className={bar}>
          <h2 className="font-medium">{m.inputs}</h2>
          <Button
            variant="outline"
            size="sm"
            className={action}
            onClick={() => {
              setInput(empty ? example : blank)
              document.getElementById(id + "ebit")?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        {fields.map(field)}
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
      </fieldset>
      <section className={panel + " bg-muted/30"}>
        <div className={bar}>
          <h2 className="font-medium">{m.results}</h2>
          <ToolCopyButton
            key={copy}
            className={action}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        <div role="status" className="grid gap-3 tabular-nums">
          {result ? (
            <>
              {metrics.map(
                (k) =>
                  result[k] && (
                    <div className={bar + " border-t pt-3"} key={k}>
                      <span className="text-sm font-medium">{m[k]}</span>
                      <bdi
                        dir="ltr"
                        className={
                          k === "ratio"
                            ? "text-2xl font-semibold"
                            : "text-lg font-medium"
                        }
                      >
                        {result[k]}
                      </bdi>
                    </div>
                  )
              )}
              {result.met && <p>{m.met}</p>}
            </>
          ) : errors.ebit || errors.interest ? (
            <div className={bar + " border-t pt-3"}>
              <span className="text-sm font-medium">{m.ratio}</span>
              <span>—</span>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )}
        </div>
      </section>
    </div>
  )
}
