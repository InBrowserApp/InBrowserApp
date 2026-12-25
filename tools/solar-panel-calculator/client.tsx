import { useId, useEffect, useState, useRef } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  calculate,
  units,
  periods,
  type Inputs,
  example,
  type Field,
} from "./core/solar"
import type english from "./messages/en.json"
export type Messages = typeof english

const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const pair =
  "grid gap-4 sm:grid-cols-2 sm:gap-y-1.5 sm:*:row-span-3 sm:*:grid-rows-subgrid"
const button = "h-auto min-h-11 max-w-full whitespace-normal"
const bar = "flex flex-wrap items-center justify-between gap-2"

export default function SolarPanelCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [input, set] = useState(() => example(lang))
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const first = useRef<HTMLInputElement>(null)
  const id = useId()
  const { errors, result } = calculate(input, lang)
  const fields = Object.keys(units) as Field[]
  const empty = fields.every((key) => !input[key].trim())
  function field(key: Field) {
    const error = errors[key]
    const description = [
      id + key + "unit",
      key === "sun" && id + "sunhint",
      error && id + key + "err",
    ]
      .filter(Boolean)
      .join(" ")
    return (
      <div className="grid min-w-0 content-start gap-1.5">
        <label htmlFor={id + key} className="text-sm font-medium">
          {m[key]}
        </label>
        <div className="flex min-w-0 items-center gap-2" dir="ltr">
          <Input
            id={id + key}
            ref={key === "usage" ? first : undefined}
            inputMode="decimal"
            autoComplete="off"
            className="h-11 min-w-0 tabular-nums md:text-base"
            value={input[key]}
            onChange={(e) =>
              set({
                ...input,
                [key]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
              })
            }
            aria-invalid={!!error}
            aria-describedby={description}
          />
          <span
            id={id + key + "unit"}
            className="w-9 shrink-0 text-sm text-muted-foreground"
          >
            {units[key]}
          </span>
        </div>
        {key === "sun" && (
          <p id={id + "sunhint"} className="text-sm text-muted-foreground">
            {m.sunHint}
          </p>
        )}
        {error && (
          <p
            role="alert"
            id={id + key + "err"}
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  const rows = result
    ? (
        [
          "required",
          "installed",
          "daily",
          "monthly",
          "annual",
          "coverage",
        ] as const
      ).map((key) => [m[key], result[key]] as const)
    : []
  const copy = result
    ? [
        [m.panels, result.panels],
        ...rows,
        [m.period, m[input.period]],
        ...fields.map((key) => [m[key], input[key].trim() + " " + units[key]]),
      ]
        .map(
          ([key, value]) =>
            key +
            " · " +
            (lang === "ar" || lang === "he"
              ? "\u2068" + value + "\u2069"
              : value)
        )
        .join("\n")
    : ""
  return (
    <div className="grid min-w-0 grid-cols-1 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className={bar}>
          <h2 className="font-semibold">{m.settings}</h2>
          <Button
            variant="outline"
            className={button}
            onClick={() => {
              set(
                empty
                  ? example(lang)
                  : {
                      ...input,
                      usage: "",
                      watts: "",
                      target: "",
                      sun: "",
                      loss: "",
                    }
              )
              first.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <div className={pair}>
          {field("usage")}
          <label className="grid content-start gap-1.5 text-sm font-medium">
            {m.period}
            <select
              className="h-11 min-w-0 rounded-md border border-input bg-background px-2 text-base font-normal sm:text-sm dark:scheme-dark"
              value={input.period}
              onChange={(e) =>
                set({ ...input, period: e.target.value as Inputs["period"] })
              }
            >
              {(Object.keys(periods) as Inputs["period"][]).map((key) => (
                <option key={key} value={key}>
                  {m[key]}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className={pair}>
          {field("target")}
          {field("watts")}
        </div>
        {field("sun")}
        {field("loss")}
      </fieldset>
      <section className={panel}>
        <div className={bar}>
          <h2 className="font-semibold">{m.panels}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!ready || !result}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className={button}
          />
        </div>
        {result ? (
          <>
            <output
              className="rounded-lg bg-muted p-5 text-center text-3xl font-semibold tabular-nums"
              aria-label={m.panels}
            >
              {result.panels}
            </output>
            <dl className="grid divide-y">
              {rows.map(([key, value]) => (
                <div key={key} className={bar + " py-3"}>
                  <dt className="text-sm">{key}</dt>
                  <dd className="font-medium tabular-nums">
                    <bdi dir="ltr">{value}</bdi>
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
