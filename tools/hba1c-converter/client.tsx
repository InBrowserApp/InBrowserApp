import { useEffect, useId, useRef, useState } from "react"
import { Input } from "@workspace/ui/components/ui/input"
import { Button } from "@workspace/ui/components/ui/button"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { convert, type Source } from "./core/convert"
import type english from "./messages/en.json"

export type Messages = typeof english

const units = [
  ["percent", "NGSP", "%"],
  ["ifcc", "IFCC", "mmol/mol"],
] as const

export default function HbA1cConverter({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [input, setInput] = useState<{ source: Source; value: string }>({
    source: "percent",
    value: "",
  })
  const first = useRef<HTMLInputElement>(null)
  const error = useId()
  const result = convert(input.value, input.source, lang)
  const empty = result === undefined
  const example = (7).toLocaleString(lang, { minimumFractionDigits: 1 })
  const values = {
    percent: input.source === "percent" ? input.value : (result?.percent ?? ""),
    ifcc: input.source === "ifcc" ? input.value : (result?.ifcc ?? ""),
  }
  const summary = result
    ? units
        .map(([key, label, symbol]) => {
          const number = values[key].trim()
          return "HbA1c (" + label + ") · " + number + " " + symbol
        })
        .join("\n")
    : ""
  const estimate = result?.glucose
  const copy = estimate
    ? summary +
      "\n" +
      m.average +
      " · " +
      estimate.mg +
      " mg/dL · " +
      estimate.mmol +
      " mmol/L"
    : summary
  return (
    <fieldset
      data-tool="hba1c-converter"
      disabled={!ready}
      className="grid min-w-0 gap-5 rounded-xl border bg-card p-4 wrap-anywhere sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <Button
          variant="outline"
          className="h-auto min-h-10 whitespace-normal"
          onClick={() => {
            setInput({ source: "percent", value: empty ? example : "" })
            first.current?.focus()
            if (empty) queueMicrotask(() => first.current?.select())
          }}
        >
          {empty ? <BookOpen /> : <Eraser />}
          {empty ? m.example : m.clear}
        </Button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {units.map(([key, label, symbol]) => {
          const invalid = result === null && input.source === key
          return (
            <div className="grid min-w-0 content-start gap-2" key={key}>
              <label className="grid gap-2 font-medium">
                <bdi dir="ltr">HbA1c · {label}</bdi>
                <span className="relative" dir="ltr">
                  <Input
                    dir="ltr"
                    ref={key === "percent" ? first : undefined}
                    autoComplete="off"
                    inputMode="decimal"
                    spellCheck={false}
                    className="h-12 pe-24 text-lg tabular-nums md:text-lg"
                    onFocus={(e) => e.currentTarget.select()}
                    value={values[key]}
                    onChange={(e) =>
                      setInput({
                        source: key,
                        value:
                          key === "percent"
                            ? e.target.value.replace(
                                /(\p{Nd})\s*[%٪％][\s\u061c]*$/u,
                                "$1"
                              )
                            : e.target.value,
                      })
                    }
                    aria-invalid={invalid}
                    aria-describedby={invalid ? error : undefined}
                  />
                  <span className="pointer-events-none absolute end-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                    {symbol}
                  </span>
                </span>
              </label>
              {invalid && (
                <p role="alert" id={error} className="text-sm text-destructive">
                  {key === "percent" ? m.percentError : m.ifccError}
                </p>
              )}
            </div>
          )
        })}
      </div>
      <div
        className="grid gap-2 border-t pt-4"
        aria-live="polite"
        aria-atomic="true"
      >
        {result && (
          <span className="sr-only" dir="ltr">
            {summary}
          </span>
        )}
        <p className="font-medium">{m.average}</p>
        {result && !estimate ? (
          <p className="text-sm text-muted-foreground">{m.outside}</p>
        ) : (
          <>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {[
                [estimate?.mg, "mg/dL"],
                [estimate?.mmol, "mmol/L"],
              ].map(([number, symbol]) => (
                <bdi key={symbol} dir="ltr" className="whitespace-nowrap">
                  <strong className="text-2xl font-semibold tabular-nums">
                    {number ?? "—"}
                  </strong>{" "}
                  <span className="text-sm text-muted-foreground">
                    {symbol}
                  </span>
                </bdi>
              ))}
            </div>
            <p className="text-sm text-muted-foreground">{m.note}</p>
          </>
        )}
      </div>
      <ToolCopyButton
        key={copy}
        value={copy}
        copyLabel={m.copy}
        copiedLabel={m.copied}
        failedLabel={m.copyFailed}
        className="h-auto min-h-10 whitespace-normal sm:justify-self-start"
      />
    </fieldset>
  )
}
