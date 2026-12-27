import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  calculate,
  defaults,
  fields,
  formula,
  units,
  type Field,
  type Inputs,
  format,
} from "./core/spring"
import type english from "./messages/en.json"
export type Messages = typeof english

const example = { force: "30", rate: "2", distance: "15" }
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const selectClass =
  "h-11 min-w-0 rounded-lg border border-input bg-background px-2 text-base dark:scheme-dark"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
export default function HookesLawCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [target, setTarget] = useState<Field>("force")
  const [input, setInput] = useState<Inputs>({ ...example, force: "" })
  const [selected, setSelected] = useState(defaults)
  const known = fields.filter((k) => k !== target)
  const display = (k: Field) => format(input[k], lang)
  const empty = known.every((k) => !display(k).trim())
  const { errors, result, energy, exact } = calculate(
    target,
    input,
    selected,
    lang
  )
  const iso = (v: string) =>
    lang === "ar" || lang === "he" ? "\u2066" + v + "\u2069" : v
  const copy = result
    ? [
        ...known.map(
          (k) => m[k] + " · " + iso(display(k).trim() + " " + selected[k])
        ),
        iso(formula[target]),
        m[target] + " · " + iso(result + " " + selected[target]),
        m.energy + " · " + iso(energy),
      ].join("\n")
    : ""

  function unit(k: Field) {
    return (
      <select
        className={selectClass + " w-28 shrink-0"}
        disabled={!ready || (k === target && !result)}
        dir="ltr"
        aria-label={m.unit.replace("{field}", m[k])}
        value={selected[k]}
        onChange={(e) => {
          if (k === target) setInput({ ...input, [target]: "" })
          setSelected({ ...selected, [k]: e.target.value })
        }}
      >
        {Object.keys(units[k]).map((u) => (
          <option key={u}>{u}</option>
        ))}
      </select>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset className={panel} disabled={!ready}>
        <div className="grid gap-1.5">
          <div className="flex flex-wrap items-center justify-between gap-1">
            <Label htmlFor={id}>{m.solve}</Label>
            <Button
              size="sm"
              variant="ghost"
              className={action}
              onClick={() => {
                if (empty) {
                  setInput({ ...example, [target]: "" })
                  setSelected(defaults)
                } else setInput({ force: "", rate: "", distance: "" })
                document.getElementById(id + known[0])?.focus()
              }}
            >
              {empty ? <BookOpen /> : <Eraser />}
              {empty ? m.example : m.clear}
            </Button>
          </div>
          <select
            className={selectClass}
            value={target}
            id={id}
            onChange={(e) => {
              if (exact) setInput({ ...input, [target]: exact })
              setTarget(e.target.value as Field)
            }}
          >
            {fields.map((k) => (
              <option key={k} value={k}>
                {m[k]}
              </option>
            ))}
          </select>
        </div>
        {known.map((k) => (
          <div className="grid min-w-0 gap-1.5" key={k}>
            <Label htmlFor={id + k}>{m[k]}</Label>
            <div className="flex min-w-0 gap-2">
              <Input
                id={id + k}
                dir="ltr"
                inputMode="decimal"
                autoComplete="off"
                className="h-11 min-w-0 flex-1 tabular-nums md:text-base"
                value={display(k)}
                aria-invalid={!!errors[k]}
                aria-describedby={
                  id +
                  k +
                  "unit" +
                  (k === "distance" ? " " + id + "hint" : "") +
                  (errors[k] ? " " + id + errors[k] : "")
                }
                onChange={(e) =>
                  setInput({
                    ...input,
                    [k]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
                  })
                }
              />
              <span hidden id={id + k + "unit"}>
                {selected[k]}
              </span>
              {unit(k)}
            </div>
            {k === "distance" && (
              <p id={id + "hint"} className="text-sm text-muted-foreground">
                {m.hint}
              </p>
            )}
          </div>
        ))}
        {[...new Set(Object.values(errors))].map((key) => (
          <p
            id={id + key}
            role="alert"
            className="text-sm text-destructive"
            key={key}
          >
            {m[key]}
          </p>
        ))}
      </fieldset>
      <section className={panel + " bg-muted/30 tabular-nums"}>
        <div className="grid min-w-0 gap-2" role="status" aria-atomic="true">
          <h2 className="text-sm font-medium">{m[target]}</h2>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <bdi className="text-3xl font-semibold" dir="ltr">
              {result ?? "—"}
            </bdi>
            {unit(target)}
          </div>
          <bdi className="justify-self-start font-mono text-sm" dir="ltr">
            {formula[target]}
          </bdi>
          {energy && (
            <div className="mt-2 flex flex-wrap justify-between gap-2 border-t pt-4 text-sm">
              <span>{m.energy}</span>
              <bdi dir="ltr" className="font-semibold">
                {energy}
              </bdi>
            </div>
          )}
          {!result && !Object.keys(errors).length && (
            <p className="text-sm text-muted-foreground">{m.prompt}</p>
          )}
        </div>
        <ToolCopyButton
          key={copy}
          value={copy}
          className={action + " justify-self-start"}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
        />
      </section>
    </div>
  )
}
