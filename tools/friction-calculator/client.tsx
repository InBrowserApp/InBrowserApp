import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  blank,
  calculate,
  defaults,
  fields,
  units,
  type Field,
  type Unit,
} from "./core/friction"
import type english from "./messages/en.json"
export type Messages = typeof english

const action = "h-auto min-h-10 max-w-full whitespace-normal"
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const select =
  "h-11 min-w-0 rounded-lg border border-input bg-background px-2 text-base dark:scheme-dark"

export default function FrictionCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const output = useRef<HTMLOutputElement>(null)
  const first = useRef<HTMLInputElement>(null)
  const output = useRef<HTMLOutputElement>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [target, setTarget] = useState<Field>("friction")
  const [kind, setKind] = useState<"kinetic" | "static">("kinetic")
  const [input, setInput] = useState(blank)
  // Changing a result unit must not relabel a saved input in another mode.
  const [inputs, setInputs] =
    useState<Record<keyof typeof defaults, Unit>>(defaults)
  const [outputs, setOutputs] =
    useState<Record<keyof typeof defaults, Unit>>(defaults)
  const selected =
    target === "coefficient" ? inputs : { ...inputs, [target]: outputs[target] }
  const known = fields.filter((k) => k !== target)
  const { result, errors, error } = calculate(target, input, selected, lang)
  const label = (key: Field) => (key === "friction" ? m[kind] : m[key])
  const sub = kind === "static" ? "ₛ" : "ₖ"
  const f = kind === "static" ? "fₛ,max" : "fₖ"
  const mu = "μ" + sub
  const formula = {
    friction: f + " = " + mu + " × N",
    normal: "N = " + f + " / " + mu,
    coefficient: mu + " = " + f + " / N",
  }
  const answer =
    result && result + (target === "coefficient" ? "" : " " + selected[target])
  const copy = answer
    ? (target === "friction" ? "" : m[kind] + " · ") +
      label(target) +
      " = " +
      (lang === "ar" || lang === "he" ? "\u2066" + answer + "\u2069" : answer)
    : ""
  function unit(key: Field) {
    if (key === "coefficient") return null
    return (
      <select
        className={select + " shrink-0"}
        dir="ltr"
        aria-label={m.unit.replace("{field}", label(key))}
        value={selected[key]}
        onChange={(e) => {
          const update = key === target ? setOutputs : setInputs
          const value = e.target.value
          update((prev) => ({ ...prev, [key]: value }))
        }}
      >
        {Object.keys(units).map((u) => (
          <option key={u}>{u}</option>
        ))}
      </select>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div
          role="group"
          aria-label={m.type}
          className="flex flex-wrap gap-1 rounded-lg bg-muted p-1"
        >
          {(["kinetic", "static"] as const).map((k) => (
            <Button
              key={k}
              className={action + " flex-auto"}
              size="sm"
              variant={kind === k ? "default" : "ghost"}
              aria-pressed={kind === k}
              onClick={() => setKind(k)}
            >
              {m[k]}
            </Button>
          ))}
        </div>
        <div className="grid min-w-0 gap-2">
          <Label htmlFor={id + "solve"}>{m.solve}</Label>
          <select
            id={id + "solve"}
            className={select}
            value={target}
            onChange={(e) => setTarget(e.target.value as Field)}
          >
            {fields.map((k) => (
              <option key={k} value={k}>
                {m[k]}
              </option>
            ))}
          </select>
        </div>
        {known.map((k, i) => {
          const issue = errors[k]
          const unitId = k === "coefficient" ? undefined : id + k + "unit"
          const errorId = issue ? id + k + "error" : undefined
          return (
            <div key={k} className="grid min-w-0 gap-2">
              <Label className="leading-snug" htmlFor={id + k}>
                {label(k)}
              </Label>
              <div className="flex min-w-0 gap-2">
                <Input
                  ref={i === 0 ? first : undefined}
                  id={id + k}
                  dir="ltr"
                  className="h-11 min-w-0 flex-1 tabular-nums md:text-base"
                  inputMode="decimal"
                  autoComplete="off"
                  required
                  value={input[k]}
                  onChange={(e) =>
                    setInput({
                      ...input,
                      [k]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
                    })
                  }
                  aria-invalid={!!issue}
                  aria-describedby={
                    [unitId, errorId].filter(Boolean).join(" ") || undefined
                  }
                />
                {k !== "coefficient" && (
                  <span hidden id={unitId}>
                    {selected[k]}
                  </span>
                )}
                {unit(k)}
              </div>
              {issue && (
                <p
                  role="alert"
                  id={errorId}
                  className="text-sm text-destructive"
                >
                  {m[issue]}
                </p>
              )}
            </div>
          )
        })}
        {kind === "static" && (
          <p className="text-sm text-muted-foreground">{m.limit}</p>
        )}
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            className={action}
            disabled={known.some((k) => !!input[k].trim())}
            onClick={() => {
              const example =
                kind === "static"
                  ? {
                      friction: "40",
                      normal: "100",
                      coefficient: (0.4).toLocaleString(lang),
                    }
                  : {
                      friction: "30",
                      normal: "120",
                      coefficient: (0.25).toLocaleString(lang),
                    }
              setInput({ ...example, [target]: input[target] })
              setInputs(
                target === "coefficient"
                  ? defaults
                  : { ...defaults, [target]: inputs[target] }
              )
              setOutputs(defaults)
              output.current?.focus()
            }}
          >
            <BookOpen />
            {m.example}
          </Button>
          <Button
            variant="ghost"
            className={action}
            disabled={!Object.values(input).some(Boolean)}
            onClick={() => {
              setInput(blank)
              first.current?.focus()
            }}
          >
            <Eraser />
            {m.clear}
          </Button>
        </div>
      </fieldset>
      <section className={panel + " bg-muted/30"}>
        <h2 className="text-base font-medium">{label(target)}</h2>
        <div className="flex items-center justify-between gap-2">
          <output
            ref={output}
            tabIndex={-1}
            dir="ltr"
            aria-label={label(target)}
            className={
              (result?.length ?? 0) > 9
                ? "min-w-0 text-lg font-semibold tabular-nums sm:text-2xl"
                : "min-w-0 text-3xl font-semibold tabular-nums"
            }
          >
            {result ?? "—"}
            {answer && target !== "coefficient" && (
              <span className="sr-only"> {selected[target]}</span>
            )}
          </output>
          {unit(target)}
        </div>
        {error && (
          <p role="alert" className="text-sm text-destructive">
            {m[error]}
          </p>
        )}
        <bdi
          dir="ltr"
          className="justify-self-start font-mono text-sm text-muted-foreground"
        >
          {formula[target]}
        </bdi>
        <ToolCopyButton
          key={copy}
          className={action + " justify-self-start"}
          variant="default"
          value={copy}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
        />
      </section>
    </div>
  )
}
