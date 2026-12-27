import { useState, useId, useEffect } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { calculate, example, type Field } from "./shaping"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const button = "min-h-10 h-auto max-w-full whitespace-normal"
export default function Calculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [input, setInput] = useState(example)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const { plan, errors, range } = calculate(input, lang)
  const format = new Intl.NumberFormat(lang, { useGrouping: false }).format
  function field(key: Field) {
    const error = errors[key]
    const hint = error ? m[error] : key === "edge" ? m.hint : undefined
    return (
      <div className="grid min-w-0 gap-1.5">
        <Label className="block self-end leading-snug" htmlFor={id + key}>
          {m[key]}
        </Label>
        <Input
          id={id + key}
          className="h-11 min-w-0 tabular-nums md:text-base"
          dir="ltr"
          autoComplete="off"
          inputMode="numeric"
          value={input[key]}
          onChange={(e) => setInput({ ...input, [key]: e.target.value })}
          onFocus={(e) => e.currentTarget.select()}
          aria-invalid={!!error}
          aria-describedby={hint ? id + key + "help" : undefined}
        />
        {hint && error !== "range" && (
          <p
            id={id + key + "help"}
            className={
              error
                ? "text-sm text-destructive"
                : "text-sm text-muted-foreground"
            }
            role={error ? "alert" : undefined}
          >
            {hint}
          </p>
        )}
      </div>
    )
  }
  const technique = plan?.changes
    ? plan.goal > plan.start
      ? m.kfb
      : m.k2tog
    : ""
  const summary =
    plan &&
    (plan.changes
      ? (plan.goal > plan.start ? m.increase : m.decrease) +
        " · " +
        format(plan.changes)
      : m.same)
  return (
    <div className="grid items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset className={panel} disabled={!ready}>
        <div className="grid grid-cols-2 gap-x-3 [&>div]:row-span-3 [&>div]:grid-rows-subgrid">
          {field("start")}
          {field("goal")}
          {range && (
            <p
              id={id + "goalhelp"}
              role="alert"
              className="col-span-2 mt-1.5 text-sm text-destructive"
            >
              {m.range} <bdi dir="ltr">{range}</bdi>
            </p>
          )}
        </div>
        {field("edge")}
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            className={button}
            onClick={() => setInput(example)}
          >
            {m.example}
          </Button>
          <Button
            variant="ghost"
            className={button}
            onClick={() => setInput({ start: "", goal: "", edge: "" })}
          >
            {m.clear}
          </Button>
        </div>
      </fieldset>
      <section className={panel + " bg-muted/30"}>
        <div role="status" className="grid gap-2">
          <h2 className="font-medium">{m.pattern}</h2>
          {plan ? (
            <>
              <strong className="text-2xl">{summary}</strong>
              <p dir="ltr" className="max-h-36 overflow-auto font-mono text-lg">
                {plan.pattern}
              </p>
            </>
          ) : (
            <p className="text-muted-foreground">
              {range ? m.kfb + " " + m.k2tog : m.prompt}
            </p>
          )}
        </div>
        {plan && (
          <>
            {plan.steps.length > 1 && (
              <Tracker
                key={plan.pattern}
                steps={plan.steps}
                m={m}
                format={format}
              />
            )}
            <p className="text-sm text-muted-foreground">
              {m.knit} {technique}
            </p>
            <ToolCopyButton
              key={plan.pattern + ":" + plan.edge}
              className={button + " justify-self-start"}
              variant="default"
              value={[
                `${plan.start} → ${plan.goal}`,
                summary,
                plan.edge ? m.edge + " · " + format(plan.edge) : "",
                plan.pattern,
                m.knit,
                technique,
              ]
                .filter(Boolean)
                .join("\n")}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
            />
          </>
        )}
      </section>
    </div>
  )
}

function Tracker({
  steps,
  m,
  format,
}: {
  steps: string[]
  m: Messages
  format: (n: number) => string
}) {
  const [i, set] = useState(0)
  return (
    <div className="grid gap-3 border-y py-3">
      <div
        role="status"
        className="flex flex-wrap items-baseline justify-between gap-2"
      >
        <span className="text-sm text-muted-foreground">
          {m.step}{" "}
          <bdi dir="ltr">
            {format(i + 1)} / {format(steps.length)}
          </bdi>
        </span>
        <strong dir="ltr" className="font-mono text-xl">
          {steps[i]}
        </strong>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <Button
          variant="outline"
          className={button}
          disabled={!i}
          onClick={() => set(i - 1)}
        >
          {m.previous}
        </Button>
        <Button
          variant="outline"
          className={button}
          disabled={i === steps.length - 1}
          onClick={() => set(i + 1)}
        >
          {m.next}
        </Button>
      </div>
    </div>
  )
}
