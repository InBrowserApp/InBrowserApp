import { useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  blank,
  calculate,
  defaultUnits,
  dimensions,
  example,
  meters,
  type Units,
} from "./core/cord"
import type english from "./messages/en.json"

export type Messages = typeof english
const action = "h-auto min-h-11 min-w-0 whitespace-normal py-1"
const symbols = { length: "L", height: "H", depth: "D" }

function Stack() {
  return (
    <svg
      aria-hidden="true"
      className="h-28 max-w-full justify-self-center text-amber-800 dark:text-amber-400"
      viewBox="0 0 240 112"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      direction="ltr"
    >
      {Array.from({ length: 4 }, (_, i) => (
        <g key={i} transform={`translate(0 ${-16 * i})`}>
          {Array.from({ length: 8 }, (_, j) => (
            <g key={j} transform={`translate(${16 * j} 0)`}>
              <path
                d="M33 70L65 52A8 8 0 0 1 73 66L41 84Z"
                fill="currentColor"
                fillOpacity=".14"
              />
              <circle cx="37" cy="77" r="8" fill="var(--card)" />
              <circle cx="37" cy="77" r="4" opacity=".5" />
            </g>
          ))}
        </g>
      ))}
      <path d="M29 94H157M29 90V98M157 90V98M19 21V85M15 21H23M15 85H23M166 91L198 73M164 87L168 95M196 69L200 77" />
      <g
        fill="currentColor"
        stroke="none"
        textAnchor="middle"
        fontSize="13"
        fontWeight="600"
      >
        <text x="93" y="109">
          L
        </text>
        <text x="8" y="57">
          H
        </text>
        <text x="193" y="95">
          D
        </text>
      </g>
    </svg>
  )
}

export default function FirewoodCordCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const [values, setValues] = useState(example)
  const [editing, setEditing] = useState<string>()
  const [units, setUnits] = useState(defaultUnits)
  const { errors, result } = calculate(values, units, lang)
  const empty =
    dimensions.every((k) => !values[k].trim()) &&
    !values.price.trim() &&
    values.rows === "1"
  const fields = [...dimensions, "rows", "price"] as const
  const results = ["cords", "feet", "meters", "perCord", "perMeter"] as const
  const rows = results.flatMap((key) => {
    const value = result?.[key]
    return value ? [{ key, value }] : []
  })
  const isolate = (v: string) =>
    lang === "ar" || lang === "he" ? "\u2066" + v + "\u2069" : v
  const copy =
    result && !errors.price
      ? [
          ...fields
            .filter((k) => values[k].trim())
            .map(
              (k) =>
                m[k] +
                " · " +
                isolate(
                  values[k].trim() +
                    (k === "price" || k === "rows" ? "" : " " + units[k])
                )
            ),
          ...rows.map(({ key, value }) => m[key] + " · " + isolate(value)),
        ].join("\n")
      : ""
  return (
    <div
      data-tool="firewood-cord-calculator"
      className="grid min-w-0 items-start gap-4 wrap-anywhere md:grid-cols-2"
    >
      <div className="grid min-w-0 gap-4">
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <div className="grid grid-cols-2 gap-3">
          {fields.map((k) => {
            const dimension = k !== "price" && k !== "rows"
            const error =
              editing === k && errors[k] === "positive" ? undefined : errors[k]
            return (
              <div
                key={k}
                className={
                  dimension
                    ? "col-span-2 grid gap-1.5"
                    : "row-span-3 grid min-w-0 grid-rows-subgrid"
                }
              >
                <Label htmlFor={id + k} className="self-end leading-snug">
                  {m[k]}
                  {dimension && (
                    <bdi dir="ltr" className="text-muted-foreground">
                      ({symbols[k]})
                    </bdi>
                  )}
                </Label>
                <div className="flex min-w-0 gap-2">
                  <Input
                    ref={k === "length" ? first : undefined}
                    id={id + k}
                    value={values[k]}
                    dir="ltr"
                    inputMode={k === "rows" ? "numeric" : "decimal"}
                    autoComplete="off"
                    onFocus={() => setEditing(k)}
                    onBlur={() => setEditing(undefined)}
                    className="h-11 min-w-0 tabular-nums md:text-base"
                    aria-invalid={!!error}
                    aria-describedby={error ? id + k + "Error" : undefined}
                    onChange={(e) =>
                      setValues({
                        ...values,
                        [k]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
                      })
                    }
                  />
                  {dimension && (
                    <select
                      className="h-11 w-24 shrink-0 rounded-lg border border-input bg-background px-3 dark:scheme-dark"
                      dir="ltr"
                      aria-label={m.unit.replace("{field}", m[k])}
                      value={units[k]}
                      onChange={(e) =>
                        setUnits({
                          ...units,
                          [k]: e.target.value as Units[typeof k],
                        })
                      }
                    >
                      {Object.keys(meters).map((u) => (
                        <option key={u}>{u}</option>
                      ))}
                    </select>
                  )}
                </div>
                {error && (
                  <p
                    role="alert"
                    id={id + k + "Error"}
                    className="text-sm text-destructive"
                  >
                    {m[error]}
                    {error === "number" && (
                      <>
                        {" "}
                        <bdi dir="ltr">({(2.5).toLocaleString(lang)})</bdi>
                      </>
                    )}
                  </p>
                )}
              </div>
            )
          })}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <p className="min-w-32 flex-1 text-sm text-muted-foreground">
            {m.priceHint}
          </p>
          <Button
            variant="outline"
            className={action}
            onClick={() => {
              setValues(empty ? example : blank)
              if (empty) setUnits(defaultUnits)
              first.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
      </div>
      <div className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <h2 className="text-lg font-semibold">{m.result}</h2>
        <Stack />
        <div aria-live="polite">
          {result ? (
            <dl className="grid min-w-0 divide-y">
              {rows.map(({ key, value }) => (
                <div
                  key={key}
                  className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 py-2"
                >
                  <dt className="font-medium">{m[key]}</dt>
                  <dd className="ms-auto text-end text-lg font-semibold tabular-nums">
                    <bdi dir="ltr">{value}</bdi>
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="text-muted-foreground">{m.prompt}</p>
          )}
        </div>
        <p className="text-sm text-muted-foreground">{m.note}</p>
        <ToolCopyButton
          key={copy}
          className={action}
          value={copy}
          variant="default"
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
        />
      </div>
    </div>
  )
}
