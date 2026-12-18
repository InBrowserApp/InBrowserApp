import { useState, useEffect, useId } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  calculate,
  symbols,
  R,
  fields,
  formula,
  siUnits,
  units,
  type Field,
  type Values,
} from "./core/gas"
import type english from "./messages/en.json"
export type Messages = typeof english

const defaults = {
  pressure: "kPa",
  volume: "L",
  amount: "mol",
  temperature: "°C",
}
const example = {
  pressure: "100",
  volume: "24",
  amount: "1",
  temperature: "0",
}
const gasConstant = `R = ${R} J/(mol·K)`
const blank = { pressure: "", volume: "", amount: "", temperature: "" }

const selectClass =
  "h-11 min-w-0 rounded-lg border border-input bg-background px-2 font-normal dark:scheme-dark"
export default function IdealGasLawCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [target, setTarget] = useState<Field>("volume")
  const [input, setInput] = useState<Values>({ ...example, volume: "" })
  const [chosen, setChosen] = useState<Values>(defaults)
  const [outputUnits, setOutputUnits] = useState<Values>(defaults)
  const selected = { ...chosen, [target]: outputUnits[target] }
  const known = fields.filter((k) => k !== target)
  const empty = known.every((k) => !input[k].trim())
  const { invalid, cold, error, result, si } = calculate(
    target,
    input,
    selected,
    lang
  )
  const showSI = fields.some((k) => selected[k] !== siUnits[k])
  const siLines = si && fields.map((k, i) => symbols[k] + " = " + si[i])
  const copy = result
    ? [
        ...known.map((k) => m[k] + " " + input[k].trim() + " " + selected[k]),
        formula[target],
        gasConstant,
        m[target] + " " + result + " " + selected[target],
        ...(showSI ? [m.si + " " + siLines!.join(" · ")] : []),
      ].join("\n")
    : ""

  function unit(k: Field) {
    return (
      <select
        disabled={!ready}
        dir="ltr"
        className={selectClass + " w-24 shrink-0"}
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
                  setChosen(defaults)
                  setOutputUnits(defaults)
                } else {
                  setInput(blank)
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
                {m[k]} ({symbols[k]})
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
                inputMode={k === "temperature" ? "text" : "decimal"}
                aria-invalid={invalid.includes(k)}
                aria-describedby={
                  invalid.includes(k) ? id + "error" : undefined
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
            {cold && error === "invalid" && " " + m.cold}
          </p>
        )}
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
            className="h-auto min-h-9 max-w-full whitespace-normal"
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
          <br />
          {gasConstant}
        </bdi>
        {showSI && siLines && (
          <div className="grid gap-2 border-t pt-4 text-sm">
            <h3 className="text-muted-foreground">{m.si}</h3>
            <div
              dir="ltr"
              className="flex flex-wrap gap-x-5 gap-y-2 tabular-nums"
            >
              {siLines.map((line) => (
                <bdi key={line}>{line}</bdi>
              ))}
            </div>
          </div>
        )}
        {!result && !error && (
          <p className="text-sm text-muted-foreground">{m.empty}</p>
        )}
      </section>
    </div>
  )
}
