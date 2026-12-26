import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { estimate, example, type Field, type System } from "./core/grout"
import type english from "./messages/en.json"

export type Messages = typeof english
const pairs =
  "grid grid-cols-2 gap-x-3 gap-y-2 [&>div]:row-span-3 [&>div]:grid-rows-subgrid"
const action = "h-auto min-h-10 max-w-full whitespace-normal"

export default function GroutCalculator({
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
  const [plans, setPlans] = useState(() => ({
    metric: example("metric", lang),
    us: example("us", lang),
  }))
  const plan = plans[system]
  const metric = system === "metric"
  const area = metric ? "m²" : "ft²"
  const unit = metric ? "mm" : "in"
  const weight = metric ? "kg" : "lb"
  const { result, errors } = estimate(plan, system, lang)
  const rows = [
    [m.order, result && result.order + " × " + result.bag + " " + weight],
    [m.total, result && result.total + " " + weight],
    [m.base, result && result.base + " " + weight],
    [m.rate, result && result.rate + " " + weight + "/" + area],
    [m.coverage, result && result.coverage + " " + area],
  ] as const
  const copy = result
    ? rows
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
  function field(key: Field, suffix: string) {
    const error = errors[key]
    const name = id + key
    return (
      <div className="grid min-w-0 gap-2">
        <Label htmlFor={name} className="block leading-snug">
          {m[key]} <bdi dir="ltr">({suffix})</bdi>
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
        className="grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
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
        {field("area", area)}
        <div className={pairs}>
          {field("length", unit)}
          {field("width", unit)}
          {field("joint", unit)}
          {field("depth", unit)}
        </div>
        <h2 className="border-t pt-4 font-medium">{m.product}</h2>
        <div className={pairs}>
          {field("bag", weight)}
          {field("waste", "%")}
        </div>
        <div className="grid gap-2">
          {field("factor", "kg/L")}
          <p className="text-sm text-muted-foreground">{m.hint}</p>
        </div>
        <Button
          type="button"
          variant="outline"
          className={action + " justify-self-start"}
          onClick={() =>
            setPlans({ ...plans, [system]: example(system, lang) })
          }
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
