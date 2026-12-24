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
  defaults,
  units,
  type Field,
  type Values,
} from "./core/flow"
import type english from "./messages/en.json"
export type Messages = typeof english

function example(lang: string) {
  return {
    flow: (58.9048623).toLocaleString(lang, { maximumFractionDigits: 7 }),
    diameter: "25",
    velocity: "2",
  }
}

const selectClass =
  "h-11 min-w-0 rounded-lg border border-input bg-background px-2 font-normal dark:scheme-dark"
export default function PipeFlowCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [target, setTarget] = useState<Field>("flow")
  const [input, setInput] = useState<Values>(() => example(lang))
  const [chosen, setChosen] = useState<Values>(defaults)
  const [outputUnits, setOutputUnits] = useState<Values>(defaults)
  const selected = { ...chosen, [target]: outputUnits[target] }
  const known = fields.filter((k) => k !== target)
  const empty = known.every((k) => !input[k].trim())
  const { invalid, error, result, rates, area } = calculate(
    target,
    input,
    selected,
    lang
  )
  const isolate = (v: string) =>
    lang === "ar" || lang === "he" ? "\u2066" + v + "\u2069" : v
  const copy = result
    ? [
        ...known.map(
          (k) => m[k] + " · " + isolate(input[k].trim() + " " + selected[k])
        ),
        isolate(formula[target]),
        m[target] + " · " + isolate(result + " " + selected[target]),
        m.area + " · " + isolate(area),
        isolate(rates.join(" · ")),
      ].join("\n")
    : ""

  function unit(k: Field) {
    return (
      <select
        disabled={!ready}
        dir="ltr"
        className={selectClass + " w-28 shrink-0"}
        aria-label={m.unit.replace("{field}", m[k])}
        value={selected[k]}
        onChange={(e) =>
          k === target
            ? setOutputUnits({ ...outputUnits, [k]: e.target.value })
            : setChosen({ ...chosen, [k]: e.target.value })
        }
      >
        {Object.keys(units[k]).map((u) => (
          <option key={u}>{u}</option>
        ))}
      </select>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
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
              className="h-auto min-h-11 max-w-full whitespace-normal"
              onClick={() => {
                if (empty) {
                  setInput(example(lang))
                  setChosen(defaults)
                  setOutputUnits(defaults)
                } else {
                  setInput({ flow: "", diameter: "", velocity: "" })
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
            onChange={(e) => setTarget(e.target.value as Field)}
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
            <Label htmlFor={id + k}>
              {m[k]}{" "}
              <bdi dir="ltr">
                {{ flow: "Q", velocity: "v", diameter: "d" }[k]}
              </bdi>
            </Label>
            <div className="flex gap-2">
              <Input
                id={id + k}
                dir="ltr"
                inputMode="decimal"
                aria-invalid={invalid.includes(k)}
                aria-describedby={
                  id +
                  k +
                  "unit" +
                  (invalid.includes(k) ? " " + id + "error" : "")
                }
                className="h-11 min-w-0 tabular-nums md:text-base"
                value={input[k]}
                onChange={(e) =>
                  setInput({
                    ...input,
                    [k]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
                  })
                }
              />
              <span className="sr-only" id={id + k + "unit"}>
                {selected[k]}
              </span>
              {unit(k)}
            </div>
          </div>
        ))}
        {error && (
          <p
            id={id + "error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
        <p className="text-sm text-muted-foreground">{m.hint}</p>
      </fieldset>
      <section className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m[target]}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!ready}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="h-auto min-h-11 max-w-full whitespace-normal"
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <output className="text-3xl font-semibold tabular-nums" dir="ltr">
            <span className="sr-only">{m[target]} </span>
            <span>{result ?? "—"}</span>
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
          <dl className="grid gap-3 border-t pt-4 text-sm">
            <div className="flex flex-wrap justify-between gap-2">
              <dt className="text-muted-foreground">{m.area}</dt>
              <dd className="font-medium tabular-nums">
                <bdi dir="ltr">{area}</bdi>
              </dd>
            </div>
            <div className="grid gap-2">
              <dt className="text-muted-foreground">{m.flow}</dt>
              <dd className="flex flex-wrap gap-x-5 gap-y-2 font-medium tabular-nums">
                {rates.map((r) => (
                  <bdi dir="ltr" key={r}>
                    {r}
                  </bdi>
                ))}
              </dd>
            </div>
          </dl>
        )}
        {!result && !error && (
          <p className="text-sm text-muted-foreground">{m.empty}</p>
        )}
      </section>
    </div>
  )
}
