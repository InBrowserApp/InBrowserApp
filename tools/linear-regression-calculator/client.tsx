import { useId, useMemo, useState } from "react"

import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { RotateCcw } from "@workspace/ui/icons"

import { fitLine, parsePairs, parseValue, predict } from "./core/regression"
import { formatNumber } from "./format"
import { RegressionPlot } from "./plot"
import type englishMessages from "./messages/en.json"

export type Messages = typeof englishMessages

const example = "1\t3\n2\t5\n3\t7\n4\t8"

export default function LinearRegressionCalculator({
  lang,
  messages,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [input, setInput] = useState(example)
  const [x, setX] = useState("4")
  const [showPairError, setShowPairError] = useState(false)
  const [showXError, setShowXError] = useState(false)
  const analysis = useMemo(() => {
    const parsed = parsePairs(input, lang)
    if (parsed.kind === "invalid") return parsed
    const result = fitLine(parsed.points)
    return result.kind === "fit" ? { ...result, points: parsed.points } : result
  }, [input, lang])
  const fit = analysis.kind === "fit" ? analysis : null
  const invalidRow = showPairError && analysis.kind === "invalid"
  const predictionInput = parseValue(x, lang)
  const invalidX = showXError && x.trim() !== "" && predictionInput === null
  const prediction =
    fit && predictionInput
      ? formatNumber(predict(fit, predictionInput), lang)
      : "—"
  const extrapolated =
    fit &&
    predictionInput &&
    (predictionInput.lt(fit.minX) || predictionInput.gt(fit.maxX))

  const coefficientDigits = fit && fit.intercept.e >= 15 ? 21 : 16
  const slope = fit ? formatNumber(fit.slope, lang, coefficientDigits) : ""
  const approximate =
    fit &&
    Math.max(fit.slope.precision(), fit.intercept.precision()) >
      coefficientDigits
  const equation = fit
    ? `ŷ ${approximate ? "≈" : "="} ${slope}x ${fit.intercept.isNegative() ? "−" : "+"} ${formatNumber(fit.intercept.abs(), lang, coefficientDigits)}`
    : ""
  const rows = fit
    ? [
        [messages.slope, slope],
        [
          messages.intercept,
          formatNumber(fit.intercept, lang, coefficientDigits),
        ],
        [
          messages.rSquared,
          fit.rSquared ? formatNumber(fit.rSquared, lang) : "—",
        ],
      ]
    : []
  const copyValue = [equation, ...rows.map((row) => row.join("\t"))].join("\n")

  function loadExample() {
    setInput(example)
    setX("4")
    setShowPairError(false)
    setShowXError(false)
  }

  return (
    <div className="grid items-start gap-4 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-5">
      <div className="grid min-w-0 gap-5 rounded-xl border bg-card p-4 sm:p-6">
        <div className="grid min-w-0 gap-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Label htmlFor={id + "-pairs"}>{messages.pairs}</Label>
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
            id={id + "-pairs"}
            className="max-h-80 min-h-32 resize-y overflow-y-auto font-mono leading-6 [tab-size:8]"
            dir="ltr"
            value={input}
            autoComplete="off"
            spellCheck={false}
            aria-invalid={invalidRow || undefined}
            aria-describedby={
              invalidRow
                ? id + "-pairs-error " + id + "-pairs-hint"
                : id + "-pairs-hint"
            }
            onBlur={() => setShowPairError(true)}
            onChange={(event) => {
              setInput(event.currentTarget.value)
              setShowPairError(false)
            }}
          />
          {invalidRow && (
            <p id={id + "-pairs-error"} className="text-sm text-destructive">
              {messages.invalidRow.replace(
                "{line}",
                new Intl.NumberFormat(lang).format(analysis.line)
              )}
            </p>
          )}
          <p id={id + "-pairs-hint"} className="text-sm text-muted-foreground">
            {messages.pairsHint}
          </p>
        </div>
      </div>

      <section
        className="grid min-w-0 gap-4 rounded-xl border bg-muted/40 p-4 sm:p-6 lg:row-span-2"
        aria-labelledby={id + "-fit"}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id={id + "-fit"} className="font-medium">
            {messages.fit}
          </h2>
          {fit && (
            <ToolCopyButton
              value={copyValue}
              copyLabel={messages.copy}
              copiedLabel={messages.copied}
              failedLabel={messages.copyFailed}
              className="min-h-10 max-w-full whitespace-normal"
            />
          )}
        </div>
        {fit ? (
          <>
            <p
              className="font-heading text-2xl font-semibold [overflow-wrap:anywhere] tabular-nums sm:text-3xl"
              aria-live="polite"
            >
              <bdi dir="ltr">{equation}</bdi>
            </p>
            <dl className="grid min-w-0 gap-2 text-sm sm:grid-cols-3">
              {rows.map(([label, value]) => (
                <div
                  key={label}
                  className="flex min-w-0 flex-wrap justify-between gap-x-2 gap-y-1 sm:grid"
                >
                  <dt className="[overflow-wrap:anywhere] text-muted-foreground">
                    {label}
                  </dt>
                  <dd className="font-medium [overflow-wrap:anywhere] tabular-nums">
                    <bdi>{value}</bdi>
                  </dd>
                </div>
              ))}
            </dl>
            {fit.rSquared === null && (
              <p className="text-sm text-muted-foreground">
                {messages.constantY}
              </p>
            )}
            <RegressionPlot
              fit={fit}
              points={fit.points}
              lang={lang}
              label={messages.plot}
              observations={messages.observations}
              fittedLine={messages.line}
            />
          </>
        ) : (
          <p className="text-sm text-muted-foreground">
            {analysis.kind === "constantX"
              ? messages.constantX
              : messages.needPairs}
          </p>
        )}
      </section>

      <section
        className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-6 lg:col-start-1"
        aria-labelledby={id + "-predict"}
      >
        <h2 id={id + "-predict"} className="font-medium">
          {messages.predict}
        </h2>
        <div className="grid min-w-0 grid-cols-2 gap-4">
          <div className="row-span-2 grid min-w-0 grid-rows-subgrid gap-2">
            <Label htmlFor={id + "-x"}>{messages.inputX}</Label>
            <Input
              id={id + "-x"}
              className="h-11 font-mono"
              dir="ltr"
              inputMode="decimal"
              value={x}
              aria-invalid={invalidX || undefined}
              aria-describedby={invalidX ? id + "-x-error" : undefined}
              onBlur={() => setShowXError(true)}
              onChange={(event) => {
                setX(event.currentTarget.value)
                setShowXError(false)
              }}
            />
          </div>
          <div className="row-span-2 grid min-w-0 grid-rows-subgrid gap-2">
            <span id={id + "-output-y"} className="text-sm font-medium">
              {messages.outputY}
            </span>
            <output
              htmlFor={id + "-x"}
              aria-labelledby={id + "-output-y"}
              className="flex min-h-11 items-center rounded-md border bg-muted/40 px-3 font-mono text-sm [overflow-wrap:anywhere]"
            >
              <bdi>{prediction}</bdi>
            </output>
          </div>
        </div>
        {invalidX ? (
          <p id={id + "-x-error"} className="text-sm text-destructive">
            {messages.invalidX}
          </p>
        ) : (
          extrapolated && (
            <p className="text-sm text-muted-foreground">
              {messages.extrapolation}
            </p>
          )
        )}
      </section>
    </div>
  )
}
