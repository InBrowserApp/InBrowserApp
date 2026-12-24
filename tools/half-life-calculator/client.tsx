import { useState, useEffect, useId } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  calculate,
  fields,
  formula,
  seconds,
  type Field,
  type Values,
  type InputValues,
  textOf,
} from "./core/decay"
import type english from "./messages/en.json"
export type Messages = typeof english

const example = { initial: "80", remaining: "10", elapsed: "6", half: "2" }
const defaults = { initial: "", remaining: "", elapsed: "h", half: "h" }
const metrics = ["percent", "count", "constant", "mean"] as const

const selectClass =
  "h-11 min-w-0 rounded-lg border border-input bg-background px-2 font-normal dark:scheme-dark"
export default function HalfLifeCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [target, setTarget] = useState<Field>("remaining")
  const [input, setInput] = useState<InputValues>({ ...example, remaining: "" })
  const [selected, setSelected] = useState<Values>(defaults)
  const known = fields.filter((k) => k !== target)
  const empty = known.every((k) => !textOf(input[k]).trim())
  const { invalid, error, result } = calculate(target, input, selected, lang)
  const isolate = (value: string) =>
    lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value
  const line = (k: Field, value: string) =>
    m[k] + " " + isolate((value + " " + selected[k]).trim())
  const copy = result
    ? [
        ...known.map((k) => line(k, textOf(input[k]).trim())),
        isolate(formula[target]),
        line(target, result.value),
        ...metrics.map((k) => m[k] + " " + isolate(result[k])),
      ].join("\n")
    : ""
  function unit(k: Field) {
    if (!selected[k]) return null
    return (
      <select
        disabled={!ready}
        dir="ltr"
        className={selectClass + " w-24 shrink-0"}
        aria-label={m.unit.replace("{field}", m[k])}
        value={selected[k]}
        onChange={(e) => setSelected({ ...selected, [k]: e.target.value })}
      >
        {Object.keys(seconds).map((u) => (
          <option key={u} value={u}>
            {u}
          </option>
        ))}
      </select>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
      >
        <div className="grid gap-2">
          <div className="flex flex-wrap items-center justify-between gap-1">
            <Label htmlFor={id}>{m.solve}</Label>
            <Button
              variant="ghost"
              size="sm"
              className="h-auto min-h-9 max-w-full whitespace-normal"
              onClick={() => {
                if (empty) {
                  setInput({ ...example, [target]: "" })
                  setSelected(defaults)
                } else {
                  setInput({
                    initial: "",
                    remaining: "",
                    elapsed: "",
                    half: "",
                  })
                }
                document.getElementById(id + known[0])?.focus()
              }}
            >
              {empty ? <BookOpen /> : <Eraser />}
              {empty ? m.example : m.clear}
            </Button>
          </div>
          <select
            className={selectClass}
            id={id}
            value={target}
            onChange={(e) => {
              if (result)
                setInput({
                  ...input,
                  [target]: { text: result.value, exact: result.exact },
                })
              setTarget(e.target.value as Field)
            }}
          >
            {fields.map((k) => (
              <option value={k} key={k}>
                {m[k]}
              </option>
            ))}
          </select>
        </div>
        {known.map((k) => (
          <div key={k} className="grid gap-2">
            <Label htmlFor={id + k}>{m[k]}</Label>
            <div className="flex gap-2">
              <Input
                id={id + k}
                dir="ltr"
                inputMode="decimal"
                autoComplete="off"
                aria-invalid={invalid.includes(k)}
                aria-describedby={
                  invalid.includes(k) ? id + "error" : undefined
                }
                className="h-11 min-w-0 tabular-nums md:text-base"
                value={textOf(input[k])}
                onChange={(e) =>
                  setInput({
                    ...input,
                    [k]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
                  })
                }
              />
              {unit(k)}
            </div>
          </div>
        ))}
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        {error && (
          <p
            id={id + "error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
      </fieldset>
      <section className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m[target]}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!ready || !copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="h-auto min-h-9 max-w-full whitespace-normal"
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <output className="text-3xl font-semibold tabular-nums" dir="ltr">
            <span className="sr-only">{m[target]} </span>
            <span>{result?.value ?? "—"}</span>
            {result && <span className="sr-only"> {selected[target]}</span>}
          </output>
          {unit(target)}
        </div>
        <bdi
          className="justify-self-start font-mono text-sm text-muted-foreground"
          dir="ltr"
        >
          {formula[target]}
        </bdi>
        {result && (
          <dl className="min-w-0 divide-y">
            {metrics.map((k) => (
              <div
                key={k}
                className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1 py-2"
              >
                <dt className="text-sm text-muted-foreground">{m[k]}</dt>
                <dd className="font-medium tabular-nums">
                  <bdi dir="ltr">{result[k]}</bdi>
                </dd>
              </div>
            ))}
          </dl>
        )}
        {!result && !error && (
          <p className="text-sm text-muted-foreground">{m.empty}</p>
        )}
      </section>
      {result && (
        <section className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5 md:col-span-2">
          <table className="w-full table-fixed text-start text-sm tabular-nums">
            <caption className="pb-3 text-start text-base font-medium">
              {m.steps}
            </caption>
            <thead className="text-xs text-muted-foreground sm:text-sm">
              <tr>
                <th
                  scope="col"
                  className="w-[37%] pb-1 text-start font-normal sm:w-1/4"
                >
                  {m.elapsed}
                </th>
                <th aria-hidden="true" />
                <th
                  scope="col"
                  className="w-[37%] pb-1 text-end font-normal sm:w-1/4"
                >
                  {m.remaining}
                </th>
              </tr>
            </thead>
            <tbody>
              {result.steps.map(({ time, amount }, i) => (
                <tr key={time}>
                  <th scope="row" className="py-1 pe-1 text-start font-normal">
                    <bdi dir="ltr">{time}</bdi>
                  </th>
                  <td aria-hidden="true">
                    <div className="h-2 rounded bg-muted">
                      <div
                        className="h-full rounded bg-primary"
                        style={{ width: 100 / 2 ** (i + 1) + "%" }}
                      />
                    </div>
                  </td>
                  <td className="ps-1 text-end">
                    <bdi dir="ltr">{amount}</bdi>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
    </div>
  )
}
