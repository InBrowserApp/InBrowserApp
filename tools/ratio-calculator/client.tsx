import { useState, useEffect, useId, useRef } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, parseTerm } from "./core/ratio"
import type english from "./messages/en.json"

export type Messages = typeof english
const example = ["3", "8", "", "12"]
const blank = ["", "", "", ""]

export default function RatioCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [values, setValues] = useState(blank)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const first = useRef<HTMLInputElement>(null)
  const hint = useId()
  const empty = values.every((value) => !value)
  const terms = values.map((value) => parseTerm(value, lang))
  const invalid = terms.includes("invalid")
  const result = calculate(terms)
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 gap-4 [overflow-wrap:anywhere]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p id={hint} className="max-w-3xl text-sm text-muted-foreground">
          {m.hint}
        </p>
        <Button
          variant="outline"
          size="sm"
          className="h-auto min-h-10 max-w-full whitespace-normal"
          onClick={() => {
            setValues(empty ? example : blank)
            first.current?.focus()
          }}
        >
          {empty ? <BookOpen /> : <Eraser />}
          {empty ? m.example : m.clear}
        </Button>
      </div>
      <div dir="ltr" className="grid gap-3 md:grid-cols-2 md:gap-5">
        {[m.first, m.second].map((label, pair) => (
          <div
            className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5"
            key={pair}
          >
            <h2 dir="auto" className="font-medium">
              {label}
            </h2>
            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
              {[pair * 2, pair * 2 + 1].map((i) => (
                <label
                  key={i}
                  className="flex min-w-0 items-center gap-2 text-sm font-medium text-muted-foreground even:col-start-3 even:row-start-1"
                >
                  <span className="sr-only">{label} </span>
                  {"ABCD"[i]}
                  <Input
                    ref={i === 0 ? first : undefined}
                    autoComplete="off"
                    spellCheck={false}
                    aria-invalid={terms[i] === "invalid"}
                    aria-describedby={
                      terms[i] === "invalid" ? hint + "-error" : hint
                    }
                    className="h-12 min-w-0 text-center font-mono text-foreground md:text-lg"
                    placeholder={
                      empty
                        ? example[i] || "?"
                        : result?.label === "missing"
                          ? "?"
                          : ""
                    }
                    value={values[i]}
                    onChange={(e) =>
                      setValues(
                        values.map((v, j) =>
                          j === i ? e.currentTarget.value : v
                        )
                      )
                    }
                  />
                </label>
              ))}
              <span
                className="col-start-2 row-start-1 text-xl font-medium"
                aria-hidden="true"
              >
                :
              </span>
            </div>
          </div>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true">
        {invalid && (
          <p id={hint + "-error"} className="text-sm text-destructive">
            {m.invalid}
          </p>
        )}
        {result && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-muted p-4 sm:p-5">
            <div className="grid min-w-0 gap-1">
              <p className="text-sm font-medium text-muted-foreground">
                {m[result.label]}
              </p>
              <p
                dir="ltr"
                className="font-mono text-2xl font-semibold sm:text-3xl"
              >
                {result.label === "missing" && result.letter + " = "}
                {result.value}
              </p>
              {result.label === "missing" && (
                <p
                  dir="ltr"
                  className="font-mono text-sm text-muted-foreground"
                >
                  {result.step}
                </p>
              )}
            </div>
            <ToolCopyButton
              key={result.value}
              value={result.value}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
              className="h-auto min-h-10 max-w-full whitespace-normal"
            />
          </div>
        )}
      </div>
    </fieldset>
  )
}
