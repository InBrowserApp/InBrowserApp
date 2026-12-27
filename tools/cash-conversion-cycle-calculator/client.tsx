import { useEffect, useState, useId, useRef } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, example, fields, type Mode } from "./core/ccc"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
const details = ["operating", ...fields.direct] as const

export default function CashConversionCycleCalculator({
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
  const [mode, setMode] = useState<Mode>("direct")
  const [input, setInput] = useState(example)
  const { result, errors } = calculate(input, mode, lang)
  const empty = fields[mode].every((k) => !input[k].trim())
  const copy = result
    ? [
        ...(["cycle", ...details] as const).map(
          (k) =>
            m[k] +
            " · " +
            (lang === "ar" || lang === "he"
              ? "\u2066" + result[k] + "\u2069"
              : result[k])
        ),
        m[result.direction],
        ...(result.estimated ? [m.estimate] : []),
      ].join("\n")
    : ""
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div role="group" aria-label={m.mode} className="flex flex-wrap gap-2">
          {(["direct", "financial"] as const).map((k) => (
            <Button
              key={k}
              className={action}
              size="sm"
              variant={mode === k ? "default" : "outline"}
              aria-pressed={mode === k}
              onClick={() => setMode(k)}
            >
              {m[k]}
            </Button>
          ))}
        </div>
        <div
          className={
            "grid min-w-0 gap-4 " +
            (mode === "financial" ? "sm:grid-cols-2" : "")
          }
        >
          {fields[mode].map((key, i) => {
            const error = errors[key]
            return (
              <div
                key={key}
                className={
                  "row-span-2 grid min-w-0 grid-rows-subgrid gap-1.5 " +
                  (key === "period" ? "sm:col-span-2" : "")
                }
              >
                <Label className="leading-snug" htmlFor={id + key}>
                  {m[key]}
                </Label>
                <div>
                  <Input
                    ref={i === 0 ? first : undefined}
                    id={id + key}
                    dir="ltr"
                    required={key !== "purchases"}
                    inputMode={key === "period" ? "numeric" : "decimal"}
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
                    aria-describedby={
                      error
                        ? id + key + "error"
                        : key === "purchases"
                          ? id + "hint"
                          : undefined
                    }
                  />
                  {error && (
                    <p
                      id={id + key + "error"}
                      role="alert"
                      className="mt-1.5 text-sm text-destructive"
                    >
                      {m[error]}
                    </p>
                  )}
                </div>
              </div>
            )
          })}
        </div>
        {mode === "financial" && (
          <p className="text-sm text-muted-foreground" id={id + "hint"}>
            {m.hint}
          </p>
        )}
        <Button
          className={action + " justify-self-start"}
          variant="ghost"
          size="sm"
          onClick={() => {
            const next = { ...input }
            for (const k of fields[mode]) next[k] = empty ? example[k] : ""
            setInput(next)
            first.current?.focus()
          }}
        >
          {empty ? <BookOpen /> : <Eraser />}
          {empty ? m.example : m.clear}
        </Button>
      </fieldset>
      <section className={panel + " bg-muted/30 tabular-nums"}>
        <div role="status">
          <dl className="grid gap-1">
            <dt className="text-sm font-medium">{m.cycle}</dt>
            <dd dir="ltr" className="justify-self-start text-3xl font-semibold">
              {result?.cycle ?? "—"}
            </dd>
          </dl>
        </div>
        {result ? (
          <>
            <p className="text-sm">{m[result.direction]}</p>
            <dl>
              {details.map((k) => (
                <div
                  key={k}
                  className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-t py-2.5"
                >
                  <dt className="text-sm text-muted-foreground">{m[k]}</dt>
                  <dd dir="ltr" className="font-medium">
                    {result[k]}
                  </dd>
                </div>
              ))}
            </dl>
            {result.estimated && (
              <p className="text-sm text-muted-foreground">{m.estimate}</p>
            )}
          </>
        ) : (
          !Object.keys(errors).length && (
            <p className="text-sm text-muted-foreground">{m.prompt}</p>
          )
        )}
        <ToolCopyButton
          key={copy}
          value={copy}
          className={action + " justify-self-start"}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
        />
      </section>
    </div>
  )
}
