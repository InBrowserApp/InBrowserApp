import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import {
  estimate,
  example,
  type Field,
  type System,
  shapes,
  type Shape,
} from "./core/sealant"
import type english from "./messages/en.json"

export type Messages = typeof english
const pairs =
  "grid grid-cols-2 gap-x-3 gap-y-2 [&>div]:row-span-3 [&>div]:grid-rows-subgrid"
const action = "h-auto min-h-10 max-w-full whitespace-normal"

export default function SealantCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [system, setSystem] = useState<System>("metric")
  const [shape, setShape] = useState<Shape>("rectangle")
  const [plans, setPlans] = useState(() => ({
    metric: example("metric", lang),
    us: example("us", lang),
  }))
  const plan = plans[system]
  const metric = system === "metric"
  const run = metric ? "m" : "ft"
  const unit = metric ? "mm" : "in"
  const volume = metric ? "mL" : "US fl oz"
  const { result, errors } = estimate(plan, system, lang, shape)
  const rows = [
    [m.order, result && result.order + " × " + result.size + " " + volume],
    [m.total, result && result.total + " " + volume],
    [m.base, result && result.base + " " + volume],

    [m.coverage, result && result.coverage + " " + run],
  ] as const
  const copy = result
    ? m[shape] +
      "\n" +
      rows
        .map(
          ([label, value]) =>
            label +
            ": " +
            (lang === "ar" || lang === "he"
              ? "\u2066" + value + "\u2069"
              : value)
        )
        .join("\n")
    : ""
  function field(key: Field, suffix: string, title = m[key]) {
    const error = errors[key]
    const name = id + key
    return (
      <div className="grid min-w-0 gap-2">
        <Label htmlFor={name} className="block leading-snug">
          {title} <bdi dir="ltr">({suffix})</bdi>
        </Label>
        <Input
          id={name}
          className="h-11 md:text-base"
          dir="ltr"
          autoComplete="off"
          inputMode="decimal"
          value={plan[key]}
          placeholder={key === "waste" ? "0" : undefined}
          aria-invalid={!!error}
          aria-describedby={error ? name + "error" : undefined}
          onChange={(e) =>
            setPlans({ ...plans, [system]: { ...plan, [key]: e.target.value } })
          }
        />
        {error && (
          <p
            role="alert"
            id={name + "error"}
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
        aria-label={m.project}
        className="@container grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.project}</h2>
          <div className="flex flex-wrap gap-1 rounded-lg bg-muted p-1">
            {(["metric", "us"] as const).map((key) => (
              <Button
                type="button"
                key={key}
                className={action}
                size="sm"
                variant={system === key ? "default" : "ghost"}
                aria-pressed={system === key}
                onClick={() => setSystem(key)}
              >
                {m[key]}
              </Button>
            ))}
          </div>
        </div>
        <p className="text-sm text-muted-foreground">{m.separate}</p>
        <fieldset className="grid min-w-0 grid-cols-1 gap-2 @md:grid-cols-3">
          <legend className="mb-2 text-sm font-medium">{m.shape}</legend>
          {shapes.map((k) => (
            <button
              key={k}
              type="button"
              aria-pressed={shape === k}
              onClick={() => setShape(k)}
              className="flex min-h-11 min-w-0 items-center gap-2 rounded-lg border px-2 py-1 text-start text-sm hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring aria-pressed:border-primary aria-pressed:bg-muted aria-pressed:font-semibold @md:flex-col @md:py-2 @md:text-center"
            >
              <svg
                className="h-7 w-11 shrink-0 @md:h-9 @md:w-auto"
                aria-hidden="true"
                viewBox="0 0 64 40"
                fill="currentColor"
                fillOpacity=".15"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              >
                {k === "rectangle" ? (
                  <path d="M9 7h46v26H9z" />
                ) : k === "triangle" ? (
                  <path d="M12 4v32h40z" />
                ) : (
                  <circle cx="32" cy="20" r="17" />
                )}
              </svg>
              {m[k]}
            </button>
          ))}
        </fieldset>
        {field("length", run)}
        {shape === "round" ? (
          field("diameter", unit)
        ) : (
          <div className={pairs}>
            {field(
              "width",
              unit,
              shape === "triangle" ? m.horizontal : m.width
            )}
            {field("depth", unit, shape === "triangle" ? m.vertical : m.depth)}
          </div>
        )}
        <h2 className="border-t pt-4 font-medium">{m.product}</h2>
        <div className={pairs}>
          {field("size", volume)}
          {field("waste", "%")}
        </div>
        <Button
          type="button"
          variant="outline"
          className={action + " justify-self-start"}
          onClick={() => {
            setShape("rectangle")
            setPlans({ ...plans, [system]: example(system, lang) })
          }}
        >
          {m.reset}
        </Button>
      </fieldset>
      <div className="grid min-w-0 gap-4 rounded-xl border bg-muted/30 p-4 sm:p-5">
        <dl aria-live="polite" className="grid gap-4 tabular-nums">
          {rows.map(([label, value], i) => (
            <div
              key={label}
              className={
                i
                  ? "grid gap-1 border-t pt-3 sm:flex sm:flex-wrap sm:items-center sm:justify-between sm:gap-2 sm:pt-4"
                  : "grid gap-2"
              }
            >
              <dt className="font-medium">{label}</dt>
              <dd
                dir="ltr"
                className={
                  i
                    ? "text-xl font-semibold"
                    : "text-3xl font-semibold sm:text-4xl"
                }
              >
                {value ?? "—"}
              </dd>
            </div>
          ))}
        </dl>
        <ToolCopyButton
          className={action + " justify-self-start"}
          variant="default"
          key={copy}
          value={copy}
          disabled={!ready}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
        />
        <p className="text-sm text-muted-foreground">
          {result || Object.keys(errors).length ? m.note : m.prompt}
        </p>
      </div>
    </div>
  )
}
