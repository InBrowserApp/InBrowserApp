import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { calculate, duration, type Inputs } from "./uptime"
import type english from "./messages/en.json"

export type Messages = typeof english

export default function SlaUptimeCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const format = new Intl.NumberFormat(lang, { maximumFractionDigits: 6 })
    .format
  const percent = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumFractionDigits: 10,
  }).format
  const period = new Intl.NumberFormat(lang, {
    style: "unit",
    unit: "day",
    unitDisplay: "long",
  }).format
  const defaults = { target: format(99.9), days: format(30), minutes: "" }
  const [input, setInput] = useState(defaults)
  const { result, errors } = calculate(input, lang)
  const allowed = result ? duration(result.allowed, lang) : ""
  const actual = result?.actual
  const rows = actual
    ? [
        [m.used, duration(actual.used, lang)],
        [m.measured, percent(actual.uptime)],
        [
          actual.balance < 0 ? m.excess : m.remaining,
          duration(Math.abs(actual.balance), lang),
        ],
      ]
    : []
  const limits = result
    ? [1, 7, 30, 365].map((days) => [
        period(days),
        duration(days * result.daily, lang),
      ])
    : []
  const copy = result
    ? [
        [m.target, percent(result.target / 100)],
        [m.days, format(result.days)],
        [m.allowed, allowed],
        ...rows,
      ]
        .map(([label, value]) => label + ": " + value)
        .join("\n")
    : ""

  function field(key: keyof Inputs) {
    const error = errors[key]
    return (
      <div className="grid min-w-0 gap-1.5">
        <Label htmlFor={id + key} className="leading-snug">
          {m[key]}
        </Label>
        <Input
          id={id + key}
          name={key}
          autoComplete="off"
          inputMode={key === "days" ? "numeric" : "decimal"}
          dir="ltr"
          required={key !== "minutes"}
          value={input[key]}
          onChange={(e) => setInput({ ...input, [key]: e.target.value })}
          className="h-11 tabular-nums md:text-base"
          aria-invalid={!!error}
          aria-describedby={error ? id + key + "Error" : undefined}
        />
        {error && (
          <p
            role="alert"
            id={id + key + "Error"}
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }

  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
      >
        <div className="grid min-w-0 gap-2">
          {field("target")}
          <div className="flex flex-wrap gap-1.5">
            {[99, 99.9, 99.99, 99.999].map((target) => (
              <Button
                key={target}
                size="sm"
                variant={result?.target === target ? "default" : "outline"}
                aria-pressed={result?.target === target}
                className="min-h-9 px-2.5 tabular-nums"
                onClick={() => setInput({ ...input, target: format(target) })}
              >
                {percent(target / 100)}
              </Button>
            ))}
          </div>
        </div>
        {field("days")}
        {field("minutes")}
        <Button
          variant="outline"
          className="min-h-10 justify-self-start"
          onClick={() => setInput(defaults)}
        >
          {m.reset}
        </Button>
      </fieldset>
      <div className="grid min-w-0 gap-4 rounded-xl border bg-muted/30 p-4 tabular-nums sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.allowed}</h2>
          {result && (
            <ToolCopyButton
              key={copy}
              value={copy}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
              className="h-auto min-h-10 max-w-full whitespace-normal"
            />
          )}
        </div>
        <div role="status" className="grid gap-3">
          {result ? (
            <>
              <strong className="text-3xl">
                <bdi>{allowed}</bdi>
              </strong>
              {actual && (
                <div className="border-t pt-3">
                  <Breakdown rows={rows} />
                </div>
              )}
            </>
          ) : (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )}
        </div>
        {result && (
          <div className="grid gap-3 border-t pt-4">
            <h3 className="font-medium">{m.other}</h3>
            <Breakdown rows={limits} />
          </div>
        )}
      </div>
    </div>
  )
}

function Breakdown({ rows }: { rows: string[][] }) {
  return (
    <dl className="grid gap-2">
      {rows.map(([label, value]) => (
        <div
          key={label}
          className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1"
        >
          <dt className="text-sm text-muted-foreground">{label}</dt>
          <dd className="font-medium">
            <bdi>{value}</bdi>
          </dd>
        </div>
      ))}
    </dl>
  )
}
