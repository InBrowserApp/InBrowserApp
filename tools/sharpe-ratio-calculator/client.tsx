import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import type { Decimal } from "decimal.js"
import { calculate, empty, type Inputs, type Mode } from "./core/sharpe"
import type english from "./messages/en.json"

export type Messages = typeof english
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const action =
  "h-auto min-h-11 max-w-full whitespace-normal disabled:pointer-events-auto"
const examples = {
  annual: { ...empty, returns: "12", volatility: "15", risk: "3" },
  monthly: { ...empty, series: "1\n-1\n3", risk: "0" },
}
export default function SharpeRatioCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [mode, setMode] = useState<Mode>("annual")
  const [forms, setForms] = useState({ annual: empty, monthly: empty })
  const form = useRef<HTMLFieldSetElement>(null)
  const values = forms[mode]
  const blank = Object.values(values).every((v) => !v)
  const { errors, result, line } = calculate(values, mode, lang)
  function replace(next: Inputs) {
    setForms({ ...forms, [mode]: next })
    form.current?.querySelector<HTMLElement>("input,textarea")?.focus()
  }
  function field(key: keyof Inputs) {
    const error = errors[key]
    const props = {
      id: id + key,
      dir: "ltr",
      autoComplete: "off",
      spellCheck: false,
      value: values[key],
      "aria-invalid": !!error,
      "aria-describedby": error ? id + key + "-error" : undefined,
      onChange: (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
      ) => setForms({ ...forms, [mode]: { ...values, [key]: e.target.value } }),
    }
    return (
      <div className="grid min-w-0 gap-1.5 text-sm">
        <label className="font-medium" htmlFor={id + key}>
          {m[key]}
        </label>
        {key === "series" ? (
          <>
            <Textarea
              {...props}
              className="field-sizing-fixed tabular-nums md:text-base"
              rows={6}
              aria-describedby={error ? props["aria-describedby"] : id + "hint"}
            />
            <p id={id + "hint"} className="text-muted-foreground">
              {m.hint}
            </p>
          </>
        ) : (
          <Input
            {...props}
            className="h-11 tabular-nums md:text-base"
            inputMode={key === "volatility" ? "decimal" : "text"}
          />
        )}
        {error && (
          <p role="alert" id={id + key + "-error"} className="text-destructive">
            {error === "line"
              ? m.line.replace("{line}", line!.toLocaleString(lang))
              : m[error]}
          </p>
        )}
      </div>
    )
  }
  function format(value: Decimal, percent = false) {
    const n = value.isZero() ? 0 : value.toNumber()
    const tiny = n !== 0 && Math.abs(n) < 0.0001
    return new Intl.NumberFormat(lang, {
      style: percent ? "percent" : "decimal",
      notation: tiny || Math.abs(n) >= 1e10 ? "scientific" : "standard",
      minimumFractionDigits: percent ? 0 : 2,
      maximumFractionDigits: 4,
    }).format(percent ? n / 100 : n)
  }
  const ratio = result && format(result.ratio)
  const details: [string, string][] = []
  if (result) {
    if (result.excess) details.push([m.excess, format(result.excess, true)])
    else
      details.push(
        [m.count, result.count.toLocaleString(lang)],
        [m.mean, format(result.mean, true)],
        [m.monthlyRate, format(result.monthlyRate, true)],
        [m.monthlyExcess, format(result.monthlyExcess, true)],
        [m.deviation, format(result.deviation, true)]
      )
  }
  const copy = ratio
    ? [[m.ratio, ratio], ...details].map((row) => row.join(" · ")).join("\n")
    : ""
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset ref={form} disabled={!ready} className={panel}>
        <label className="grid min-w-0 gap-2 text-sm font-medium">
          {m.mode}
          <select
            className="h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
            value={mode}
            onChange={(e) => setMode(e.target.value as Mode)}
          >
            <option value="annual">{m.annual}</option>
            <option value="monthly">{m.monthly}</option>
          </select>
        </label>
        <div className="flex flex-wrap gap-2">
          <Button
            className={action}
            variant="outline"
            disabled={!blank}
            onClick={() => replace(examples[mode])}
          >
            <BookOpen />
            {m.example}
          </Button>
          <Button
            className={action}
            variant="ghost"
            disabled={blank}
            onClick={() => replace(empty)}
          >
            <Eraser />
            {m.clear}
          </Button>
        </div>
        {mode === "annual" ? (
          <>
            {field("returns")}
            {field("volatility")}
          </>
        ) : (
          field("series")
        )}
        {field("risk")}
      </fieldset>
      <section className={panel + " bg-muted/30 tabular-nums"}>
        <h2 className="font-medium">{m.ratio}</h2>
        <div role="status" className="grid gap-4">
          {ratio ? (
            <>
              <bdi dir="ltr" className="text-3xl font-semibold">
                {ratio}
              </bdi>
              <dl className="grid gap-3 text-sm">
                {details.map(([key, text]) => (
                  <div
                    key={key}
                    className="flex flex-wrap justify-between gap-2 border-t pt-3"
                  >
                    <dt>{key}</dt>
                    <dd className="font-medium">
                      <bdi dir="ltr">{text}</bdi>
                    </dd>
                  </div>
                ))}
              </dl>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )}
        </div>
        <ToolCopyButton
          className={action + " justify-self-start"}
          key={copy}
          value={copy}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
        />
      </section>
    </div>
  )
}
