import { useState, useEffect, useId } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  calculate,
  standardGravity,
  type Draft,
  defaults,
  formula,
  fields,
  units,
  type Field,
  type Target,
} from "./core/potential"
import type english from "./messages/en.json"
export type Messages = typeof english

const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const select =
  "h-11 min-w-0 rounded-lg border border-input bg-background px-2 text-base dark:scheme-dark"
export default function GravitationalPotentialEnergyCalculator({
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
    mass: "",
    height: "",
    energy: "",
  }
  const [target, setTarget] = useState<Target>("energy")
  const [draft, setDraft] = useState(blank)
  const [chosen, setChosen] = useState(defaults)
  const [output, setOutput] = useState(defaults)
  const [editing, setEditing] = useState<Field>()
  const selected = { ...chosen, [target]: output[target] }
  const input = {
    ...draft,
    gravity:
      draft.gravity ??
      number.format(standardGravity / Number(units.gravity[chosen.gravity])),
  }
  const known: Field[] = [...fields.filter((k) => k !== target), "gravity"]
  const empty =
    fields.every((k) => !input[k].trim()) && draft.gravity === undefined
  const {
    result: value,
    errors,
    issue: error,
  } = calculate(target, draft, selected, lang, editing)
  const rounded = value?.toSignificantDigits(10)
  const scientific = rounded && (rounded.e < -5 || rounded.e >= 12)
  const amount = scientific ? rounded.div("1e" + rounded.e) : rounded
  const result = amount
    ? amount.toNumber().toLocaleString(lang, {
        useGrouping: false,
        maximumSignificantDigits: 10,
      }) + (scientific ? "E" + rounded.e : "")
    : ""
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
        ...known.map((k) => line(k, input[k].trim())),
        formula[target],
        line(target, result),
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
          k === target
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
                        mass: "2",
                        height: "5",
                        energy: number.format(98.0665),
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
                  value={input[k]}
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
        <h2 className="font-medium">{m[target]}</h2>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <output dir="ltr" className="text-3xl font-semibold tabular-nums">
            {result || "—"}
          </output>
          {picker(target)}
        </div>
        <bdi dir="ltr" className="justify-self-start font-mono text-sm">
          {formula[target]}
        </bdi>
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
