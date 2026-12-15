import { useId, useMemo, useRef, useState } from "react"

import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { formatResult, weightedAverage } from "./core/average"
import type english from "./messages/en.json"

export type Messages = typeof english

export default function WeightedAverageCalculator({
  lang,
  messages: m,
}: Readonly<{ lang: string; messages: Messages }>) {
  const id = useId()
  const percent = new Intl.NumberFormat(lang, { style: "percent" })
  const example = "80\t" + percent.format(0.4) + "\n95\t" + percent.format(0.6)
  const area = useRef<HTMLTextAreaElement>(null)
  const [input, setInput] = useState("")
  const [showErrors, setShowErrors] = useState(false)
  const analysis = useMemo(() => weightedAverage(input, lang), [input, lang])
  const result = analysis.kind === "valid" ? analysis : null
  const average = result ? formatResult(result.average, lang) : ""
  const empty = analysis.kind === "empty"
  const error =
    analysis.kind === "zero"
      ? m.zero
      : analysis.kind === "negative" ||
          (showErrors && analysis.kind === "invalid")
        ? m[analysis.kind].replace("{line}", analysis.line.toLocaleString(lang))
        : null
  const rows = [
    [m.sum, result ? formatResult(result.sum, lang) : "—"],
    [m.total, result ? formatResult(result.total, lang) : "—"],
    [m.count, result ? result.count.toLocaleString(lang) : "—"],
  ] as const
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="flex min-w-0 flex-col gap-3 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Label htmlFor={id} className="text-base leading-snug">
            {m.pairs}
          </Label>
          <Button
            type="button"
            variant={empty ? "outline" : "ghost"}
            size="sm"
            className="h-auto min-h-9 max-w-full whitespace-normal"
            onClick={() => {
              setInput(empty ? example : "")
              setShowErrors(false)
              area.current?.focus()
            }}
          >
            {empty ? (
              <BookOpen data-icon="inline-start" />
            ) : (
              <Eraser data-icon="inline-start" />
            )}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <Textarea
          ref={area}
          id={id}
          dir="ltr"
          autoComplete="off"
          spellCheck={false}
          placeholder={example}
          className="field-sizing-fixed min-h-36 grow resize-y overflow-auto font-mono leading-7 [tab-size:8]"
          value={input}
          onChange={(event) => setInput(event.currentTarget.value)}
          onBlur={() => setShowErrors(true)}
          onPaste={() => setShowErrors(true)}
          aria-invalid={!!error || undefined}
          aria-describedby={id + "-hint"}
        />
        <p
          id={id + "-hint"}
          aria-live="polite"
          className={
            error ? "text-sm text-destructive" : "text-sm text-muted-foreground"
          }
        >
          {error || m.hint}
        </p>
      </div>
      <div className="grid min-w-0 content-center gap-4 rounded-xl border bg-muted/40 p-4 [overflow-wrap:anywhere] tabular-nums sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-medium">{m.average}</span>
          <ToolCopyButton
            key={average}
            value={average}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.copyFailed}
            className="h-auto min-h-9 max-w-full whitespace-normal"
          />
        </div>
        <div role="status">
          <div className="border-b pb-4 text-3xl font-semibold">
            <span className="sr-only">{m.average} </span>
            <bdi dir="ltr">{average || "—"}</bdi>
          </div>
          <dl className="mt-4 grid gap-3">
            {rows.map(([label, value]) => (
              <div
                key={label}
                className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1"
              >
                <dt className="text-muted-foreground">{label}</dt>
                <dd className="text-lg font-semibold">
                  <bdi dir="ltr">{value}</bdi>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  )
}
