import { useEffect, useState, useId, useRef } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, ChevronDown, Eraser } from "@workspace/ui/icons"
import {
  initial,
  calculate,
  editable,
  format,
  changeUnit,
  units,
  unknowns,
  type Unknown,
  type Unit,
  type Field,
} from "./core/lens"
import Diagram from "./diagram"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const row = "flex flex-wrap items-center justify-between gap-2"
const action = "h-auto min-h-11 max-w-full whitespace-normal"
const select =
  "h-11 min-w-0 rounded-lg border border-input bg-background px-2 dark:scheme-dark"
export default function ThinLensCalculator({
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
  const [unknown, setUnknown] = useState<Unknown>("v")
  const [inputs, setInputs] = useState(() => initial(lang, true))
  const { errors, result, special } = calculate(inputs, unknown, lang)
  const fields: Field[] = [
    ...(["f", "u", "v"] as const).filter((k) => k !== unknown),
    "height",
  ]
  const empty = fields.every((k) => !inputs[k].trim())
  const value = result && format(result[unknown], lang) + " " + unit
  const mag = result && format(result.mag, lang) + "×"
  const size = result?.size && format(result.size, lang) + " " + unit
  const description = result && (result.v.gt(0) ? m.real : m.virtual)
  const copy = result
    ? [
        m[unknown] + " · " + value,
        description,
        m.mag + " · " + mag,
        size && m.size + " · " + size,
      ]
        .filter(Boolean)
        .join("\n")
    : ""
  return (
    <div className="grid min-w-0 items-start gap-4 md:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className={row}>
          <label htmlFor={id} className="font-semibold">
            {m.solve}
          </label>
          <Button
            variant="ghost"
            className={action}
            onClick={() => {
              setInputs(initial(lang, empty))
              if (empty) {
                setUnit("cm")
                setUnknown("v")
              }
              requestAnimationFrame(() => first.current?.focus())
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <div className="grid min-w-0 grid-cols-[1fr_4.5rem] gap-2 max-[365px]:grid-cols-1">
          <div className="relative flex min-h-11 min-w-0 items-center justify-between gap-2 rounded-lg border border-input px-2 py-1 focus-within:ring-2 focus-within:ring-ring">
            <span aria-hidden="true">
              {m[unknown]} <bdi dir="ltr">({unknown})</bdi>
            </span>
            <ChevronDown aria-hidden="true" className="size-4 shrink-0" />
            <select
              id={id}
              className="absolute inset-0 size-full cursor-pointer opacity-0 dark:scheme-dark"
              value={unknown}
              onChange={(e) => {
                setInputs({
                  ...inputs,
                  [unknown]: result
                    ? editable(result[unknown].toSignificantDigits(40), lang)
                    : "",
                })
                setUnknown(e.target.value as Unknown)
              }}
            >
              {unknowns.map((k) => (
                <option key={k} value={k}>
                  {m[k]} ({k})
                </option>
              ))}
            </select>
          </div>
          <select
            aria-label={m.unit}
            dir="ltr"
            className={select}
            value={unit}
            onChange={(e) => {
              const to = e.target.value as Unit
              setInputs(changeUnit(inputs, unit, to, lang))
              setUnit(to)
            }}
          >
            {Object.keys(units).map((k) => (
              <option key={k}>{k}</option>
            ))}
          </select>
        </div>
        {fields.map((k, i) => {
          const error = errors[k]
          return (
            <div className="grid min-w-0 gap-1.5" key={k}>
              <label htmlFor={id + i} className="text-sm font-medium">
                {m[k]}{" "}
                <bdi dir="ltr">({k === "height" ? unit : k + ", " + unit})</bdi>
              </label>
              <Input
                id={id + i}
                ref={i === 0 ? first : undefined}
                className="h-11 tabular-nums md:text-base"
                value={inputs[k]}
                dir="ltr"
                inputMode={k === "f" || k === "v" ? "text" : "decimal"}
                autoComplete="off"
                onFocus={(e) => e.currentTarget.select()}
                onChange={(e) => setInputs({ ...inputs, [k]: e.target.value })}
                aria-invalid={!!error}
                aria-describedby={error ? id + i + "err" : undefined}
              />
              {error && (
                <p
                  id={id + i + "err"}
                  role="alert"
                  className="text-sm text-destructive"
                >
                  {m[error]}
                </p>
              )}
            </div>
          )
        })}
        <p className="text-sm text-muted-foreground">{m.sign}</p>
      </fieldset>
      <section className={panel}>
        <div className={row}>
          <h2 className="font-semibold">
            {m[unknown]} <bdi dir="ltr">({unknown})</bdi>
          </h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!ready || !result}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className={action}
          />
        </div>
        <div className="grid min-w-0 gap-3 tabular-nums" role="status">
          {result ? (
            <>
              <strong className="text-3xl tracking-tight">
                <bdi dir="ltr">{value}</bdi>
              </strong>
              <p>{description}</p>
              <dl className="grid gap-2 text-sm">
                <div className={row}>
                  <dt>{m.mag}</dt>
                  <dd className="font-medium" dir="ltr">
                    {mag}
                  </dd>
                </div>
                {size && (
                  <div className={row}>
                    <dt>{m.size}</dt>
                    <dd className="font-medium" dir="ltr">
                      {size}
                    </dd>
                  </div>
                )}
              </dl>
            </>
          ) : (
            <p
              className={
                special === "impossible"
                  ? "text-destructive"
                  : "text-muted-foreground"
              }
            >
              {special
                ? m[special]
                : Object.keys(errors).length
                  ? "—"
                  : m.empty}
            </p>
          )}
        </div>
        {result && <Diagram lens={result} m={m} />}
      </section>
    </div>
  )
}
