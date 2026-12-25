import { useEffect, useId, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  estimate,
  fields,
  measurement,
  sample,
  type Formula,
  type Unit,
  type Measurements,
} from "./core/body-fat"
import type english from "./messages/en.json"

export type Messages = typeof english

export default function BodyFatCalculator({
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
  const [formula, setFormula] = useState<Formula>("men")
  const [unit, setUnit] = useState<Unit>("cm")
  const [input, setInput] = useState<Measurements>({})
  const rows = fields[formula].map((key) => ({
    key,
    ...measurement(input[key], unit, lang),
  }))
  const empty = rows.every((row) => !row.text)
  const [height, neck, waist, hips] = rows.map((row) => row.cm)
  const percent =
    height && neck && waist && (formula === "men" || hips)
      ? estimate(height, neck, waist, hips ?? undefined)
      : undefined
  const result =
    percent == null
      ? ""
      : (percent / 100).toLocaleString(lang, {
          style: "percent",
          minimumFractionDigits: 1,
          maximumFractionDigits: 1,
        })
  const copy = result
    ? [m.result + " · " + m[formula] + " · " + result, m.note].join("\n")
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
              setInput(empty ? sample[formula] : {})
              first.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <fieldset className="min-w-0">
            <legend className="mb-2 text-sm font-medium">{m.formula}</legend>
            <div className="flex flex-wrap gap-x-4 gap-y-1">
              {(["men", "women"] as const).map((key) => (
                <label
                  key={key}
                  className="flex min-h-11 cursor-pointer items-center gap-2 text-sm"
                >
                  <input
                    type="radio"
                    name={id}
                    className="size-4 accent-primary"
                    checked={key === formula}
                    onChange={() => setFormula(key)}
                  />
                  {m[key]}
                </label>
              ))}
            </div>
          </fieldset>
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
        </div>
        {rows.map(({ key, text, cm }) => (
          <div key={key} className="grid gap-1.5">
            <Label htmlFor={id + key} className="leading-snug">
              {m[key]} <bdi dir="ltr">({unit})</bdi>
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
            {cm === null ? (
              <p
                id={id + key + "-hint"}
                role="alert"
                className="text-sm text-destructive"
              >
                {m.invalid}
              </p>
            ) : (
              <p
                id={id + key + "-hint"}
                className="text-sm text-muted-foreground"
              >
                {m[`${key}Hint`]}
              </p>
            )}
          </div>
        ))}
      </fieldset>
      <section className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.result}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!ready}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="h-auto min-h-9 max-w-full whitespace-normal"
          />
        </div>
        <div
          aria-live="polite"
          className="grid min-h-24 place-items-center rounded-lg bg-muted p-4 text-center"
        >
          {result ? (
            <bdi className="text-4xl font-semibold tabular-nums">{result}</bdi>
          ) : percent === null || rows.some((row) => row.cm === null) ? (
            <p className="text-sm text-destructive">{m.check}</p>
          ) : (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )}
        </div>
        <p className="text-sm">{m.note}</p>
        <p className="border-t pt-4 text-sm text-muted-foreground">{m.tip}</p>
      </section>
    </div>
  )
}
