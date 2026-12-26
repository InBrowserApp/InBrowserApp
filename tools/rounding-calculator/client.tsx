import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { point, roundColumn, rules } from "./core/round"
import type english from "./messages/en.json"

export type Messages = typeof english
const select =
  "h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base md:text-sm dark:scheme-dark"
const column = "grid min-w-0 content-start gap-3 rounded-xl border p-4 sm:p-5"
const header = "flex min-h-10 flex-wrap items-center justify-between gap-2"
const area =
  "h-40 resize-y font-mono leading-6 [field-sizing:fixed] md:h-56 md:text-base"
const action = "h-auto min-h-10 max-w-full whitespace-normal"

export default function RoundingCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const source = useRef<HTMLTextAreaElement>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const separator = point(lang)
  const defaultStep = "0" + separator + "05"
  const example = "1.005\n-2.675\n7.5\n12.349".replaceAll(".", separator)
  const [input, setInput] = useState(example)
  const [places, setPlaces] = useState(2)
  const [multiple, setMultiple] = useState(false)
  const [step, setStep] = useState(defaultStep)
  const [rule, setRule] = useState<(typeof rules)[number]>("halfUp")
  const empty = !input.trim()
  const { output, error, line } = roundColumn(
    input,
    multiple ? step : places,
    rule,
    lang
  )
  const invalid = error === "invalid" || error === "limit"
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 gap-4 [overflow-wrap:anywhere]"
    >
      <div className="grid min-w-0 items-start gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.7fr]">
        <div className="grid min-w-0 gap-2">
          <Label htmlFor={id + "target"}>{m.target}</Label>
          <select
            className={select}
            id={id + "target"}
            value={multiple ? "multiple" : "places"}
            onChange={(e) => setMultiple(e.target.value === "multiple")}
          >
            <option value="places">{m.places}</option>
            <option value="multiple">{m.multiple}</option>
          </select>
        </div>
        <div className="grid min-w-0 gap-2">
          <Label htmlFor={id + "precision"}>
            {multiple ? m.step : m.places}
          </Label>
          {multiple ? (
            <Input
              className="h-11 md:text-base"
              id={id + "precision"}
              dir="ltr"
              inputMode="decimal"
              autoComplete="off"
              value={step}
              onChange={(e) => setStep(e.target.value)}
              aria-invalid={error === "badStep"}
              aria-describedby={
                error === "badStep" ? id + "badStep" : undefined
              }
            />
          ) : (
            <select
              className={select}
              id={id + "precision"}
              value={places}
              onChange={(e) => setPlaces(Number(e.target.value))}
            >
              {Array.from({ length: 21 }, (_, i) => (
                <option key={i} value={i}>
                  {i}
                </option>
              ))}
            </select>
          )}
          {error === "badStep" && (
            <p
              id={id + "badStep"}
              role="alert"
              className="text-sm text-destructive"
            >
              {m.badStep}
            </p>
          )}
        </div>
        <div className="grid min-w-0 gap-2 sm:col-span-2 lg:col-span-1">
          <Label htmlFor={id + "rule"}>{m.rule}</Label>
          <select
            className={select}
            id={id + "rule"}
            value={rule}
            onChange={(e) => setRule(e.target.value as typeof rule)}
          >
            {rules.map((k) => (
              <option key={k} value={k}>
                {m[k]}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="grid min-w-0 gap-4 md:grid-cols-2">
        <div className={column}>
          <div className={header}>
            <Label className="text-base" htmlFor={id}>
              {m.numbers}
            </Label>
            <Button
              type="button"
              size="sm"
              variant="ghost"
              className={action}
              onClick={() => {
                setInput(empty ? example : "")
                if (empty) {
                  setMultiple(false)
                  setPlaces(2)
                  setRule("halfUp")
                  setStep(defaultStep)
                }
                source.current?.focus()
              }}
            >
              {empty ? (
                <BookOpen aria-hidden="true" />
              ) : (
                <Eraser aria-hidden="true" />
              )}
              {empty ? m.example : m.clear}
            </Button>
          </div>
          <Textarea
            ref={source}
            id={id}
            className={area}
            wrap="off"
            dir="ltr"
            spellCheck={false}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            aria-invalid={invalid}
            aria-describedby={id + "hint"}
          />
          <p
            id={id + "hint"}
            role={invalid ? "alert" : undefined}
            className={
              invalid
                ? "text-sm text-destructive"
                : "text-sm text-muted-foreground"
            }
          >
            {invalid
              ? error === "limit"
                ? m.limit
                : m.invalid.replace("{line}", line.toLocaleString(lang))
              : m.hint}
          </p>
        </div>
        <div className={column + " bg-muted/30"}>
          <div className={header}>
            <Label className="text-base" htmlFor={id + "out"}>
              {m.result}
            </Label>
            <ToolCopyButton
              key={output}
              className={action}
              value={output ?? ""}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
            />
          </div>
          <Textarea
            id={id + "out"}
            className={area}
            wrap="off"
            dir="ltr"
            readOnly
            value={output ?? ""}
            placeholder={empty ? m.empty : undefined}
          />
        </div>
      </div>
    </fieldset>
  )
}
