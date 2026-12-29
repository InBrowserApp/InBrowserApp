import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  calculate,
  defaults,
  blank,
  example,
  targets,
  units,
  type Field,
  type Known,
  type Target,
} from "./core/oscillation"
import type english from "./messages/en.json"
export type Messages = typeof english
const action = "h-auto min-h-10 max-w-full whitespace-normal"
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const select =
  "h-11 min-w-0 rounded-lg border border-input bg-background px-2 text-base dark:scheme-dark"

export default function SpringMassCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [target, setTarget] = useState<Target>("motion")
  const [known, setKnown] = useState<Known>("frequency")
  const [input, setInput] = useState(blank)
  const [editing, setEditing] = useState<Field>()
  const [selected, setSelected] = useState(defaults)
  // Changing a result unit must not relabel an input saved in another mode.
  const [outputs, setOutputs] = useState(defaults)
  const active =
    target === "motion" ? selected : { ...selected, [target]: outputs[target] }
  const { fields, errors, rows } = calculate(
    target,
    known,
    input,
    active,
    lang,
    editing
  )
  const empty = fields.every((key) => !input[key].trim())
  const rtl = lang === "ar" || lang === "he"
  const lines = rows?.map(({ key, value, unit }) => {
    const text = value + " " + unit
    return m[key] + " · " + (rtl ? "\u2066" + text + "\u2069" : text)
  })
  const copy = lines?.join("\n") ?? ""
  function resetFields(loadExample: boolean) {
    const [a, b] = fields
    setInput(
      loadExample ? { ...input, [a]: example[a], [b]: example[b] } : blank
    )
    if (loadExample)
      setSelected({ ...selected, [a]: defaults[a], [b]: defaults[b] })
    document.getElementById(id + a)?.focus()
  }
  function unit(key: Field) {
    return (
      <select
        className={select + " w-24"}
        dir="ltr"
        disabled={!ready}
        aria-label={m.unit.replace("{field}", m[key])}
        value={active[key]}
        onChange={(e) => {
          const value = e.target.value
          const update = key === target ? setOutputs : setSelected
          update((prev) => ({ ...prev, [key]: value }))
        }}
      >
        {Object.keys(units[key]).map((u) => (
          <option key={u}>{u}</option>
        ))}
      </select>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset className={panel} disabled={!ready}>
        <div className="grid gap-1.5">
          <Label htmlFor={id}>{m.solve}</Label>
          <select
            className={select}
            id={id}
            value={target}
            onChange={(e) => setTarget(e.target.value as Target)}
          >
            {targets.map((k) => (
              <option key={k} value={k}>
                {m[k]}
              </option>
            ))}
          </select>
        </div>
        {fields.map((k) => (
          <div className="grid min-w-0 gap-1.5" key={k === known ? "known" : k}>
            {k === known ? (
              <select
                className={select}
                aria-label={m.known}
                value={known}
                onChange={(e) => setKnown(e.target.value as Known)}
              >
                <option value="frequency">{m.frequency}</option>
                <option value="period">{m.period}</option>
              </select>
            ) : (
              <Label htmlFor={id + k}>{m[k]}</Label>
            )}
            <div className="flex min-w-0 gap-2">
              <Input
                className="h-11 min-w-0 flex-1 tabular-nums md:text-base"
                dir="ltr"
                inputMode="decimal"
                autoComplete="off"
                id={id + k}
                aria-label={m[k]}
                value={input[k]}
                aria-invalid={!!errors[k]}
                aria-describedby={
                  id + k + "unit" + (errors[k] ? " " + id + k + "error" : "")
                }
                onChange={(e) =>
                  setInput({
                    ...input,
                    [k]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
                  })
                }
                onFocus={() => setEditing(k)}
                onBlur={() => setEditing(undefined)}
              />
              <span hidden id={id + k + "unit"}>
                {selected[k]}
              </span>
              {unit(k)}
            </div>
            {errors[k] && (
              <p
                role="alert"
                id={id + k + "error"}
                className="text-sm text-destructive"
              >
                {m[errors[k]]}
              </p>
            )}
          </div>
        ))}
        <div className="flex flex-wrap gap-2">
          <Button
            className={action}
            variant="outline"
            disabled={!empty}
            onClick={() => resetFields(true)}
          >
            <BookOpen />
            {m.example}
          </Button>
          <Button
            className={action}
            variant="ghost"
            disabled={empty}
            // Keep deferred validation from moving Clear on mouse down.
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => resetFields(false)}
          >
            <Eraser />
            {m.clear}
          </Button>
        </div>
      </fieldset>
      <section className={panel + " bg-muted/30"}>
        <span role="status" className="sr-only">
          {lines?.[0]}
        </span>
        <div className="grid min-w-0 gap-3 tabular-nums">
          {rows?.map(({ key, value, unit: symbol }, i) => (
            <div
              key={key}
              className={
                i === 0
                  ? "grid gap-2"
                  : "flex flex-wrap items-center justify-between gap-2 border-t pt-3"
              }
            >
              <span className="text-sm font-medium">{m[key]}</span>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <bdi
                  dir="ltr"
                  className={
                    i === 0
                      ? "text-xl font-semibold sm:text-3xl"
                      : "font-semibold"
                  }
                >
                  {value}
                  {key !== target && " " + symbol}
                </bdi>
                {key === target && unit(key)}
              </div>
            </div>
          ))}
          {!rows && (
            <>
              <h2 className="font-medium">{m[target]}</h2>
              <span className="text-2xl">—</span>
              {!Object.keys(errors).length && (
                <p className="text-sm text-muted-foreground">{m.empty}</p>
              )}
            </>
          )}
        </div>
        <ToolCopyButton
          key={copy}
          disabled={!ready}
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
