import { useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { calculate, operands, targets, type Target } from "./core/cpm"
import type english from "./messages/en.json"

export type Messages = typeof english
const example = { cost: "300", impressions: "60000", cpm: "5" }
const empty = { cost: "", impressions: "", cpm: "" }

export default function CpmCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [target, setTarget] = useState<Target>("cpm")
  const [inputs, setInputs] = useState(empty)
  const [first, second] = operands[target]
  const { errors, rounded, approximate } = calculate(target, inputs, lang)
  function format(grouped: boolean) {
    if (!rounded) return ""
    if (rounded.dp() > 20 || rounded.e >= 21) return rounded.toExponential()
    const formatter = new Intl.NumberFormat(lang, {
      useGrouping: grouped,
      maximumFractionDigits: rounded.dp(),
    })
    // Intl accepts decimal strings without losing digits to a Number conversion.
    return (formatter.format as (n: number | string) => string)(
      rounded.toFixed()
    )
  }
  const value = format(false)
  const thousand = (1000).toLocaleString(lang)
  return (
    <div className="grid items-start gap-5 lg:grid-cols-[1.25fr_1fr]">
      <div className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-medium" id={id}>
            {m.calculate}
          </span>
          <div
            role="group"
            aria-labelledby={id}
            className="flex flex-wrap gap-1 rounded-lg bg-muted p-1"
          >
            {targets.map((key) => (
              <Button
                key={key}
                type="button"
                aria-pressed={target === key}
                variant={target === key ? "default" : "ghost"}
                onClick={() => setTarget(key)}
              >
                {m[key]}
              </Button>
            ))}
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {operands[target].map((key) => {
            const field = id + key
            const error = errors[key]
            return (
              <div
                key={key}
                className="row-span-2 grid min-w-0 grid-rows-subgrid gap-2"
              >
                <Label
                  className="self-end leading-snug wrap-anywhere"
                  htmlFor={field}
                >
                  {m[key]}
                </Label>
                <div className="grid content-start gap-1">
                  <Input
                    dir="ltr"
                    id={field}
                    className="h-11"
                    inputMode={key === "impressions" ? "numeric" : "decimal"}
                    value={inputs[key]}
                    placeholder={example[key]}
                    aria-invalid={!!error}
                    aria-describedby={
                      id + "-hint" + (error ? " " + field + "-error" : "")
                    }
                    onChange={(e) =>
                      setInputs({ ...inputs, [key]: e.currentTarget.value })
                    }
                  />
                  {error && (
                    <span
                      className="text-sm text-destructive"
                      id={field + "-error"}
                    >
                      {m[error]}
                    </span>
                  )}
                </div>
              </div>
            )
          })}
        </div>
        <p className="text-sm text-muted-foreground" id={id + "-hint"}>
          {m.hint}
        </p>
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => setInputs(example)}
          >
            {m.example}
          </Button>
          <Button
            type="button"
            variant="ghost"
            onClick={() => setInputs(empty)}
          >
            {m.clear}
          </Button>
        </div>
      </div>
      <div className="grid min-w-0 gap-4 rounded-xl border bg-muted/40 p-4 sm:p-6">
        <div role="status" className="grid gap-2 wrap-anywhere">
          <h2 className="font-medium">{m[`${target}Result`]}</h2>
          {rounded ? (
            <>
              <bdi dir="ltr" className="text-3xl font-semibold tabular-nums">
                {approximate ? "≈ " : ""}
                {format(true)}
              </bdi>
              <bdi dir="ltr" className="text-sm text-muted-foreground">
                {inputs[first].trim()} {target === "cost" ? "×" : "÷"}{" "}
                {inputs[second].trim()} {target === "cost" ? "÷" : "×"}{" "}
                {thousand}
              </bdi>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">{m.prompt}</p>
          )}
        </div>
        <ToolCopyButton
          className="justify-self-start"
          key={target + value}
          value={value}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
          variant="default"
          size="default"
        />
      </div>
    </div>
  )
}
