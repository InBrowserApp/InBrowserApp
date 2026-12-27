/// <reference lib="es2023.intl" />
import { useEffect, useState, useId } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { calculate, example, sample } from "./retention"
import type Decimal from "decimal.js"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const button = "min-h-10 h-auto min-w-0 max-w-full whitespace-normal"
const blank = { start: "", expansion: "", contraction: "", churn: "" }
export default function RevenueRetentionCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [accounts, select] = useState(false)
  const [values, set] = useState(blank)
  const [text, edit] = useState("")
  const {
    result: r,
    error,
    field,
    line,
  } = calculate(accounts ? text : values, lang)
  const money = new Intl.NumberFormat(lang, { maximumFractionDigits: 6 }).format
  const percent = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumFractionDigits: 2,
  }).format
  function rate(n: Decimal) {
    if (n.gt(0) && n.lt("0.0001")) return "< " + percent(0.0001)
    if (n.gte("0.99995") && n.lt(1)) return "< " + percent(1)
    if (n.gt(1) && n.lt("1.00005")) return "> " + percent(1)
    return percent(n.toFixed() as `${number}`)
  }
  const rates = r
    ? ([
        [m.nrr, rate(r.nrr)],
        [m.grr, rate(r.grr)],
      ] as const)
    : []
  const rows: [string, string][] = []
  if (r)
    for (const key of [
      "start",
      "churn",
      "contraction",
      "gross",
      "expansion",
      "end",
      "excluded",
    ] as const) {
      const n = r[key]
      if (n) rows.push([m[key], money(n.toFixed() as `${number}`)])
    }
  const copy = [...rates, ...rows]
    .map(([label, v]) => label + ": " + v)
    .join("\n")
  return (
    <div className="grid items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset className={panel} disabled={!ready}>
        <div className="flex flex-wrap gap-2" role="group" aria-label={m.mode}>
          {(["totals", "accounts"] as const).map((k) => {
            const active = accounts === (k === "accounts")
            return (
              <Button
                key={k}
                className={button + " grow"}
                variant={active ? "default" : "outline"}
                aria-pressed={active}
                onClick={() => select(k === "accounts")}
              >
                {m[k]}
              </Button>
            )
          })}
        </div>
        {accounts ? (
          <div className="grid min-w-0 gap-1.5">
            <label htmlFor={id + "pairs"} className="text-sm font-medium">
              {m.pairs}
            </label>
            <Textarea
              id={id + "pairs"}
              dir="ltr"
              value={text}
              placeholder={sample}
              className="field-sizing-fixed h-44 resize-y font-mono [tab-size:9] tabular-nums md:text-base"
              autoComplete="off"
              spellCheck={false}
              wrap="off"
              aria-invalid={!!error}
              aria-describedby={id + "help"}
              onChange={(e) => edit(e.target.value)}
            />
          </div>
        ) : (
          (["start", "expansion", "contraction", "churn"] as const).map((k) => (
            <div key={k} className="grid min-w-0 gap-1.5">
              <label htmlFor={id + k} className="text-sm font-medium">
                {m[k]}
              </label>
              <Input
                id={id + k}
                className="h-11 md:text-base"
                dir="ltr"
                inputMode="decimal"
                autoComplete="off"
                placeholder={k === "start" ? undefined : "0"}
                value={values[k]}
                onChange={(e) => set({ ...values, [k]: e.target.value })}
                onFocus={(e) => e.currentTarget.select()}
                aria-invalid={field === k}
                aria-describedby={id + "help"}
              />
            </div>
          ))
        )}
        <p
          id={id + "help"}
          className={
            error ? "text-sm text-destructive" : "text-sm text-muted-foreground"
          }
          role={error ? "alert" : undefined}
        >
          {error
            ? m[error].replace("{line}", line?.toLocaleString(lang) ?? "")
            : accounts
              ? m.paste
              : m.hint}
        </p>
        <div className="flex flex-wrap gap-2">
          <Button
            className={button}
            variant="outline"
            onClick={() => (accounts ? edit(sample) : set(example))}
          >
            {m.example}
          </Button>
          <Button
            className={button}
            variant="ghost"
            onClick={() => (accounts ? edit("") : set(blank))}
          >
            {m.clear}
          </Button>
        </div>
      </fieldset>
      {!error && (
        <section className={panel + " bg-muted/30 tabular-nums"}>
          <div role="status">
            {r ? (
              <dl className="flex flex-wrap gap-4">
                {rates.map(([label, v]) => (
                  <div
                    key={label}
                    className="flex min-w-0 grow basis-36 flex-col justify-between gap-1"
                  >
                    <dt className="text-sm text-muted-foreground">{label}</dt>
                    <dd className="text-3xl font-semibold">
                      <bdi dir="ltr">{v}</bdi>
                    </dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="text-sm text-muted-foreground">{m.prompt}</p>
            )}
          </div>
          {r && (
            <>
              <dl className="grid gap-3 border-t pt-4">
                {rows.map(([label, v]) => (
                  <div
                    key={label}
                    className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1"
                  >
                    <dt className="text-sm text-muted-foreground">{label}</dt>
                    <dd className="font-medium">
                      <bdi dir="ltr">{v}</bdi>
                    </dd>
                  </div>
                ))}
              </dl>
              <ToolCopyButton
                key={copy}
                className={button + " justify-self-start"}
                value={copy}
                variant="default"
                copyLabel={m.copy}
                copiedLabel={m.copied}
                failedLabel={m.failed}
              />
            </>
          )}
        </section>
      )}
    </div>
  )
}
