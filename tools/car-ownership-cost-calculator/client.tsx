import { useState, useEffect, useRef, useId } from "react"
import { Input } from "@workspace/ui/components/ui/input"
import { Button } from "@workspace/ui/components/ui/button"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { example, required, annual, calculate, type Field } from "./core/cost"
import type english from "./messages/en.json"
export type Messages = typeof english

const panel = "grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
const action = "h-auto min-h-11 whitespace-normal max-w-full"
const bar = "flex flex-wrap items-center justify-between gap-2"
const blank = {
  price: "",
  resale: "",
  years: "",
  distance: "",
  interest: "",
  energy: "",
  insurance: "",
  repairs: "",
  taxes: "",
  other: "",
}
export default function CarOwnershipCostCalculator({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [input, set] = useState(example)
  const [unit, setUnit] = useState("km")
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const empty = Object.values(input).every((v) => !v.trim())
  const { result, errors } = calculate(input, lang)
  const per = unit === "km" ? m.perKm : m.perMile
  const averages = result
    ? ([
        [m.month, result.month],
        [m.year, result.year],
        [per, result.per ?? "—"],
      ] as const)
    : []
  const costs =
    result?.costs.map(([key, value]) => [m[key], value] as const) ?? []
  const copy = result
    ? [
        [m.total, result.total],
        ...averages,
        ...required.map((key) => [
          m[key],
          input[key].trim() + (key === "distance" ? " " + unit : ""),
        ]),
        [m.breakdown, ""],
        ...costs,
      ]
        .map(([k, v]) => (v ? k + " · \u2066" + v + "\u2069" : k))
        .join("\n")
    : ""
  function field(key: Field) {
    const error = errors[key]
    const optional = key === "interest" || annual.some((k) => k === key)
    return (
      <div
        key={key}
        className={
          "row-span-3 grid min-w-0 grid-rows-subgrid " +
          (key === "other" || key === "interest" ? "col-span-full" : "")
        }
      >
        <label htmlFor={id + key} className="self-end text-sm font-medium">
          {m[key]}
        </label>
        <div dir="ltr" className="flex min-w-0 gap-1.5">
          <Input
            id={id + key}
            ref={key === "price" ? first : undefined}
            inputMode={key === "years" ? "numeric" : "decimal"}
            autoComplete="off"
            className="h-11 min-w-0 tabular-nums md:text-base"
            value={input[key]}
            placeholder={optional ? "0" : undefined}
            aria-invalid={!!error}
            aria-describedby={error ? id + key + "err" : undefined}
            onChange={(e) =>
              set({
                ...input,
                [key]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
              })
            }
          />
          {key === "distance" && (
            <select
              aria-label={m.unit}
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              className="h-11 shrink-0 rounded-md border border-input bg-background px-1 dark:scheme-dark"
            >
              <option>km</option>
              <option>mi</option>
            </select>
          )}
        </div>
        {error && (
          <p
            id={id + key + "err"}
            role="alert"
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 grid-cols-1 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset className={panel} disabled={!ready}>
        <div className={bar}>
          <h2 className="font-semibold">{m.vehicle}</h2>
          <Button
            className={action}
            variant="outline"
            onClick={() => {
              set(empty ? example : blank)
              if (empty) setUnit("km")
              first.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <div className="grid gap-x-3 gap-y-1.5 min-[430px]:grid-cols-2">
          {required.map(field)}
          {field("interest")}
        </div>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <h2 className="border-t pt-4 font-semibold">{m.annual}</h2>
        <div className="grid gap-x-3 gap-y-1.5 min-[430px]:grid-cols-2">
          {annual.map(field)}
        </div>
        <p className="text-sm text-muted-foreground">{m.optional}</p>
      </fieldset>
      <section className={panel}>
        <div className={bar}>
          <h2 className="font-semibold">{m.total}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!ready}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className={action}
          />
        </div>
        {result ? (
          <>
            <output
              aria-label={m.total}
              className="rounded-lg bg-muted p-4 text-center text-3xl font-semibold tabular-nums"
            >
              <bdi dir="ltr">{result.total}</bdi>
            </output>
            <dl className="grid divide-y">
              {averages.map(([k, v]) => (
                <div key={k} className={bar + " py-2"}>
                  <dt>{k}</dt>
                  <dd className="text-lg font-semibold tabular-nums">
                    <bdi dir="ltr">{v}</bdi>
                  </dd>
                </div>
              ))}
            </dl>
            {!result.per && (
              <p className="text-sm text-muted-foreground">{m.zero}</p>
            )}
            <h3 className="font-semibold">{m.breakdown}</h3>
            <dl className="grid gap-3 text-sm">
              {costs.map(([k, v]) => (
                <div key={k} className={bar}>
                  <dt>{k}</dt>
                  <dd className="font-medium tabular-nums">
                    <bdi dir="ltr">{v}</bdi>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="text-sm text-muted-foreground">{m.note}</p>
          </>
        ) : Object.keys(errors).length === 0 ? (
          <p className="rounded-lg bg-muted p-4 text-sm">{m.empty}</p>
        ) : null}
      </section>
    </div>
  )
}
