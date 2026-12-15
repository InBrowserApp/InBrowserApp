import { useCallback, useId, useState } from "react"

import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import {
  calculate,
  fields,
  formatAnswer,
  inputLimit,
  readNumber,
} from "./core/percentage"
import type { Target } from "./core/percentage"
import type english from "./messages/en.json"

export type Messages = typeof english

export default function PercentageCalculator({
  lang,
  messages: m,
}: Readonly<{ lang: string; messages: Messages }>) {
  const id = useId()
  const [target, setTarget] = useState<Target>("percent")
  // Each question keeps its own inputs. Never feed a rounded answer into another calculation.
  const [drafts, setDrafts] = useState(() => {
    const part = (18).toLocaleString(lang)
    const percent = (25).toLocaleString(lang)
    const whole = (72).toLocaleString(lang)
    return {
      percent: [part, whole],
      part: [percent, whole],
      whole: [part, percent],
    }
  })
  const hydrate = useCallback((node: HTMLDivElement | null) => {
    if (!node) return
    // Preserve edits made before the island loaded.
    const elements = Array.from(node.querySelectorAll("input"))
    if (elements.every((field) => field.value === field.defaultValue)) return
    const inputs = elements.map((field) => field.value)
    setDrafts((previous) => ({ ...previous, percent: inputs }))
  }, [])
  const input = drafts[target]
  const [a, b] = fields[target]
  const first = readNumber(input[0]!, lang, a)
  const second = readNumber(input[1]!, lang, b)
  const invalid = typeof first === "string" || typeof second === "string"
  const result =
    !invalid && first && second ? calculate(target, first, second) : null
  const answer = result && formatAnswer(result, lang, target)
  const errors = [first, second].map((value, index) => {
    if (typeof value === "string") return value
    if (index === 1 && target !== "part" && value?.isZero()) {
      return target === "whole" ? "zeroPercent" : "zeroWhole"
    }
    return null
  })

  function formula() {
    const [left, right] = input.map((text) =>
      text.replace(/[％%٪\p{Bidi_Control}]/gu, "").trim()
    )
    if (target === "percent") return `${left} ÷ ${right} × 100`
    if (target === "part") return `${right} × ${left} ÷ 100`
    return `${left} × 100 ÷ ${right}`
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <fieldset className="min-w-0">
          <legend className="mb-2 text-sm font-medium">{m.find}</legend>
          <div className="flex flex-wrap gap-2">
            {(["percent", "part", "whole"] as const).map((key) => (
              <Button
                key={key}
                type="button"
                aria-pressed={target === key}
                variant={target === key ? "default" : "outline"}
                className="h-auto min-h-10 max-w-full grow px-2 [overflow-wrap:anywhere] whitespace-normal"
                onClick={() => setTarget(key)}
              >
                {m[key]}
              </Button>
            ))}
          </div>
        </fieldset>
        <div ref={hydrate} className="grid grid-cols-2 gap-x-3 gap-y-2">
          {fields[target].map((key, index) => {
            const error = errors[index]
            const fieldId = id + key
            return (
              <div
                key={key}
                className="row-span-2 grid min-w-0 grid-rows-subgrid gap-2"
              >
                <Label
                  className="leading-snug [overflow-wrap:anywhere]"
                  htmlFor={fieldId}
                >
                  {key === "percent" ? m.rate : m[key]}
                </Label>
                <Input
                  id={fieldId}
                  dir="ltr"
                  inputMode="decimal"
                  autoComplete="off"
                  className="h-11 tabular-nums md:text-base"
                  value={input[index]}
                  onChange={(event) =>
                    setDrafts({
                      ...drafts,
                      [target]: input.map((v, i) =>
                        i === index ? event.currentTarget.value : v
                      ),
                    })
                  }
                  aria-invalid={!!error || undefined}
                  aria-describedby={error ? id + error : undefined}
                />
              </div>
            )
          })}
          {[...new Set(errors)].map(
            (error) =>
              error && (
                <p
                  key={error}
                  role="alert"
                  id={id + error}
                  className="col-span-2 text-sm [overflow-wrap:anywhere] text-destructive"
                >
                  {error === "tooLong"
                    ? m.tooLong.replace(
                        "{limit}",
                        inputLimit.toLocaleString(lang)
                      )
                    : m[error]}
                </p>
              )
          )}
        </div>
      </div>
      <div className="flex min-w-0 flex-col gap-4 rounded-xl border bg-muted/40 p-4 sm:p-5">
        <div
          role="status"
          className="@container grow space-y-1 [overflow-wrap:anywhere] tabular-nums"
        >
          <div className="font-medium">{m[target]}</div>
          <div
            className={
              answer && answer.text.length > 10
                ? "text-[clamp(1rem,8cqi,1.875rem)] font-semibold"
                : "text-3xl font-semibold"
            }
          >
            <bdi dir="ltr">
              {answer?.approximate && "≈ "}
              {answer?.text ?? "—"}
            </bdi>
          </div>
          {answer && (
            <p className="text-muted-foreground">
              <bdi dir="ltr">{formula()}</bdi>
            </p>
          )}
        </div>
        <ToolCopyButton
          key={answer?.copy}
          value={answer?.copy ?? ""}
          className="h-auto min-h-10 max-w-full self-start whitespace-normal"
          variant="default"
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.copyFailed}
        />
      </div>
    </div>
  )
}
