import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  calculate,
  fields,
  units,
  defaults,
  blank,
  type Field,
} from "./core/gravity"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-11 max-w-full whitespace-normal"
const metrics = ["force", "a1", "a2"] as const

// Keep powers intact when a single result is selected and pasted as plain text.
function superscript(power: number) {
  return String(power).replace(
    /[0-9-]/g,
    (c) => "⁰¹²³⁴⁵⁶⁷⁸⁹⁻"["0123456789-".indexOf(c)]!
  )
}

export default function GravitationalForceCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [input, setInput] = useState(blank)
  const [unit, setUnit] = useState(defaults)
  const [editing, setEditing] = useState<Field>()
  const empty = fields.every((k) => !input[k].trim())
  const { result, errors } = calculate(input, unit, lang, editing)
  const format = new Intl.NumberFormat(lang, {
    maximumSignificantDigits: 10,
    useGrouping: false,
  })
  const rows = metrics.map((k) => {
    if (!result) return { k, text: "—" }
    const value = result[k].toSignificantDigits(10)
    const power = value.e
    const scientific = power < -4 || power >= 8
    const coefficient = scientific ? value.div("1e" + power) : value
    const number = format.format(coefficient.toNumber())
    const suffix = k === "force" ? " N" : " m/s²"
    return {
      k,
      text: number + (scientific ? "e" + power : "") + suffix,
      display: scientific ? (
        <>
          {number}{" "}
          <span className="whitespace-nowrap">
            × 10{superscript(power)}
            {suffix}
          </span>
        </>
      ) : undefined,
    }
  })
  const copy = result
    ? rows
        .map(
          ({ k, text }) =>
            m[k] +
            " · " +
            (lang === "ar" || lang === "he" ? "\u2066" + text + "\u2069" : text)
        )
        .join("\n")
    : ""
  function reset(values: typeof blank) {
    setInput(values)
    setUnit(defaults)
    document.getElementById(id + "first")?.focus()
  }
  function field(k: Field) {
    return (
      <div className="grid min-w-0 gap-1.5" key={k}>
        <Label htmlFor={id + k}>{m[k]}</Label>
        <div className="flex min-w-0 items-center gap-2">
          <Input
            id={id + k}
            required
            dir="ltr"
            onFocus={() => setEditing(k)}
            onBlur={() => setEditing(undefined)}
            autoComplete="off"
            className="h-11 min-w-0 flex-1 tabular-nums md:text-base"
            aria-invalid={!!errors[k]}
            aria-describedby={
              id + k + "unit" + (errors[k] ? " " + id + k + "error" : "")
            }
            value={input[k]}
            onChange={(e) =>
              setInput({
                ...input,
                [k]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
              })
            }
          />
          <span className="sr-only" id={id + k + "unit"}>
            {unit[k]}
          </span>
          <select
            dir="ltr"
            className="h-11 w-24 rounded-lg border border-input bg-background px-2 text-base dark:scheme-dark"
            aria-label={m.unit.replace("{field}", m[k])}
            value={unit[k]}
            onChange={(e) => setUnit({ ...unit, [k]: e.target.value })}
          >
            {Object.keys(units[k]).map((u) => (
              <option key={u}>{u}</option>
            ))}
          </select>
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
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        {fields.map(field)}
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <div className="flex flex-wrap gap-2">
          <Button
            className={action}
            disabled={!empty}
            variant="outline"
            onClick={() => reset({ first: "2", second: "3", distance: "2" })}
          >
            <BookOpen />
            {m.example}
          </Button>
          <Button
            className={action}
            disabled={empty && fields.every((k) => unit[k] === defaults[k])}
            variant="ghost"
            onClick={() => reset(blank)}
          >
            <Eraser />
            {m.clear}
          </Button>
        </div>
      </fieldset>
      <section className={panel + " bg-muted/30"}>
        <dl className="grid min-w-0 gap-4 tabular-nums" aria-live="polite">
          {rows.map(({ k, text, display }) => (
            <div key={k} className="grid gap-1 border-b pb-3">
              <dt className="text-sm font-medium">{m[k]}</dt>
              <dd
                className={
                  k === "force"
                    ? "text-2xl font-semibold"
                    : "text-lg font-medium"
                }
              >
                <bdi dir="ltr">{display ?? text}</bdi>
              </dd>
            </div>
          ))}
        </dl>
        <p className="text-sm text-muted-foreground">{m.model}</p>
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
