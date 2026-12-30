import { useState, useEffect, useId } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  calculate,
  type Draft,
  defaults,
  formula,
  fields,
  units,
  type Field,
  type Target,
} from "./core/energy"
import type english from "./messages/en.json"
export type Messages = typeof english

const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const select =
  "h-11 min-w-0 rounded-lg border border-input bg-background px-2 text-base dark:scheme-dark"
export default function CapacitorEnergyCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const number = new Intl.NumberFormat(lang, {
    maximumFractionDigits: 10,
    useGrouping: false,
  })
  const blank: Draft = {
    capacitance: "",
    voltage: "",
    energy: "",
  }
  const [target, setTarget] = useState<Target>("energy")
  const [draft, setDraft] = useState(blank)
  const [chosen, setChosen] = useState(defaults)
  const [output, setOutput] = useState(defaults)
  const [editing, setEditing] = useState<Target>()
  const selected = {
    ...chosen,
    [target]: output[target],
    charge: output.charge,
  }
  const known = fields.filter((k) => k !== target)
  const empty = known.every((k) => !draft[k].trim())
  const {
    result: value,
    charge,
    errors,
    issue: error,
  } = calculate(target, draft, selected, lang, editing)
  function format(v: typeof value) {
    if (!v) return ""
    const rounded = v.toSignificantDigits(10)
    const scientific = rounded.e < -5 || rounded.e >= 12
    const amount = scientific ? rounded.div("1e" + rounded.e) : rounded
    return (
      amount.toNumber().toLocaleString(lang, {
        useGrouping: false,
        maximumSignificantDigits: 10,
      }) + (scientific ? "E" + rounded.e : "")
    )
  }
  const result = format(value)
  const quantity = format(charge)
  function line(k: Field, amount: string) {
    const measurement = amount + " " + selected[k]
    return (
      m[k] +
      " · " +
      (lang === "ar" || lang === "he"
        ? "\u2066" + measurement + "\u2069"
        : measurement)
    )
  }
  const copy = result
    ? [
        ...known.map((k) => line(k, draft[k].trim())),
        formula[target],
        line(target, result),
        formula.charge,
        line("charge", quantity),
      ].join("\n")
    : ""
  function picker(k: Field) {
    return (
      <select
        dir="ltr"
        disabled={!ready}
        className={select + " w-24 shrink-0"}
        aria-label={m.unit.replace("{field}", m[k])}
        value={selected[k]}
        onChange={(e) =>
          k === target || k === "charge"
            ? setOutput({ ...output, [k]: e.target.value })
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
      <fieldset disabled={!ready} className={panel}>
        <div className="grid gap-1.5">
          <div className="flex flex-wrap items-center justify-between gap-1">
            <Label htmlFor={id}>{m.solve}</Label>
            <Button
              variant="ghost"
              className="h-auto min-h-10 max-w-full whitespace-normal"
              onClick={() => {
                setDraft(
                  empty
                    ? {
                        capacitance: "1000",
                        voltage: "12",
                        energy: number.format(0.072),
                        [target]: "",
                      }
                    : blank
                )
                setChosen(defaults)
                setOutput(defaults)
                document.getElementById(id + known[0])?.focus()
              }}
            >
              {empty ? <BookOpen /> : <Eraser />}
              {empty ? m.example : m.clear}
            </Button>
          </div>
          <select
            className={select + " max-[400px]:text-sm"}
            id={id}
            value={target}
            onChange={(e) => setTarget(e.target.value as Target)}
          >
            {fields.map((k) => (
              <option key={k} value={k}>
                {m[k]}
              </option>
            ))}
          </select>
        </div>
        {known.map((k) => {
          const problem = errors[k]
          return (
            <div key={k} className="grid min-w-0 gap-1.5">
              <Label htmlFor={id + k}>{m[k]}</Label>
              <div className="flex items-center gap-2">
                <Input
                  id={id + k}
                  dir="ltr"
                  className="h-11 min-w-0 flex-1 tabular-nums md:text-base"
                  value={draft[k]}
                  autoComplete="off"
                  onFocus={() => setEditing(k)}
                  onBlur={() => setEditing(undefined)}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      [k]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
                    })
                  }
                  aria-invalid={!!problem}
                  aria-describedby={
                    id + k + "unit" + (problem ? " " + id + k + "error" : "")
                  }
                />
                <span id={id + k + "unit"} dir="ltr" className="sr-only">
                  {selected[k]}
                </span>
                {picker(k)}
              </div>
              {problem && (
                <p
                  id={id + k + "error"}
                  role="alert"
                  className="text-sm text-destructive"
                >
                  {m[problem]}
                </p>
              )}
            </div>
          )
        })}
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        {error && (
          <p role="alert" className="text-sm text-destructive">
            {m[error]}
          </p>
        )}
      </fieldset>
      <section className={panel + " bg-muted/30"}>
        {([target, "charge"] as const).map((k) => (
          <div key={k} className="grid min-w-0 gap-2">
            <h2 className="font-medium">{m[k]}</h2>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <output
                aria-label={m[k]}
                dir="ltr"
                className="text-3xl font-semibold tabular-nums"
              >
                {(k === target ? result : quantity) || "—"}
              </output>
              {picker(k)}
            </div>
            <bdi dir="ltr" className="justify-self-start font-mono text-sm">
              {formula[k]}
            </bdi>
          </div>
        ))}
        {!result && !error && !Object.keys(errors).length && (
          <p className="text-sm text-muted-foreground">{m.empty}</p>
        )}
        <ToolCopyButton
          key={copy}
          value={copy}
          disabled={!ready}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
          className="h-auto min-h-11 max-w-full whitespace-normal"
        />
      </section>
    </div>
  )
}
