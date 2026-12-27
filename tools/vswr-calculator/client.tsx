import { useEffect, useId, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { RotateCcw } from "@workspace/ui/icons"
import { convert, format, sources, type Source } from "./core/match"
import type en from "./messages/en.json"

export type Messages = typeof en
const units = {
  vswr: ":1",
  loss: " dB",
  s11: " dB",
  gamma: "",
  power: " %",
  mismatch: " dB",
}
const readings = [...sources, "mismatch"] as const
const initial = { vswr: "2", loss: "", s11: "", power: "", gamma: "" }
export default function VswrCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [source, setSource] = useState<Source>("vswr")
  const [values, setValues] = useState(initial)
  const result = convert(source, values[source], lang)
  const error = typeof result === "string" ? m[result] : undefined
  const rows =
    typeof result === "object"
      ? readings.map((key) => ({
          key,
          value: format(result[key], lang, key) + units[key],
        }))
      : []
  const limit =
    typeof result === "object" &&
    (result.gamma.eq(0) ? m.perfect : result.gamma.eq(1) ? m.total : null)
  const rtl = lang === "ar" || lang === "he"
  const summary = rows
    .map(
      ({ key, value }) =>
        m[key] + "\t" + (rtl ? "\u2066" + value + "\u2069" : value)
    )
    .join("\n")
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-[2fr_3fr]">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 grid-cols-1 gap-4 rounded-xl border p-4 sm:p-5"
      >
        <div className="grid min-w-0 gap-1.5">
          <label className="text-sm font-medium" htmlFor={id + "source"}>
            {m.source}
          </label>
          <select
            className="h-11 w-full min-w-0 rounded-md border border-input bg-background px-2 text-base dark:scheme-dark"
            id={id + "source"}
            value={source}
            onChange={(e) => setSource(e.target.value as Source)}
          >
            {sources.map((key) => (
              <option key={key} value={key}>
                {key === "vswr" ? "VSWR" : key === "gamma" ? "|Γ|" : m[key]}
              </option>
            ))}
          </select>
        </div>
        <div className="grid min-w-0 gap-1.5">
          <label className="text-sm font-medium" htmlFor={id + "value"}>
            {m[source]}
          </label>
          <div className="relative" dir="ltr">
            <Input
              required
              id={id + "value"}
              dir="ltr"
              autoComplete="off"
              inputMode={source === "s11" ? "text" : "decimal"}
              className="h-11 pr-12 md:text-base"
              value={values[source]}
              aria-invalid={!!error}
              aria-describedby={id + "hint"}
              onChange={(e) =>
                setValues({ ...values, [source]: e.target.value })
              }
            />
            <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-muted-foreground">
              {units[source]}
            </span>
          </div>
          <div id={id + "hint"} className="text-sm text-muted-foreground">
            {error && (
              <p role="alert" className="text-destructive">
                {error}
              </p>
            )}
            <p>{m[`${source}Hint`]}</p>
          </div>
        </div>
        <Button
          variant="outline"
          className="h-11 justify-self-start"
          onClick={() => {
            setSource("vswr")
            setValues(initial)
          }}
        >
          <RotateCcw aria-hidden />
          {m.reset}
        </Button>
      </fieldset>
      <div className="grid min-w-0 gap-4 rounded-xl border bg-muted/30 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold">{m.results}</h2>
          <ToolCopyButton
            key={summary}
            disabled={!ready}
            value={summary}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="h-auto min-h-10 max-w-full whitespace-normal"
          />
        </div>
        <div role="status">
          {limit && <p className="pb-3 font-medium">{limit}</p>}
          {rows.length ? (
            <dl className="grid grid-cols-1 gap-x-5 sm:grid-cols-2">
              {rows.map(({ key, value }) => (
                <div
                  key={key}
                  className="grid content-between gap-1 border-t py-3 last:pb-0"
                >
                  <dt className="text-sm text-muted-foreground">{m[key]}</dt>
                  <dd className="text-xl font-semibold tabular-nums">
                    <bdi dir="ltr">{value}</bdi>
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )}
        </div>
      </div>
    </div>
  )
}
