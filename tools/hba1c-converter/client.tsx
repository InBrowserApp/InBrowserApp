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

function cleanInput(value: string, source: Source) {
  // Match the parser's digit order in both the input and the clipboard.
  const text = value.replace(/\p{Bidi_Control}/gu, "")
  return source === "percent"
    ? text.replace(/^\s*[%٪％]\s*(?=\p{Nd})|(\p{Nd})\s*[%٪％]\s*$/u, "$1")
    : text
}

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
  const [focused, setFocused] = useState<Source>()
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
        .map(
          ([key, label, symbol]) =>
            `HbA1c (${label}) · ${values[key].trim()} ${symbol}`
        )
        .join("\n")
    : ""
  const estimate = result?.glucose
  const readings = [
    [estimate?.mg, "mg/dL"],
    [estimate?.mmol, "mmol/L"],
  ] as const
  const copy = estimate
    ? [
        summary,
        [
          m.average,
          ...readings.map(([number, symbol]) => `${number} ${symbol}`),
        ].join(" · "),
      ].join("\n")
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
          const incomplete =
            focused === key && /^\p{Nd}$/u.test(input.value.trim())
          const invalid = result === null && input.source === key && !incomplete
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
                    onFocus={(e) => {
                      setFocused(key)
                      e.currentTarget.select()
                    }}
                    onBlur={() => setFocused(undefined)}
                    value={values[key]}
                    onChange={(e) =>
                      setInput({
                        source: key,
                        value: cleanInput(e.target.value, key),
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
              {readings.map(([number, symbol]) => (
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
