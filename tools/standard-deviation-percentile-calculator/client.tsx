import { useId, useMemo, useState } from "react"
import type { Decimal } from "decimal.js"

import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { RotateCcw } from "@workspace/ui/icons"

import {
  parseDataset,
  parsePercentile,
  percentile,
  summarize,
} from "./core/statistics"
import type englishMessages from "./messages/en.json"

export type Messages = typeof englishMessages

const example = "2\n4\n6\n8\n10"
const modes = ["sample", "population"] as const
type Mode = (typeof modes)[number]

function formatValue(value: Decimal | null, lang: string) {
  if (value === null) return "—"
  const number = value.toNumber()
  if (
    !Number.isFinite(number) ||
    (Math.abs(number) < 2 ** -1022 && !value.isZero())
  ) {
    return value.toExponential(9)
  }

  const magnitude = Math.abs(number)
  const options: Intl.NumberFormatOptions = {
    maximumSignificantDigits: 10,
    useGrouping: false,
    notation:
      magnitude >= 1e12 || (magnitude > 0 && magnitude < 1e-6)
        ? "scientific"
        : "standard",
  }
  return new Intl.NumberFormat(lang, options).format(number)
}

export default function StatisticsCalculator({
  lang,
  messages,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [input, setInput] = useState(example)
  const [mode, setMode] = useState<Mode>("sample")
  const [requested, setRequested] = useState("90")
  const [showDataError, setShowDataError] = useState(false)
  const [showPercentileError, setShowPercentileError] = useState(false)

  const parsed = useMemo(() => parseDataset(input, lang), [input, lang])
  const stats = useMemo(
    () => (parsed.kind === "valid" ? summarize(parsed.values) : null),
    [parsed]
  )
  const requestedPercentile = parsePercentile(requested, lang)
  const datasetError = showDataError && parsed.kind === "invalid"
  const percentileError =
    showPercentileError && requestedPercentile.kind === "invalid"
  const numberFormat = new Intl.NumberFormat(lang)
  const percentileLabel =
    requestedPercentile.kind === "valid"
      ? messages.percentileResult.replace("{percentile}", requested.trim())
      : messages.percentile

  const variance = stats
    ? mode === "sample"
      ? stats.sampleVariance
      : stats.populationVariance
    : null
  const requestedValue =
    stats && requestedPercentile.kind === "valid"
      ? percentile(stats.ordered, requestedPercentile.value)
      : null
  const primary = [
    [messages.standardDeviation, formatValue(variance?.sqrt() ?? null, lang)],
    [percentileLabel, formatValue(requestedValue, lang)],
  ]
  const details = stats
    ? [
        [messages.count, numberFormat.format(stats.count)],
        [messages.mean, formatValue(stats.mean, lang)],
        [messages.median, formatValue(stats.median, lang)],
        [messages.variance, formatValue(variance, lang)],
      ]
    : []
  const copyValue = [
    messages[mode],
    ...[...primary, ...details].map((entry) => entry.join("\t")),
  ].join("\n")

  function loadExample() {
    setInput(example)
    setMode("sample")
    setRequested("90")
    setShowDataError(false)
    setShowPercentileError(false)
  }

  return (
    <div className="grid items-start gap-4 lg:grid-cols-2 lg:gap-5">
      <div className="grid min-w-0 gap-5 rounded-xl border bg-card p-4 sm:p-6">
        <div className="grid min-w-0 gap-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Label htmlFor={id + "-dataset"}>{messages.dataset}</Label>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="min-h-10 max-w-full whitespace-normal"
              onClick={loadExample}
            >
              <RotateCcw aria-hidden="true" data-icon="inline-start" />
              {messages.example}
            </Button>
          </div>
          <Textarea
            id={id + "-dataset"}
            className="max-h-80 min-h-36 resize-y overflow-y-auto font-mono leading-6"
            dir="ltr"
            value={input}
            autoComplete="off"
            spellCheck={false}
            aria-invalid={datasetError || undefined}
            aria-describedby={
              datasetError
                ? id + "-data-error " + id + "-data-hint"
                : id + "-data-hint"
            }
            onBlur={() => setShowDataError(true)}
            onChange={(event) => {
              setInput(event.currentTarget.value)
              setShowDataError(false)
            }}
          />
          {datasetError && (
            <p id={id + "-data-error"} className="text-sm text-destructive">
              {messages.invalidValue.replace(
                "{position}",
                numberFormat.format(parsed.position)
              )}
            </p>
          )}
          <p id={id + "-data-hint"} className="text-sm text-muted-foreground">
            {messages.dataHint}
          </p>
        </div>
        <fieldset
          aria-describedby={id + "-type-hint"}
          className="grid min-w-0 gap-2"
        >
          <legend className="mb-2 text-sm font-medium">{messages.type}</legend>
          <div className="flex flex-wrap gap-2">
            {modes.map((item) => (
              <label
                key={item}
                className="flex min-h-11 min-w-0 grow cursor-pointer items-center gap-1.5 rounded-md border px-2 py-2 text-sm has-checked:border-ring has-checked:bg-muted/50"
              >
                <input
                  type="radio"
                  name={id + "-mode"}
                  checked={mode === item}
                  onChange={() => setMode(item)}
                  className="size-4 shrink-0 accent-primary"
                />
                <span className="[overflow-wrap:anywhere] hyphens-auto">
                  {messages[item]}
                </span>
              </label>
            ))}
          </div>
          <p id={id + "-type-hint"} className="text-sm text-muted-foreground">
            {messages.typeHint}
          </p>
        </fieldset>
        <div className="grid grid-cols-[minmax(0,1fr)_minmax(4.5rem,8rem)] items-center gap-x-3 gap-y-1">
          <Label htmlFor={id + "-percentile"}>{messages.percentile}</Label>
          <Input
            id={id + "-percentile"}
            className="row-span-2 h-11 w-full min-w-0 font-mono"
            dir="ltr"
            inputMode="decimal"
            value={requested}
            aria-invalid={percentileError || undefined}
            aria-describedby={id + "-percentile-hint"}
            onBlur={() => setShowPercentileError(true)}
            onChange={(event) => {
              setRequested(event.currentTarget.value)
              setShowPercentileError(false)
            }}
          />
          <p
            id={id + "-percentile-hint"}
            className={
              percentileError
                ? "text-sm text-destructive"
                : "text-sm text-muted-foreground"
            }
          >
            {messages.percentileHint}
          </p>
        </div>
      </div>

      <section
        className="grid min-w-0 gap-4 rounded-xl border bg-muted/40 p-4 sm:p-6"
        aria-labelledby={id + "-results"}
      >
        <div className="flex min-h-10 flex-wrap items-center justify-between gap-2">
          <h2 id={id + "-results"} className="font-medium">
            {messages.results}
          </h2>
          {stats && (
            <ToolCopyButton
              copyLabel={messages.copy}
              copiedLabel={messages.copied}
              failedLabel={messages.copyFailed}
              value={copyValue}
              className="min-h-10 max-w-full whitespace-normal"
            />
          )}
        </div>
        {stats ? (
          <>
            <dl
              className="grid grid-cols-2 gap-4 border-b pb-4"
              aria-live="polite"
            >
              {primary.map(([label, value]) => (
                <div className="grid min-w-0 content-start gap-1" key={label}>
                  <dt className="text-sm [overflow-wrap:anywhere] text-muted-foreground">
                    {label}
                  </dt>
                  <dd className="font-heading text-2xl font-semibold [overflow-wrap:anywhere] tabular-nums sm:text-3xl">
                    <bdi>{value}</bdi>
                  </dd>
                </div>
              ))}
            </dl>
            {variance === null && (
              <p className="text-sm text-muted-foreground">
                {messages.oneValue}
              </p>
            )}
            <dl className="grid gap-2.5 text-sm">
              {details.map(([label, value]) => (
                <div
                  className="flex flex-wrap items-baseline justify-between gap-x-4"
                  key={label}
                >
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="min-w-0 font-medium [overflow-wrap:anywhere] tabular-nums">
                    <bdi>{value}</bdi>
                  </dd>
                </div>
              ))}
            </dl>
          </>
        ) : (
          <p className="text-sm text-muted-foreground">{messages.empty}</p>
        )}
      </section>
    </div>
  )
}
