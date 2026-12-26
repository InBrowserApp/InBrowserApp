import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { Checkbox } from "@workspace/ui/components/ui/checkbox"
import { calculate, example, type Field } from "./core/dough"
import type english from "./messages/en.json"

export type Messages = typeof english
const pairs =
  "grid grid-cols-2 gap-x-3 gap-y-2 [&>div]:row-span-3 [&>div]:grid-rows-subgrid"
const action = "h-auto min-h-10 max-w-full whitespace-normal"

export default function PizzaDoughCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [resize, setResize] = useState(false)
  const [plan, setPlan] = useState(() => example(lang))
  const { result, errors } = calculate(plan, resize, lang)
  const rows = (
    ["total", "ball", "flour", "water", "salt", "yeast", "oil"] as const
  ).map(
    (key) =>
      [
        m[key],
        result &&
          (key === "ball" ? result.count + " × " : "") + result[key] + " g",
      ] as const
  )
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
  function field(key: Field, suffix?: string) {
    const error = errors[key]
    const name = id + key
    return (
      <div className="grid min-w-0 gap-2">
        <Label htmlFor={name} className="block leading-snug">
          {m[key]} {suffix && <bdi dir="ltr">({suffix})</bdi>}
        </Label>
        <Input
          id={name}
          className="h-11 md:text-base"
          dir="ltr"
          autoComplete="off"
          inputMode={key === "count" ? "numeric" : "decimal"}
          value={plan[key]}
          aria-invalid={!!error}
          aria-describedby={error ? name + "error" : undefined}
          onChange={(e) => setPlan({ ...plan, [key]: e.target.value })}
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
        aria-label={m.batch}
        className="grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.batch}</h2>
          <Button
            type="button"
            variant="outline"
            className={action}
            onClick={() => {
              setPlan(example(lang))
              setResize(false)
            }}
          >
            {m.reset}
          </Button>
        </div>
        <div className={pairs}>
          {field("count")}
          {field("ball", "g")}
        </div>
        <Label className="min-h-9 leading-snug" htmlFor={id + "resize"}>
          <Checkbox
            id={id + "resize"}
            checked={resize}
            onCheckedChange={(value) => setResize(value === true)}
          />
          {m.resize}
        </Label>
        {resize && (
          <>
            <div className={pairs}>
              {field("original")}
              {field("target")}
            </div>
            <p className="text-sm text-muted-foreground">{m.diameters}</p>
          </>
        )}
        <div className="grid gap-2 border-t pt-4">
          <h2 className="font-medium">{m.recipe}</h2>
          <p className="text-sm text-muted-foreground">{m.hint}</p>
        </div>
        <div className={pairs}>
          {field("hydration", "%")}
          {field("salt", "%")}
          {field("yeast", "%")}
          {field("oil", "%")}
        </div>
      </fieldset>
      <div className="grid min-w-0 gap-4 rounded-xl border bg-muted/30 p-4 sm:p-5">
        <dl aria-live="polite" className="grid gap-4 tabular-nums">
          {rows.map(([label, value], i) => (
            <div
              key={label}
              className={
                i
                  ? "flex flex-wrap items-center justify-between gap-2 border-t pt-3"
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
          disabled={!ready || !result}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
        />
        {!Object.keys(errors).length && (
          <p className="text-sm text-muted-foreground">
            {result ? m.note : m.prompt}
          </p>
        )}
      </div>
    </div>
  )
}
