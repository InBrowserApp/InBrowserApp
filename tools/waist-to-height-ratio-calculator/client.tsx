import { useEffect, useId, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  calculate,
  categories,
  sample,
  type Unit,
  type Measurements,
} from "./core/ratio"
import type english from "./messages/en.json"

export type Messages = typeof english

export default function WaistToHeightRatioCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [unit, setUnit] = useState<Unit>("cm")
  const [input, setInput] = useState<Measurements>({})
  const { rows, result } = calculate(input, unit, lang)
  const empty = rows.every((row) => !row.text)
  const [low, mid, high] = [0.4, 0.5, 0.6].map((n) => n.toLocaleString(lang))
  const ranges = {
    below: `< ${low}`,
    healthy: `${low} ≤ WHtR < ${mid}`,
    increased: `${mid} ≤ WHtR < ${high}`,
    high: `≥ ${high}`,
  }
  const copy = result
    ? [
        m.result + " · " + result.value + " · " + m[result.category],
        m.half + " · " + result.half,
        m.note,
      ].join("\n")
    : ""
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.input}</h2>
          <Button
            variant="ghost"
            size="sm"
            className="h-auto min-h-9 max-w-full whitespace-normal"
            onClick={() => {
              setInput(empty ? sample : {})
              first.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <label className="grid gap-2 text-sm font-medium">
          {m.units}
          <select
            dir="ltr"
            className="h-11 rounded-lg border border-input bg-background px-3 text-base dark:scheme-dark"
            value={unit}
            onChange={(e) => setUnit(e.target.value as Unit)}
          >
            <option>cm</option>
            <option>in</option>
          </select>
        </label>
        {rows.map(({ key, text, cm }) => (
          <div key={key} className="grid gap-1.5">
            <Label htmlFor={id + key} className="flex-wrap leading-snug">
              {m[key]} <bdi dir="ltr">({unit})</bdi>
              {cm && input[key]?.unit !== unit && (
                <bdi dir="ltr" className="font-normal text-muted-foreground">
                  ≈ {input[key]?.text} {input[key]?.unit}
                </bdi>
              )}
            </Label>
            <Input
              id={id + key}
              ref={key === "height" ? first : undefined}
              value={text}
              aria-invalid={cm === null}
              aria-describedby={id + key + "-hint"}
              dir="ltr"
              autoComplete="off"
              inputMode="decimal"
              className="h-11 font-mono md:text-base"
              onChange={(e) =>
                setInput({ ...input, [key]: { text: e.target.value, unit } })
              }
            />
            <p
              id={id + key + "-hint"}
              aria-live="polite"
              className={
                cm === null
                  ? "text-sm text-destructive"
                  : "text-sm text-muted-foreground"
              }
            >
              {cm === null ? m[`${key}Error`] : m[`${key}Hint`]}
            </p>
          </div>
        ))}
      </fieldset>
      <section className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.result}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="h-auto min-h-9 max-w-full whitespace-normal"
          />
        </div>
        <div
          aria-live="polite"
          className="grid gap-1 rounded-lg bg-muted p-4 text-center"
        >
          {result ? (
            <>
              <bdi dir="ltr" className="text-3xl font-semibold tabular-nums">
                {result.value}
              </bdi>
              <span className="text-sm font-medium">{m[result.category]}</span>
              <span className="mt-2 text-sm">
                {m.half} · <bdi dir="ltr">{result.half}</bdi>
              </span>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )}
        </div>
        <div className="grid gap-2">
          <h3 className="text-sm font-medium">{m.ranges}</h3>
          <dl className="text-sm">
            {categories.map((k) => (
              <div
                key={k}
                className={
                  "flex flex-wrap items-baseline justify-between gap-2 rounded-md px-2 py-2 " +
                  (result?.category === k
                    ? "bg-muted font-semibold"
                    : "text-muted-foreground")
                }
              >
                <dt>{m[k]}</dt>
                <dd dir="ltr" className="tabular-nums">
                  {ranges[k]}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {m.note}
        </p>
      </section>
    </div>
  )
}
