import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import {
  estimate,
  example,
  isOptional,
  type Field,
  type System,
} from "./core/pavers"
import type english from "./messages/en.json"

export type Messages = typeof english
const pairs =
  "grid grid-cols-2 gap-x-3 gap-y-2 [&>div]:row-span-3 [&>div]:grid-rows-subgrid"
const action = "h-auto min-h-10 max-w-full whitespace-normal"

export default function PaverCalculator({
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
    metric: example("metric"),
    us: example("us"),
  }))
  const plan = plans[system]
  const length = system === "metric" ? "m" : "ft"
  const unit = system === "metric" ? "mm" : "in"
  const { result, errors } = estimate(plan, system, lang)
  const rows = ["order", "bare", "area", "gravel", "sand", "edge"] as const
  const copy = result
    ? rows
        .map(
          (key) =>
            m[key] +
            ": " +
            (lang === "ar" || lang === "he"
              ? "\u2066" + result[key] + "\u2069"
              : result[key])
        )
        .join("\n")
    : ""
  function field(key: Field, suffix: string) {
    const error = errors[key]
    const name = id + key
    const optional = isOptional(key)
    const hint = key === "long" || key === "short" ? id + "hint" : undefined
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
          required={!optional}
          placeholder={optional ? "0" : undefined}
          aria-invalid={!!error}
          aria-describedby={error ? name + "error" : hint}
          onChange={(e) =>
            setPlans({
              ...plans,
              [system]: {
                ...plan,
                [key]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
              },
            })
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
        <div className={pairs}>
          {field("length", length)}
          {field("width", length)}
        </div>
        <div className="grid gap-1 border-t pt-4">
          <h2 className="font-medium">{m.pavers}</h2>
          <p id={id + "hint"} className="text-sm text-muted-foreground">
            {m.hint}
          </p>
        </div>
        <div className={pairs}>
          {field("long", unit)}
          {field("short", unit)}
        </div>
        {field("waste", "%")}
        <h2 className="border-t pt-4 font-medium">{m.layers}</h2>
        <div className={pairs}>
          {field("base", unit)}
          {field("bed", unit)}
        </div>
        <Button
          type="button"
          variant="outline"
          className={action + " justify-self-start"}
          onClick={() => setPlans({ ...plans, [system]: example(system) })}
        >
          {m.reset}
        </Button>
      </fieldset>
      <div className="grid min-w-0 gap-4 rounded-xl border bg-muted/30 p-4 sm:p-5">
        <dl className="grid gap-4 tabular-nums">
          {rows.map((key, i) => (
            <div
              key={key}
              aria-live={i ? undefined : "polite"}
              aria-atomic={!i}
              className={
                i
                  ? "flex flex-wrap items-center justify-between gap-2 border-t pt-4"
                  : "grid gap-2"
              }
            >
              <dt className="font-medium">{m[key]}</dt>
              <dd
                dir="ltr"
                className={
                  i
                    ? "text-xl font-semibold"
                    : "text-3xl font-semibold sm:text-4xl"
                }
              >
                {result?.[key] ?? "—"}
              </dd>
            </div>
          ))}
        </dl>
        <ToolCopyButton
          className={action + " justify-self-start"}
          variant="default"
          key={copy}
          value={copy}
          disabled={!ready || !result}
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
