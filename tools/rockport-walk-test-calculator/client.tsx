import { useId, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { RotateCcw } from "@workspace/ui/icons"
import {
  calculate,
  displayWeight,
  example,
  type Field,
  type Unit,
} from "./core/rockport"
import type english from "./messages/en.json"
export type Messages = typeof english

const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"
const action = "h-auto min-h-11 max-w-full whitespace-normal"
const select =
  "h-11 min-w-0 rounded-lg border border-input bg-background px-2 dark:scheme-dark"
const pair =
  "grid grid-cols-2 gap-x-3 [&>div]:row-span-3 [&>div]:grid-rows-subgrid"
export default function RockportWalkTestCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [input, setInput] = useState(example)
  // Keep the entered mass intact when only its displayed unit changes.
  const [unit, setUnit] = useState(example.unit)
  const { errors, result, invalid } = calculate(input, lang)
  const copy = result
    ? [
        m.test,
        ...(["estimate", "time", "pace"] as const).map(
          (key) =>
            m[key] +
            " — " +
            (lang === "ar" || lang === "he"
              ? "\u2066" + result[key] + "\u2069"
              : result[key])
        ),
      ].join("\n")
    : ""

  function field(key: Field) {
    const error = errors[key]
    return (
      <div className="grid min-w-0 content-start gap-1.5">
        <label htmlFor={id + key} className="text-sm font-medium">
          {m[key]}
        </label>
        <div className="flex gap-2">
          <Input
            dir="ltr"
            className="h-11 min-w-0 md:text-base"
            id={id + key}
            value={
              key === "weight" ? displayWeight(input, unit, lang) : input[key]
            }
            autoComplete="off"
            inputMode={key === "weight" ? "decimal" : "numeric"}
            aria-invalid={!!error}
            aria-describedby={error ? id + key + "Error" : undefined}
            onChange={(e) =>
              setInput({
                ...input,
                [key]: e.target.value,
                unit: key === "weight" ? unit : input.unit,
              })
            }
          />
          {key === "weight" && (
            <select
              aria-label={m.unit}
              dir="ltr"
              className={select + " w-20 shrink-0"}
              value={unit}
              onChange={(e) => setUnit(e.target.value as Unit)}
            >
              <option>kg</option>
              <option>lb</option>
            </select>
          )}
        </div>
        {error && (
          <p
            className="text-sm text-destructive"
            role="alert"
            id={id + key + "Error"}
          >
            {m[`${key}Error`]}
          </p>
        )}
      </div>
    )
  }

  return (
    <div className="grid min-w-0 grid-cols-1 items-start gap-4 md:grid-cols-2">
      <section className={panel}>
        <div className={bar}>
          <h2 className="font-medium">{m.test}</h2>
          <Button
            size="sm"
            className={action}
            variant="ghost"
            onClick={() => {
              setInput(example)
              setUnit(example.unit)
            }}
          >
            <RotateCcw />
            {m.reset}
          </Button>
        </div>
        <div className={pair}>
          {field("age")}
          <div className="grid min-w-0 content-start gap-1.5">
            <label className="text-sm font-medium" htmlFor={id + "sex"}>
              {m.sex}
            </label>
            <select
              className={select}
              id={id + "sex"}
              value={input.sex}
              onChange={(e) => setInput({ ...input, sex: e.target.value })}
            >
              <option value="male">{m.male}</option>
              <option value="female">{m.female}</option>
            </select>
          </div>
        </div>
        {field("weight")}
        <div className={pair}>
          {field("minutes")}
          {field("seconds")}
        </div>
        {field("pulse")}
        <p className="text-sm text-muted-foreground">{m.hint}</p>
      </section>
      <section className={panel}>
        <div className={bar}>
          <h2 className="font-medium">{m.estimate}</h2>
          <ToolCopyButton
            className={action}
            value={copy}
            key={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        <p aria-live="polite">
          {result ? (
            <bdi dir="ltr" className="text-2xl font-semibold tabular-nums">
              {result.estimate}
            </bdi>
          ) : (
            <span
              className={
                invalid
                  ? "text-sm text-destructive"
                  : "text-sm text-muted-foreground"
              }
            >
              {invalid ? m.invalid : Object.keys(errors).length ? "—" : m.empty}
            </span>
          )}
        </p>
        {result && (
          <dl className="divide-y">
            {(["time", "pace"] as const).map((key) => (
              <div
                key={key}
                className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 py-2"
              >
                <dt className="text-sm">{m[key]}</dt>
                <dd className="ms-auto font-semibold tabular-nums">
                  <bdi dir="ltr">{result[key]}</bdi>
                </dd>
              </div>
            ))}
          </dl>
        )}
        <p className="text-sm text-muted-foreground">{m.note}</p>
      </section>
    </div>
  )
}
